<script setup lang="ts">
import {
  FOOTER_CONNECT_LINKS,
  FOOTER_PRODUCT_LINKS,
  FOOTER_STUDIO_LINKS,
  SITE,
  type FooterLink,
} from "~/content/site";

function badgeClass(link: FooterLink): string {
  return link.badgeTone === "soon" ? "ft-badge soon" : "ft-badge";
}
</script>

<template>
  <footer>
    <div class="wrap ft-brand">
      <NuxtLink class="ft-logo" to="/">
        <img src="/images/dxj-mark.svg" alt="" width="48" height="48" />
        <span>{{ SITE.name }}</span>
      </NuxtLink>
      <p>{{ SITE.footerTagline }}</p>
    </div>

    <div class="wrap ft-cols">
      <div>
        <h4>Studio</h4>
        <ul>
          <li v-for="link in FOOTER_STUDIO_LINKS" :key="link.label">
            <NuxtLink v-if="link.to" class="ft-item" :to="link.to">
              {{ link.label }}
              <span v-if="link.badge" :class="badgeClass(link)">{{ link.badge }}</span>
            </NuxtLink>
          </li>
        </ul>
      </div>

      <div>
        <h4>Products</h4>
        <ul>
          <li v-for="link in FOOTER_PRODUCT_LINKS" :key="link.label">
            <a
              v-if="link.href"
              class="ft-item"
              :href="link.href"
              :target="link.external ? '_blank' : undefined"
              :rel="link.external ? 'noopener' : undefined"
            >
              {{ link.label }} <span class="ar" aria-hidden="true">↗</span>
            </a>
            <span v-else class="ft-item">
              {{ link.label }}
              <span v-if="link.badge" :class="badgeClass(link)">{{ link.badge }}</span>
            </span>
          </li>
        </ul>
      </div>

      <div>
        <h4>Connect</h4>
        <ul>
          <li v-for="link in FOOTER_CONNECT_LINKS" :key="link.label">
            <a
              v-if="link.href"
              class="ft-item"
              :href="link.href"
              :target="link.external ? '_blank' : undefined"
              :rel="link.external ? 'noopener' : undefined"
            >
              {{ link.label }}
              <span v-if="link.external" class="ar" aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="wrap">
      <div class="ft-bot">
        <span>{{ SITE.copyright }}</span>
      </div>
    </div>
  </footer>
</template>
