# HANDOFF_LOG.md — Group Two Digital Solutions

Comprehensive state and context handoff for the next AI assistant continuing work on this repository.

---

## 1. Project Overview & Stack

* **Project:** Landing page for **Group Two Digital Solutions** (Computer Engineering student team).
* **Core Goal:** Mobile-first, trustworthy, tactile, visual-first service page acting as a credibility anchor for in-person phone meetings and online outreach across three personas:
  1. Pen-and-paper local small businesses digitizing manual workflows.
  2. International portfolio / personal website clients.
  3. Idea-stage founders seeking custom startup MVPs with direct engineer communication.
* **Tech Stack (Zero-Cost / Strict $0 Backend-Free):**
  * **Framework:** React `^19.3.1` (JavaScript `.jsx` only — NO TypeScript)
  * **Bundler:** Vite `^8.4.2` (`@vitejs/plugin-react` `^6.3.1`)
  * **Styling:** Tailwind CSS `^3.4.19` + PostCSS + Autoprefixer
  * **Icons:** `lucide-react` `^1.91.0` (tree-shakeable, only used icons imported)
  * **Fonts:** Google Fonts loaded in `index.html` (`Plus Jakarta Sans` for headings, `Inter` for body UI)
* **Scripts (`package.json`):**
  * `npm run dev` → runs `vite --host` for local Wi-Fi phone preview
  * `npm run build` → runs `vite build`
  * `npm run preview` → runs `vite preview`
* **Hosting Readiness:** 100% static build (`dist/`), ready for free-tier static hosting on **Vercel Hobby**, **Netlify Starter**, or **GitHub Pages** with zero backend services or API keys required.
* **Local Git Workflow:**
  * Branch: `master` (local repository only — no remote push performed yet).
  * Baseline commit: `04dc7bb feat: working V1 baseline before visual polish`.
  * **Uncommitted working tree changes:** UI Phases 1–4, Fix Phases 1–2, and the Navbar-removal / `max-w-7xl` visual-first upgrade are currently uncommitted in the working tree (see Section 6).

---

## 2. Design System & Non-Negotiable Guardrails

Every rule in `AGENTS.md` MUST be strictly obeyed:

* **Locked Color Palette:**
  * Page Canvas (Bone White): `#F3F6EE` (`canvas`)
  * Elevated Card Surface: `#FAFBF8` (`surface`)
  * Primary Accent (Meadow Green): `#9CC64B` (`meadow`, hover: `#84AD38` `meadow-hover`)
  * Primary Ink & Dark Bento Card (Charcoal): `#1B201C` (`charcoal`, secondary: `#262D27` `charcoal-secondary`)
  * Muted Body Ink: `#525B54` (`muted`)
  * Tactile Card Border: `#DCE3D3` (`border`)
* **Single Source of Truth (`src/config/siteConfig.js`):**
  * Never hardcode team name, subtitle, mission, audience pills, service descriptions, photo tags/alts, hardware scope boundaries, or email address inside `.jsx` components.
  * `CONTACT_EMAIL` is currently `"coming-soon@placeholder.edu"` with `contact.emailActive: false`.
* **Business & Content Guardrails:**
  * **No AI-generated images:** Only use real team/service photography in `public/pictures/` and clean inline SVGs.
  * **No fake portfolio items, testimonials, or star ratings.**
  * **No public pricing:** Pricing is handled strictly via direct client communication.
  * **Explicit CSS Hardware Scope Boundary:** Services cover PC cleaning/maintenance, diagnostics, software installation, and installing client-purchased replacement parts — **board-level GPU/motherboard microsoldering is explicitly excluded**.
* **Technical & Ergonomic Guardrails:**
  * **No TypeScript** (`.jsx` / `.js` only).
  * **No heavy animation libraries or UI kits** (no Framer Motion, GSAP, Three.js, MUI, Chakra, Shadcn) and **no paid services/email APIs**.
  * **Touch Targets:** Every clickable button or link must be at least `48px` tall (`min-h-[48px]`; primary email CTA is `min-h-[52px]`).
  * **Mobile-First:** Must render cleanly on `360px–430px` with zero horizontal overflow (`overflow-x-hidden` on `body` and root wrapper) and readable body copy (`>= 15px`).

---

## 3. Media & Assets Inventory

### `pictures/` (Source / Reference Directory — Untracked in Git)
* **UI Reference Images (DO NOT render on the live website):**
  * `pictures/reference image ui 1.jpg` (108,726 bytes) — bold display typography & layered pill button inspiration
  * `pictures/reference image ui 2.jpg` (184,848 bytes) — Bone White + Meadow Green + Charcoal bento rhythm inspiration
* **Original Service Photography (source copies):**
  * `pictures/softdev1.jpg` (479,868 bytes)
  * `pictures/softdev2.jpg` (1,885,421 bytes)
  * `pictures/css1.jpg` (1,470,745 bytes)
  * `pictures/css2.jpg` (4,080,874 bytes)
  * `pictures/css3.jpg` (5,532,574 bytes)

