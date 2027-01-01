<script setup lang="ts">
import { AnimatePresence, motion, useReducedMotion } from "motion-v";
import { HOME_FAQ } from "~/content/site";

const open = ref(0);
const reduced = useReducedMotion();

function toggle(index: number): void {
  open.value = open.value === index ? -1 : index;
}
</script>

<template>
  <section id="faq" class="faq-section">
    <div class="section-head">
      <UiWordReveal as="h2" class="t">Questions</UiWordReveal>
      <p>Short answers about the studio, the products, and how to get in touch.</p>
    </div>

    <div class="faq-list">
      <div v-for="(item, index) in HOME_FAQ" :key="item.question" class="faq-item">
        <button type="button" class="faq-q" :aria-expanded="open === index" @click="toggle(index)">
          <span>{{ item.question }}</span>
          <span class="faq-icon" aria-hidden="true">{{ open === index ? "–" : "+" }}</span>
        </button>
        <AnimatePresence>
          <motion.div
            v-if="open === index"
            class="faq-a"
            :initial="reduced ? false : { height: 0, opacity: 0 }"
            :animate="{ height: 'auto', opacity: 1 }"
            :exit="reduced ? undefined : { height: 0, opacity: 0 }"
            :transition="{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }"
          >
            <p>{{ item.answer }}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  </section>
</template>
