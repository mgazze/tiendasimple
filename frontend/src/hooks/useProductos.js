import { useCallback, useEffect, useState } from 'react'
import { getProductos } from '../data/productos.js'

// Pide el listado de productos a la API y devuelve el estado de la carga:
// cargando, error o los datos. Lo usan las vistas Catálogo y Detalle.
export default function useProductos() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    let cancelado = false

    getProductos()
      .then((datos) => {
        if (!cancelado) setProductos(datos)
      })
      .catch((e) => {
        if (!cancelado) setError(e)
      })
      .finally(() => {
        if (!cancelado) setCargando(false)
      })

    // Si el componente se desmonta antes de que llegue la respuesta, se ignora.
    return () => {
      cancelado = true
    }
  }, [intento])

  // El estado de carga se reinicia desde el evento (el clic), no desde el efecto.
  const reintentar = useCallback(() => {
    setCargando(true)
    setError(null)
    setIntento((n) => n + 1)
  }, [])

  return { productos, cargando, error, reintentar }
}
