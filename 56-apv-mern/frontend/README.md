# APV · Gestión veterinaria

## Vista local

Con Node 22.12 o posterior, inicia primero el backend APV en el puerto 4000. En esta carpeta ejecuta en PowerShell:

```powershell
npm.cmd ci
Copy-Item .env.example .env.local
npm.cmd run dev -- --host localhost --port 5173 --strictPort
```

Abre http://localhost:5173. Con el entorno Docker del backend, los mensajes de confirmación y recuperación aparecen en http://localhost:8025. Puedes usar una dirección inventada de example.test.

## Verificación

```powershell
npm.cmd run lint
npm.cmd run build
```

En Netlify configura `VITE_REACT_APP_BACKEND_URL` con la URL HTTPS del backend, incluido el sufijo `/api`. La fotografía de consulta se sirve localmente en WebP.
