
namespace CampusConnect.API.Models
{
    public class Event
    {
        public int Id { get; set; }

        public string Title { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        public DateTime Date { get; set; }

        public TimeOnly StartTime { get; set; }

        public TimeOnly EndTime { get; set; }

        public string Location { get; set; } = string.Empty;

        public string Category { get; set; } = string.Empty;

        public string? ImageUrl { get; set; }

        public string? Details { get; set; }

        public string? WhatToExpect { get; set; }

        public string? Reminder { get; set; }
    }
}
