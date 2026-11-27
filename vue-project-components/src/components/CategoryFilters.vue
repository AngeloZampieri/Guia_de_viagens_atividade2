<script setup>
defineProps({ categories: { type: Array, required: true }, activeCategory: { type: String, required: true }, count: { type: Number, required: true } })
defineEmits(['change'])
</script>

<template>
  <div class="filters" aria-label="Filtrar lugares por categoria">
    <button v-for="category in categories" :key="category"
      :class="['filter-chip', { active: activeCategory === category }]"
      :aria-pressed="activeCategory === category"
      @click="$emit('change', category)">{{ category }}<span v-if="category === 'Todos'"> · {{ count }}</span></button>
  </div>
</template>
