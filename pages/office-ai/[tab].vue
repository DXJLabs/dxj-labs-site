<script setup lang="ts">
import type { OfficeAiTabKey } from "~/content/officeAi";

const VALID_TABS: readonly OfficeAiTabKey[] = [
  "overview",
  "metrics",
  "feedback",
  "ledger",
  "console",
];

const route = useRoute();
const activeTab = computed<OfficeAiTabKey>(() => {
  const raw = String(route.params.tab ?? "overview") as OfficeAiTabKey;
  return VALID_TABS.includes(raw) ? raw : "overview";
});

usePageSeo({
  title: "OfficeAI — DXJ Labs",
  description:
    "Post-launch AI operations for DXJ Labs products: organizing on-chain metrics, user feedback and grant research.",
  path: `/office-ai/${activeTab.value}`,
});
</script>

<template>
  <SectionsOfficeAiWorkspace :active-tab="activeTab" />
</template>
