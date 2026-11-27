<script setup>
defineProps({ destination: { type: Object, required: true } })
</script>

<template>
  <section class="intro-strip">
    <div class="intro-label"><span class="tiny-star">✳</span> MEU LUGAR E<br>MEUS PLANOS DE VIAGEM</div>
    <p>{{ destination.intro }}</p>
    <div class="intro-location"><span>⌖</span> {{ destination.location }}</div>
  </section>
</template>
