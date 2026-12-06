import { Link } from 'react-router'
import { formatearPrecio } from '../utils/formato.js'

// Componente reutilizable: recibe un producto por props y lo muestra como
// tarjeta. La vista Catálogo lo usa una vez por cada producto de la lista.
function ProductoCard({ producto }) {
  return (
    <article className="tarjeta">
      <div className="tarjeta-imagen" aria-hidden="true">
        {producto.emoji}
      </div>
      <h2 className="tarjeta-titulo">{producto.nombre}</h2>
      <p className="tarjeta-descripcion">{producto.descripcion}</p>
      <p className="precio">{formatearPrecio(producto.precio)}</p>
      <Link
        to={`/producto/${producto.id}`}
        className="boton"
        aria-label={`Ver detalle de ${producto.nombre}`}
      >
        Ver detalle
      </Link>
    </article>
  )
}

export default ProductoCard
