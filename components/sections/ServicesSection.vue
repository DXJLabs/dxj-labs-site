<script setup lang="ts">
import { FOCUS_AREAS } from "~/content/site";

const visuals = ["ledger", "lock", "map", "chat"] as const;
</script>

<template>
  <section id="services" class="bento-section hatch-section">
    <div class="section-head">
      <span class="eyebrow">What we build</span>
      <UiWordReveal as="h2" class="t">DeFi, privacy and on-chain products</UiWordReveal>
      <p>
        DXJ Labs builds its own products. The work spans protocols, private deal rooms, multiplayer
        games and the internal tools that look after them after launch.
      </p>
    </div>

    <div class="bento">
      <NuxtLink
        v-for="(area, index) in FOCUS_AREAS"
        :key="area.title"
        class="bento-cell"
        :to="area.to"
      >
        <UiBentoVisual :kind="visuals[index] ?? 'ledger'" />
        <h3>{{ area.title }}</h3>
        <p>{{ area.description }}</p>
      </NuxtLink>
    </div>
  </section>
</template>
