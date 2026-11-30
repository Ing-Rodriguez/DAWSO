const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function obtenerEstudiantes(url = '/data/estudiantes.json') {
  await delay(800)

  const respuesta = await fetch(url)
  if (!respuesta.ok) {
    throw new Error(`Error al cargar datos (${respuesta.status})`)
  }

  const datos = await respuesta.json()
  if (!Array.isArray(datos)) {
    throw new Error('El formato del JSON no corresponde a una lista')
  }

  return datos
}