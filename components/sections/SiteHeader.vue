<script setup lang="ts">
import { motion, useReducedMotion } from "motion-v";
import { NAV_ITEMS, SITE } from "~/content/site";

const route = useRoute();
const menuOpen = ref(false);
const reduced = useReducedMotion();
const hoveredNav = ref<string | null>(null);
const menuRef = ref<HTMLElement | null>(null);
const openBtn = ref<HTMLButtonElement | null>(null);
const closeBtn = ref<HTMLButtonElement | null>(null);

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

function focusableInMenu(): HTMLElement[] {
  if (!menuRef.value) return [];
  return Array.from(
    menuRef.value.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
  ).filter((el) => el.getClientRects().length > 0);
}

function openMenu(): void {
  menuOpen.value = true;
}

function closeMenu(restoreFocus = true): void {
  menuOpen.value = false;
  if (restoreFocus) {
    nextTick(() => openBtn.value?.focus());
  }
}

function onMenuKeydown(event: KeyboardEvent): void {
  if (!menuOpen.value) return;
  if (event.key === "Escape") {
    event.preventDefault();
    closeMenu();
    return;
  }
  if (event.key !== "Tab") return;
  const items = focusableInMenu();
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  const current = document.activeElement;
  if (event.shiftKey && current === first) {
    event.preventDefault();
    last?.focus();
  } else if (!event.shiftKey && current === last) {
    event.preventDefault();
    first?.focus();
  }
}

watch(
  () => route.fullPath,
  () => {
    if (menuOpen.value) closeMenu(false);
  },
);

watch(menuOpen, async (open) => {
  document.body.style.overflow = open ? "hidden" : "";
  if (open) {
    await nextTick();
    closeBtn.value?.focus();
  }
});

onMounted(() => {
  window.addEventListener("keydown", onMenuKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", onMenuKeydown);
  document.body.style.overflow = "";
});
</script>

<template>
  <div>
    <div class="top">
      <header class="site-hd">
        <NuxtLink class="brand" to="/" aria-label="DXJ Labs home">
          <img src="/images/dxj-mark.svg" alt="" width="28" height="28" />
          <span>{{ SITE.name }}</span>
        </NuxtLink>

        <nav class="main nav-shell" aria-label="Main" @mouseleave="hoveredNav = null">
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
          <NuxtLink class="btn sm" to="/contact">Contact</NuxtLink>
          <button
            ref="openBtn"
            class="burger"
            type="button"
            aria-label="Open menu"
            aria-controls="mobile-menu"
            :aria-expanded="menuOpen"
            @click="openMenu"
          >
            <span />
          </button>
        </div>
      </header>
    </div>

    <div
      id="mobile-menu"
      ref="menuRef"
      class="menu"
      :class="{ open: menuOpen }"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      :aria-hidden="!menuOpen"
      :inert="!menuOpen"
    >
      <div class="mhd">
        <NuxtLink class="brand" to="/" @click="closeMenu(false)">
          <img src="/images/dxj-mark.svg" alt="" width="28" height="28" />
          <span>{{ SITE.name }}</span>
        </NuxtLink>
        <button
          ref="closeBtn"
          class="burger"
          type="button"
          aria-label="Close menu"
          style="display: grid"
          @click="closeMenu()"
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
        <NuxtLink to="/#products" @click="closeMenu(false)">Products</NuxtLink>
        <NuxtLink to="/about" @click="closeMenu(false)">About</NuxtLink>
        <NuxtLink to="/office-ai" @click="closeMenu(false)">OfficeAI</NuxtLink>
        <NuxtLink to="/contact" @click="closeMenu(false)">Contact</NuxtLink>
        <NuxtLink class="btn" to="/contact" @click="closeMenu(false)"> Contact </NuxtLink>
      </nav>
    </div>
  </div>
</template>
