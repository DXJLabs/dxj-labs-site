<script setup lang="ts">
import { motion, useReducedMotion } from "motion-v";
import { PRODUCTS } from "~/content/products";

const reduced = useReducedMotion();

const grid = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};
const card = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, bounce: 0.2, duration: 0.8 },
  },
};
const inView = { once: true, amount: 0.15, margin: "0px 0px -6% 0px" } as const;
</script>

<template>
  <section id="products" class="cases">
    <div class="wrap cases-head">
      <UiWordReveal as="h2" class="t">Our products</UiWordReveal>
      <p class="cases-sub">Five products are on public test networks. AEGIS is coming soon.</p>
    </div>

    <motion.div
      class="wrap product-grid"
      :initial="reduced ? false : 'hidden'"
      :while-in-view="reduced ? undefined : 'visible'"
      :animate="reduced ? 'visible' : undefined"
      :in-view-options="inView"
      :variants="grid"
    >
      <motion.div
        v-for="product in PRODUCTS"
        :key="product.slug"
        class="cs-reveal"
        :variants="card"
      >
        <UiProductCard :product="product" />
      </motion.div>
    </motion.div>
  </section>
</template>
