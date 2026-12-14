
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Identity;
using CampusConnect.API.Models;
using CampusConnect.API.DTOs;
using CampusConnect.API.Authorization;
using CampusConnect.API.Services;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

namespace CampusConnect.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly TokenService _tokenService;

        public AuthController(
            UserManager<ApplicationUser> userManager,
            TokenService tokenService)
        {
            _userManager = userManager;
            _tokenService = tokenService;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterDto request)
        {
            var existingUser = await _userManager.FindByEmailAsync(request.Email);

            if (existingUser != null)
            {
                return BadRequest(new
                {
                    message = "An account with this email already exists."
                });
            }

            var user = new ApplicationUser
            {
                FullName = request.FullName,
                UserName = request.Email,
                Email = request.Email
            };

            var result = await _userManager.CreateAsync(user, request.Password);

            if (!result.Succeeded)
            {
                return BadRequest(new
                {
                    errors = result.Errors.Select(error => error.Description)
                });
            }

            var roleResult = await _userManager.AddToRoleAsync(
                user,
                UserRoles.Student
            );

            if (!roleResult.Succeeded)
            {
                await _userManager.DeleteAsync(user);

                return StatusCode(500, new
                {
                    message = "Account creation failed. Please try again."
                });
            }

            return Ok(new
            {
                message = "Student account created successfully.",
                email = user.Email,
                role = UserRoles.Student
            });
        }
        
        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDto request)
        {
            var user = await _userManager.FindByEmailAsync(request.Email);

            if (user == null)
            {
                return Unauthorized(new
                {
                    message = "Invalid email or password."
                });
            }

            var passwordValid = await _userManager.CheckPasswordAsync(
                user,
                request.Password
            );

            if (!passwordValid)
            {
                return Unauthorized(new
                {
                    message = "Invalid email or password."
                });
            }

            var token = await _tokenService.CreateToken(user);

            return Ok(new
            {
                message = "Login successful.",
                token = token,
                email = user.Email,
                fullName = user.FullName
            });
        }

        [Authorize]
        [HttpGet("me")]
        public IActionResult GetCurrentUser()
        {
            var email = User.FindFirst(ClaimTypes.Email)?.Value;
            var fullName = User.FindFirst("FullName")?.Value;

            var roles = User.FindAll(ClaimTypes.Role)
                .Select(role => role.Value)
                .ToList();

            return Ok(new
            {
                message = "You are authenticated!",
                email = email,
                fullName = fullName,
                roles = roles
            });
        }
        
        [Authorize(Policy = AuthorizationPolicies.RequireOrganiser)]
        [HttpGet("organiser-test")]
        public IActionResult OrganiserTest()
        {
            return Ok(new
            {
                message = "You have Organiser access!"
            });
        }
    }
}
