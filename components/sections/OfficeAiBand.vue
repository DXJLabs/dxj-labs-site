<script setup lang="ts">
import { OFFICE_AI_HIGHLIGHTS } from "~/content/officeAi";
</script>

<template>
  <section class="office-bento hatch-section">
    <div class="section-head">
      <span class="eyebrow">OfficeAI · In build</span>
      <UiWordReveal as="h2" class="t">After launch, OfficeAI keeps watch</UiWordReveal>
    </div>

    <div class="office-bento-grid">
      <div class="office-bento-main">
        <UiBentoVisual kind="chat" />
        <p>
          OfficeAI is our internal AI workspace, in build on Nebius Token Factory. It organizes
          investor metrics, user feedback and grant research for the studio's products, and a person
          reviews each output before it is used.
        </p>
        <div class="office-cta">
          <NuxtLink class="btn" to="/office-ai">Open OfficeAI</NuxtLink>
          <span class="status">In build · previews only, no live runs yet</span>
        </div>
      </div>
      <div class="office-bento-side">
        <div v-for="item in OFFICE_AI_HIGHLIGHTS" :key="item.title">
          <b>{{ item.title }}</b>
          <span>{{ item.description }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
