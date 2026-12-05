
using Microsoft.AspNetCore.Mvc;

namespace CampusConnect.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EventsController : ControllerBase
    {
        [HttpGet]
        public IActionResult GetEvents()
        {
            return Ok("Welcome to the CampusConnect Events API!");
        }
    }
}
