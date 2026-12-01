<script setup>
import { ref, computed, onMounted } from 'vue'
import { obtenerEstudiantes } from '../services/academicoService'
import KpiCard from '../components/KpiCard.vue'
import FilterBar from '../components/FilterBar.vue'
import StudentTable from '../components/StudentTable.vue'
import StudentModal from '../components/StudentModal.vue'
import StatusState from '../components/StatusState.vue'

// Estados principales de datos y asincronía
const estudiantes = ref([])
const cargando = ref(true)
const error = ref('')

// Estados reactivos de filtros y ordenamiento
const busqueda = ref('')
const programaSeleccionado = ref('')
const semestreSeleccionado = ref('')
const estadoSeleccionado = ref('')
const ordenCampo = ref('nombre')
const ordenAsc = ref(true)

// Estado para modal de detalle
const estudianteSeleccionado = ref(null)

async function cargarDatos(opciones = {}) {
  cargando.value = true
  error.value = ''
  try {
    estudiantes.value = await obtenerEstudiantes(opciones)
  } catch (err) {
    error.value = err.message || 'Ocurrió un error inesperado al obtener los datos.'
    estudiantes.value = []
  } finally {
    cargando.value = false
  }
}

// Ciclo de vida: cargar datos automáticamente al montar la vista
onMounted(() => {
  cargarDatos()
})

// Opciones dinámicas para los selectores
const programasDisponibles = computed(() =>
  [...new Set(estudiantes.value.map((e) => e.programa))].sort()
)

const semestresDisponibles = computed(() =>
  [...new Set(estudiantes.value.map((e) => e.semestre))].sort((a, b) => a - b)
)

// Filtrado y ordenamiento reactivo
const estudiantesFiltrados = computed(() => {
  const texto = busqueda.value.trim().toLowerCase()

  const lista = estudiantes.value.filter((est) => {
    const coincideTexto =
      !texto ||
      est.nombre.toLowerCase().includes(texto) ||
      String(est.codigo).toLowerCase().includes(texto) ||
      est.asignatura.toLowerCase().includes(texto) ||
      est.programa.toLowerCase().includes(texto)

    const coincidePrograma =
      !programaSeleccionado.value || est.programa === programaSeleccionado.value

    const coincideSemestre =
      !semestreSeleccionado.value || String(est.semestre) === semestreSeleccionado.value

    const coincideEstado =
      !estadoSeleccionado.value || est.estado === estadoSeleccionado.value

    return coincideTexto && coincidePrograma && coincideSemestre && coincideEstado
  })

  return [...lista].sort((a, b) => {
    const campo = ordenCampo.value
    let resultado = 0
    if (typeof a[campo] === 'string') {
      resultado = a[campo].localeCompare(b[campo], 'es')
    } else {
      resultado = Number(a[campo]) - Number(b[campo])
    }
    return ordenAsc.value ? resultado : -resultado
  })
})

// Indicadores (KPIs) calculados reactivamente sobre el conjunto filtrado
const totalMostrados = computed(() => estudiantesFiltrados.value.length)

const promedioGeneral = computed(() => {
  if (!estudiantesFiltrados.value.length) return '0.00'
  const suma = estudiantesFiltrados.value.reduce((acc, e) => acc + Number(e.promedio), 0)
  return (suma / estudiantesFiltrados.value.length).toFixed(2)
})

const asistenciaPromedio = computed(() => {
  if (!estudiantesFiltrados.value.length) return '0%'
  const suma = estudiantesFiltrados.value.reduce((acc, e) => acc + Number(e.asistencia), 0)
  return `${Math.round(suma / estudiantesFiltrados.value.length)}%`
})

const porcentajeAprobacion = computed(() => {
  if (!estudiantesFiltrados.value.length) return '0%'
  const aprobados = estudiantesFiltrados.value.filter((e) => e.estado === 'Aprobado').length
  return `${Math.round((aprobados / estudiantesFiltrados.value.length) * 100)}%`
})

