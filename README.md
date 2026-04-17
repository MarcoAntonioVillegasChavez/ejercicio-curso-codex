# Sistema de Registro de Usuarios

Base inicial con frontend en React + Tailwind y backend en .NET 9, separados por carpetas y orientados a una arquitectura mantenible.

## Estructura

- `frontend/`: interfaz de registro.
- `backend/`: API y capas de negocio.
- `docs/`: propuesta de arquitectura.

## Ejecutar frontend

```bash
cd frontend
npm install
npm run dev
```

## Ejecutar backend

```bash
cd backend/src/UserRegistration.Api
dotnet run
```

## Swagger

- UI: `http://localhost:5276/swagger`
- OpenAPI JSON: `http://localhost:5276/swagger/v1/swagger.json`

## Pruebas

```bash
dotnet test UserRegistrationSystem.sln
```

## Documentacion

- [Resumen general](./docs/overview.md)
- [Arquitectura](./docs/architecture.md)
- [API](./docs/api.md)
- [Runbook](./docs/runbook.md)
- [Pruebas](./docs/testing.md)

## Endpoints iniciales

- `POST /api/users/register`
- `POST /api/users/recover-password`
- `GET /api/users`
- `POST /api/users`
- `PUT /api/users/{id}`
- `DELETE /api/users/{id}`
- `GET /api/clients`
- `POST /api/clients`
- `PUT /api/clients/{id}`
- `DELETE /api/clients/{id}`
- `GET /api/suppliers`
- `POST /api/suppliers`
- `PUT /api/suppliers/{id}`
- `DELETE /api/suppliers/{id}`

Ejemplo:

```json
{
  "firstName": "Marco",
  "lastName": "Villegas",
  "email": "marco@example.com",
  "password": "Password123"
}
```

Ejemplo de recuperacion:

```json
{
  "email": "marco@example.com"
}
```
