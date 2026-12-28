# FacturaE

Archivo testimonial de un proyecto puntual para Gobierno de Navarra. El proyecto original fue retirado y el cliente lo rehízo posteriormente; este repositorio conserva una instantánea histórica y no representa el sistema vigente.

## Frontend Angular

La estructura completa que estaba en `formularioFacturae-Frontal_Original.zip` queda recuperada en [`ClientApp/`](ClientApp/). El frontend conserva Angular 13 y puede ejecutarse por separado del host ASP.NET:

```bash
cd ClientApp
npm ci
npm start
```

Para generar la compilación Angular: `npm run build`. El script `npm run start:navarra` activa el proxy histórico de desarrollo definido en `ClientApp/proxy.conf.json`; puede depender de servicios externos que ya no estén disponibles.

El backend y los archivos ASP.NET que permanecen en la raíz son contexto de despliegue histórico. La configuración de `Startup.cs` apunta a `ClientApp` y `ClientApp/dist`, por lo que la estructura recuperada también conserva ese acoplamiento para una eventual ejecución hospedada.

La restauración organiza los archivos existentes; no afirma que el flujo completo compile o que las integraciones externas sigan operativas.
