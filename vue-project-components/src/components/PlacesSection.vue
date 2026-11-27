<script setup>
import { computed, ref, watch } from 'vue'
import CategoryFilters from './CategoryFilters.vue'
import PlaceCard from './PlaceCard.vue'

const props = defineProps({ destination: { type: Object, required: true } })
const activeCategory = ref('Todos')
const categories = computed(() => ['Todos', ...new Set(props.destination.places.map((place) => place.category))])
const visiblePlaces = computed(() => activeCategory.value === 'Todos'
  ? props.destination.places
  : props.destination.places.filter((place) => place.category === activeCategory.value))

watch(() => props.destination.id, () => { activeCategory.value = 'Todos' })
</script>

<template>
  <section id="lugares" class="places-section">
    <div class="section-heading">
      <div><p class="section-kicker">{{ destination.sectionKicker }}</p><h2>{{ destination.placesTitle }}</h2></div>
      <p class="section-description">{{ destination.placesIntro }}</p>
    </div>
    <CategoryFilters :categories="categories" :active-category="activeCategory" :count="destination.places.length" @change="activeCategory = $event" />
    <div class="places-grid">
      <PlaceCard v-for="(place, index) in visiblePlaces" :key="place.name" :place="place" :index="index" />
    </div>
  </section>
</template>
