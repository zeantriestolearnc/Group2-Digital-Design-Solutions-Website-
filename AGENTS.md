---

### `AGENTS.md`

```markdown
# AGENTS.md — Multi-Agent & Developer Collaboration Guardrails

This repository is maintained by **Group Two Digital Solutions** using Google Antigravity and multiple AI coding assistants across teammates. Every AI agent working in this repo MUST obey these rules strictly.

## 1. Tech Stack & Strict $0 Constraints
* **Allowed Stack ONLY:** Vite + React (`.jsx` JavaScript), Tailwind CSS, and `lucide-react`.
* **No TypeScript:** Keep all React components in `.jsx` and config files in `.js`. Do not convert files to `.ts`/`.tsx`.
* **Strict $0 / Zero-Backend Rule:** Never install or configure paid services, databases, authentication providers, analytics scripts, or third-party email APIs (no EmailJS, Resend, Firebase, Supabase, etc.).
* **Minimal Bloat:** Do not add heavy animation libraries (no Framer Motion, GSAP, Three.js) or UI component kits (no MUI, Chakra, Shadcn). Use clean Tailwind CSS utilities and lightweight CSS transitions (`transition-colors`, `transition-transform`).

## 2. Single Source of Truth (`src/config/siteConfig.js`)
* **Never hardcode** the team name, mission text, service descriptions, hardware boundaries, or email address inside `.jsx` components.
* All brand text and contact settings MUST be imported from `src/config/siteConfig.js` so the Repo Owner can swap the team name, logo, and verified school email in one file without touching UI components.

## 3. Visual & Mobile-First Design Rules
* **Mobile-First Always:** Design for `360px–430px` phone screens first, then scale cleanly up to `max-w-3xl` on desktop. Never introduce horizontal scrolling (`overflow-x-hidden` on root if needed, and verify child widths).
* **Locked Color Palette (Do Not Drift):**
  * Page Canvas (Bone White): `#F3F6EE`
  * Elevated Card Surface: `#FAFBF8`
  * Primary Accent (Meadow Green): `#9CC64B` (hover: `#84AD38`)
  * Primary Ink & Dark Bento Card (Charcoal): `#1B201C` (secondary: `#262D27`)
  * Muted Body Ink: `#525B54`
  * Tactile Card Border: `#DCE3D3`
* **Touch Targets:** Every clickable button or link must have at least `48px` height (`min-h-[48px]`) and generous padding for thumb navigation during in-person client meetings.

## 4. Component Ownership & Anti-Conflict Boundaries
To prevent Git merge conflicts when multiple teammates use AI agents simultaneously:
* **One Component = One Task:** Only modify the specific file(s) requested in the current prompt. Do not refactor, reformat, or rename sibling components you were not asked to touch.
* **Module Map:**
  * `src/config/siteConfig.js` — Brand identity, copy, services, email config (Repo Owner controlled).
  * `src/components/Navbar.jsx` — Top sticky bar only.
  * `src/components/Hero.jsx` — Mission & 24-hour prototype highlight only.
  * `src/components/ServicesSection.jsx` — Digital services, CSS hardware services & 4-step hardware flow only.
  * `src/components/ContactSection.jsx` — Email/Gmail CTA, copy-email fallback & status badge only.
  * `src/components/Footer.jsx` — Bottom footer only.
  * `src/App.jsx` — Layout wrapper assembling the components above (keep free of business logic or copy).

## 5. Business Logic Guardrails (Do Not Violate)
* **No Public Pricing:** Never invent or display peso/dollar prices, hourly rates, or package tiers. Pricing is handled strictly via direct client communication.
* **Hardware Scope Clarity:** Always preserve the explicit boundary that CSS services cover PC cleaning/maintenance, diagnostics, software installs, and installing client-purchased replacement parts—and explicitly exclude board-level microsoldering.
* **No Fake Portfolio Items:** Do not generate placeholder fake client projects, testimonials, or star ratings.

## 6. Git & PR Hygiene for Agents
* Keep diffs small, readable, and scoped to a single component or phase.
* Never modify `package-lock.json` unless adding an explicitly approved zero-cost dependency.
* Before finishing any task, verify `npm run build` passes with zero errors.