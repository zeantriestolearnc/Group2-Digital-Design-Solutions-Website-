# Project Masterplan: Group Two Digital Solutions (Version 1 Prototype)

## 1. Executive Summary & MVP Scope

### Core Mission
Build a mobile-first, trustworthy, tactile, and minimal-bloat service landing page for **Group Two Digital Solutions**—a Computer Engineering student team offering custom digital solutions and Computer System Servicing (CSS) to maximize semester entrepreneurship profit. The website acts as a credibility anchor during in-person phone-based client meetings and online outreach.

### Target Client Personas
1. **Pen-and-Paper Small Businesses:** Local shops and operators transitioning from manual notebooks/ledgers to simple digital workflows.
2. **International Portfolio Clients:** Individuals or professionals seeking clean, affordable personal/portfolio websites.
3. **Idea-Stage Founders:** Solo builders wanting full customization and direct engineer communication at student-friendly rates.

### Version 1 (MVP) — In Scope
* **Mobile-First Responsive Layout:** Clean, single-column tactile bento flow on phones (`360px–430px`) that expands cleanly without bloat on larger screens (`max-w-3xl` / clean 2-column bento cards on desktop).
* **Centralized Brand & Email Config (`src/config/siteConfig.js`):** Single source of truth for team name placeholder (`Group Two Digital Solutions`), monogram/logo placeholder, mission statement, and `CONTACT_EMAIL` (`coming-soon@placeholder.edu` with an `"Official email activating soon"` status badge).
* **Core Trust Hook:** Prominent highlight of our **Working Prototype in Under 24 Hours of Project Booking** guarantee.
* **Service Catalog & Clear Boundaries:**
  * **Digital Solutions:** Custom software, personal/business websites, and custom tools.
  * **Hardware & CSS (Computer System Servicing):** PC cleaning & maintenance, system checkup/diagnostics, software installation, and installing client-purchased replacement parts (explicitly stating **no board-level microsoldering**).
  * **Transparent CSS 4-Step Flow:** *1. Checkup & Cleaning → 2. Exact Part Recommendation → 3. Client Purchases Part → 4. Clean Installation & Testing*.
* **No Public Pricing Policy:** Clear note that quotes are tailored directly via personal communication.
* **Smart Mobile Contact CTA:** Primary Gmail/email action (`mailto:` + Gmail web compose fallback) paired with a one-tap **"Tap to Copy Email"** fallback pill (with clipboard fallback for older mobile browsers).
* **Local Wi-Fi Dev Preview:** `vite --host` enabled by default so teammates can clone from GitHub, run locally, and inspect on their phones immediately.

### Explicitly Out of Scope (Deferred to Version 2+)
* Past subject projects / portfolio gallery (will be added once curated).
* Individual team member names, photos, or role bios.
* Public pricing tables, calculators, or automated checkout/booking forms.
* Backend servers, databases, user authentication, or paid third-party email APIs (e.g., Resend/EmailJS).
* QR code generator modal.

---

## 2. Zero-Cost Tech Stack & Architecture

### Tech Stack ($0 / Free Tier Only)
* **Framework:** React 18+ with **JavaScript (`.jsx`)** via **Vite** (fast local cold starts, zero paid dependencies).
* **Styling:** **Tailwind CSS** with custom design tokens mapped to the Bone White + Meadow Green + Charcoal palette.
* **Icons:** `lucide-react` (tree-shakeable, zero-cost MIT icons—only import icons actually used).
* **Fonts:** Google Fonts (`Plus Jakarta Sans` for headings + `Inter` for clean UI readability, loaded via standard free `<link>` in `index.html`).
* **Version Control & Local Preview:** Git + GitHub (`npm install && npm run dev` with `--host` for phone preview over local Wi-Fi).
* **Future Free Deployment Ready:** Compatible out-of-the-box with **Vercel** (Free Hobby Tier: 100GB bandwidth/mo), **Netlify** (Free Starter Tier: 100GB bandwidth/mo), or **GitHub Pages** ($0 static hosting).

### Visual Design System (Pinterest Reference Tokens)
* **Canvas Background (Bone / Pale Mint-White):** `#F3F6EE` (primary page background) & `#FAFBF8` (elevated light card surface).
* **Primary Brand Accent (Meadow Green):** `#9CC64B` (primary tactile buttons, active badges, highlight pills) & `#84AD38` (hover/pressed state).
* **Deep Ink & Contrast Cards (Charcoal):** `#1B201C` (primary typography & dark contrast bento cards) & `#262D27` (secondary dark card surface).
* **Muted Text & Borders:** `#525B54` (secondary body copy) & `#DCE3D3` (soft 1px tactile card borders).
* **Shape & Tactile Rules:** `rounded-3xl` (`24px`) for main bento cards, `rounded-full` for pills/buttons, subtle crisp borders (`border-[#DCE3D3]`) instead of heavy muddy drop shadows, minimum `48px` touch targets on all mobile buttons.

### Repository & File Ownership Structure
```text
group-two-site/
├── AGENTS.md                  # Strict rules for Antigravity & teammate AI agents
├── PLAN.md                    # This masterplan
├── index.html                 # Entry HTML, mobile viewport meta, Google Fonts
├── package.json               # Scripts ("dev": "vite --host") & dependencies
├── tailwind.config.js         # Custom color tokens & font families
├── README.md                  # 3-step local clone & phone preview guide for teammates
└── src/
    ├── main.jsx               # React root mount
    ├── index.css              # Tailwind directives & base bone-white body styles
    ├── App.jsx                # Clean vertical mobile-first bento page assembler
    ├── config/
    │   └── siteConfig.js      # SINGLE SOURCE OF TRUTH: team name, mission, email, services
    └── components/
        ├── Navbar.jsx         # Minimal sticky top bar: monogram placeholder + quick "Contact" pill
        ├── Hero.jsx           # Team identity, mission statement, 24-hour prototype highlight card
        ├── ServicesSection.jsx# Digital Solutions + Hardware/CSS cards & 4-step hardware flow
        ├── ContactSection.jsx # Smart Gmail/mailto button + one-tap Copy Email pill + status badge
        └── Footer.jsx         # Minimal copyright, placeholder notice & student team note