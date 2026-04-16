using System.Net.Mail;
using UserRegistration.Application.Abstractions;
using UserRegistration.Application.Contracts;
using UserRegistration.Application.Exceptions;
using UserRegistration.Domain.Entities;

namespace UserRegistration.Application.Services;

public sealed class UserRegistrationService : IUserRegistrationService
{
    private readonly IUserRepository _userRepository;
    private readonly IPasswordHasher _passwordHasher;
    private readonly IDateTimeProvider _dateTimeProvider;

    public UserRegistrationService(
        IUserRepository userRepository,
        IPasswordHasher passwordHasher,
        IDateTimeProvider dateTimeProvider)
    {
        _userRepository = userRepository;
        _passwordHasher = passwordHasher;
        _dateTimeProvider = dateTimeProvider;
    }

    public async Task<RegisterUserResponse> RegisterAsync(
        RegisterUserRequest request,
        CancellationToken cancellationToken)
    {
        var firstName = NormalizeRequired(request.FirstName, "El nombre es obligatorio.");
        var lastName = NormalizeRequired(request.LastName, "El apellido es obligatorio.");
        var email = NormalizeEmail(request.Email);
        ValidatePassword(request.Password);

        var normalizedEmail = email.ToUpperInvariant();

        if (await _userRepository.EmailExistsAsync(normalizedEmail, cancellationToken))
        {
            throw new ValidationException("Ya existe un usuario registrado con ese correo electrónico.");
        }

        var user = new User(
            Guid.NewGuid(),
            firstName,
            lastName,
            email,
            _passwordHasher.Hash(request.Password),
            _dateTimeProvider.UtcNow);

        await _userRepository.AddAsync(user, cancellationToken);

        return new RegisterUserResponse(user.Id, user.FullName, user.Email, user.CreatedAtUtc);
    }

    private static string NormalizeRequired(string value, string errorMessage)
    {
        var normalizedValue = value?.Trim();

        if (string.IsNullOrWhiteSpace(normalizedValue))
        {
            throw new ValidationException(errorMessage);
        }

        return normalizedValue;
    }

    private static string NormalizeEmail(string value)
    {
        var normalizedValue = value?.Trim();

        if (string.IsNullOrWhiteSpace(normalizedValue))
        {
            throw new ValidationException("El correo electrónico es obligatorio.");
        }

        try
        {
            return new MailAddress(normalizedValue).Address.ToLowerInvariant();
        }
        catch (FormatException)
        {
            throw new ValidationException("El correo electrónico no tiene un formato válido.");
        }
    }

    private static void ValidatePassword(string password)
    {
        if (string.IsNullOrWhiteSpace(password))
        {
            throw new ValidationException("La contraseña es obligatoria.");
        }

        if (password.Trim().Length < 8)
        {
            throw new ValidationException("La contraseña debe tener al menos 8 caracteres.");
        }
    }
}
