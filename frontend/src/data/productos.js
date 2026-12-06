// Acceso a los datos del catálogo. En el TP1 los productos estaban escritos
// en este archivo; ahora viven en el backend y se piden con fetch.
// La dirección de la API no va fija en el código: se lee de la variable de
// entorno VITE_API_URL (en Netlify/Vercel se configura al publicar).
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

// Se guarda el listado ya recibido para no volver a pedirlo al navegar
// entre el catálogo y el detalle. Solo se guarda si la respuesta fue correcta.
let cache = null

export async function getProductos() {
  if (cache) return cache

  const respuesta = await fetch(`${API_URL}/api/productos`)
  // fetch no lanza error ante un 404 o un 500: hay que revisar respuesta.ok.
  if (!respuesta.ok) {
    throw new Error(`El servidor respondió con el código ${respuesta.status}`)
  }
  cache = await respuesta.json()
  return cache
}
