import { Link, useParams } from 'react-router'
import usePagina from '../hooks/usePagina.js'
import { getProductoPorId } from '../data/productos.js'
import { formatearPrecio } from '../utils/formato.js'

function Detalle() {
  // El parámetro de la ruta siempre llega como texto: se convierte a número
  // antes de buscar, porque los id del arreglo son números.
  const { id } = useParams()
  const producto = getProductoPorId(Number(id))

  const encabezado = usePagina(producto ? producto.nombre : 'Producto no encontrado')

  // Un id inexistente (por ejemplo /producto/999) muestra un mensaje en lugar de fallar.
  if (!producto) {
    return (
      <section>
        <h1 ref={encabezado} tabIndex={-1}>
          Producto no encontrado
        </h1>
        <p>No existe ningún producto con el código «{id}».</p>
        <Link to="/" className="enlace-volver">
          ← Volver al catálogo
        </Link>
      </section>
    )
  }

  return (
    <section className="detalle">
      <Link to="/" className="enlace-volver">
        ← Volver al catálogo
      </Link>

      <div className="detalle-cuerpo">
        <div className="detalle-imagen" aria-hidden="true">
          {producto.emoji}
        </div>

        <div>
          <p className="categoria">{producto.categoria}</p>
          <h1 ref={encabezado} tabIndex={-1}>
            {producto.nombre}
          </h1>
          <p className="precio precio-grande">{formatearPrecio(producto.precio)}</p>
          <p>{producto.descripcionCompleta}</p>
          <p className={producto.stock > 0 ? 'stock' : 'stock sin-stock'}>
            {producto.stock > 0
              ? `En stock: ${producto.stock} unidades`
              : 'Sin stock por el momento'}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Detalle
