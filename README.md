# Sistema de Registro de Usuarios - Frontend

Este repositorio contiene la aplicacion React/Vite del proyecto. El backend operativo se encuentra en el repo hermano:

- `C:\Users\marco.villegas.ADAUTOCOM\Documents\nuevo-proyecto-web-login\backend`

## Estructura relevante

- `frontend/`: interfaz React con login, registro, recuperacion y panel administrativo.
- `docs/`: documentacion funcional y tecnica heredada de la base original.

## Ejecutar frontend

```bash
cd frontend
npm install
npm run dev
```

## Configuracion

Crea `.env` a partir de `.env.example` si quieres cambiar la URL de la API.

Valor por defecto:

```bash
VITE_API_BASE_URL=http://localhost:5276
```

## Dependencia de backend

El frontend espera:

- API base: `http://localhost:5276`
- Login con JWT en `POST /api/users/login`
- Bearer token para CRUD de usuarios, clientes y proveedores

## Build validada

```bash
npm run build
```
