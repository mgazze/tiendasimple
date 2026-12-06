import { useEffect, useRef } from 'react'

// Al cambiar de vista en una SPA el navegador no avisa a los lectores de
// pantalla (Unidad 2). Este hook actualiza el título de la pestaña y mueve el
// foco al encabezado principal de la nueva vista.
export default function usePagina(titulo) {
  const encabezado = useRef(null)

  useEffect(() => {
    document.title = `${titulo} · TiendaSimple`
    encabezado.current?.focus()
  }, [titulo])

  return encabezado
}
