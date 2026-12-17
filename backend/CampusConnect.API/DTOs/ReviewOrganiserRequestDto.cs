
using System.ComponentModel.DataAnnotations;

namespace CampusConnect.API.DTOs
{
    public class ReviewOrganiserRequestDto
    {
        [Required]
        [RegularExpression("^(Approved|Rejected)$",
            ErrorMessage = "Decision must be Approved or Rejected.")]
        public string Decision { get; set; } = string.Empty;
    }
}
