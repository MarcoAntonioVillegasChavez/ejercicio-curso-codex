# Documentacion general

## Resumen ejecutivo
La solucion implementa una plataforma de acceso con frontend en React y backend en .NET 9 para:

- registro publico de usuarios
- inicio de sesion
- recuperacion de contrasena
- administracion CRUD de usuarios
- administracion CRUD de clientes
- administracion CRUD de proveedores

## Objetivos de ingenieria
- separar responsabilidades por capas
- mantener extensibilidad para persistencia real
- centralizar reglas de validacion
- exponer documentacion operativa y tecnica consumible

## Estructura del repositorio
```text
/
|-- frontend/
|-- backend/
|   |-- src/
|   `-- tests/
`-- docs/
```

## Documentos relacionados
- [Arquitectura](./architecture.md)
- [API](./api.md)
- [Ejecucion](./runbook.md)
- [Pruebas](./testing.md)