### `public/pictures/` (Served by Vite at `/pictures/...` — Untracked in Git)
All 5 real service photos have been copied here and verified via `vite preview` (HTTP `200`) and bundled into `dist/pictures/`:
* `/pictures/softdev1.jpg` → Digital Solutions card (`tag: "Custom Web UI"`)
* `/pictures/softdev2.jpg` → Digital Solutions card (`tag: "Workflow Systems"`)
* `/pictures/css1.jpg` → CSS Hardware card primary frame (`tag: "Diagnostics & Installs"`)
* `/pictures/css2.jpg` → CSS Hardware card secondary frame (`tag: "Deep Cleaning"`)
* `/pictures/css3.jpg` → CSS Hardware card secondary frame (`tag: "Testing & Setup"`)

> **Performance Opportunity:** The raw JPEGs (`css2.jpg` ~4.1 MB, `css3.jpg` ~5.5 MB, `softdev2.jpg` ~1.9 MB, `css1.jpg` ~1.5 MB) are unoptimized multi-megabyte originals. Compressing/resizing them to web-ready dimensions (e.g. `1200px` wide) will noticeably speed up mobile load times and reduce decoding overhead.

---

## 4. Architecture & Key Decisions Made

* **Why the Top Navbar Was Removed:**
  * Originally `src/components/Navbar.jsx` was a sticky bar (`Overview`, `Services`, `Get in Touch`). On a compact single-page bento site, the top bar felt redundant and cluttered above the Hero.
  * It was deleted and replaced with a single tactile Meadow Green (`#9CC64B`) **"Get in Touch"** pill button (`min-h-[48px]`, smooth-scrolls to `#contact`) placed directly inside the left Hero card above the fold.
* **Why the Dot-Tech Checkered Pattern Was Promoted to the Page Canvas:**
  * Early CSS kept micro-grain dots inside individual cards (`.surface-grain`) while the page background felt flat or heavy.
  * Promoting a single repeating `28px × 28px` pure CSS `background-image` grid (`1px` `#DCE3D3` checkered lines + `#9CC64B` intersection dots dead-centered at `14px, 14px`) onto `body` gives the whole viewport an engineered architectural canvas with zero external assets and fast tile rasterization.
* **Current Modular Responsibilities:**
  * `src/config/siteConfig.js` — Single source of truth for brand copy, `CONTACT_EMAIL`, `emailActive`, audience pills, photo paths/tags/alts, digital & CSS services, 4-step hardware process, pricing note, and footer text.
  * `src/hooks/useReveal.js` — Lightweight native `IntersectionObserver` scroll-reveal hook (respects `prefers-reduced-motion`, unobserves once visible).
  * `src/index.css` & `tailwind.config.js` — Palette tokens, `body` architectural dot-tech grid, layered bento shadows (`.bento-card`, `.bento-card-dark`, `.tactile-pill`), GPU-only hover/reveal classes, and `@media (prefers-reduced-motion: reduce)`.
  * `src/App.jsx` — Root assembler (`max-w-7xl mx-auto px-5 sm:px-8 lg:px-10`) rendering `Hero`, `ServicesSection`, `ContactSection`, and `Footer`.
  * `src/components/Hero.jsx` — Asymmetric `lg:grid-cols-12` split (`lg:col-span-7` brand card with `G2` inline SVG circuit emblem, schematic corner crosshairs, audience pills, concise mission, and `"Get in Touch"` CTA; `lg:col-span-5` Deep Charcoal 24-Hour Prototype card with live pulsing Meadow Green status dot).
  * `src/components/ServicesSection.jsx` — Visual-first `md:grid-cols-2` showcase cards (`h-56 sm:h-64 lg:h-72` photo frames with dark-gradient bottom overlays and `truncate`-guarded `img.tag` pills), scannable `CheckCircle2` service bullets, full-width 4-Step Hardware Process (`lg:grid-cols-4` with inline SVG 4-node progress rail + directional step connectors + explicit no-microsoldering boundary notice), and direct-pricing note bar.
  * `src/components/ContactSection.jsx` — Wide `md:grid-cols-12` closing bento card reading `CONTACT_EMAIL` and `emailActive`, with `"Official school email activating soon"` status pill, `mailto:` primary CTA (`min-h-[52px]`), `"Tap to Copy Email"` pill (`navigator.clipboard` + `textarea` `execCommand` fallback + `animate-pop-in` icon swap), and `"Open in Gmail Web"` link.
  * `src/components/Footer.jsx` — Minimal `max-w-7xl` footer with dynamic year, team name, placeholder note, and student project badge.

---

## 5. Issues Encountered & How They Were Fixed

* **Running Vite in Windows CMD (`Ctrl+C` vs `Ctrl+D`):**
  * In Windows CMD/PowerShell, use **`Ctrl+C`** (and confirm `Y` if prompted) to cleanly stop `npm run dev` / `vite --host`. `Ctrl+D` does not reliably terminate a running Vite dev server on Windows CMD.
