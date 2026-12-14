# Group Two Digital Solutions

Mobile-first showcase website for **Group Two Digital Solutions** — a Computer Engineering student team offering **Custom Software Development** and **Computer System Servicing (CSS)**.

## Project Overview

This site serves as a fast, trustworthy credibility anchor for in-person phone meetings and online outreach. It highlights:

* **Digital Solutions:** Custom software & workflow digitization for pen-and-paper businesses, personal/portfolio websites, and idea-stage startup MVPs.
* **Computer System Servicing (CSS) & Hardware:** PC cleaning & maintenance, system diagnostics, software installation, and installing client-purchased replacement parts.
* **24-Hour Prototype Guarantee:** A working, clickable prototype in under 24 hours of project booking.
* **Zero-Backend Contact Flow:** Direct `mailto:` inquiry CTA, Gmail web compose fallback, and one-tap copy-email pill with legacy mobile clipboard fallback.

---

## Tech Stack & Design Tokens

* **Stack:** Vite + React (`.jsx`, JavaScript only — no TypeScript) + Tailwind CSS + `lucide-react`
* **Motion & Performance:** Zero heavy animation libraries or UI kits. Pure CSS dot-tech checkered background, native `IntersectionObserver` scroll reveals (`prefers-reduced-motion` aware), and GPU-composited `transform`/`opacity` transitions only.
* **Static Hosting Ready:** Builds cleanly into `dist/` for free-tier hosting (Vercel, Netlify, or GitHub Pages).

### Locked Color Palette

| Token | Name | Hex | Usage |
| :--- | :--- | :--- | :--- |
| `canvas` | Bone White | `#F3F6EE` | Primary page background + dot-tech checkered grid |
| `surface` | Soft White | `#FAFBF8` | Elevated bento card surface |
| `meadow` | Meadow Green | `#9CC64B` | Primary CTAs, badges, circuit accents (hover: `#84AD38`) |
| `charcoal` | Charcoal | `#1B201C` | Primary ink & dark contrast card (secondary: `#262D27`) |
| `muted` | Muted Ink | `#525B54` | Secondary body copy |
| `border` | Tactile Border | `#DCE3D3` | Crisp 1px card borders & grid lines |

---

## Project Structure & Guardrails

```text
├── AGENTS.md                 # Multi-agent collaboration & design guardrails
├── PLAN.md                   # V1 project masterplan
├── HANDOFF_LOG.md            # Context log & next-step checklist for AI assistants
├── index.html                # Entry HTML, mobile viewport meta, Google Fonts
├── package.json              # Scripts & dependencies
├── tailwind.config.js        # Custom palette, shadows, font families
├── public/
│   └── pictures/             # LIVE service photos served at /pictures/...
│       ├── softdev1.jpg
│       ├── softdev2.jpg
│       ├── css1.jpg
│       ├── css2.jpg
│       └── css3.jpg
├── pictures/                 # Source copies & UI reference images (NOT rendered live)
│   ├── reference image ui 1.jpg
│   └── reference image ui 2.jpg
└── src/
    ├── config/
    │   └── siteConfig.js     # SINGLE SOURCE OF TRUTH: all editable copy, email, services, image paths
    ├── hooks/
    │   └── useReveal.js      # Lightweight native IntersectionObserver hook
    ├── components/
    │   ├── Hero.jsx          # Asymmetric brand + 24-hour prototype cards with in-hero CTA
    │   ├── ServicesSection.jsx # Visual-first service cards + 4-step CSS hardware flow
    │   ├── ContactSection.jsx  # Mailto/Gmail CTA, copy-email pill, emailActive status badge
    │   └── Footer.jsx        # Team placeholder note & student project badge
    ├── App.jsx               # Responsive max-w-7xl layout assembler
    ├── index.css             # Tailwind directives, dot-tech canvas, GPU-only motion utilities
    └── main.jsx              # React root mount
```

### Non-Negotiable Guardrails

1. **Single Source of Truth:** Edit brand name, `CONTACT_EMAIL`, `emailActive`, services, photo tags/alts, and hardware boundaries only in `src/config/siteConfig.js`. Never hardcode copy inside `.jsx` components.
2. **Live vs. Reference Assets:** Only images in `public/pictures/` are served on the live site (`/pictures/...`). Never render `pictures/reference image ui 1.jpg` or `pictures/reference image ui 2.jpg`.
3. **No Public Pricing:** Pricing is discussed strictly via direct client communication.
4. **Hardware Scope Boundary:** CSS services cover cleaning/maintenance, diagnostics, software installs, and installing client-purchased replacement parts — **board-level GPU/motherboard microsoldering is explicitly excluded**.
5. **No AI-Generated Images or Fake Portfolio Items:** Do not add generated artwork, fake client projects, testimonials, or star ratings.
6. **Strict $0 / Mobile-First:** Keep `.jsx`/`.js` only, no paid APIs/backends, `>= 48px` touch targets, and zero horizontal overflow on `360px–430px` screens.

---

## Local Development & Preview Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server (package.json already runs vite --host)
npm run dev

# 3. Explicitly pass --host for LAN / phone preview over the same Wi-Fi
npm run dev -- --host

# 4. Build production static bundle into dist/
npm run build
```

*To stop the dev server on Windows CMD/PowerShell, press `Ctrl+C` (confirm `Y` if prompted).*
