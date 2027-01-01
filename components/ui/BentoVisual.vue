<script setup lang="ts">
import { motion, useReducedMotion } from "motion-v";

const props = defineProps<{
  kind: "ledger" | "lock" | "map" | "chat";
}>();

const reduced = useReducedMotion();

const ledger = [
  "Growhaven · Stellar",
  "Growhaven · Gno.land",
  "Vinss · Starknet",
  "Carel · Starknet",
  "RWAI · Mantle",
  "ChainEstate · Arbitrum",
];

const cells = Array.from({ length: 16 }, (_, i) => i);
</script>

<template>
  <div class="bento-visual" :data-kind="props.kind" aria-hidden="true">
    <div v-if="props.kind === 'ledger'" class="ledger">
      <motion.div
        class="ledger-track"
        :animate="reduced ? undefined : { y: ['0%', '-50%'] }"
        :transition="reduced ? undefined : { duration: 14, ease: 'linear', repeat: Infinity }"
      >
        <span v-for="(row, i) in [...ledger, ...ledger]" :key="`${row}-${i}`">{{ row }}</span>
      </motion.div>
    </div>

    <div v-else-if="props.kind === 'lock'" class="lock-stage">
      <motion.div
        class="lock"
        :animate="reduced ? undefined : { y: [0, -4, 0] }"
        :transition="reduced ? undefined : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }"
      >
        <svg
          width="56"
          height="56"
          viewBox="0 0 56 56"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <rect x="12" y="24" width="32" height="22" rx="6" stroke="#2563EB" stroke-width="2" />
          <path
            d="M20 24v-6a8 8 0 0 1 16 0v6"
            stroke="#111827"
            stroke-width="2"
            stroke-linecap="round"
          />
          <circle cx="28" cy="35" r="2.5" fill="#2563EB" />
        </svg>
      </motion.div>
    </div>

    <div v-else-if="props.kind === 'map'" class="map-grid">
      <motion.i
        v-for="cell in cells"
        :key="cell"
        :animate="
          reduced ? undefined : { opacity: cell % 5 === 0 ? [0.25, 1, 0.25] : [0.18, 0.45, 0.18] }
        "
        :transition="
          reduced
            ? undefined
            : { duration: 2.4, delay: cell * 0.08, repeat: Infinity, ease: 'easeInOut' }
        "
      />
    </div>

    <div v-else class="chat-stage">
      <motion.p
        class="bubble in"
        :initial="reduced ? false : { y: 8 }"
        :while-in-view="reduced ? undefined : { y: 0 }"
        :transition="{ duration: 0.35 }"
      >
        Metrics for Growhaven
      </motion.p>
      <motion.p
        class="bubble out"
        :initial="reduced ? false : { y: 8 }"
        :while-in-view="reduced ? undefined : { y: 0 }"
        :transition="{ duration: 0.35, delay: 0.15 }"
      >
        Ready for a person to review
      </motion.p>
    </div>
  </div>
</template>
