<script setup lang="ts">
import AppLogo from './components/AppLogo.vue';
import PrimaryNav from './components/PrimaryNav.vue';
import SecondaryNav from './components/SecondaryNav.vue';

</script>

<template>
  <header class="fixed w-full top-0 left-0 z-50">
    <div class="relative h-12">
      <div class="absolute inset-0 bg-linear-to-b from-black/90 to-black/30"></div>
      <!-- <div class="absolute inset-0 bg-linear-to-b  from-black/70 to-gray-800/70"></div> -->

      <div class="relative flex items-center h-full px-10">
        <AppLogo />
        <div class="flex items-center flex-1 justify-between ml-16">
          <PrimaryNav />
          <SecondaryNav />
        </div>
      </div>
    </div>
  </header>

  <RouterView />
</template>
