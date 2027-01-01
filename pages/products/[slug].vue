<script setup lang="ts">
import { CASE_STUDIES } from "~/content/products";

const route = useRoute();
const slug = computed(() => String(route.params.slug ?? ""));
const study = computed(() => CASE_STUDIES[slug.value]);

if (!study.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Product case study not found",
  });
}

usePageSeo({
  title: `${study.value.title} — DXJ Labs`,
  description: study.value.subtitle,
  path: `/products/${study.value.slug}`,
});

function tagClass(tone?: string): string {
  return tone && tone !== "default" ? `tag ${tone}` : "tag";
}
</script>

<template>
  <main v-if="study" class="view page">
    <div class="wrap phead">
      <NuxtLink class="back" to="/#products">← Back to products</NuxtLink>
      <div class="tags">
        <span v-for="tag in study.tags" :key="tag.label" :class="tagClass(tag.tone)">
          {{ tag.label }}
        </span>
      </div>
      <div class="cs-top">
        <div>
          <UiWordReveal as="h1">{{ study.title }}</UiWordReveal>
          <p class="sub">{{ study.subtitle }}</p>
        </div>
        <a class="tl" :href="study.url" target="_blank" rel="noopener">
          {{ study.host }} <span class="ar">↗</span>
        </a>
      </div>
    </div>

    <div class="wrap cs-img">
      <img :src="study.image" :alt="study.imageAlt" />
    </div>

    <div class="wrap narr">
      <div>
        <span class="n">01</span>
        <UiWordReveal as="h2">The problem</UiWordReveal>
        <p>{{ study.problem }}</p>
      </div>
      <div>
        <span class="n">02</span>
        <UiWordReveal as="h2">What we built</UiWordReveal>
        <p>{{ study.built }}</p>
      </div>
      <div>
        <span class="n">03</span>
        <UiWordReveal as="h2">Current status</UiWordReveal>
        <p>{{ study.status }}</p>
        <dl class="facts">
          <div v-for="fact in study.facts" :key="fact.label">
            <dt>{{ fact.label }}</dt>
            <dd>{{ fact.value }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </main>
</template>
