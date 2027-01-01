<script setup lang="ts">
import { motion, useReducedMotion } from "motion-v";
import { Comment, Fragment, Text, cloneVNode, h, type VNode, type VNodeArrayChildren } from "vue";

type RevealNode = VNode | string;

const props = withDefaults(
  defineProps<{
    as?: "h1" | "h2";
    /** "hero": load-time blur/spring entrance with a drawn underline. "words": v13 in-view reveal. */
    variant?: "words" | "hero";
  }>(),
  { as: "h2", variant: "words" },
);

defineOptions({ inheritAttrs: false });

const attrs = useAttrs();
const slots = useSlots();
const reduced = useReducedMotion();
const isHero = computed(() => props.variant === "hero");

const groupVariants = computed(() =>
  isHero.value
    ? {
        hidden: {},
        visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
      }
    : {
        hidden: {},
        visible: { transition: { staggerChildren: 0.04 } },
      },
);

/** v13 word reveal: opacity + translateY(.55em), .28s, cubic-bezier(.22,1,.36,1), 40ms stagger. */
const wordVariants = {
  hidden: { opacity: 0, y: "0.55em" },
  visible: {
    opacity: 1,
    y: "0em",
    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/** Hero headline: blur(8px) -> 0, y 24 -> 0, opacity, spring with bounce 0.25, 60ms stagger. */
const heroWordVariants = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring" as const, bounce: 0.25, duration: 0.9 },
  },
};

const inView = { once: true, amount: 0.12, margin: "0px 0px -4% 0px" } as const;

function classOf(node: VNode): string {
  const cls = node.props?.class;
  return typeof cls === "string" ? cls : "";
}

function word(content: string | (() => VNodeArrayChildren), cls = "mw"): VNode {
  return h(
    motion.span,
    { class: cls, variants: isHero.value ? heroWordVariants : wordVariants },
    typeof content === "string" ? () => content : content,
  );
}

function splitText(text: string, out: RevealNode[]): void {
  for (const part of text.split(/(\s+)/)) {
    if (!part) continue;
    if (/^\s+$/.test(part)) out.push(part);
    else out.push(word(part));
  }
}

function walk(nodes: VNodeArrayChildren, out: RevealNode[]): void {
  for (const child of nodes) {
    if (child === null || child === undefined || typeof child === "boolean") continue;
    if (typeof child === "string" || typeof child === "number") {
      splitText(String(child), out);
      continue;
    }
    if (Array.isArray(child)) {
      walk(child, out);
      continue;
    }
    const node = child as VNode;
    if (node.type === Comment) continue;
    if (node.type === Text) {
      splitText(typeof node.children === "string" ? node.children : "", out);
      continue;
    }
    if (node.type === Fragment && Array.isArray(node.children)) {
      walk(node.children, out);
      continue;
    }
    if (classOf(node).split(/\s+/).includes("hl")) {
      if (isHero.value) {
        // Hero: the underline is drawn left to right by a child bar after the word lands.
        const bar = h(motion.i, {
          class: "hl-draw",
          "aria-hidden": "true",
          variants: {
            hidden: { scaleX: 0 },
            visible: {
              scaleX: 1,
              transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.35 },
            },
          },
        });
        out.push(word(() => [node, bar], `mw ${classOf(node)} hl-host`));
        continue;
      }
      // Keep the underlined hero word as a single reveal unit, as in v13.
      out.push(word(() => [node], `mw ${classOf(node)}`));
      continue;
    }
    if (Array.isArray(node.children)) {
      const inner: RevealNode[] = [];
      walk(node.children, inner);
      const cloned = cloneVNode(node, null, true);
      cloned.children = inner;
      out.push(cloned);
      continue;
    }
    out.push(node);
  }
}

const words = computed<RevealNode[]>(() => {
  const out: RevealNode[] = [];
  walk(slots.default?.() ?? [], out);
  return out;
});

const Words = () => words.value;

const initial = computed(() => (reduced.value ? false : "hidden"));
const animate = computed(() => (reduced.value || isHero.value ? "visible" : undefined));
const whileInView = computed(() => (reduced.value || isHero.value ? undefined : "visible"));
const headingClass = computed(() => [attrs.class, isHero.value ? "hero-headline" : undefined]);
</script>

<template>
  <motion.h1
    v-if="props.as === 'h1'"
    :class="headingClass"
    :initial="initial"
    :animate="animate"
    :while-in-view="whileInView"
    :in-view-options="inView"
    :variants="groupVariants"
  >
    <Words />
  </motion.h1>
  <motion.h2
    v-else
    :class="headingClass"
    :initial="initial"
    :animate="animate"
    :while-in-view="whileInView"
    :in-view-options="inView"
    :variants="groupVariants"
  >
    <Words />
  </motion.h2>
</template>
