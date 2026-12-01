/**
 * Servicio encargado del consumo asíncrono de datos académicos desde JSON local.
 * Simula latencia de red para visibilizar el estado de carga y permite simular errores
 * controlados para pruebas y sustentación.
 */

const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function obtenerEstudiantes({ simularError = false, retardoMs = 750 } = {}) {
  await esperar(retardoMs)

  const url = simularError ? '/data/ruta-inexistente.json' : '/data/estudiantes.json'
  const respuesta = await fetch(url)

  if (!respuesta.ok) {
    throw new Error(
      `No se pudo cargar la fuente de datos (HTTP ${respuesta.status}). Verifica la conexión o el recurso JSON.`
    )
  }

  const tipoContenido = respuesta.headers.get('content-type') || ''
  if (!tipoContenido.includes('application/json')) {
    throw new Error('La respuesta recibida no corresponde a un archivo JSON válido.')
  }

  const datos = await respuesta.json()

  if (!Array.isArray(datos)) {
    throw new Error('La estructura del JSON es inválida: se esperaba un arreglo de estudiantes.')
  }

  return datos
}
