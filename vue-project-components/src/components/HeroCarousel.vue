<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps({ slides: { type: Array, required: true } })
const currentIndex = ref(0)
let timer

const currentSlide = computed(() => props.slides[currentIndex.value] ?? props.slides[0])

function stopTimer() {
  window.clearInterval(timer)
}

function startTimer() {
  stopTimer()
  if (props.slides.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = window.setInterval(nextSlide, 7000)
}

function nextSlide() {
  currentIndex.value = (currentIndex.value + 1) % props.slides.length
}

watch(() => props.slides, () => {
  currentIndex.value = 0
  startTimer()
})

onMounted(startTimer)
onBeforeUnmount(stopTimer)
</script>

<template>
  <div class="hero-carousel" aria-label="Carrossel de fotos do destino">
    <Transition name="hero-fade">
      <div :key="currentSlide.image" class="hero-photo" role="img" :aria-label="currentSlide.alt"
        :style="{ backgroundImage: `url('${currentSlide.image}')` }"></div>
    </Transition>
    <p class="hero-caption" aria-live="polite">{{ currentSlide.caption }}
      <a v-if="currentSlide.source" :href="currentSlide.source" target="_blank" rel="noreferrer">· Foto: {{ currentSlide.credit }} ↗</a>
    </p>
    <span class="carousel-counter" aria-live="polite" aria-label="Foto atual e total de fotos">
      {{ String(currentIndex + 1).padStart(2, '0') }} / {{ String(slides.length).padStart(2, '0') }}
    </span>
  </div>
</template>
