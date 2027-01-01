<script setup lang="ts">
import {
  FOOTER_CONNECT_LINKS,
  FOOTER_PRODUCT_LINKS,
  FOOTER_STUDIO_LINKS,
  SITE,
} from "~/content/site";
</script>

<template>
  <footer>
    <div class="wrap ft-shell">
      <div class="ft-callout">
        <p>{{ SITE.footerCallout }}</p>
        <a class="ft-callout-link" :href="SITE.emailHref">
          {{ SITE.footerCalloutCta }} <span aria-hidden="true">→</span>
        </a>
      </div>

      <div class="ft-main">
        <div class="ft-brand">
          <NuxtLink class="ft-logo" to="/">
            <img src="/images/dxj-mark.svg" alt="" width="40" height="40" />
            <span>{{ SITE.name }}</span>
          </NuxtLink>
          <p>{{ SITE.footerTagline }}</p>
        </div>

        <div class="ft-grid">
          <div>
            <h4>Studio</h4>
            <ul>
              <li v-for="link in FOOTER_STUDIO_LINKS" :key="link.label">
                <NuxtLink v-if="link.to" class="ft-item" :to="link.to">
                  {{ link.label }}
                  <span v-if="link.badge" class="ft-meta">
                    <i class="ft-dot" aria-hidden="true" />
                    <span class="ft-mono">{{ link.badge }}</span>
                  </span>
                </NuxtLink>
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
                  <span v-if="link.external" class="sr-only">opens in new tab</span>
                </a>
              </li>
            </ul>
          </div>

          <div class="ft-products">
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
                  <span v-if="link.external" class="sr-only">opens in new tab</span>
                </a>
                <span v-else class="ft-item">
                  {{ link.label }}
                  <span v-if="link.badge" class="ft-mono">{{ link.badge }}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="ft-bot">
        <span>{{ SITE.copyright }}</span>
        <span class="ft-status">
          <i class="ft-dot live" aria-hidden="true" />
          {{ SITE.footerStatus }}
        </span>
      </div>
    </div>
  </footer>
</template>
