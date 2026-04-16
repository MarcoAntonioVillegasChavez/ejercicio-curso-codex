using Microsoft.Extensions.DependencyInjection;
using UserRegistration.Application.Abstractions;
using UserRegistration.Infrastructure.Repositories;
using UserRegistration.Infrastructure.Security;
using UserRegistration.Infrastructure.Time;

namespace UserRegistration.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services)
    {
        services.AddSingleton<IUserRepository, InMemoryUserRepository>();
        services.AddSingleton<IPasswordHasher, Pbkdf2PasswordHasher>();
        services.AddSingleton<IDateTimeProvider, SystemDateTimeProvider>();
        return services;
    }
}
