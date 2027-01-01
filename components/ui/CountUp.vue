<script setup lang="ts">
import { animate, useInView, useReducedMotion } from "motion-v";

const props = defineProps<{ value: string }>();

const el = ref<HTMLElement | null>(null);
const reduced = useReducedMotion();
const numeric = computed(() => /^\d+$/.test(props.value));
const display = ref(props.value);

const inView = useInView(el, { once: true, amount: 0.6 });

watch(inView, (visible) => {
  if (!visible || !numeric.value || reduced.value) return;
  const target = Number(props.value);
  animate(0, target, {
    duration: 1.1,
    ease: [0.22, 1, 0.36, 1],
    onUpdate: (v) => {
      display.value = String(Math.round(v));
    },
  });
});

onMounted(() => {
  if (numeric.value && !reduced.value && !inView.value) display.value = "0";
});
</script>

<template>
  <span ref="el" class="count-up">{{ numeric ? display : props.value }}</span>
</template>
