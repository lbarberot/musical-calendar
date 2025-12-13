<template>
  <IconifyIcon
    :icon="`solar:${icon}`"
    :inline="true"
    :style="{ fontSize: size }"
  />
</template>

<script setup>
import { Icon as IconifyIcon } from "@iconify/vue";

const props = defineProps({
  icon: { type: String, required: true },
  size: { type: [String, Number] },
});
</script>
