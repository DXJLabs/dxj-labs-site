<script setup lang="ts">
import { SITE } from "~/content/site";
</script>

<template>
  <section class="cta-band">
    <div class="cta-banner">
      <div class="cta-lines" aria-hidden="true" />
      <h2>Have a problem worth solving?</h2>
      <a class="btn white" :href="SITE.emailHref">Email us</a>
    </div>
  </section>
</template>
