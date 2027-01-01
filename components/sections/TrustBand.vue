<script setup lang="ts">
import { SHIPPING_NETWORKS } from "~/content/site";
</script>

<template>
  <section class="trust">
    <div class="wrap trust-in">
      <p>Shipping on</p>
      <div class="nets">
        <span v-for="net in SHIPPING_NETWORKS" :key="net">{{ net }}</span>
      </div>
    </div>
  </section>
</template>
