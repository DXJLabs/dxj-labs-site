<script setup lang="ts">
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion-v";
import { PROCESS_STEPS } from "~/content/site";

const reduced = useReducedMotion();
const stackRef = ref<HTMLElement | null>(null);
const stacking = ref(false);

const { scrollYProgress } = useScroll({
  target: stackRef,
  offset: ["start start", "end end"],
});

const count = PROCESS_STEPS.length;

/**
 * Card i scales to 0.94 and dims as the cards after it slide over.
 * Progress is split evenly across the (count - 1) hand-offs.
 */
function useCardScale(index: number): MotionValue<number> {
  return useTransform(scrollYProgress, (p) => {
    if (!stacking.value || reduced.value || index === count - 1) return 1;
    const start = index / (count - 1);
    const t = Math.min(1, Math.max(0, (p - start) / (1 - start)));
    return 1 - 0.06 * t;
  });
}

function useCardDim(index: number): MotionValue<number> {
  return useTransform(scrollYProgress, (p) => {
    if (!stacking.value || reduced.value || index === count - 1) return 0;
    const start = index / (count - 1);
    const t = Math.min(1, Math.max(0, (p - start) / (1 - start)));
    return 0.28 * t;
  });
}

const scales = PROCESS_STEPS.map((_, i) => useCardScale(i));
const dims = PROCESS_STEPS.map((_, i) => useCardDim(i));

onMounted(() => {
  const mq = window.matchMedia("(min-width: 1100px) and (prefers-reduced-motion: no-preference)");
  const update = (): void => {
    stacking.value = mq.matches;
  };
  update();
  mq.addEventListener("change", update);
  onBeforeUnmount(() => mq.removeEventListener("change", update));
});
</script>

<template>
  <section id="process" class="process">
    <div class="wrap proc-head">
      <span class="eyebrow">How we work</span>
      <div class="row">
        <UiWordReveal as="h2" class="t">From the problem to a product people use</UiWordReveal>
        <span class="bar" />
      </div>
    </div>

    <div class="wrap proc-intro">
      <p>Every product starts with the problem, not the chain.</p>
      <p>
        We look for a problem people actually have, build a working version early, and put it on a
        public test network so it can be tried and checked.
      </p>
    </div>

    <div ref="stackRef" class="wrap proc-cards" :class="{ stacking }">
      <div
        v-for="(step, index) in PROCESS_STEPS"
        :key="step.number"
        class="pcard-slot"
        :style="stacking ? { top: `${112 + index * 20}px`, zIndex: index + 1 } : undefined"
      >
        <motion.div
          class="pcard"
          :style="stacking ? { scale: scales[index], '--i': index } : { '--i': index }"
        >
          <div class="tile">{{ step.number }}</div>
          <div>
            <h3>{{ step.title }}</h3>
            <span class="sub">{{ step.subtitle }}</span>
          </div>
          <p>{{ step.description }}</p>
          <ul>
            <li v-for="bullet in step.bullets" :key="bullet">{{ bullet }}</li>
          </ul>
          <NuxtLink class="btn black" :to="step.ctaTo">
            {{ step.ctaLabel }}
          </NuxtLink>
          <motion.span
            v-if="stacking"
            class="pcard-dim"
            :style="{ opacity: dims[index] }"
            aria-hidden="true"
          />
        </motion.div>
      </div>
    </div>

    <div class="wrap" style="display: flex; justify-content: flex-end; padding-bottom: 64px">
      <NuxtLink class="tl" to="/#products"> See our products <span class="ar">→</span> </NuxtLink>
    </div>
  </section>
</template>
