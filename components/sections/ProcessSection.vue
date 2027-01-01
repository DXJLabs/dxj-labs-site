<script setup lang="ts">
import { motion, useReducedMotion } from "motion-v";
import { PROCESS_STEPS } from "~/content/site";

const STEP_MEDIA = [
  { src: "/images/vinss.webp", alt: "Vinss private deal room" },
  { src: "/images/carel.webp", alt: "Carel protocol interface" },
  { src: "/images/growhaven.webp", alt: "Growhaven landing page" },
] as const;

const reduced = useReducedMotion();
const active = ref(0);
const progress = ref(0);
const paused = ref(false);

let frame = 0;
let started = 0;
const DURATION = 5200;

const current = computed(() => PROCESS_STEPS[active.value] ?? PROCESS_STEPS[0]);
const media = computed(() => STEP_MEDIA[active.value] ?? STEP_MEDIA[0]);

function select(index: number): void {
  active.value = index;
  progress.value = 0;
  started = performance.now();
}

function onTabKey(event: KeyboardEvent, index: number): void {
  if (
    event.key !== "ArrowRight" &&
    event.key !== "ArrowLeft" &&
    event.key !== "Home" &&
    event.key !== "End"
  ) {
    return;
  }
  event.preventDefault();
  const last = PROCESS_STEPS.length - 1;
  let next = index;
  if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
  if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
  if (event.key === "Home") next = 0;
  if (event.key === "End") next = last;
  select(next);
  const tabs = (event.currentTarget as HTMLElement).parentElement?.querySelectorAll<HTMLElement>(
    "[role='tab']",
  );
  tabs?.[next]?.focus();
}

function tick(now: number): void {
  if (!paused.value && !reduced.value) {
    const t = Math.min(1, (now - started) / DURATION);
    progress.value = t;
    if (t >= 1) {
      active.value = (active.value + 1) % PROCESS_STEPS.length;
      progress.value = 0;
      started = now;
    }
  }
  frame = requestAnimationFrame(tick);
}

onMounted(() => {
  started = performance.now();
  if (!reduced.value) frame = requestAnimationFrame(tick);
});

onBeforeUnmount(() => {
  if (frame) cancelAnimationFrame(frame);
});

watch(reduced, (isReduced) => {
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
  progress.value = isReduced ? 1 : 0;
  started = performance.now();
  if (!isReduced) frame = requestAnimationFrame(tick);
});
</script>

<template>
  <section id="process" class="stepper-section hatch-section">
    <div class="section-head">
      <span class="eyebrow">How we work</span>
      <UiWordReveal as="h2" class="t">From the problem to a product people use</UiWordReveal>
      <p>
        We look for a problem people actually have, build a working version early, and put it on a
        public test network so it can be tried and checked.
      </p>
    </div>

    <div class="stepper" @mouseenter="paused = true" @mouseleave="paused = false">
      <div class="stepper-tabs" role="tablist" aria-label="How we work">
        <button
          v-for="(step, index) in PROCESS_STEPS"
          :id="`step-tab-${index}`"
          :key="step.number"
          class="step-tab"
          :class="{ on: index === active }"
          type="button"
          role="tab"
          :aria-selected="index === active"
          :aria-expanded="index === active"
          aria-controls="process-panel"
          :tabindex="index === active ? 0 : -1"
          @click="select(index)"
          @keydown="onTabKey($event, index)"
        >
          {{ step.title }}
        </button>
      </div>

      <div class="stepper-list">
        <button
          v-for="(step, index) in PROCESS_STEPS"
          :id="`step-item-${index}`"
          :key="step.number"
          class="step-item"
          :class="{ on: index === active }"
          type="button"
          :aria-expanded="index === active"
          aria-controls="process-panel"
          @click="select(index)"
        >
          <span class="step-kicker">{{ step.number }} · {{ step.title }}</span>
          <span class="step-title">{{ step.subtitle }}</span>
          <span v-if="index === active" class="step-body">
            {{ step.description }}
          </span>
          <span v-if="index === active" class="step-bar" aria-hidden="true">
            <i :style="{ transform: `scaleX(${progress})` }" />
          </span>
        </button>
      </div>

      <div
        id="process-panel"
        class="stepper-media"
        role="region"
        :aria-labelledby="`step-item-${active}`"
      >
        <motion.img
          :key="media.src"
          :src="media.src"
          :alt="media.alt"
          :initial="reduced ? false : { opacity: 0 }"
          :animate="{ opacity: 1 }"
          :transition="{ duration: 0.28 }"
        />
        <p>{{ current?.description }}</p>
      </div>
    </div>
  </section>
</template>
