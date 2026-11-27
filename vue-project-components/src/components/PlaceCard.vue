<script setup>
defineProps({ place: { type: Object, required: true }, index: { type: Number, default: 0 } })
</script>

<template>
  <article class="place-card" :class="{ 'featured-card': index === 0 }">
    <div class="card-image-wrap">
      <img :src="place.image" :alt="place.alt" loading="lazy">
      <span class="card-number">0{{ index + 1 }}</span>
      <span class="card-category">{{ place.category }}</span>
    </div>
    <div class="card-body">
      <div class="card-meta"><span>⌖ {{ place.area }}</span><span v-if="place.note">{{ place.note }}</span></div>
      <h3>{{ place.name }}</h3>
      <p>{{ place.description }}</p>
      <a v-if="place.link" :href="place.link" target="_blank" rel="noreferrer">Saiba mais <span>↗</span></a>
      <a v-if="place.imageSource" class="image-source" :href="place.imageSource" target="_blank" rel="noreferrer">Foto: {{ place.imageCredit }} ↗</a>
    </div>
  </article>
</template>
