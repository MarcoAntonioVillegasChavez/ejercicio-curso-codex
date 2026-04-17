# Documentacion API

## Swagger
- URL local UI: `http://localhost:5276/swagger`
- URL OpenAPI JSON: `http://localhost:5276/swagger/v1/swagger.json`

## Convenciones
- Base path: `/api`
- Formato: `application/json`
- Errores: `application/problem+json`

## Modulo users

### Acceso
- `POST /api/users/register`
- `POST /api/users/login`
- `POST /api/users/recover-password`

### CRUD
- `GET /api/users`
- `GET /api/users/{id}`
- `POST /api/users`
- `PUT /api/users/{id}`
- `DELETE /api/users/{id}`

## Modulo clients
- `GET /api/clients`
- `GET /api/clients/{id}`
- `POST /api/clients`
- `PUT /api/clients/{id}`
- `DELETE /api/clients/{id}`

## Modulo suppliers
- `GET /api/suppliers`
- `GET /api/suppliers/{id}`
- `POST /api/suppliers`
- `PUT /api/suppliers/{id}`
- `DELETE /api/suppliers/{id}`

## Ejemplos

### Registro
```json
{
  "firstName": "Marco",
  "lastName": "Villegas",
  "email": "marco@example.com",
  "password": "Password123"
}
```

### Login
```json
{
  "email": "marco@example.com",
  "password": "Password123"
}
```

### Cliente
```json
{
  "firstName": "Ana",
  "lastName": "Lopez",
  "email": "ana@example.com",
  "phone": "5551234567"
}
```

### Proveedor
```json
{
  "companyName": "ACME",
  "contactName": "Luis Soto",
  "email": "luis@acme.com",
  "phone": "5551111111"
}
```
