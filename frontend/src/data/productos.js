// Datos del catálogo escritos directamente en el código (sin backend ni API).
// Todo el acceso a los datos pasa por las dos funciones de abajo: en el TP2,
// cuando exista la API, solo habrá que reemplazar su contenido por un fetch.

const productos = [
  {
    id: 1,
    nombre: 'Auriculares inalámbricos',
    precio: 38500,
    descripcion: 'Bluetooth con cancelación de ruido.',
    descripcionCompleta:
      'Auriculares inalámbricos con cancelación activa de ruido, hasta 30 horas de batería y micrófono integrado para llamadas. Incluyen estuche rígido y cable de carga USB-C.',
    categoria: 'Audio',
    stock: 14,
    emoji: '🎧',
  },
  {
    id: 2,
    nombre: 'Teclado mecánico',
    precio: 52900,
    descripcion: 'Formato compacto con switches rojos.',
    descripcionCompleta:
      'Teclado mecánico de 75 % con switches lineales rojos, retroiluminación blanca y cable desmontable. Ideal para escribir y programar durante muchas horas.',
    categoria: 'Periféricos',
    stock: 8,
    emoji: '⌨️',
  },
  {
    id: 3,
    nombre: 'Mouse ergonómico',
    precio: 21700,
    descripcion: 'Diseño vertical que cuida la muñeca.',
    descripcionCompleta:
      'Mouse vertical inalámbrico con sensor óptico de 1600 DPI y seis botones programables. Su forma reduce la tensión en la muñeca en jornadas largas.',
    categoria: 'Periféricos',
    stock: 25,
    emoji: '🖱️',
  },
  {
    id: 4,
    nombre: 'Monitor 24 pulgadas',
    precio: 189000,
    descripcion: 'Full HD con panel IPS.',
    descripcionCompleta:
      'Monitor de 24 pulgadas con resolución Full HD, panel IPS de ángulos amplios, 75 Hz y entradas HDMI y DisplayPort. Base regulable en altura.',
    categoria: 'Pantallas',
    stock: 5,
    emoji: '🖥️',
  },
  {
    id: 5,
    nombre: 'Mochila para notebook',
    precio: 33200,
    descripcion: 'Resistente al agua, hasta 15,6 pulgadas.',
    descripcionCompleta:
      'Mochila con compartimiento acolchado para notebook de hasta 15,6 pulgadas, tela repelente al agua, puerto de carga USB externo y bolsillos organizadores.',
    categoria: 'Accesorios',
    stock: 18,
    emoji: '🎒',
  },
  {
    id: 6,
    nombre: 'Webcam Full HD',
    precio: 27800,
    descripcion: 'Con micrófono y enfoque automático.',
    descripcionCompleta:
      'Cámara web de 1080p a 30 cuadros por segundo con enfoque automático, micrófono doble con reducción de ruido y tapa de privacidad deslizable.',
    categoria: 'Periféricos',
    stock: 0,
    emoji: '📷',
  },
]

export function getProductos() {
  return productos
}

// Devuelve el producto con ese id, o undefined si no existe.
export function getProductoPorId(id) {
  return productos.find((producto) => producto.id === id)
}
