<script setup lang="ts">
import {
  animate,
  motion,
  useReducedMotion,
  useSpring,
  type AnimationPlaybackControls,
  type Transition,
  useScroll,
  useTransform,
} from "motion-v";

type RibbonId = "top" | "right" | "bottom" | "left";

interface Ribbon {
  id: RibbonId;
  rotate: number;
  dx: number;
  dy: number;
  lightDelay: number;
  clip: string;
}

const RIBBONS: Ribbon[] = [
  { id: "top", rotate: 0, dx: 0, dy: -96, lightDelay: 1.2, clip: "url(#dxj-clip-top)" },
  { id: "right", rotate: 90, dx: 96, dy: 0, lightDelay: 2.7, clip: "url(#dxj-clip-right)" },
  { id: "bottom", rotate: 180, dx: 0, dy: 96, lightDelay: 4.2, clip: "url(#dxj-clip-bottom)" },
  { id: "left", rotate: 270, dx: -96, dy: 0, lightDelay: 5.7, clip: "url(#dxj-clip-left)" },
];

const RIBBON_PATH =
  "M 173 344 L 183 320 C 188 310, 185 296, 204 282 L 316 171 C 352 135, 397 113, 469 122 L 495 126";

/** v13 intro: 1200ms, cubic-bezier(.3,.35,.25,1). */
const INTRO: Transition = { duration: 1.2, ease: [0.3, 0.35, 0.25, 1] };

/** v13 highlight loop: 6s linear, light travels during the first quarter, hidden after. */
function lightTransition(delay: number): Transition {
  return {
    duration: 6,
    delay,
    ease: "linear",
    times: [0, 0.0001, 0.25, 0.2501, 1],
    repeat: Infinity,
  };
}

/**
 * The sapphire highlight loop (6s, linear) is driven with Motion's animate().
 * motion.path is avoided on purpose: motion-v renders SVG motion nodes with
 * transform-box: fill-box, which would move the ribbon rotation origins.
 */
const lightRefs = ref<SVGPathElement[]>([]);
function setLightRef(el: unknown, index: number): void {
  if (el instanceof SVGPathElement) lightRefs.value[index] = el;
}

const TILT_SPRING = { stiffness: 220, damping: 26, mass: 0.6 };

const reduced = useReducedMotion();
const hostRef = ref<HTMLElement | null>(null);

/**
 * Gentle scroll parallax: as the hero scrolls out, the mark moves up ~60px and rotates ~8deg.
 * Applied to a wrapper so the magnetic pull (on .hero-mark) and pointer tilt stay independent.
 */
const { scrollYProgress: heroProgress } = useScroll({
  target: hostRef,
  offset: ["start start", "end start"],
});
const parallaxYRaw = useTransform(heroProgress, [0, 1], [0, -60]);
const parallaxRotateRaw = useTransform(heroProgress, [0, 1], [0, 8]);
const parallaxY = useTransform(() => (reduced.value ? 0 : parallaxYRaw.get()));
const parallaxRotate = useTransform(() => (reduced.value ? 0 : parallaxRotateRaw.get()));

const tiltX = useSpring(0, TILT_SPRING);
const tiltY = useSpring(0, TILT_SPRING);
const shiftX = useSpring(0, TILT_SPRING);
const shiftY = useSpring(0, TILT_SPRING);

function resetTilt(): void {
  tiltX.set(0);
  tiltY.set(0);
  shiftX.set(0);
  shiftY.set(0);
}

