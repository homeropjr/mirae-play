<script setup lang="ts">
import AppLogo from './components/AppLogo.vue';
import PrimaryNav from './components/PrimaryNav.vue';
import SecondaryNav from './components/SecondaryNav.vue';

</script>

<template>
  <header>
    <div class="flex px-10 fixed w-full z-10">
      <AppLogo />
      <div class="flex items-center flex-1 justify-between ml-16">
        <PrimaryNav />
        <SecondaryNav />
      </div>
    </div>
  </header>

  <RouterView />
</template>
