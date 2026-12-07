
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CampusConnect.API.Models;
using CampusConnect.API.Data;

namespace CampusConnect.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EventsController : ControllerBase
    {
        private readonly CampusConnectDbContext _context;

        // Constructor: inject the database context
        public EventsController(CampusConnectDbContext context)
        {
            _context = context;
        }

        // GET: api/events
        // GET: api/events?category=Career
        // GET: api/events?search=Internship
        [HttpGet]
        public async Task<IActionResult> GetEvents(
            [FromQuery] string? category,
            [FromQuery] string? search)
        {
            var query = _context.Events.AsQueryable();

            // Filter by category
            if (!string.IsNullOrWhiteSpace(category))
            {
                query = query.Where(e =>
                    e.Category.ToLower() == category.ToLower());
            }

            // Search by event title
            if (!string.IsNullOrWhiteSpace(search))
            {
                query = query.Where(e =>
                    e.Title.ToLower().Contains(search.ToLower()));
            }

            var events = await query.ToListAsync();

            return Ok(events);
        }

        // GET: api/events/1
        [HttpGet("{id}")]
        public async Task<IActionResult> GetEventById(int id)
        {
            var eventItem = await _context.Events.FindAsync(id);

            if (eventItem == null)
            {
                return NotFound("Event not found.");
            }

            return Ok(eventItem);
        }

        // POST: api/events
        [HttpPost]
        public async Task<IActionResult> AddEvent(Event newEvent)
        {
            _context.Events.Add(newEvent);

            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetEventById),
                new { id = newEvent.Id },
                newEvent);
        }

        // PUT: api/events/1
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateEvent(
            int id,
            Event updatedEvent)
        {
            var existingEvent = await _context.Events.FindAsync(id);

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

            await _context.SaveChangesAsync();

            return Ok(existingEvent);
        }

        // DELETE: api/events/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteEvent(int id)
        {
            var eventItem = await _context.Events.FindAsync(id);

            if (eventItem == null)
            {
                return NotFound("Event not found.");
            }

            _context.Events.Remove(eventItem);

            await _context.SaveChangesAsync();

            return Ok("Event deleted successfully.");
        }
    }
}
