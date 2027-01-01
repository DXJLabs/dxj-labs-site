<script setup lang="ts">
import { MotionConfig } from "motion-v";

useMotionInteractions();
const route = useRoute();

// OfficeAI tabs share one page, so switching tabs does not replay the fade.
const pageKey = computed(() => (route.path.startsWith("/office-ai") ? "/office-ai" : route.path));
</script>

<template>
  <MotionConfig reduced-motion="user">
    <div class="frame">
      <SectionsSiteHeader />
      <UiPageTransition :page-key="pageKey">
        <slot />
      </UiPageTransition>
      <SectionsSiteFooter />
    </div>
  </MotionConfig>
</template>
