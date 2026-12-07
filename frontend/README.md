# TiendaSimple · Frontend (TP2 – Tecnologías Web)

SPA hecha con **React + Vite** y **React Router**. El catálogo de productos
se obtiene con `fetch` desde el backend (carpeta `../backend`). Los estilos son
CSS simple, sin librerías.

## Cómo ejecutarla

Requiere Node.js (versión LTS) y el backend corriendo en local
(ver el README de la raíz).

```bash
npm install      # descarga las dependencias (crea node_modules)
npm run dev      # servidor de desarrollo en http://localhost:5173
npm run build    # genera la carpeta dist (archivos estáticos para publicar)
npm run preview  # prueba la versión construida
npm run lint     # revisa el código
```

## Configuración

La URL del backend se define con la variable `VITE_API_URL`
(ver `.env.example`). Si no existe, se usa `http://localhost:3000`.
En Netlify se carga como variable de entorno del sitio; como Vite la
incorpora al compilar, después de cambiarla hay que volver a desplegar.

## Estructura

- `src/pages/Catalogo.jsx`: lista de productos (estados de carga y error).
- `src/pages/Detalle.jsx`: detalle de un producto.
- `src/hooks/useProductos.js`: hook que consulta la API.
- `src/data/productos.js`: función `getProductos()` con `fetch`.
- `public/_redirects`: reglas para que las rutas de la SPA funcionen en Netlify.
