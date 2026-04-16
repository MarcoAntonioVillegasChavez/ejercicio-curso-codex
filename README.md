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

## Pruebas

```bash
dotnet test UserRegistrationSystem.sln
```

## Endpoints iniciales

- `POST /api/users/register`
- `POST /api/users/recover-password`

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
