<script setup lang="ts">
import { FOCUS_AREAS } from "~/content/site";
</script>

<template>
  <section id="services" class="services">
    <div class="wrap svc-head">
      <div class="l">
        <span class="eyebrow">What we build</span>
        <UiWordReveal as="h2" class="t">DeFi, privacy and on-chain products</UiWordReveal>
      </div>
      <div class="r">
        <p>
          DXJ Labs builds its own products. The work spans protocols, private deal rooms,
          multiplayer games and the internal tools that look after them after launch.
        </p>
        <NuxtLink class="tl" to="/#products"> See our products <span class="ar">→</span> </NuxtLink>
      </div>
    </div>

    <div class="wrap svc-label">
      <h3>Focus areas</h3>
      <i />
    </div>

    <UiStaggerGroup class="rail" :stagger="0.1">
      <UiStaggerItem v-for="area in FOCUS_AREAS" :key="area.title" class="svc">
        <NuxtLink :to="area.to">
          <img class="mk" src="/images/dxj-mark.svg" alt="" width="40" height="40" />
          <h4>{{ area.title }}</h4>
          <p>{{ area.description }}</p>
          <span class="tl"> {{ area.linkLabel }} <span class="ar">→</span> </span>
        </NuxtLink>
      </UiStaggerItem>
    </UiStaggerGroup>
  </section>
</template>
