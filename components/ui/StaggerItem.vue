<script setup lang="ts">
import { motion } from "motion-v";
import type { ComputedRef } from "vue";

const fallback = computed(() => ({
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}));
const item = inject<ComputedRef<typeof fallback.value>>("staggerItem", fallback);
</script>

<template>
  <motion.div class="stagger-item" :variants="item">
    <slot />
  </motion.div>
</template>
