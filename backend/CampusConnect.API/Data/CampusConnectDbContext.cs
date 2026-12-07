
using Microsoft.EntityFrameworkCore;
using CampusConnect.API.Models;

namespace CampusConnect.API.Data
{
    public class CampusConnectDbContext : DbContext
    {
        public CampusConnectDbContext(
            DbContextOptions<CampusConnectDbContext> options)
            : base(options)
        {
        }

        public DbSet<Event> Events { get; set; }
    }
}
