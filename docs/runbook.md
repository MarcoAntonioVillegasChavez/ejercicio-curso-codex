# Runbook

## Requisitos
- Node.js 22+
- npm 11+
- .NET SDK 9

## Levantar backend
```bash
cd backend/src/UserRegistration.Api
dotnet run
```

## Levantar frontend
```bash
cd frontend
npm install
npm run dev
```

## Accesos locales
- Frontend: `http://localhost:5173`
- API: `http://localhost:5276`
- Swagger: `http://localhost:5276/swagger`

## Incidencias comunes

### Failed to fetch desde frontend
- verificar que la API .NET este levantada
- verificar que el frontend este corriendo con Vite
- validar que el proxy de `/api` este activo en `vite.config.js`

### Error de compilacion por dependencias
- ejecutar `dotnet restore`
- ejecutar `npm install`

### Reset de estado en memoria
- reiniciar la API para limpiar repositorios en memoria
