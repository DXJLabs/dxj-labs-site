<script setup lang="ts">
import { motion, useReducedMotion } from "motion-v";

const props = defineProps<{ pageKey: string }>();
const reduced = useReducedMotion();

/** Subtle route fade: opacity only, 160ms, skipped on first load and under reduced motion. */
const hydrated = ref(false);
onMounted(() => {
  hydrated.value = true;
});

const initial = computed(() => (hydrated.value && !reduced.value ? { opacity: 0 } : false));
</script>

<template>
  <motion.div
    :key="props.pageKey"
    class="page-transition"
    :initial="initial"
    :animate="{ opacity: 1 }"
    :transition="{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }"
  >
    <slot />
  </motion.div>
</template>
