# TiendaSimple · TP2 Integrador

Tecnologías Web 2026 · Tecnicatura en Informática Aplicada al Diseño Multimedia y Sitios Web · UNL  
Alumno: Martín Gazze

Continuación y cierre del proyecto TiendaSimple: el catálogo de productos ahora lo sirve un backend propio, con pipeline de CI y despliegue automático.

## Enlaces

| Qué | URL |
| --- | --- |
| Frontend publicado (Netlify) | https://tiendasimple-gxvd.netlify.app |
| Endpoint del backend (Render) | https://tiendasimple-api-dz4l.onrender.com/api/productos |
| Repositorio en GitHub | https://github.com/mgazze/tiendasimple |
| Tablero Kanban (GitHub Projects) | https://github.com/users/mgazze/projects/1 |

> El backend corre en el plan gratuito de Render: si estuvo inactivo, la primera petición puede tardar hasta un minuto en responder.

## Estructura

```
.
├── backend/    API REST con Node + Express (+ Dockerfile)
├── frontend/   SPA con React + Vite + React Router
└── .github/workflows/docker-build.yml   Pipeline de GitHub Actions
```

## Backend

- Node.js + Express. Endpoint `GET /api/productos` devuelve el catálogo en JSON; `GET /health` para chequeo de estado.
- Variables de entorno: `PORT` y `ORIGEN_WEB` (origen permitido por CORS).
- Se despliega en Render a partir del `Dockerfile` de `backend/`.

Ejecutar en local:

```
cd backend
npm install
npm start
```

Docker:

```
docker build -t tiendasimple-backend ./backend
docker run -p 3000:3000 tiendasimple-backend
```

## Frontend

- La vista Catálogo (y Detalle) obtienen los productos con `fetch` desde el backend.
- Variable de entorno `VITE_API_URL` con la URL del backend (ver `frontend/.env.example`).
- Se despliega en Netlify (base `frontend`, publicación `frontend/dist`).

Ejecutar en local:

```
cd frontend
npm install
npm run dev
```

## Flujo de trabajo y despliegue

- El backend se desarrolló en la rama `feature/backend` y se integró a `main` con un merge.
- GitHub Actions construye la imagen Docker del backend en cada push a `main`.
- Render y Netlify están conectados al repositorio y redespliegan automáticamente con cada push a `main`.
