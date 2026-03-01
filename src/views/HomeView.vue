<script setup lang="ts">
import CarrousselRow from '@/components/CarrousselRow.vue';
import HeroBanner from '@/components/HeroBanner.vue';

const categories = [
  { id: 1, title: "Category 1" },
  { id: 2, title: "Category 2" },
  { id: 3, title: "Category 3" },
  { id: 4, title: "Category 4" },
]

</script>

<template>
  <main>
    <section>
      <HeroBanner />
    </section>
    <section v-for="category in categories" :key="category.id">
      <CarrousselRow />
    </section>
    <div style="height: 100px;"></div>
  </main>
</template>

<style></style>
