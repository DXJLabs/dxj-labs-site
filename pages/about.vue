<script setup lang="ts">
import { SITE, TEAM_ROLES } from "~/content/site";

usePageSeo({
  title: "About — DXJ Labs",
  description:
    "DXJ Labs (Dropxjungler Labs) is an independent product studio building DeFi, privacy and on-chain applications.",
  path: "/about",
});
</script>

<template>
  <main class="view page">
    <div class="wrap phead">
      <span class="eyebrow">About</span>
      <UiWordReveal as="h1">{{ SITE.fullName }}</UiWordReveal>
    </div>

    <div class="wrap split">
      <div class="quote">We find the <span>problem</span> first.</div>
      <div class="body">
        <p>
          DXJ Labs is an independent product studio. We start with a concrete problem — how players
          share a world, how two parties settle a deal privately, how assets move on-chain — and
          build the product around it.
        </p>
        <p>
          Our focus is DeFi, privacy and on-chain applications. Growhaven, Vinss, Carel, RWAI and
          ChainEstate are live on public test networks; AEGIS is coming soon.
        </p>
        <div class="people">
          <div v-for="member in TEAM_ROLES" :key="member.role">
            <b>{{ member.role }}</b>
            <span>{{ member.summary }}</span>
          </div>
        </div>
        <div class="links">
          <a class="tl" :href="SITE.githubOrgUrl" target="_blank" rel="noopener">
            {{ SITE.githubOrgLabel }} <span class="ar">↗</span>
          </a>
          <a class="tl" :href="SITE.githubFounderUrl" target="_blank" rel="noopener">
            {{ SITE.githubFounderLabel }} <span class="ar">↗</span>
          </a>
        </div>
      </div>
    </div>
  </main>
</template>
