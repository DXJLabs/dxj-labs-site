<script setup lang="ts">
import type { ProductCard } from "~/content/products";

defineProps<{
  product: ProductCard;
}>();

function tagClass(tone?: string): string {
  return tone && tone !== "default" ? `tag ${tone}` : "tag";
}
</script>

<template>
  <article class="cs">
    <NuxtLink v-if="product.caseStudyPath" :to="product.caseStudyPath">
      <img :src="product.image" :alt="product.imageAlt" />
      <div class="txt">
        <div class="tags">
          <span v-for="tag in product.tags" :key="tag.label" :class="tagClass(tag.tone)">
            {{ tag.label }}
          </span>
        </div>
        <h3>{{ product.cardTitle }}</h3>
        <p>{{ product.description }}</p>
        <span class="tl">Read the case study <span class="ar">→</span></span>
      </div>
    </NuxtLink>

    <div v-else class="cs-card">
      <a
        v-if="product.mediaKind === 'photo' && product.externalUrl"
        class="cs-cover"
        :href="product.externalUrl"
        target="_blank"
        rel="noopener"
        tabindex="-1"
        aria-hidden="true"
      >
        <img :src="product.image" alt="" />
      </a>

      <div
        v-else
        class="cs-panel"
        :style="product.panelBg ? { background: product.panelBg } : undefined"
      >
        <img :class="{ wide: product.panelWide }" :src="product.image" :alt="product.imageAlt" />
      </div>

      <div class="txt">
        <div class="tags">
          <span v-for="tag in product.tags" :key="tag.label" :class="tagClass(tag.tone)">
            {{ tag.label }}
          </span>
        </div>
        <h3>{{ product.cardTitle }}</h3>
        <p>{{ product.description }}</p>
        <div class="cs-actions">
          <a
            v-if="product.externalUrl"
            class="tl"
            :href="product.externalUrl"
            target="_blank"
            rel="noopener"
            :aria-label="`Visit site: ${product.name}`"
          >
            Visit site <span class="ar">↗</span>
          </a>
          <span v-if="product.pendingCaseStudy" class="cs-pending"> Case study soon </span>
        </div>
      </div>
    </div>
  </article>
</template>
