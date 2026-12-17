
using System.ComponentModel.DataAnnotations;

namespace CampusConnect.API.DTOs
{
    public class SubmitOrganiserRequestDto
    {
        [Required]
        [StringLength(500, MinimumLength = 10)]
        public string Reason { get; set; } = string.Empty;
    }
}
