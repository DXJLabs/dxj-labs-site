<script setup lang="ts">
import { motion, useReducedMotion } from "motion-v";
import { SITE } from "~/content/site";

const reduced = useReducedMotion();

const group = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.55 } },
};
const item = {
  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring" as const, bounce: 0.25, duration: 0.8 },
  },
};
const initial = computed(() => (reduced.value ? false : "hidden"));
</script>

<template>
  <section class="wrap hero">
    <div class="hero-l">
      <div class="hero-copy">
        <motion.div class="hero-intro" :initial="initial" animate="visible" :variants="group">
          <motion.span class="eyebrow hero-anim" :variants="item">{{ SITE.eyebrow }}</motion.span>
        </motion.div>
        <UiWordReveal as="h1" variant="hero"
          >We find the <span class="hl">problem</span> first. Then we build.</UiWordReveal
        >
        <motion.div class="hero-intro" :initial="initial" animate="visible" :variants="group">
          <motion.p class="lead hero-anim" :variants="item">{{ SITE.lead }}</motion.p>
          <motion.div class="hero-cta hero-anim" :variants="item">
            <NuxtLink class="btn" to="/#products">See our products</NuxtLink>
            <NuxtLink class="tl" to="/about"> About the studio <span class="ar">→</span> </NuxtLink>
          </motion.div>
        </motion.div>
      </div>
      <div class="hero-word" aria-hidden="true">{{ SITE.name }}</div>
    </div>
    <UiDxjHeroMark />
  </section>
</template>
