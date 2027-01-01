<script setup lang="ts">
import { HOME_FAQ } from "~/content/site";

const open = ref(0);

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
        <button
          :id="`faq-q-${index}`"
          type="button"
          class="faq-q"
          :aria-expanded="open === index"
          :aria-controls="`faq-a-${index}`"
          @click="toggle(index)"
        >
          <span>{{ item.question }}</span>
          <span class="faq-icon" aria-hidden="true">{{ open === index ? "–" : "+" }}</span>
        </button>
        <div
          v-show="open === index"
          :id="`faq-a-${index}`"
          class="faq-a"
          role="region"
          :aria-labelledby="`faq-q-${index}`"
        >
          <p>{{ item.answer }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
