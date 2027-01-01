import { animate, type AnimationPlaybackControls } from "motion-v";

/**
 * Pointer interactions ported from the v13 mockup to Motion (motion-v):
 * - magnetic primary buttons (max 12px, active within 110px) and hero logo (max 20px),
 *   following with a short tween and springing back on leave;
 * - product-card 6° tilt with a sheen that follows the pointer;
 * - subtle cursor ring on fine pointers;
 * - press-scale (0.97) on coarse/touch pointers.
 * Only transform values are animated. Everything is set up in onMounted (SSR-safe)
 * and disabled under prefers-reduced-motion.
 */

interface MagnetItem {
  el: HTMLElement | SVGElement;
  label: HTMLElement | null;
  max: number;
  x: number;
  y: number;
  logo: boolean;
  controls: AnimationPlaybackControls[];
}

interface TiltCard {
  el: HTMLElement;
  shot: HTMLElement | null;
  sheen: HTMLElement | null;
  shine: HTMLElement | null;
  active: boolean;
  controls: AnimationPlaybackControls[];
}

const MAGNET_LABELS = new Set(["See our products", "Contact", "Contact the studio"]);
const MAGNET_RADIUS = 110;

const FOLLOW = { duration: 0.16, ease: [0.22, 1, 0.36, 1] } as const;
const SPRING_BACK = { type: "spring", stiffness: 320, damping: 16, mass: 0.8 } as const;
const TILT_BACK = { type: "spring", stiffness: 260, damping: 24, mass: 0.7 } as const;
const CURSOR_SPRING = { type: "spring", stiffness: 900, damping: 60, mass: 0.4 } as const;

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function stopAll(controls: AnimationPlaybackControls[]): void {
  controls.forEach((c) => c.stop());
  controls.length = 0;
}

