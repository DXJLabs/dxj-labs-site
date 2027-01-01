<script setup lang="ts">
import { motion, useReducedMotion } from "motion-v";
import { SITE } from "~/content/site";

const reduced = useReducedMotion();

const group = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};
const initial = computed(() => (reduced.value ? false : "hidden"));
</script>

<template>
  <section class="hero-stage">
    <div class="hero-wash" aria-hidden="true" />
    <div class="hero-copy-center">
      <motion.div :initial="initial" animate="visible" :variants="group">
        <motion.div :variants="item">
          <NuxtLink class="announce" to="/#products">
            Five products live on public testnets
            <span aria-hidden="true">→</span>
          </NuxtLink>
        </motion.div>
        <UiWordReveal as="h1" variant="hero"
          >We find the <span class="hl">problem</span> first. Then we build.</UiWordReveal
        >
        <motion.p class="lead hero-anim" :variants="item">{{ SITE.lead }}</motion.p>
        <motion.div class="hero-cta" :variants="item">
          <NuxtLink class="btn" to="/#products">See our products</NuxtLink>
          <NuxtLink class="btn outline" to="/contact">Contact</NuxtLink>
        </motion.div>
      </motion.div>
    </div>

    <div class="hero-frame">
      <UiDxjHeroMark />
    </div>
  </section>
</template>
