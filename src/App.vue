<script setup lang="ts">
</script>

<template>
  <header>
    <div class="flex">
      <div class="text-[25px] px-10 py-2 font-bold gradient-text tracking-wide ">MiraePlay</div>
      <div class="align-mddle">
        <ul class="flex bg-amber-100">
          <li>Home</li>
          <li>Shows</li>
          <li>Movies</li>
          <li>Lives</li>
        </ul>
        <div>
        </div>
      </div>
    </div>
  </header>

  <RouterView />
</template>

<style scoped>
.neon-magenta {
  box-shadow: 0 0 14px rgba(255, 46, 138, 0.6);
}

.neon-cyan {
  box-shadow: 0 0 14px rgba(0, 240, 255, 0.6);
}

.gradient-text {
  background: linear-gradient(90deg, #FF2E8A 0%, #00F0FF 100%);
  background-size: 100%;
  background-repeat: repeat;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block;
}

header {
  color: #ffffff;
}
</style>
