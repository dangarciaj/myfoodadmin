using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace MyFoodAdmin.Application.Models;
public class WebhookOrderRequest
{
    public string ExternalId { get; set; } = string.Empty;

    public string Platform { get; set; } = string.Empty;

    public string CustomerName { get; set; } = string.Empty;

    public decimal TotalAmount { get; set; }
}