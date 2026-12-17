
using CampusConnect.API.Models;

namespace CampusConnect.API.Models
{
    public class OrganiserRequest
    {
        public int Id { get; set; }

        // The student who submitted the request
        public string UserId { get; set; } = string.Empty;
        public ApplicationUser User { get; set; } = null!;

        // Why the student wants Organiser access
        public string Reason { get; set; } = string.Empty;

        // Current request status
        public string Status { get; set; } = "Pending";

        // Request and review dates
        public DateTime RequestedAt { get; set; } = DateTime.UtcNow;
        public DateTime? ReviewedAt { get; set; }

        // The Lecturer/Admin who reviewed the request
        public string? ReviewedByUserId { get; set; }
    }
}
