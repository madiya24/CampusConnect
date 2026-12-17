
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
        public DbSet<OrganiserRequest> OrganiserRequests { get; set; }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            builder.Entity<OrganiserRequest>()
                .HasOne(request => request.User)
                .WithMany()
                .HasForeignKey(request => request.UserId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}
