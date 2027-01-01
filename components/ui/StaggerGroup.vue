<script setup lang="ts">
import { motion, useReducedMotion } from "motion-v";
import type { ComputedRef } from "vue";

const props = withDefaults(
  defineProps<{
    stagger?: number;
    delay?: number;
    y?: number;
  }>(),
  { stagger: 0.1, delay: 0, y: 28 },
);

const reduced = useReducedMotion();

const group = computed(() => ({
  hidden: {},
  visible: { transition: { staggerChildren: props.stagger, delayChildren: props.delay } },
}));

const item = computed(() => ({
  hidden: { opacity: 0, y: props.y },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, bounce: 0.18, duration: 0.75 },
  },
}));

provide<ComputedRef<typeof item.value>>("staggerItem", item);

const inView = { once: true, amount: 0.2, margin: "0px 0px -6% 0px" } as const;
</script>

<template>
  <motion.div
    :initial="reduced ? false : 'hidden'"
    :while-in-view="reduced ? undefined : 'visible'"
    :animate="reduced ? 'visible' : undefined"
    :in-view-options="inView"
    :variants="group"
  >
    <slot />
  </motion.div>
</template>
