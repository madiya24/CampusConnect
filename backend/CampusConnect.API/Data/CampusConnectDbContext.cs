
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using CampusConnect.API.Models;

namespace CampusConnect.API.Data
{
    public class CampusConnectDbContext : IdentityDbContext<ApplicationUser>
    {
        public CampusConnectDbContext(
            DbContextOptions<CampusConnectDbContext> options)
            : base(options)
        {
        }

        public DbSet<Event> Events { get; set; }
    }
}
