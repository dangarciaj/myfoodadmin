using Microsoft.AspNetCore.Mvc;
using MyFoodAdmin.Application.Handlers;
using MyFoodAdmin.Application.Models;

namespace MyFoodAdmin.API.Controllers;

[ApiController]
[Route("webhooks")]
public class WebhookController : ControllerBase
{
    private readonly ProcessWebhookOrderHandler _handler;

    public WebhookController(ProcessWebhookOrderHandler handler)
    {
        _handler = handler;
    }

    [HttpPost("order")]
    public async Task<IActionResult> ReceiveOrder([FromBody] WebhookOrderRequest request)
    {
        await _handler.Handle(request);

        return Ok();
    }
}
