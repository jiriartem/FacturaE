# FacturaE Angular client

Frontend histórico en Angular 13, recuperado desde el ZIP conservado en el repositorio.

## Ejecución independiente

Usa una versión de Node.js compatible con Angular CLI 13 y npm. Ejecuta `npm ci` y después `npm run start:standalone`. Abre la URL local que muestre Angular CLI.

`npm run build` genera `dist/`. `npm start` conserva el arranque con proxy de desarrollo histórico a los servicios de Navarra, usado también por la integración ASP.NET. `npm run start:navarra` es un alias explícito del mismo comando. La disponibilidad del endpoint y de otras integraciones no está garantizada.

La aplicación puede alojarse también bajo el proyecto ASP.NET histórico; su `Startup.cs` usa `ClientApp` como raíz de la SPA y `ClientApp/dist` para los estáticos.
