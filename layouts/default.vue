<template>
  <div class="wrapper">
    <Header />
    <slot />
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: "auth",
});
</script>
