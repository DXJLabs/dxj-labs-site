<script setup lang="ts">
import { OFFICE_AI_HIGHLIGHTS } from "~/content/officeAi";
</script>

<template>
  <section class="office">
    <div class="wrap office-in">
      <div class="office-head">
        <div class="l">
          <span class="eyebrow">OfficeAI · In build</span>
          <UiWordReveal as="h2" class="t"
            >After launch, <span>OfficeAI</span> keeps watch</UiWordReveal
          >
        </div>
      </div>

      <UiStaggerGroup class="office-grid" :stagger="0.12">
        <UiStaggerItem>
          <p class="big">
            OfficeAI is our internal AI workspace, in build on Nebius Token Factory. It organizes
            investor metrics, user feedback and grant research for the studio's products, and a
            person reviews each output before it is used.
          </p>
        </UiStaggerItem>
        <UiStaggerItem class="office-list">
          <div v-for="item in OFFICE_AI_HIGHLIGHTS" :key="item.title">
            <b>{{ item.title }}</b>
            <span>{{ item.description }}</span>
          </div>
        </UiStaggerItem>
      </UiStaggerGroup>

      <div class="office-cta">
        <NuxtLink class="btn" to="/office-ai">Open OfficeAI</NuxtLink>
        <span class="status">In build · previews only, no live runs yet</span>
      </div>
    </div>
  </section>
</template>
