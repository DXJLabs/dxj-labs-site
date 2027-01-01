<script setup lang="ts">
import { useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion-v";
import { SITE, STATEMENT_TEXT } from "~/content/site";

const words = STATEMENT_TEXT.split(/\s+/);
const revealRef = ref<HTMLElement | null>(null);
const litCount = ref(0);
const reduced = useReducedMotion();

/**
 * v13 statement reveal, driven by Motion's scroll progress:
 * progress = (0.85vh - top) / (0.5vh + 0.5 * height), words light up in order.
 */
const { scrollYProgress } = useScroll({
  target: revealRef,
  offset: ["start 0.85", "center 0.35"],
});
const progressWords = useTransform(scrollYProgress, (p) =>
  Math.round(Math.min(1, Math.max(0, p)) * words.length),
);

useMotionValueEvent(progressWords, "change", (n) => {
  if (!reduced.value) litCount.value = n;
});

onMounted(() => {
  litCount.value = reduced.value ? words.length : progressWords.get();
});

watch(reduced, (isReduced) => {
  litCount.value = isReduced ? words.length : progressWords.get();
});
</script>

<template>
  <section class="statement">
    <div class="statement-in wrap">
      <span class="eyebrow">{{ SITE.name }}</span>
      <p id="reveal" ref="revealRef">
        <template v-for="(word, idx) in words" :key="idx">
          <span :class="{ lit: idx < litCount }">{{ word }}</span>{{
            idx < words.length - 1 ? " " : ""
          }}
        </template>
      </p>
    </div>
    <NuxtLink class="round" to="/#products">
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path
          d="M9 3v12M4 10l5 5 5-5"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
      <span>See our products</span>
    </NuxtLink>
  </section>
</template>
