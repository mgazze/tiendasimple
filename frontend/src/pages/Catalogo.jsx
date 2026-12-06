import ProductoCard from '../components/ProductoCard.jsx'
import usePagina from '../hooks/usePagina.js'
import useProductos from '../hooks/useProductos.js'

function Catalogo() {
  const encabezado = usePagina('Catálogo')
  const { productos, cargando, error, reintentar } = useProductos()

  return (
    <section>
      <h1 ref={encabezado} tabIndex={-1}>
        Catálogo de productos
      </h1>

      {cargando && (
        <p className="subtitulo" role="status">
          Cargando productos… la primera carga puede tardar hasta un minuto.
        </p>
      )}

      {error && (
        <div role="alert">
          <p>No se pudieron cargar los productos. Probá de nuevo en unos instantes.</p>
          <button type="button" className="boton" onClick={reintentar}>
            Reintentar
          </button>
        </div>
      )}

      {!cargando && !error && (
        <>
          <p className="subtitulo">{productos.length} productos disponibles</p>

          <div className="grilla">
            {/* key: identificador único y estable de cada elemento de la lista */}
            {productos.map((producto) => (
              <ProductoCard key={producto.id} producto={producto} />
            ))}
          </div>
        </>
      )}
    </section>
  )
}

export default Catalogo
