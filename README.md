# DXJ Labs

Official website for **DXJ Labs (Dropxjungler Labs)** — an independent product studio building DeFi, privacy, and on-chain products, along with **OfficeAI**, our internal post-launch AI operations workspace (currently in build).

## Stack

- **Framework:** Nuxt 3 (Vue 3 + Nitro server routes)
- **Language:** TypeScript (`strict: true`)
- **Typography:** Manrope (`@fontsource-variable/manrope`)
- **Motion:** Motion for Vue (`motion-v`, [motion.dev](https://motion.dev/))
- **Quality:** `vue-tsc` typecheck, ESLint (`@nuxt/eslint`), Prettier
- **Deployment:** Vercel-ready (SSR + prerendered Open Graph image)

## Local development

```bash
npm install
npm run dev
```

### Scripts

| Command                | Description                              |
| ---------------------- | ---------------------------------------- |
| `npm run dev`          | Start local Nuxt dev server              |
| `npm run build`        | Build production server bundle           |
| `npm run generate`     | Generate static site                     |
| `npm run preview`      | Preview production build locally         |
| `npm run typecheck`    | Run strict TypeScript / `vue-tsc` checks |
| `npm run lint`         | Run ESLint across the repository         |
| `npm run format:check` | Verify Prettier formatting               |

## Project structure

```text
assets/css/main.css              Design tokens, layout, responsive & motion styles
components/
  sections/                      Page sections (Hero, Trust, Statement, Process, Services, OfficeAI, Products, CTA, Header, Footer)
  ui/                            Reusable UI primitives (DxjHeroMark, ProductCard)
composables/                     useMotionInteractions (magnetic buttons/logo, card tilt, cursor, touch press), usePageSeo
content/                         Typed content modules (site.ts, products.ts, officeAi.ts)
layouts/default.vue              Shared layout shell
pages/                           Real Nuxt routes (/, /about, /contact, /products/[slug], /office-ai, /office-ai/[tab])
public/                          Static favicon and optimized product/brand SVGs
server/
  api/office-ai/                 Nitro API routes (qa.post.ts, feedback.post.ts)
  routes/og.png.get.ts           Prerendered Open Graph PNG route
  services/nebius.ts             Typed Nebius Token Factory service seam
```

## Motion

All motion is built with Motion for Vue (`motion-v`) and keeps the approved v13 timings and distances:

- **Hero mark** (`components/ui/DxjHeroMark.vue`): the four ribbons slide in from four directions and lock within 1.2s (`motion.g`), then a 6s sapphire highlight loop runs per ribbon (Motion `animate()`). Pointer tilt on desktop uses `useSpring`.
- **Magnetic buttons and hero logo** (`composables/useMotionInteractions.ts`): primary buttons move up to 12px and the hero logo up to 20px within 110px of the pointer, follow with a 160ms tween and spring back on leave.
- **Product cards**: 6° tilt with a pointer-following sheen; springs back on leave.
- **Heading reveal** (`components/ui/WordReveal.vue`): word-by-word reveal with `whileInView`, 40ms stagger, once per heading.
- **Statement**: scroll-linked word lighting using `useScroll`.
- **Cursor ring**: subtle spring-following ring on fine pointers.
- **Touch press**: buttons scale to 0.97 while pressed on coarse pointers.
- **Route changes** (`components/ui/PageTransition.vue`): subtle 160ms opacity fade.

Only transform and opacity are animated. `MotionConfig reducedMotion="user"` plus `useReducedMotion` disable movement when the visitor prefers reduced motion, and a `noscript` style keeps headings and the logo visible without JavaScript.

## AI integration points (OfficeAI)

OfficeAI is currently labelled **In build** and runs in deterministic preview mode without live external model calls. Server-side integration seams are already wired:

- **Service interface:** `server/services/nebius.ts` defines `NebiusService` and reads `NEBIUS_API_KEY` (and optional `NEBIUS_BASE_URL`, defaulting to `https://api.studio.nebius.com/v1`).
- **Investor Q&A endpoint:** `POST /api/office-ai/qa` (`server/api/office-ai/qa.post.ts`) — target model: Nemotron 3.5 Super VL.
- **Feedback triage endpoint:** `POST /api/office-ai/feedback` (`server/api/office-ai/feedback.post.ts`) — target model: Nemotron 3.5 Lightning.

Copy `.env.example` to `.env` when connecting live Nebius Token Factory credentials. Never commit secrets.

## Credits

- Design audit used the **unslop** skill by Damir Sokolovsky ([github.com/heydamir/unslop](https://github.com/heydamir/unslop)), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## License

Apache License 2.0 — see [LICENSE](./LICENSE).
