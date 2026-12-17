
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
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

        public OrganiserRequestsController(
            CampusConnectDbContext context)
        {
            _context = context;
        }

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
    }
}
