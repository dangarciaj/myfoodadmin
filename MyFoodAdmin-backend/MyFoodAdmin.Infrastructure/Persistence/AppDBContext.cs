using Microsoft.EntityFrameworkCore;
using MyFoodAdmin.Domain.Entities;

namespace MyFoodAdmin.Infrastructure.Persistence;

public class AppDbContext : DbContext
{
    public DbSet<Order> Orders => Set<Order>();

    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
    {
    }
}
