<script setup lang="ts">
import { SHIPPING_NETWORKS } from "~/content/site";
</script>

<template>
  <section class="trust hatch-section">
    <p class="trust-label">Shipping on public networks</p>
    <div class="net-grid">
      <span v-for="net in SHIPPING_NETWORKS" :key="net">{{ net }}</span>
    </div>
  </section>
</template>
