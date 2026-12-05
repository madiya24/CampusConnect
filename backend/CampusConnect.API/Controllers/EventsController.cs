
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

    [HttpGet]
    public IActionResult GetEvents([FromQuery] string? category)
    {
        if (string.IsNullOrWhiteSpace(category))
        {
            return Ok(events);
        }

        var filteredEvents = events
            .Where(e => e.Category.Equals(
                category,
                StringComparison.OrdinalIgnoreCase))
            .ToList();

        return Ok(filteredEvents);
}


        // GET: api/events/1
        [HttpGet("{id}")]
        public IActionResult GetEventById(int id)
        {
            var eventItem = events.FirstOrDefault(e => e.Id == id);

            if (eventItem == null)
            {
                return NotFound("Event not found.");
            }

            return Ok(eventItem);
        }


        // PUT: api/events/1
        [HttpPut("{id}")]
        public IActionResult UpdateEvent(int id, Event updatedEvent)
        {
            var existingEvent = events.FirstOrDefault(e => e.Id == id);

            if (existingEvent == null)
            {
                return NotFound("Event not found.");
            }

            existingEvent.Title = updatedEvent.Title;
            existingEvent.Description = updatedEvent.Description;
            existingEvent.Date = updatedEvent.Date;
            existingEvent.StartTime = updatedEvent.StartTime;
            existingEvent.EndTime = updatedEvent.EndTime;
            existingEvent.Location = updatedEvent.Location;
            existingEvent.Category = updatedEvent.Category;
            existingEvent.ImageUrl = updatedEvent.ImageUrl;
            existingEvent.Details = updatedEvent.Details;
            existingEvent.WhatToExpect = updatedEvent.WhatToExpect;
            existingEvent.Reminder = updatedEvent.Reminder;

            return Ok(existingEvent);
        }


        // DELETE: api/events/1
        [HttpDelete("{id}")]
        public IActionResult DeleteEvent(int id)
        {
            var eventItem = events.FirstOrDefault(e => e.Id == id);

            if (eventItem == null)
            {
                return NotFound("Event not found.");
            }

            events.Remove(eventItem);

            return Ok("Event deleted successfully.");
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
