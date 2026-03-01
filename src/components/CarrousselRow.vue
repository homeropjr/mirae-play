<script setup lang="ts">
import MediaCard from './MediaCard.vue';



</script>

<template>
  <div class="ml-10 m">
    <div class="text-[#e5e5e5] font-bold text-3xl pb-4">
      Title
    </div>
    <div class="flex gap-4 overflow-x-auto overflow-y-hidden no-scrollbar">
      <MediaCard v-for="i in 20" :key="i" />
    </div>
  </div>
</template>

<style lang="css" scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}

.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.m {
  margin: 2vw 0 2vw 2vw;
}
</style>
