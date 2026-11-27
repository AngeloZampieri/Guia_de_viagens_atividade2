<script setup>
defineProps({ destinations: { type: Object, required: true }, activeDestination: { type: String, required: true } })
defineEmits(['select'])
</script>

<template>
  <header class="topbar">
    <a class="brand" href="#inicio" @click.prevent="$emit('select', 'irani')">
      <span>Minhas cidades<small>GUIA DE VIAGEM</small></span>
    </a>
    <nav class="main-nav" aria-label="Destinos">
      <button v-for="item in Object.values(destinations)" :key="item.id"
        :class="['nav-link', { selected: activeDestination === item.id }]"
        :aria-current="activeDestination === item.id ? 'page' : undefined"
        @click="$emit('select', item.id)">{{ item.shortName }}</button>
    </nav>
    <a class="top-cta" href="#lugares">Explorar <span>↗</span></a>
  </header>
</template>
