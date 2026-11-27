<script setup>
import { computed } from 'vue'
import HeroCarousel from './HeroCarousel.vue'

const props = defineProps({ destination: { type: Object, required: true } })
const slides = computed(() => [
  { image: props.destination.heroImage, alt: props.destination.heroAlt, caption: props.destination.name, source: props.destination.heroImageSource, credit: props.destination.heroImageCredit },
  ...props.destination.places.map((place) => ({ image: place.image, alt: place.alt, caption: place.name, source: place.imageSource, credit: place.imageCredit })),
])
</script>

<template>
  <section id="inicio" class="hero">
    <HeroCarousel :slides="slides" />
    <div class="hero-shade"></div>
    <div class="hero-content">
      <p class="eyebrow"><span></span> {{ destination.eyebrow }}</p>
      <p class="destination-context">{{ destination.context }}</p>
      <h1>{{ destination.title }}<br><em>{{ destination.titleAccent }}</em></h1>
      <p class="hero-copy">{{ destination.description }}</p>
      <a class="hero-button" href="#lugares">Descobrir lugares <span>↓</span></a>
    </div>
    <div class="hero-note"><span class="note-line"></span><span>{{ destination.heroNote }}</span></div>
  </section>
</template>
