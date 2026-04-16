using System.Collections.Concurrent;
using UserRegistration.Application.Abstractions;
using UserRegistration.Domain.Entities;

namespace UserRegistration.Infrastructure.Repositories;

public sealed class InMemoryUserRepository : IUserRepository
{
    private static readonly ConcurrentDictionary<string, User> UsersByEmail = new();

    public Task<bool> EmailExistsAsync(string normalizedEmail, CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();
        return Task.FromResult(UsersByEmail.ContainsKey(normalizedEmail));
    }

    public Task AddAsync(User user, CancellationToken cancellationToken)
    {
        cancellationToken.ThrowIfCancellationRequested();

        if (!UsersByEmail.TryAdd(user.Email.ToUpperInvariant(), user))
        {
            throw new InvalidOperationException("No fue posible persistir el usuario porque el correo ya existe.");
        }

        return Task.CompletedTask;
    }
}