onMounted(() => {
  const lightControls: AnimationPlaybackControls[] = [];
  const startLights = (): void => {
    lightControls.forEach((c) => c.stop());
    lightControls.length = 0;
    lightRefs.value.forEach((el, i) => {
      const ribbon = RIBBONS[i];
      if (!el || !ribbon) return;
      if (reduced.value) {
        el.style.opacity = "0";
        return;
      }
      lightControls.push(
        animate(
          el,
          { opacity: [0, 1, 1, 0, 0], strokeDashoffset: [38, 38, -100, -100, -100] },
          lightTransition(ribbon.lightDelay),
        ),
      );
    });
  };
  startLights();
  const stopReducedWatch = watch(reduced, startLights);

  const host = hostRef.value;
  if (!host) {
    onBeforeUnmount(() => {
      stopReducedWatch();
      lightControls.forEach((c) => c.stop());
    });
    return;
  }
  const mq = window.matchMedia(
    "(min-width: 1100px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  );

  const onMove = (e: PointerEvent): void => {
    if (!mq.matches || e.pointerType !== "mouse" || reduced.value) return;
    const r = host.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
    const y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
    tiltX.set(-y * 5);
    tiltY.set(x * 5);
    shiftX.set(x * 6);
    shiftY.set(y * 6);
  };

  const mark = host.querySelector<SVGElement>(".hero-mark");
  const lockDecorativeFocus = (): void => {
    if (!mark) return;
    if (mark.getAttribute("focusable") !== "false") mark.setAttribute("focusable", "false");
    if (mark.getAttribute("aria-hidden") !== "true") mark.setAttribute("aria-hidden", "true");
    if (mark.getAttribute("tabindex") !== "-1") mark.setAttribute("tabindex", "-1");
    mark.querySelectorAll("*").forEach((node) => {
      if (node.getAttribute("focusable") !== "false") node.setAttribute("focusable", "false");
      if (node.getAttribute("tabindex") !== "-1") node.setAttribute("tabindex", "-1");
    });
  };
  lockDecorativeFocus();
  const focusGuard = new MutationObserver(lockDecorativeFocus);
  if (mark) focusGuard.observe(mark, { attributes: true, subtree: true, childList: true });

  const onDecorativeFocus = (event: FocusEvent): void => {
    const target = event.target;
    if (!(target instanceof Element) || !target.closest(".hero-mark")) return;
    const focusables = Array.from(
      document.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((el) => !el.closest(".hero-mark") && el.getClientRects().length > 0);
    const afterHero = focusables.find((el) => {
      const pos = host.compareDocumentPosition(el);
      return Boolean(pos & Node.DOCUMENT_POSITION_FOLLOWING);
    });
    if (target instanceof HTMLElement || target instanceof SVGElement) target.blur();
    afterHero?.focus();
  };
  host.addEventListener("focusin", onDecorativeFocus);

  host.addEventListener("pointermove", onMove);
  host.addEventListener("pointerleave", resetTilt);
  mq.addEventListener("change", resetTilt);

  onBeforeUnmount(() => {
    stopReducedWatch();
    lightControls.forEach((c) => c.stop());
    focusGuard.disconnect();
    host.removeEventListener("focusin", onDecorativeFocus);
    host.removeEventListener("pointermove", onMove);
    host.removeEventListener("pointerleave", resetTilt);
    mq.removeEventListener("change", resetTilt);
  });
});
</script>

<template>
  <div ref="hostRef" class="hero-r">
    <motion.div class="hero-parallax" :style="{ y: parallaxY, rotate: parallaxRotate }">
      <svg
        class="hero-mark"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 660 660"
        width="660"
        height="660"
        aria-hidden="true"
        focusable="false"
        tabindex="-1"
      >
        <defs>
          <path
            id="dxj-ribbon-shape"
            d="M 183 320 C 188 310, 185 296, 204 282 L 316 171 C 352 135, 397 113, 469 122 L 401 56 C 380 36, 355 29, 329 29 C 302 29, 278 37, 256 57 L 184 124 C 153 153, 140 190, 145 231 C 148 264, 162 296, 183 320 Z"
          />
          <clipPath id="dxj-clip-top" clipPathUnits="userSpaceOnUse">
            <use href="#dxj-ribbon-shape" />
          </clipPath>
          <clipPath id="dxj-clip-right" clipPathUnits="userSpaceOnUse">
            <use href="#dxj-ribbon-shape" />
          </clipPath>
          <clipPath id="dxj-clip-bottom" clipPathUnits="userSpaceOnUse">
            <use href="#dxj-ribbon-shape" />
          </clipPath>
          <clipPath id="dxj-clip-left" clipPathUnits="userSpaceOnUse">
            <use href="#dxj-ribbon-shape" />
          </clipPath>
        </defs>
        <motion.g
          class="dxj-tilt"
          focusable="false"
          tabindex="-1"
          :style="{
            rotateX: tiltX,
            rotateY: tiltY,
            x: shiftX,
            y: shiftY,
            transformPerspective: 900,
          }"
        >
          <motion.g
            v-for="ribbon in RIBBONS"
            :key="ribbon.id"
            :class="['dxj-ribbon', `dxj-${ribbon.id}`]"
            focusable="false"
            tabindex="-1"
            :style="{ transformBox: 'view-box', transformOrigin: '330px 330px' }"
            :initial="reduced ? false : { x: ribbon.dx, y: ribbon.dy, rotate: -8 }"
            :animate="{ x: 0, y: 0, rotate: 0 }"
            :transition="INTRO"
          >
            <g :transform="`rotate(${ribbon.rotate} 330 330)`" focusable="false" tabindex="-1">
              <use href="#dxj-ribbon-shape" fill="#111827" focusable="false" tabindex="-1" />
              <g :clip-path="ribbon.clip" focusable="false" tabindex="-1">
                <path :d="RIBBON_PATH" fill="none" stroke="#2563EB" stroke-width="34" />
                <path
                  :ref="(el) => setLightRef(el, RIBBONS.indexOf(ribbon))"
                  class="dxj-light"
                  :d="RIBBON_PATH"
                  pathLength="100"
                  fill="none"
                  stroke="#BDD0FF"
                  stroke-width="34"
                  stroke-linecap="butt"
                  stroke-dasharray="38 200"
                />
              </g>
            </g>
          </motion.g>
        </motion.g>
      </svg>
    </motion.div>
  </div>
</template>
