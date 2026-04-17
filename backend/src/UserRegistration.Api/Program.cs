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
var clients = app.MapGroup("/api/clients").WithTags("Clients");
var suppliers = app.MapGroup("/api/suppliers").WithTags("Suppliers");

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
            catch (Exception exception)
            {
                return MapException(exception);
            }
        })
    .WithName("RegisterUser")
    .Produces<RegisterUserResponse>(StatusCodes.Status201Created)
    .ProducesProblem(StatusCodes.Status400BadRequest)
    .WithOpenApi();

users.MapPost(
        "/recover-password",
        async (
            RequestPasswordRecoveryHttpRequest request,
            IPasswordRecoveryService passwordRecoveryService,
            CancellationToken cancellationToken) =>
        {
            try
            {
                var result = await passwordRecoveryService.RequestAsync(
                    new RequestPasswordRecoveryRequest(request.Email),
                    cancellationToken);

                return Results.Ok(result);
            }
            catch (Exception exception)
            {
                return MapException(exception);
            }
        })
    .WithName("RequestPasswordRecovery")
    .Produces<RequestPasswordRecoveryResponse>(StatusCodes.Status200OK)
    .ProducesProblem(StatusCodes.Status400BadRequest)
    .WithOpenApi();

users.MapPost(
        "/login",
        async (
            LoginHttpRequest request,
            IAuthenticationService authenticationService,
            CancellationToken cancellationToken) =>
        {
            try
            {
                var result = await authenticationService.LoginAsync(
                    new LoginRequest(request.Email, request.Password),
                    cancellationToken);

                return Results.Ok(result);
            }
            catch (Exception exception)
            {
                return MapException(exception);
            }
        })
    .WithName("LoginUser")
    .Produces<LoginResponse>(StatusCodes.Status200OK)
    .ProducesProblem(StatusCodes.Status400BadRequest)
    .WithOpenApi();

users.MapGet("/", async (IUserCrudService userCrudService, CancellationToken cancellationToken) =>
        Results.Ok(await userCrudService.GetAllAsync(cancellationToken)))
    .WithName("GetUsers")
    .Produces<IReadOnlyCollection<UserCrudResponse>>(StatusCodes.Status200OK)
    .WithOpenApi();

users.MapGet(
        "/{id:guid}",
        async (Guid id, IUserCrudService userCrudService, CancellationToken cancellationToken) =>
        {
            try
            {
                return Results.Ok(await userCrudService.GetByIdAsync(id, cancellationToken));
            }
            catch (Exception exception)
            {
                return MapException(exception);
            }
        })
    .WithName("GetUserById")
    .Produces<UserCrudResponse>(StatusCodes.Status200OK)
    .ProducesProblem(StatusCodes.Status404NotFound)
    .WithOpenApi();

users.MapPost(
        "/",
        async (
            CreateUserCrudHttpRequest request,
            IUserCrudService userCrudService,
            CancellationToken cancellationToken) =>
        {
            try
            {
                var result = await userCrudService.CreateAsync(
                    new CreateUserCrudRequest(request.FirstName, request.LastName, request.Email, request.Password),
                    cancellationToken);

                return Results.Created($"/api/users/{result.Id}", result);
            }
            catch (Exception exception)
            {
                return MapException(exception);
            }
        })
    .WithName("CreateUser")
    .Produces<UserCrudResponse>(StatusCodes.Status201Created)
    .ProducesProblem(StatusCodes.Status400BadRequest)
    .WithOpenApi();

users.MapPut(
        "/{id:guid}",
        async (
            Guid id,
            UpdateUserCrudHttpRequest request,
            IUserCrudService userCrudService,
            CancellationToken cancellationToken) =>
        {
            try
            {
                return Results.Ok(await userCrudService.UpdateAsync(
                    id,
                    new UpdateUserCrudRequest(request.FirstName, request.LastName, request.Email, request.Password),
                    cancellationToken));
            }
            catch (Exception exception)
            {
                return MapException(exception);
            }
        })
    .WithName("UpdateUser")
    .Produces<UserCrudResponse>(StatusCodes.Status200OK)
    .ProducesProblem(StatusCodes.Status400BadRequest)
    .ProducesProblem(StatusCodes.Status404NotFound)
    .WithOpenApi();

users.MapDelete(
        "/{id:guid}",
        async (Guid id, IUserCrudService userCrudService, CancellationToken cancellationToken) =>
        {
            try
            {
                await userCrudService.DeleteAsync(id, cancellationToken);
                return Results.NoContent();
            }
            catch (Exception exception)
            {
                return MapException(exception);
            }
        })
    .WithName("DeleteUser")
    .Produces(StatusCodes.Status204NoContent)
    .ProducesProblem(StatusCodes.Status404NotFound)
    .WithOpenApi();

clients.MapGet("/", async (IClientCrudService clientCrudService, CancellationToken cancellationToken) =>
        Results.Ok(await clientCrudService.GetAllAsync(cancellationToken)))
    .WithName("GetClients")
    .Produces<IReadOnlyCollection<ClientCrudResponse>>(StatusCodes.Status200OK)
    .WithOpenApi();

clients.MapGet(
        "/{id:guid}",
        async (Guid id, IClientCrudService clientCrudService, CancellationToken cancellationToken) =>
        {
            try
            {
                return Results.Ok(await clientCrudService.GetByIdAsync(id, cancellationToken));
            }
            catch (Exception exception)
            {
                return MapException(exception);
            }
        })
    .WithName("GetClientById")
    .Produces<ClientCrudResponse>(StatusCodes.Status200OK)
    .ProducesProblem(StatusCodes.Status404NotFound)
    .WithOpenApi();

