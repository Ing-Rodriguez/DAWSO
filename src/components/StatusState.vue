<script setup>
defineProps({
  tipo: {
    type: String,
    required: true, // 'loading' | 'error' | 'empty'
    validator: (v) => ['loading', 'error', 'empty'].includes(v)
  },
  titulo: {
    type: String,
    default: ''
  },
  mensaje: {
    type: String,
    default: ''
  },
  textoAccion: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['accion'])
</script>

<template>
  <section class="estado-box" :class="`estado-${tipo}`" role="status" aria-live="polite">
    <template v-if="tipo === 'loading'">
      <div class="spinner" aria-hidden="true"></div>
      <h3>{{ titulo || 'Cargando datos académicos...' }}</h3>
      <p>{{ mensaje || 'Consultando registros desde el servicio JSON de forma asíncrona.' }}</p>
    </template>

    <template v-else-if="tipo === 'error'">
      <div class="estado-icono" aria-hidden="true">!</div>
      <h3>{{ titulo || 'No fue posible cargar la información' }}</h3>
      <p>{{ mensaje }}</p>
      <button type="button" class="btn btn-primario" @click="emit('accion')">
        {{ textoAccion || 'Reintentar carga' }}
      </button>
    </template>

    <template v-else-if="tipo === 'empty'">
      <div class="estado-icono estado-icono-neutro" aria-hidden="true">∅</div>
      <h3>{{ titulo || 'Sin resultados para mostrar' }}</h3>
      <p>{{ mensaje || 'Ningún estudiante coincide con los criterios seleccionados.' }}</p>
      <button type="button" class="btn btn-secundario" @click="emit('accion')">
        {{ textoAccion || 'Restablecer filtros' }}
      </button>
    </template>
  </section>
</template>