const estudiantesEnRiesgo = computed(() =>
  estudiantesFiltrados.value.filter((e) => e.estado !== 'Aprobado').length
)

function limpiarFiltros() {
  busqueda.value = ''
  programaSeleccionado.value = ''
  semestreSeleccionado.value = ''
  estadoSeleccionado.value = ''
}

function cambiarOrden(campo) {
  if (ordenCampo.value === campo) {
    ordenAsc.value = !ordenAsc.value
  } else {
    ordenCampo.value = campo
    ordenAsc.value = true
  }
}
</script>

<template>
  <div class="layout">
    <header class="topbar">
      <div class="container topbar-inner">
        <div>
          <span class="topbar-badge">Desarrollo de Aplicaciones Web • Vue 3 + Vite</span>
          <h1>Dashboard Académico</h1>
          <p class="subtitulo">
            Monitoreo de rendimiento académico, asistencia y seguimiento por programa y semestre
          </p>
        </div>
      </div>
    </header>

    <main class="container dashboard-main">
      <FilterBar
        v-model:busqueda="busqueda"
        v-model:programa="programaSeleccionado"
        v-model:semestre="semestreSeleccionado"
        v-model:estado="estadoSeleccionado"
        :programas="programasDisponibles"
        :semestres="semestresDisponibles"
        :cargando="cargando"
        @limpiar="limpiarFiltros"
        @recargar="cargarDatos()"
        @simular-error="cargarDatos({ simularError: true })"
      />

      <!-- Estado 1: Cargando -->
      <StatusState
        v-if="cargando"
        tipo="loading"
        titulo="Consultando registros académicos..."
        mensaje="Obteniendo datos de estudiantes y asignaturas de forma asíncrona."
      />

      <!-- Estado 2: Error -->
      <StatusState
        v-else-if="error"
        tipo="error"
        titulo="Error al obtener los datos"
        :mensaje="error"
        texto-accion="Reintentar carga"
        @accion="cargarDatos()"
      />

      <!-- Estado 3 y 4: Datos cargados (o sin coincidencias) -->
      <template v-else>
        <section class="kpis-grid" aria-label="Indicadores académicos clave">
          <KpiCard
            titulo="Estudiantes mostrados"
            :valor="totalMostrados"
            :detalle="`de ${estudiantes.length} registros totales`"
            variante="primario"
          />
          <KpiCard
            titulo="Promedio general"
            :valor="promedioGeneral"
            :detalle="`Asistencia media: ${asistenciaPromedio}`"
            variante="neutro"
          />
          <KpiCard
            titulo="Tasa de aprobación"
            :valor="porcentajeAprobacion"
            detalle="Estudiantes en estado Aprobado"
            variante="exito"
          />
          <KpiCard
            titulo="En riesgo académico"
            :valor="estudiantesEnRiesgo"
            detalle="Promedio inferior a 3.0"
            :variante="estudiantesEnRiesgo > 0 ? 'alerta' : 'exito'"
          />
        </section>

        <!-- Estado 3: Sin datos tras filtrar -->
        <StatusState
          v-if="estudiantesFiltrados.length === 0"
          tipo="empty"
          titulo="No se encontraron estudiantes"
          mensaje="Prueba modificando el término de búsqueda o restableciendo los filtros activos."
          texto-accion="Restablecer filtros"
          @accion="limpiarFiltros"
        />

        <!-- Estado 4: Tabla con datos cargados -->
        <StudentTable
          v-else
          :estudiantes="estudiantesFiltrados"
          :orden-campo="ordenCampo"
          :orden-asc="ordenAsc"
          @ordenar="cambiarOrden"
          @seleccionar="estudianteSeleccionado = $event"
        />
      </template>
    </main>

    <footer class="footer">
      <div class="container">
        <p>Dashboard Académico — Examen Final de Desarrollo de Aplicaciones Web y Sistemas Operativos (2026)</p>
      </div>
    </footer>

    <StudentModal
      :estudiante="estudianteSeleccionado"
      @cerrar="estudianteSeleccionado = null"
    />
  </div>
</template>
