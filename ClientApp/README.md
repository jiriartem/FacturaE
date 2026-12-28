# FacturaE Angular client

Frontend histórico en Angular 13, recuperado desde el ZIP conservado en el repositorio.

## Ejecución independiente

Usa una versión de Node.js compatible con Angular CLI 13 y npm: `npm ci`, después `npm start`. Abre la URL local que muestre Angular CLI.

`npm run build` genera `dist/`. `npm run start:navarra` arranca el proxy de desarrollo histórico a los servicios de Navarra definidos en `proxy.conf.json`. La disponibilidad de ese endpoint y de otras integraciones no está garantizada.

La aplicación puede alojarse también bajo el proyecto ASP.NET histórico; su `Startup.cs` usa `ClientApp` como raíz de la SPA y `ClientApp/dist` para los estáticos.
