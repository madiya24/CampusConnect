
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using CampusConnect.API.Data;
using CampusConnect.API.Models;
using CampusConnect.API.DTOs;
using CampusConnect.API.Authorization;
using System.Security.Claims;

namespace CampusConnect.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrganiserRequestsController : ControllerBase
    {
        private readonly CampusConnectDbContext _context;
        private readonly UserManager<ApplicationUser> _userManager;

        public OrganiserRequestsController(
            CampusConnectDbContext context,
            UserManager<ApplicationUser> userManager)
        {
            _context = context;
            _userManager = userManager;
        }

        // Students can submit an Organiser request
        [Authorize(Policy = AuthorizationPolicies.RequireStudent)]
        [HttpPost]
        public async Task<IActionResult> SubmitRequest(
            SubmitOrganiserRequestDto request)
        {
            var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (userId == null)
            {
                return Unauthorized();
            }

            var existingRequest = await _context.OrganiserRequests
                .AnyAsync(r => r.UserId == userId && r.Status == "Pending");

            if (existingRequest)
            {
                return BadRequest(new
                {
                    message = "You already have a pending Organiser request."
                });
            }

            var organiserRequest = new OrganiserRequest
            {
                UserId = userId,
                Reason = request.Reason,
                Status = "Pending",
                RequestedAt = DateTime.UtcNow
            };

            _context.OrganiserRequests.Add(organiserRequest);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Your Organiser request has been submitted successfully.",
                requestId = organiserRequest.Id,
                status = organiserRequest.Status
            });
        }

        // Lecturer/Admin can view pending requests
        [Authorize(Policy = AuthorizationPolicies.RequireLecturerAdmin)]
        [HttpGet("pending")]
        public async Task<IActionResult> GetPendingRequests()
        {
            var pendingRequests = await _context.OrganiserRequests
                .Where(request => request.Status == "Pending")
                .Include(request => request.User)
                .Select(request => new
                {
                    request.Id,
                    request.Reason,
                    request.Status,
                    request.RequestedAt,
                    StudentName = request.User.FullName,
                    StudentEmail = request.User.Email
                })
                .ToListAsync();

            return Ok(pendingRequests);
        }

        // Lecturer/Admin can approve or reject a request
        [Authorize(Policy = AuthorizationPolicies.RequireLecturerAdmin)]
        [HttpPut("{id}/review")]
        public async Task<IActionResult> ReviewRequest(
            int id,
            ReviewOrganiserRequestDto request)
        {
            var organiserRequest = await _context.OrganiserRequests
                .FirstOrDefaultAsync(r => r.Id == id);

            if (organiserRequest == null)
            {
                return NotFound(new
                {
                    message = "Organiser request not found."
                });
            }

            if (organiserRequest.Status != "Pending")
            {
                return BadRequest(new
                {
                    message = "This request has already been reviewed."
                });
            }

            var reviewerId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (reviewerId == null)
            {
                return Unauthorized();
            }

            var student = await _userManager.FindByIdAsync(
                organiserRequest.UserId);

            if (student == null)
            {
                return NotFound(new
                {
                    message = "The student account could not be found."
                });
            }

            // Give Organiser role only when the request is approved
            if (request.Decision == "Approved")
            {
                var alreadyOrganiser = await _userManager.IsInRoleAsync(
                    student, UserRoles.Organiser);

                if (!alreadyOrganiser)
                {
                    var roleResult = await _userManager.AddToRoleAsync(
                        student, UserRoles.Organiser);

                    if (!roleResult.Succeeded)
                    {
                        return BadRequest(new
                        {
                            message = "Could not assign the Organiser role.",
                            errors = roleResult.Errors.Select(e => e.Description)
                        });
                    }
                }
            }

            organiserRequest.Status = request.Decision;
            organiserRequest.ReviewedAt = DateTime.UtcNow;
            organiserRequest.ReviewedByUserId = reviewerId;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = $"Organiser request {request.Decision.ToLower()} successfully.",
                requestId = organiserRequest.Id,
                status = organiserRequest.Status
            });
        }
    }
}
