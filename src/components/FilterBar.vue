<script setup>
defineProps({
  busqueda: { type: String, required: true },
  programa: { type: String, required: true },
  semestre: { type: String, required: true },
  estado: { type: String, required: true },
  programas: { type: Array, required: true },
  semestres: { type: Array, required: true },
  cargando: { type: Boolean, default: false }
})

const emit = defineEmits([
  'update:busqueda',
  'update:programa',
  'update:semestre',
  'update:estado',
  'limpiar',
  'recargar',
  'simular-error'
])
</script>

<template>
  <section class="filtros-panel" aria-label="Filtros y acciones del dashboard">
    <div class="campo campo-busqueda">
      <label for="busqueda">Buscar estudiante, código o asignatura</label>
      <input
        id="busqueda"
        type="search"
        :value="busqueda"
        placeholder="Ej. Laura, 20231045, Sistemas..."
        @input="emit('update:busqueda', $event.target.value)"
      />
    </div>

    <div class="campo">
      <label for="programa">Programa académico</label>
      <select
        id="programa"
        :value="programa"
        @change="emit('update:programa', $event.target.value)"
      >
        <option value="">Todos los programas</option>
        <option v-for="prog in programas" :key="prog" :value="prog">
          {{ prog }}
        </option>
      </select>
    </div>

    <div class="campo">
      <label for="semestre">Semestre</label>
      <select
        id="semestre"
        :value="semestre"
        @change="emit('update:semestre', $event.target.value)"
      >
        <option value="">Todos los semestres</option>
        <option v-for="sem in semestres" :key="sem" :value="String(sem)">
          Semestre {{ sem }}
        </option>
      </select>
    </div>

    <div class="campo">
      <label for="estado">Estado académico</label>
      <select
        id="estado"
        :value="estado"
        @change="emit('update:estado', $event.target.value)"
      >
        <option value="">Todos los estados</option>
        <option value="Aprobado">Aprobado</option>
        <option value="En riesgo">En riesgo</option>
      </select>
    </div>

    <div class="acciones-filtro">
      <button
        type="button"
        class="btn btn-secundario"
        :disabled="cargando"
        @click="emit('limpiar')"
      >
        Limpiar filtros
      </button>
      <button
        type="button"
        class="btn btn-primario"
        :disabled="cargando"
        @click="emit('recargar')"
      >
        Recargar datos
      </button>
      <button
        type="button"
        class="btn btn-peligro-outline"
        :disabled="cargando"
        title="Prueba el manejo de errores asíncronos"
        @click="emit('simular-error')"
      >
        Simular error
      </button>
    </div>
  </section>
</template>
