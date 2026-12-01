<script setup>
defineProps({
  estudiantes: {
    type: Array,
    required: true
  },
  ordenCampo: {
    type: String,
    default: 'nombre'
  },
  ordenAsc: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['ordenar', 'seleccionar'])

function iconoOrden(campo, actual, asc) {
  if (campo !== actual) return '↕'
  return asc ? '↑' : '↓'
}
</script>

<template>
  <section class="tabla-contenedor" aria-label="Listado de estudiantes">
    <div class="tabla-header-info">
      <h2>Registro de estudiantes y asignaturas</h2>
      <p>Haz clic en una fila para ver el detalle completo o en los encabezados para ordenar.</p>
    </div>

    <div class="tabla-wrapper">
      <table class="tabla-estudiantes">
        <thead>
          <tr>
            <th>Código</th>
            <th>
              <button type="button" class="th-sort" @click="emit('ordenar', 'nombre')">
                Estudiante <span>{{ iconoOrden('nombre', ordenCampo, ordenAsc) }}</span>
              </button>
            </th>
            <th>Programa</th>
            <th>
              <button type="button" class="th-sort" @click="emit('ordenar', 'semestre')">
                Sem. <span>{{ iconoOrden('semestre', ordenCampo, ordenAsc) }}</span>
              </button>
            </th>
            <th>Asignatura</th>
            <th>
              <button type="button" class="th-sort" @click="emit('ordenar', 'promedio')">
                Promedio <span>{{ iconoOrden('promedio', ordenCampo, ordenAsc) }}</span>
              </button>
            </th>
            <th>
              <button type="button" class="th-sort" @click="emit('ordenar', 'asistencia')">
                Asistencia <span>{{ iconoOrden('asistencia', ordenCampo, ordenAsc) }}</span>
              </button>
            </th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="est in estudiantes"
            :key="est.id"
            class="fila-clickeable"
            tabindex="0"
            @click="emit('seleccionar', est)"
            @keydown.enter="emit('seleccionar', est)"
          >
            <td class="mono">{{ est.codigo }}</td>
            <td><strong>{{ est.nombre }}</strong></td>
            <td>{{ est.programa }}</td>
            <td>{{ est.semestre }}°</td>
            <td>{{ est.asignatura }}</td>
            <td>
              <span class="nota" :class="est.promedio >= 3.0 ? 'nota-ok' : 'nota-baja'">
                {{ Number(est.promedio).toFixed(1) }}
              </span>
            </td>
            <td>{{ est.asistencia }}%</td>
            <td>
              <span
                class="badge"
                :class="est.estado === 'Aprobado' ? 'badge-ok' : 'badge-riesgo'"
              >
                {{ est.estado }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
