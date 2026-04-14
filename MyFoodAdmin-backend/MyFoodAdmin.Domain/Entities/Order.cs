namespace MyFoodAdmin.Domain.Entities;

public class Order
{
    public Guid Id { get; set; }

    public string ExternalId { get; set; } = string.Empty;

    public string Platform { get; set; } = string.Empty;

    public string CustomerName { get; set; } = string.Empty;

    public decimal TotalAmount { get; set; }

    public string Status { get; set; } = "PENDING";

    public DateTime CreatedAt { get; set; }
}