# TiendaSimple (TP1 – Tecnologías Web)

SPA hecha con **React + Vite** y **React Router**. Muestra un catálogo fijo de
productos (sin backend). Los estilos son CSS simple, sin librerías.

## Cómo ejecutarla

Requiere Node.js (versión LTS).

```bash
npm install      # descarga las dependencias (crea node_modules)
npm run dev      # servidor de desarrollo en http://localhost:5173
npm run build    # genera la carpeta dist (archivos estáticos para publicar)
npm run preview  # prueba la versión construida
npm run lint     # revisa el código
```

## Cómo cumple el enunciado

| Requisito | Dónde está |
|-----------|-----------|
| Catálogo de 5 o más productos (nombre, precio, descripción) | `src/data/productos.js` (6 productos) |
| Dos vistas con enrutamiento del lado del cliente | `src/App.jsx` (rutas `/` y `/producto/:id`), `src/pages/Catalogo.jsx` y `src/pages/Detalle.jsx` |
| Componente reutilizable que recibe un producto | `src/components/ProductoCard.jsx`, usado en `Catalogo.jsx` para cada producto |
| Navegación sin recargar la página | Se usa `Link` de React Router (History API), nunca `<a href>` |

## Estructura

```
src/
├── main.jsx               punto de entrada (BrowserRouter)
├── App.jsx                cabecera, pie y tabla de rutas
├── data/productos.js      datos y funciones de acceso (getProductos, getProductoPorId)
├── components/ProductoCard.jsx
├── pages/                 Catalogo, Detalle, NoEncontrado
├── hooks/usePagina.js     título de la pestaña y foco al cambiar de vista
└── utils/formato.js       formato de precios en pesos
```

## Detalles a tener en cuenta

- El parámetro `:id` de la ruta llega como texto y se convierte con `Number()`.
- Un id inexistente (`/producto/999`) muestra un mensaje en lugar de fallar.
- Cada elemento de la lista lleva una `key` única (su id).
- Al publicar en un hosting estático hay que redirigir todas las rutas a
  `index.html`; si no, recargar `/producto/1` da error 404 (se trabaja en el TP3).
- El acceso a los datos está concentrado en `src/data/productos.js`: en el TP2
  se reemplazará por un `fetch` a la API sin tocar los componentes.
