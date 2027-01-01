<script setup lang="ts">
import { SITE } from "~/content/site";

usePageSeo({
  title: "DXJ Labs — Independent product studio",
  description: SITE.lead,
  path: "/",
});
</script>

<template>
  <main class="view">
    <SectionsHeroSection />
    <SectionsTrustBand />
    <SectionsStatementSection />
    <SectionsProcessSection />
    <SectionsServicesSection />
    <SectionsOfficeAiBand />
    <SectionsProductsSection />
    <SectionsContactCtaSection />
  </main>
</template>