* **Local Git Initialization, `.gitignore`, and LF/CRLF Line Endings:**
  * `.gitignore` is configured with `node_modules`, `dist`, `.env`, and `.DS_Store`.
  * On Windows, files mix LF and CRLF line endings (e.g., `AGENTS.md`, `PLAN.md`, `.gitignore` contain CRLF while newly written `src/` files use LF). Git may warn about LF/CRLF conversion during `git add`; that is benign, though teammates can standardize with `.gitattributes` later if desired.
  * Note: `pictures/` and `public/` are currently untracked in `git status`. Decide whether to commit `pictures/reference image ui *.jpg` or ignore reference images while committing `public/pictures/`.
* **Severe Desktop Mouse-Move FPS Drops (Fixed):**
  * No `mousemove` / `onMouseMove` JS listeners or SVG `feTurbulence` filters existed, but desktop repaints were caused by:
    1. Animated `box-shadow` and `border-color` transitions on large bento cards (`.tactile-card-interactive`).
    2. `backdrop-blur-md` on the old sticky navbar.
    3. `blur-3xl` glow layer inside the dark Hero card.
    4. Nested `.surface-grain` micro-dot radial gradients tiled across cards.
    5. Non-composited `transition-colors` / `background-color` / `color` transitions.
  * **Fix:** Removed `backdrop-blur-md`, `surface-grain`, `blur-3xl` (replaced with a pure CSS `radial-gradient`), and all non-composited transitions. Rewrote `.tactile-card-interactive` to animate strictly via GPU-composited `transform` (`translateY(-2px)`) and an `::after` pseudo-element border glow animated strictly via `opacity`. Added `will-change-transform` and `decoding="async"` on service photos and `will-change-transform` on the pulsing status dot.
* **Empty Desktop Side Gutters & Empty Space Inside Left Hero Card (Fixed):**
  * Initially the layout was capped at `max-w-3xl`, leaving wide empty gutters on desktop, and `justify-between` in the left Hero card left a noticeable vertical void between the subtitle and mission copy.
  * **Fix:** Expanded container widths through `max-w-5xl` → `max-w-6xl` → **`max-w-7xl mx-auto px-5 sm:px-8 lg:px-10`** across `App.jsx` and `Footer.jsx`, added 3 compact audience pills (`Pen-and-Paper Businesses`, `Portfolio Websites`, `Idea-Stage MVPs`), trimmed filler copy, and anchored the Meadow Green `"Get in Touch"` CTA directly inside the left Hero card.

---

## 6. Current State & Remaining Tasks

### Already Implemented & Verified
* Clean single-page bento architecture (`Hero`, `ServicesSection`, `ContactSection`, `Footer`) with `Navbar.jsx` removed.
* Full `max-w-7xl` desktop layout with asymmetric `lg:grid-cols-12` Hero, `md:grid-cols-2` visual-first service cards (`h-56 sm:h-64 lg:h-72`), `lg:grid-cols-4` hardware step flow, and wide `md:grid-cols-12` Contact banner.
* All 5 real photos served from `/pictures/...` with `loading="lazy"` and `decoding="async"`.
* Zero hardcoded brand/email/service strings outside `src/config/siteConfig.js`.
* Zero non-composited hover transitions, zero `backdrop-blur` / `blur-` filters, zero external animation libraries.
* `npm run build` passes cleanly with zero errors/warnings (`dist/assets/index-*.css` ~18.4 kB, `dist/assets/index-*.js` ~251 kB).

### Remaining Tasks / Polish Opportunities
* **Live Browser Visual & FPS QA:** Desktop (`1280px+`, `1440px+`) and mobile (`360px`, `375px`, `390px`) layouts and 60fps mouse-move/scroll smoothness have been verified statically and via `vite preview` HTTP probes — visually inspect in a real browser and on a phone over Wi-Fi (`npm run dev`).
* **Image Optimization:** Compress/resize `public/pictures/*.jpg` (especially `css3.jpg` at 5.5 MB and `css2.jpg` at 4.1 MB) for fast mobile data loading.
* **Git Cleanup & Commit:** Stage and commit the current working tree changes once visually approved; decide whether `pictures/` reference images should remain untracked/ignored while `public/pictures/` is committed.
* **Repo Owner Swap (Before Launch):** Update `CONTACT_EMAIL`, `contact.emailActive: true`, and any final team name/logo copy in `src/config/siteConfig.js` (plus `<title>` in `index.html`) once the official school email is active.

### First 3 Actions for the Next AI
1. **Read `AGENTS.md`, `src/config/siteConfig.js`, and run `git status`** to confirm the working tree state and preserve all uncommitted UI improvements without reverting them.
2. **Visually QA the running site** (`npm run dev` or `vite preview`) at desktop (`1280px+` / `1440px+`) and mobile (`360px` / `390px`), verifying photo cropping on `softdev1/2.jpg` and `css1/2/3.jpg`, card alignment, zero horizontal scroll, and smooth 60fps+ scrolling/hovering.
3. **Optimize `public/pictures/*.jpg` if needed and commit a clean checkpoint** (after verifying `npm run build` exits with code `0`), leaving `src/config/siteConfig.js` ready for the Repo Owner to flip `emailActive: true`.
