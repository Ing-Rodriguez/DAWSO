<script setup>
defineProps({
  estudiante: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['cerrar'])
</script>

<template>
  <div
    v-if="estudiante"
    class="modal-backdrop"
    role="dialog"
    aria-modal="true"
    :aria-label="`Detalle de ${estudiante.nombre}`"
    @click.self="emit('cerrar')"
  >
    <article class="modal-card">
      <header class="modal-header">
        <div>
          <span class="modal-codigo">Código {{ estudiante.codigo }}</span>
          <h3>{{ estudiante.nombre }}</h3>
        </div>
        <button
          type="button"
          class="btn-cerrar"
          aria-label="Cerrar detalle"
          @click="emit('cerrar')"
        >
          ×
        </button>
      </header>

      <div class="modal-body">
        <dl class="detalle-grid">
          <div>
            <dt>Correo institucional</dt>
            <dd>{{ estudiante.correo }}</dd>
          </div>
          <div>
            <dt>Programa académico</dt>
            <dd>{{ estudiante.programa }}</dd>
          </div>
          <div>
            <dt>Semestre actual</dt>
            <dd>Semestre {{ estudiante.semestre }}</dd>
          </div>
          <div>
            <dt>Asignatura principal</dt>
            <dd>{{ estudiante.asignatura }}</dd>
          </div>
          <div>
            <dt>Promedio acumulado</dt>
            <dd><strong>{{ Number(estudiante.promedio).toFixed(1) }} / 5.0</strong></dd>
          </div>
          <div>
            <dt>Asistencia registrada</dt>
            <dd>{{ estudiante.asistencia }}%</dd>
          </div>
          <div>
            <dt>Créditos matriculados</dt>
            <dd>{{ estudiante.creditos }} créditos</dd>
          </div>
          <div>
            <dt>Estado académico</dt>
            <dd>
              <span
                class="badge"
                :class="estudiante.estado === 'Aprobado' ? 'badge-ok' : 'badge-riesgo'"
              >
                {{ estudiante.estado }}
              </span>
            </dd>
          </div>
        </dl>
      </div>

      <footer class="modal-footer">
        <button type="button" class="btn btn-primario" @click="emit('cerrar')">
          Cerrar ficha
        </button>
      </footer>
    </article>
  </div>
</template>
