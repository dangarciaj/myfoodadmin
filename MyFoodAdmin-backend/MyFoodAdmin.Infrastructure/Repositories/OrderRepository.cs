using MyFoodAdmin.Application.Interfaces;
using MyFoodAdmin.Domain.Entities;
using MyFoodAdmin.Infrastructure.Persistence;

namespace MyFoodAdmin.Infrastructure.Repositories;
public class OrderRepository : IOrderRepository
{
    private readonly AppDbContext _context;

    public OrderRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task AddAsync(Order order)
    {
        await _context.Orders.AddAsync(order);
        await _context.SaveChangesAsync();
    }
}