export function useMotionInteractions(): void {
  const route = useRoute();

  onMounted(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const coarse = window.matchMedia("(pointer: coarse)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const magnetsEnabled = (): boolean => fine.matches && !coarse.matches && !reduced.matches;

    let magnets: MagnetItem[] = [];
    let cards: TiltCard[] = [];
    let frame = 0;
    let pointer: { x: number; y: number } | null = null;
    let lastTouch = false;
    let cursorPlaced = false;
    const pressControls = new WeakMap<Element, AnimationPlaybackControls>();

    const cursor = document.createElement("div");
    cursor.className = "dxj-cursor";
    cursor.setAttribute("aria-hidden", "true");
    cursor.innerHTML = '<i class="dxj-cursor-ring"></i><i class="dxj-cursor-dot"></i>';
    document.body.appendChild(cursor);
    const ring = cursor.querySelector<HTMLElement>(".dxj-cursor-ring");
    const dotEl = cursor.querySelector<HTMLElement>(".dxj-cursor-dot");
    const cursorControls: AnimationPlaybackControls[] = [];
    let ringShown = false;

    const moveMagnet = (m: MagnetItem, x: number, y: number, spring: boolean): void => {
      stopAll(m.controls);
      const t = spring ? SPRING_BACK : FOLLOW;
      m.controls.push(animate(m.el, { x, y }, t));
      if (m.label) m.controls.push(animate(m.label, { x: x * 0.32, y: y * 0.32 }, t));
    };

    const resetMagnet = (m: MagnetItem): void => {
      const moved = m.x !== 0 || m.y !== 0;
      m.x = 0;
      m.y = 0;
      m.el.classList.remove("mag-active");
      if (moved) moveMagnet(m, 0, 0, true);
    };

    const resetCard = (c: TiltCard): void => {
      c.active = false;
      c.el.classList.remove("mag-active");
      stopAll(c.controls);
      c.controls.push(animate(c.el, { rotateX: 0, rotateY: 0 }, TILT_BACK));
      if (c.sheen) c.controls.push(animate(c.sheen, { opacity: 0 }, FOLLOW));
    };

    const hideCursor = (): void => {
      stopAll(cursorControls);
      cursorControls.push(animate(cursor, { opacity: 0 }, FOLLOW));
    };

    const resetAll = (): void => {
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      pointer = null;
      magnets.forEach(resetMagnet);
      cards.forEach((c) => {
        if (c.active) resetCard(c);
      });
      hideCursor();
    };

    const scanDom = (): void => {
      resetAll();
      magnets = [];
      const btnEls = Array.from(document.querySelectorAll<HTMLElement>(".btn, .round")).filter(
        (el) => el.classList.contains("round") || MAGNET_LABELS.has((el.textContent ?? "").trim()),
      );
      for (const el of btnEls) {
        let label = el.querySelector<HTMLElement>(":scope > .mag-label");
        if (!label) {
          label = document.createElement(el.classList.contains("round") ? "div" : "span");
          label.className = "mag-label";
          while (el.firstChild) label.appendChild(el.firstChild);
          el.appendChild(label);
        }
        el.classList.add("magnet");
        magnets.push({ el, label, max: 12, x: 0, y: 0, logo: false, controls: [] });
      }
      const logo = document.querySelector<SVGElement>(".hero-mark");
      if (logo) {
        logo.classList.add("magnet");
        magnets.push({ el: logo, label: null, max: 20, x: 0, y: 0, logo: true, controls: [] });
      }

      cards = Array.from(document.querySelectorAll<HTMLElement>(".product-grid .cs")).map((el) => {
        let shot = el.querySelector<HTMLElement>(".mag-shot");
        if (!shot) {
          const panel = el.querySelector<HTMLElement>(".cs-panel");
          if (panel) {
            panel.classList.add("mag-shot");
            shot = panel;
          } else {
            const img = el.querySelector<HTMLImageElement>("img");
            if (img) {
              shot = document.createElement("div");
              shot.className = "mag-shot";
              img.before(shot);
              shot.appendChild(img);
            }
          }
        }
        let sheen = shot?.querySelector<HTMLElement>(".mag-sheen") ?? null;
        let shine = sheen?.querySelector<HTMLElement>("i") ?? null;
        if (shot && !sheen) {
          sheen = document.createElement("span");
          sheen.className = "mag-sheen";
          sheen.setAttribute("aria-hidden", "true");
          shine = document.createElement("i");
          sheen.appendChild(shine);
          shot.appendChild(sheen);
        }
        return { el, shot, sheen, shine, active: false, controls: [] };
      });
    };

    const update = (): void => {
      frame = 0;
      if (!pointer || !magnetsEnabled()) return;
      const { x, y } = pointer;
      const target = document.elementFromPoint(x, y);
      const menu = document.querySelector(".menu.open");
      const header = document.querySelector(".top");

      const covered = (el: Element): boolean => {
        if (!el.getClientRects().length) return true;
        if (menu && !menu.contains(el)) return true;
        if (target && header && header.contains(target) && !header.contains(el)) return true;
        return false;
      };

      // Read all geometry before writing styles.
      const magnetReads = magnets.map((m) => {
        if (covered(m.el)) return null;
        const r = m.el.getBoundingClientRect();
        if (!r.width || !r.height) return null;
        return {
          left: r.left - m.x,
          right: r.right - m.x,
          top: r.top - m.y,
          bottom: r.bottom - m.y,
          width: r.width,
          height: r.height,
        };
      });
      const cardReads = cards.map((c) => {
        if (covered(c.el)) return null;
        return {
          r: c.el.getBoundingClientRect(),
          s: c.shot ? c.shot.getBoundingClientRect() : null,
        };
      });

      magnets.forEach((m, i) => {
        const r = magnetReads[i];
        if (!r) {
          if (m.x || m.y || m.el.classList.contains("mag-active")) resetMagnet(m);
          return;
        }
        const outside = Math.hypot(
          Math.max(r.left - x, 0, x - r.right),
          Math.max(r.top - y, 0, y - r.bottom),
        );
        if (outside >= MAGNET_RADIUS) {
          if (m.x || m.y || m.el.classList.contains("mag-active")) resetMagnet(m);
          return;
        }
        const dx = x - (r.left + r.width / 2);
        const dy = y - (r.top + r.height / 2);
        let nx = m.logo ? dx / (r.width * 0.42) : dx / (r.width * 0.38 + 8);
        let ny = m.logo ? dy / (r.height * 0.42) : dy / (r.height * 0.5 + 24);
        const length = Math.hypot(nx, ny);
        if (length > 1) {
          nx /= length;
          ny /= length;
        }
        const fade = outside > 0 ? 1 - (outside / MAGNET_RADIUS) ** 2 : 1;
        m.x = Number((nx * m.max * fade).toFixed(2));
        m.y = Number((ny * m.max * fade).toFixed(2));
        m.el.classList.add("mag-active");
        moveMagnet(m, m.x, m.y, false);
      });

      cards.forEach((c, i) => {
        const data = cardReads[i];
        const r = data?.r;
        const inside = Boolean(
          r &&
          x >= r.left &&
          x <= r.right &&
          y >= r.top &&
          y <= r.bottom &&
          target &&
          c.el.contains(target),
        );
        if (!inside || !r || !data) {
          if (c.active) resetCard(c);
          return;
        }
        const nx = clamp(((x - r.left) / r.width) * 2 - 1, -1, 1);
        const ny = clamp(((y - r.top) / r.height) * 2 - 1, -1, 1);
        c.active = true;
        c.el.classList.add("mag-active");
        stopAll(c.controls);
        c.controls.push(
          animate(
            c.el,
            { rotateX: Number((-ny * 6).toFixed(2)), rotateY: Number((nx * 6).toFixed(2)) },
            FOLLOW,
          ),
        );
        if (c.sheen && c.shine && data.s) {
          const s = data.s;
          const px = clamp((x - s.left) / s.width, 0, 1);
          const py = clamp((y - s.top) / s.height, 0, 1);
          c.controls.push(animate(c.sheen, { opacity: 1 }, FOLLOW));
          c.controls.push(
            animate(
              c.shine,
              { x: `${(px * 50).toFixed(2)}%`, y: `${(py * 50).toFixed(2)}%` },
              FOLLOW,
            ),
          );
        }
      });

      const field = target?.closest(
        'input:not([type="button"]):not([type="submit"]),textarea,select,[contenteditable="true"]',
      );
      stopAll(cursorControls);
      if (!cursorPlaced) {
        cursorControls.push(animate(cursor, { x, y }, { duration: 0 }));
        cursorPlaced = true;
      } else {
        cursorControls.push(animate(cursor, { x, y }, CURSOR_SPRING));
      }
      cursorControls.push(animate(cursor, { opacity: field ? 0 : 1 }, FOLLOW));
      const interactive = Boolean(
        target?.closest('a,button,[role="button"],summary,.product-grid .cs'),
      );
      const showRing = interactive && !field;
      if (showRing !== ringShown && ring && dotEl) {
        ringShown = showRing;
        cursorControls.push(
          animate(ring, { opacity: showRing ? 1 : 0, scale: showRing ? 1 : 0.35 }, FOLLOW),
        );
        cursorControls.push(animate(dotEl, { opacity: showRing ? 0 : 1 }, FOLLOW));
      }
    };

    const schedule = (): void => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const pressTarget = (e: PointerEvent): HTMLElement | null => {
      if (e.pointerType !== "touch" || !coarse.matches || reduced.matches) return null;
      const t = e.target instanceof Element ? e.target : null;
      return t?.closest<HTMLElement>(".btn,.round,button,.product-grid .cs") ?? null;
    };

    const onPointerDown = (e: PointerEvent): void => {
      if (e.pointerType === "touch") {
        lastTouch = true;
        resetAll();
      } else {
        lastTouch = false;
      }
      const el = pressTarget(e);
      if (el) {
        pressControls.get(el)?.stop();
        pressControls.set(el, animate(el, { scale: 0.97 }, FOLLOW));
      }
    };

    const releasePress = (e: PointerEvent): void => {
      if (e.pointerType !== "touch") return;
      const t = e.target instanceof Element ? e.target : null;
      const el = t?.closest<HTMLElement>(".btn,.round,button,.product-grid .cs");
      if (!el) return;
      pressControls.get(el)?.stop();
      pressControls.set(
        el,
        animate(el, { scale: 1 }, { type: "spring", stiffness: 400, damping: 22 }),
      );
    };

    const onMouseMove = (e: MouseEvent): void => {
      if (!magnetsEnabled() || lastTouch) return;
      pointer = { x: e.clientX, y: e.clientY };
      schedule();
    };

    const onPointerMove = (e: PointerEvent): void => {
      if (e.pointerType === "touch") {
        lastTouch = true;
        resetAll();
      } else if (e.pointerType === "mouse") {
        lastTouch = false;
      }
    };

    const onScroll = (): void => {
      if (pointer && magnetsEnabled()) schedule();
    };

    const onMediaChange = (): void => {
      if (!magnetsEnabled()) resetAll();
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", releasePress, { passive: true });
    window.addEventListener("pointercancel", releasePress, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resetAll, { passive: true });
    window.addEventListener("blur", resetAll);
    document.documentElement.addEventListener("mouseleave", resetAll);
    fine.addEventListener("change", onMediaChange);
    coarse.addEventListener("change", onMediaChange);
    reduced.addEventListener("change", onMediaChange);

    scanDom();

    const stopRouteWatch = watch(
      () => route.fullPath,
      async () => {
        await nextTick();
        requestAnimationFrame(scanDom);
      },
    );

    onBeforeUnmount(() => {
      stopRouteWatch();
      resetAll();
      cursor.remove();
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", releasePress);
      window.removeEventListener("pointercancel", releasePress);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resetAll);
      window.removeEventListener("blur", resetAll);
      document.documentElement.removeEventListener("mouseleave", resetAll);
      fine.removeEventListener("change", onMediaChange);
      coarse.removeEventListener("change", onMediaChange);
      reduced.removeEventListener("change", onMediaChange);
    });
  });
}
