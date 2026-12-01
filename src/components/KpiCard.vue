<script setup>
defineProps({
  titulo: {
    type: String,
    required: true
  },
  valor: {
    type: [String, Number],
    required: true
  },
  detalle: {
    type: String,
    default: ''
  },
  variante: {
    type: String,
    default: 'primario', // 'primario' | 'exito' | 'alerta' | 'neutro'
    validator: (v) => ['primario', 'exito', 'alerta', 'neutro'].includes(v)
  }
})
</script>

<template>
  <article class="kpi-card" :class="`kpi-${variante}`">
    <p class="kpi-titulo">{{ titulo }}</p>
    <p class="kpi-valor">{{ valor }}</p>
    <span v-if="detalle" class="kpi-detalle">{{ detalle }}</span>
  </article>
</template>
