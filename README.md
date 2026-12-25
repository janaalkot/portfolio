# Jana Alkot — Software & AI Engineering Portfolio

Editorial, Swiss-inspired personal portfolio engineered with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Architecture & Routes

- **`/` — Software & AI Engineering Portfolio (Primary Route)**
  - Minimal floating navigation (`Work`, `About`, `Contact`, `Resume`) focused strictly on Software & AI positioning.
  - Asymmetric Hero with staggered masked line-by-line typography reveal, clip-path editorial portrait frame, and availability indicator.
  - Interactive **Selected Work** Bento grid with `layoutId`-animated `All | AI | Software` filter tabs.
  - **Capabilities & Stack** two-column Swiss matrix (`AI & Machine Learning` vs. `Software Engineering`).
  - **About & Experience** editorial narrative and hairline-divided timeline.
  - **Contact Footer** with one-click email copy and animated confirmation toast.
- **`/design` — Dedicated Unlisted UI/UX Showcase**
  - Accessible directly via `/design` for UI/UX & Product Design applications (intentionally unlinked from the main navigation).
  - Visual case-study gallery featuring `16:10` interface previews, design process highlights, deliverables, and Behance/Figma links.

## Design System

| Token | Value | Role |
| :--- | :--- | :--- |
| Primary Canvas | `#110D1D` | Matte carbon-plum primary canvas |
| Elevated Surface | `#231942` | Core brand surface & editorial cards |
| Primary Accent | `#e0b1cb` | Soft lilac-rose highlights, active tabs & CTAs |
| Primary Text | `#F7F4FA` | Crisp off-white display & primary copy |
| Secondary Text | `#A99FBE` | Muted lavender-gray body & metadata |
| Hairline Border | `rgba(224, 177, 203, 0.16)` | Crisp `1px` architectural dividers |

## Customizing Content

All profile copy, social links, Software & AI projects, capabilities, timeline entries, and `/design` case studies live in a single typed file:

- [`src/data/projects.ts`](./src/data/projects.ts)

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```
