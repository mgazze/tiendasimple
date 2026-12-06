import ProductoCard from '../components/ProductoCard.jsx'
import usePagina from '../hooks/usePagina.js'
import { getProductos } from '../data/productos.js'

function Catalogo() {
  const encabezado = usePagina('Catálogo')
  const productos = getProductos()

  return (
    <section>
      <h1 ref={encabezado} tabIndex={-1}>
        Catálogo de productos
      </h1>
      <p className="subtitulo">{productos.length} productos disponibles</p>

      <div className="grilla">
        {/* key: identificador único y estable de cada elemento de la lista */}
        {productos.map((producto) => (
          <ProductoCard key={producto.id} producto={producto} />
        ))}
      </div>
    </section>
  )
}

export default Catalogo
