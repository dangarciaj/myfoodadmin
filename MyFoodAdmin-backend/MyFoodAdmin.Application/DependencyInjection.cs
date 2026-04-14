using Microsoft.Extensions.DependencyInjection;
using MyFoodAdmin.Application.Handlers;

namespace MyFoodAdmin.Application;
public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddScoped<ProcessWebhookOrderHandler>();

        return services;
    }
}