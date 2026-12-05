
using Microsoft.AspNetCore.Mvc;
using CampusConnect.API.Models;

namespace CampusConnect.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EventsController : ControllerBase
    {
        // Temporary storage for events
        private static readonly List<Event> events = new();

        private static int nextId = 1;

        // GET: api/events
        [HttpGet]
        public IActionResult GetEvents()
        {
            return Ok(events);
        }

        // POST: api/events
        [HttpPost]
        public IActionResult AddEvent(Event newEvent)
        {
            newEvent.Id = nextId++;

            events.Add(newEvent);

            return Created($"/api/events/{newEvent.Id}", newEvent);
        }
    }
}
