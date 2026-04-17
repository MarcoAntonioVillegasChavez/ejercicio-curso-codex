# Arquitectura propuesta

## Objetivo
Construir un sistema de registro de usuarios mantenible, seguro y escalable, evitando acoplar la UI, la API y la lógica de negocio.

## Estructura recomendada

```text
/
|-- frontend/
|   |-- src/
|   |   |-- services/
|   |   |-- App.jsx
|   |   `-- main.jsx
|   `-- ...
|-- backend/
|   |-- src/
|   |   |-- UserRegistration.Api/
|   |   |-- UserRegistration.Application/
|   |   |-- UserRegistration.Domain/
|   |   `-- UserRegistration.Infrastructure/
|   `-- tests/
|       `-- UserRegistration.Application.Tests/
`-- docs/
    `-- architecture.md
```

## Capas del backend

### Domain
- Entidades y reglas esenciales del negocio.
- Sin dependencias de frameworks.

### Application
- Casos de uso del sistema.
- Contratos, puertos e interfaces.
- Validación de reglas operativas de registro.
- Flujo de recuperacion de contrasena sin exponer existencia de cuentas.
- CRUD administrativo para usuarios, clientes y proveedores.

### Infrastructure
- Implementaciones técnicas.
- Repositorios, hashing de contraseñas, fecha del sistema y futura integración con EF Core, correo o mensajería.
- Notificador de recuperacion desacoplado para sustituir logs por correo real o proveedor transaccional.

### API
- Exposición HTTP.
- Swagger/OpenAPI.
- Manejo de errores, CORS, contratos de entrada y salida.

## Frontend
- React con Vite para iteración rápida.
- Tailwind para diseño consistente y extensible.
- `services/` como punto único de acceso HTTP para evitar lógica de red dispersa.

## Flujo principal
1. El usuario completa el formulario en React.
2. El frontend envía `POST /api/users/register`.
3. La API delega el caso de uso a `Application`.
4. `Application` valida entrada, verifica unicidad y crea la entidad.
5. `Infrastructure` persiste y resuelve dependencias técnicas.

## Flujo de recuperacion
1. El usuario solicita recuperacion con su correo.
2. El frontend envia `POST /api/users/recover-password`.
3. `Application` valida formato y responde de manera generica.
4. Si la cuenta existe, `Infrastructure` ejecuta el notificador configurado.

## Próximos pasos recomendados
- Sustituir repositorio en memoria por EF Core + SQL Server o PostgreSQL.
- Migrar hashing simple a `PasswordHasher<TUser>` o Argon2/Bcrypt.
- Incorporar JWT o Identity según el alcance.
- Agregar logging estructurado y correlation id.
- Incluir pruebas de integración para la API.
