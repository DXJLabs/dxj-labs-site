<script setup lang="ts">
import { SITE } from "~/content/site";
</script>

<template>
  <section class="cta">
    <div class="wrap">
      <div class="cta-panel">
        <div class="motif l">
          <img src="/images/dxj-mark.svg" alt="" width="240" height="240" />
        </div>
        <div class="motif r">
          <img src="/images/dxj-mark.svg" alt="" width="240" height="240" />
        </div>
        <div class="cta-in">
          <div>
            <UiWordReveal as="h2" variant="hero">Have a problem worth building for?</UiWordReveal>
            <p>
              Tell us what you're working on — a partnership, a product question, or feedback on
              Growhaven and Vinss.
            </p>
          </div>
          <div class="cta-btns">
            <a class="btn white" :href="SITE.emailHref"> Contact the studio </a>
            <a class="tl" :href="SITE.githubOrgUrl" target="_blank" rel="noopener">
              {{ SITE.githubOrgLabel }} <span class="ar">↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
