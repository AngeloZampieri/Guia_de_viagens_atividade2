<script setup>
import { computed, ref } from 'vue'
import DestinationHero from './components/DestinationHero.vue'
import DestinationIntro from './components/DestinationIntro.vue'
import DestinationNav from './components/DestinationNav.vue'
import PlacesSection from './components/PlacesSection.vue'
import { destinations } from './data/destinations.js'

const activeDestination = ref('irani')
const destination = computed(() => destinations[activeDestination.value])

function selectDestination(id) {
  activeDestination.value = id
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div class="site-shell">
    <DestinationNav :destinations="destinations" :active-destination="activeDestination" @select="selectDestination" />

    <main>
      <DestinationHero :destination="destination" />
      <DestinationIntro :destination="destination" />
      <PlacesSection :destination="destination" />
    </main>

    <footer class="footer">
      <a class="brand footer-brand" href="#inicio" @click.prevent="selectDestination('irani')"><span>Minhas cidades<small>GUIA DE VIAGEM</small></span></a>
      <span>Este guia reúne a minha cidade e os lugares que ainda quero conhecer.</span>
      <a href="#inicio">Voltar ao topo ↑</a>
    </footer>
  </div>
</template>