clients.MapPost(
        "/",
        async (
            CreateClientCrudHttpRequest request,
            IClientCrudService clientCrudService,
            CancellationToken cancellationToken) =>
        {
            try
            {
                var result = await clientCrudService.CreateAsync(
                    new CreateClientCrudRequest(request.FirstName, request.LastName, request.Email, request.Phone),
                    cancellationToken);

                return Results.Created($"/api/clients/{result.Id}", result);
            }
            catch (Exception exception)
            {
                return MapException(exception);
            }
        })
    .WithName("CreateClient")
    .Produces<ClientCrudResponse>(StatusCodes.Status201Created)
    .ProducesProblem(StatusCodes.Status400BadRequest)
    .WithOpenApi();

clients.MapPut(
        "/{id:guid}",
        async (
            Guid id,
            UpdateClientCrudHttpRequest request,
            IClientCrudService clientCrudService,
            CancellationToken cancellationToken) =>
        {
            try
            {
                return Results.Ok(await clientCrudService.UpdateAsync(
                    id,
                    new UpdateClientCrudRequest(request.FirstName, request.LastName, request.Email, request.Phone),
                    cancellationToken));
            }
            catch (Exception exception)
            {
                return MapException(exception);
            }
        })
    .WithName("UpdateClient")
    .Produces<ClientCrudResponse>(StatusCodes.Status200OK)
    .ProducesProblem(StatusCodes.Status400BadRequest)
    .ProducesProblem(StatusCodes.Status404NotFound)
    .WithOpenApi();

clients.MapDelete(
        "/{id:guid}",
        async (Guid id, IClientCrudService clientCrudService, CancellationToken cancellationToken) =>
        {
            try
            {
                await clientCrudService.DeleteAsync(id, cancellationToken);
                return Results.NoContent();
            }
            catch (Exception exception)
            {
                return MapException(exception);
            }
        })
    .WithName("DeleteClient")
    .Produces(StatusCodes.Status204NoContent)
    .ProducesProblem(StatusCodes.Status404NotFound)
    .WithOpenApi();

suppliers.MapGet("/", async (ISupplierCrudService supplierCrudService, CancellationToken cancellationToken) =>
        Results.Ok(await supplierCrudService.GetAllAsync(cancellationToken)))
    .WithName("GetSuppliers")
    .Produces<IReadOnlyCollection<SupplierCrudResponse>>(StatusCodes.Status200OK)
    .WithOpenApi();

suppliers.MapGet(
        "/{id:guid}",
        async (Guid id, ISupplierCrudService supplierCrudService, CancellationToken cancellationToken) =>
        {
            try
            {
                return Results.Ok(await supplierCrudService.GetByIdAsync(id, cancellationToken));
            }
            catch (Exception exception)
            {
                return MapException(exception);
            }
        })
    .WithName("GetSupplierById")
    .Produces<SupplierCrudResponse>(StatusCodes.Status200OK)
    .ProducesProblem(StatusCodes.Status404NotFound)
    .WithOpenApi();

suppliers.MapPost(
        "/",
        async (
            CreateSupplierCrudHttpRequest request,
            ISupplierCrudService supplierCrudService,
            CancellationToken cancellationToken) =>
        {
            try
            {
                var result = await supplierCrudService.CreateAsync(
                    new CreateSupplierCrudRequest(
                        request.CompanyName,
                        request.ContactName,
                        request.Email,
                        request.Phone),
                    cancellationToken);

                return Results.Created($"/api/suppliers/{result.Id}", result);
            }
            catch (Exception exception)
            {
                return MapException(exception);
            }
        })
    .WithName("CreateSupplier")
    .Produces<SupplierCrudResponse>(StatusCodes.Status201Created)
    .ProducesProblem(StatusCodes.Status400BadRequest)
    .WithOpenApi();

suppliers.MapPut(
        "/{id:guid}",
        async (
            Guid id,
            UpdateSupplierCrudHttpRequest request,
            ISupplierCrudService supplierCrudService,
            CancellationToken cancellationToken) =>
        {
            try
            {
                return Results.Ok(await supplierCrudService.UpdateAsync(
                    id,
                    new UpdateSupplierCrudRequest(
                        request.CompanyName,
                        request.ContactName,
                        request.Email,
                        request.Phone),
                    cancellationToken));
            }
            catch (Exception exception)
            {
                return MapException(exception);
            }
        })
    .WithName("UpdateSupplier")
    .Produces<SupplierCrudResponse>(StatusCodes.Status200OK)
    .ProducesProblem(StatusCodes.Status400BadRequest)
    .ProducesProblem(StatusCodes.Status404NotFound)
    .WithOpenApi();

suppliers.MapDelete(
        "/{id:guid}",
        async (Guid id, ISupplierCrudService supplierCrudService, CancellationToken cancellationToken) =>
        {
            try
            {
                await supplierCrudService.DeleteAsync(id, cancellationToken);
                return Results.NoContent();
            }
            catch (Exception exception)
            {
                return MapException(exception);
            }
        })
    .WithName("DeleteSupplier")
    .Produces(StatusCodes.Status204NoContent)
    .ProducesProblem(StatusCodes.Status404NotFound)
    .WithOpenApi();

app.Run();

static IResult MapException(Exception exception) =>
    exception switch
    {
        ValidationException validationException => Results.Problem(
            detail: validationException.Message,
            statusCode: StatusCodes.Status400BadRequest,
            title: "Solicitud invalida"),
        NotFoundException notFoundException => Results.Problem(
            detail: notFoundException.Message,
            statusCode: StatusCodes.Status404NotFound,
            title: "Recurso no encontrado"),
        _ => Results.Problem(
            detail: "Se produjo un error no controlado.",
            statusCode: StatusCodes.Status500InternalServerError,
            title: "Error interno")
    };
