<script setup lang="ts">
import { motion, useReducedMotion } from "motion-v";
import { NAV_ITEMS, SITE } from "~/content/site";

const route = useRoute();
const menuOpen = ref(false);
const reduced = useReducedMotion();
const hoveredNav = ref<string | null>(null);

/** Sliding pill: follows the hovered link, otherwise rests on the active route. */
const pillKey = computed<string | null>(() => hoveredNav.value ?? (activeNav.value || null));
const pillTransition = computed(() =>
  reduced.value
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 420, damping: 34, mass: 0.7 },
);

const activeNav = computed<string>(() => {
  if (route.path.startsWith("/products")) return "products";
  if (route.path === "/" && route.hash === "#products") return "products";
  if (route.path.startsWith("/about")) return "about";
  if (route.path.startsWith("/office-ai")) return "office-ai";
  return "";
});

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false;
  },
);
</script>

<template>
  <div>
    <div class="top">
      <header class="wrap">
        <div class="hd">
          <NuxtLink class="brand" to="/" aria-label="DXJ Labs home">
            <img src="/images/dxj-mark.svg" alt="" width="34" height="34" />
            <span>{{ SITE.name }}</span>
          </NuxtLink>

          <nav class="main" aria-label="Main" @mouseleave="hoveredNav = null">
            <NuxtLink
              v-for="item in NAV_ITEMS"
              :key="item.key"
              :to="item.to"
              :class="{ on: activeNav === item.key, lit: pillKey === item.key }"
              @mouseenter="hoveredNav = item.key"
              @focus="hoveredNav = item.key"
              @blur="hoveredNav = null"
            >
              <motion.span
                v-if="pillKey === item.key"
                layout-id="nav-pill"
                class="nav-pill"
                :class="{ active: hoveredNav === null }"
                :transition="pillTransition"
                aria-hidden="true"
              />
              <span class="nav-label">{{ item.label }}</span>
            </NuxtLink>
          </nav>

          <div class="hd-r">
            <NuxtLink class="btn" to="/contact">Contact</NuxtLink>
            <button
              class="burger"
              type="button"
              aria-label="Open menu"
              :aria-expanded="menuOpen"
              @click="menuOpen = true"
            >
              <span />
            </button>
          </div>
        </div>
      </header>
    </div>

    <div class="menu" :class="{ open: menuOpen }">
      <div class="mhd">
        <NuxtLink class="brand" to="/" @click="menuOpen = false">
          <img src="/images/dxj-mark.svg" alt="" width="34" height="34" />
          <span>{{ SITE.name }}</span>
        </NuxtLink>
        <button
          class="burger"
          type="button"
          aria-label="Close menu"
          style="display: grid"
          @click="menuOpen = false"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path
              d="M3 3l12 12M15 3L3 15"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            />
          </svg>
        </button>
      </div>
      <nav aria-label="Mobile">
        <NuxtLink to="/#products" @click="menuOpen = false">Products</NuxtLink>
        <NuxtLink to="/about" @click="menuOpen = false">About</NuxtLink>
        <NuxtLink to="/office-ai" @click="menuOpen = false">OfficeAI</NuxtLink>
        <NuxtLink to="/contact" @click="menuOpen = false">Contact</NuxtLink>
        <NuxtLink class="btn" to="/contact" @click="menuOpen = false"> Contact </NuxtLink>
      </nav>
    </div>
  </div>
</template>
