import { Link } from 'react-router'
import usePagina from '../hooks/usePagina.js'

function NoEncontrado() {
  const encabezado = usePagina('Página no encontrada')

  return (
    <section>
      <h1 ref={encabezado} tabIndex={-1}>
        Página no encontrada
      </h1>
      <p>La dirección que buscás no existe.</p>
      <Link to="/" className="enlace-volver">
        ← Ir al catálogo
      </Link>
    </section>
  )
}

export default NoEncontrado
