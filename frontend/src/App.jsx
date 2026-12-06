import { Link, Route, Routes } from 'react-router'
import Catalogo from './pages/Catalogo.jsx'
import Detalle from './pages/Detalle.jsx'
import NoEncontrado from './pages/NoEncontrado.jsx'

function App() {
  return (
    <>
      <header className="cabecera">
        <Link to="/" className="marca">
          TiendaSimple
        </Link>
        <nav aria-label="Principal">
          <Link to="/">Catálogo</Link>
        </nav>
      </header>

      <main className="contenido">
        {/* Enrutamiento del lado del cliente: cada ruta muestra una vista */}
        <Routes>
          <Route path="/" element={<Catalogo />} />
          <Route path="/producto/:id" element={<Detalle />} />
          <Route path="*" element={<NoEncontrado />} />
        </Routes>
      </main>

      <footer className="pie">TiendaSimple · TP1 Tecnologías Web</footer>
    </>
  )
}

export default App
