<script setup lang="ts">
import { MotionConfig } from "motion-v";

useMotionInteractions();
const route = useRoute();

// OfficeAI tabs share one page, so switching tabs does not replay the fade.
const pageKey = computed(() => (route.path.startsWith("/office-ai") ? "/office-ai" : route.path));
</script>

<template>
  <MotionConfig reduced-motion="user">
    <a class="skip-link" href="#main">Skip to content</a>
    <div class="frame">
      <SectionsSiteHeader />
      <div id="main" tabindex="-1">
        <UiPageTransition :page-key="pageKey">
          <slot />
        </UiPageTransition>
      </div>
      <SectionsSiteFooter />
    </div>
  </MotionConfig>
</template>
