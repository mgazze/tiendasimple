const express = require('express');
const cors = require('cors');
const productos = require('./productos');

const PORT = process.env.PORT || 3000;
const ORIGEN_WEB = process.env.ORIGEN_WEB || 'http://localhost:5173';

const app = express();
app.use(cors({ origin: ORIGEN_WEB }));

// Único endpoint de datos: devuelve el listado de productos en JSON.
app.get('/api/productos', (req, res) => {
  res.json(productos);
});

// Ruta de salud: Render la usa para saber si el servicio está funcionando.
app.get('/health', (req, res) => {
  res.json({ estado: 'ok', servicio: 'tiendasimple-api' });
});

// El middleware de ruta inexistente y el de errores van al final.
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`API escuchando en http://localhost:${PORT}`));
}

module.exports = app;
