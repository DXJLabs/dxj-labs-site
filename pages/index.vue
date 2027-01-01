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
    <SectionsServicesSection />
    <SectionsProductsSection />
    <SectionsProcessSection />
    <SectionsOfficeAiBand />
    <SectionsFaqSection />
    <SectionsContactCtaSection />
  </main>
</template>
