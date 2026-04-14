using MyFoodAdmin.Application.Models;
using MyFoodAdmin.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MyFoodAdmin.Application.Handlers;
public class ProcessWebhookOrderHandler
{
    private readonly IOrderRepository _repository;

    public ProcessWebhookOrderHandler(IOrderRepository repository)
    {
        _repository = repository;
    }

    public async Task Handle(WebhookOrderRequest request)
    {
        var order = new Order
        {
            Id = Guid.NewGuid(),
            ExternalId = request.ExternalId,
            Platform = request.Platform,
            CustomerName = request.CustomerName,
            TotalAmount = request.TotalAmount,
            Status = "PENDING",
            CreatedAt = DateTime.UtcNow
        };

        await _repository.AddAsync(order);
    }
}