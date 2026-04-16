using UserRegistration.Api.Contracts;
using UserRegistration.Application;
using UserRegistration.Application.Abstractions;
using UserRegistration.Application.Contracts;
using UserRegistration.Application.Exceptions;
using UserRegistration.Infrastructure;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddOpenApi();
builder.Services.AddCors(options =>
{
    options.AddPolicy("frontend", policy =>
    {
        policy
            .WithOrigins("http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});
builder.Services.AddApplication();
builder.Services.AddInfrastructure();

var app = builder.Build();

app.MapOpenApi();
app.UseHttpsRedirection();
app.UseCors("frontend");

var users = app.MapGroup("/api/users").WithTags("Users");

users.MapPost(
        "/register",
        async (
            RegisterUserHttpRequest request,
            IUserRegistrationService registrationService,
            CancellationToken cancellationToken) =>
        {
            try
            {
                var result = await registrationService.RegisterAsync(
                    new RegisterUserRequest(
                        request.FirstName,
                        request.LastName,
                        request.Email,
                        request.Password),
                    cancellationToken);

                return Results.Created($"/api/users/{result.Id}", result);
            }
            catch (ValidationException exception)
            {
                return Results.Problem(
                    detail: exception.Message,
                    statusCode: StatusCodes.Status400BadRequest,
                    title: "Solicitud inválida");
            }
        })
    .WithName("RegisterUser")
    .WithSummary("Registra un nuevo usuario en el sistema.")
    .WithDescription("Crea un usuario aplicando validaciones de formato, campos obligatorios y unicidad de correo electrónico.")
    .Accepts<RegisterUserHttpRequest>("application/json")
    .Produces<RegisterUserResponse>(StatusCodes.Status201Created)
    .ProducesProblem(StatusCodes.Status400BadRequest)
    .WithOpenApi();

app.Run();
