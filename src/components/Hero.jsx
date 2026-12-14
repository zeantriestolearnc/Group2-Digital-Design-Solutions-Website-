import { ArrowDownRight, CheckCircle2, Zap } from 'lucide-react'
import { siteConfig } from '../config/siteConfig.js'
import { useReveal } from '../hooks/useReveal.js'

function HeroCircuitEmblem({ initials }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl shadow-bento-dark shrink-0"
      aria-hidden="true"
    >
      <rect x="0" y="0" width="64" height="64" rx="16" fill="#1B201C" />
      <rect x="2" y="2" width="60" height="60" rx="14" fill="none" stroke="#262D27" strokeWidth="1.5" />
      <path
        d="M10 18h10l4 4M54 46H44l-4-4M46 10v9l-3 3M18 54v-9l3-3M10 42h6M48 22h6"
        stroke="#9CC64B"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.78"
      />
      <circle cx="9.5" cy="18" r="2.4" fill="#9CC64B" />
      <circle cx="54.5" cy="46" r="2.4" fill="#9CC64B" />
      <circle cx="46" cy="9.5" r="2.2" fill="#9CC64B" />
      <circle cx="18" cy="54.5" r="2.2" fill="#9CC64B" />
      <circle cx="9.5" cy="42" r="1.8" fill="#FAFBF8" opacity="0.45" />
      <circle cx="54.5" cy="22" r="1.8" fill="#FAFBF8" opacity="0.45" />
      <rect x="19" y="19" width="26" height="26" rx="7" fill="#262D27" stroke="#9CC64B" strokeWidth="1.2" strokeOpacity="0.45" />
      <text
        x="32"
        y="38.5"
        textAnchor="middle"
        fill="#FAFBF8"
        fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
        fontWeight="800"
        fontSize="19"
        letterSpacing="-0.7"
      >
        {initials}
      </text>
    </svg>
  )
}

function CornerCrosshair({ className = '' }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={`pointer-events-none select-none w-4 h-4 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M10 2v16M2 10h16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function Hero() {
  const { brand, guarantee, nav } = siteConfig
  const [introRef, introVisible] = useReveal({ threshold: 0.05 })
  const [guaranteeRef, guaranteeVisible] = useReveal({ threshold: 0.05 })

  const handleContactScroll = (event) => {
    const contactEl = document.getElementById('contact')
    if (contactEl) {
      event.preventDefault()
      contactEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="top" className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
      <div
        ref={introRef}
        className={`reveal-card flex lg:col-span-7 ${introVisible ? 'is-visible' : ''}`}
      >
        <div className="bento-card tactile-card-interactive rounded-3xl p-6 sm:p-8 lg:p-9 relative overflow-hidden flex flex-col justify-between w-full">
          <svg
            viewBox="0 0 220 130"
            className="pointer-events-none select-none absolute -top-2 -right-4 w-40 h-24 sm:w-52 sm:h-32 opacity-55"
            aria-hidden="true"
          >
            <path
              d="M18 0v30l22 22h54l18 18h108M76 0v20l18 18h40M148 0v26l18 18h54"
              fill="none"
              stroke="#DCE3D3"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="94" cy="52" r="3.5" fill="#9CC64B" />
            <circle cx="134" cy="38" r="3" fill="#DCE3D3" />
            <circle cx="166" cy="44" r="3.5" fill="#9CC64B" opacity="0.75" />
          </svg>

          <CornerCrosshair className="hidden sm:block absolute bottom-4 right-4 text-border" />

          <div>
            <div className="relative flex items-start gap-4">
              <HeroCircuitEmblem initials={siteConfig.logoInitials} />

              <div className="min-w-0 pt-0.5">
                <h1 className="display-title font-extrabold text-[1.75rem] sm:text-[2.35rem] lg:text-[2.75rem] text-charcoal">
                  {siteConfig.teamName}
                </h1>
                <p className="text-[15px] font-semibold text-muted mt-1.5">
                  {brand.subtitle}
                </p>
              </div>
            </div>

            <ul className="relative mt-5 flex flex-wrap gap-2">
              {brand.audiences.map((audience) => (
                <li
                  key={audience}
                  className="inline-flex items-center gap-1.5 rounded-full bg-canvas border border-border px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-charcoal shadow-tactile-sm"
                >
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-meadow shrink-0"
                  />
                  <span>{audience}</span>
                </li>
              ))}
            </ul>

            <p className="relative text-muted text-[15px] sm:text-base leading-relaxed mt-4 max-w-2xl">
              {brand.mission}
            </p>
          </div>

          <div className="relative mt-6 pt-1 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              onClick={handleContactScroll}
              className="min-h-[48px] pl-5 pr-2.5 rounded-full bg-meadow hover:bg-meadow-hover active:scale-[0.98] text-charcoal font-bold text-[15px] tactile-pill inline-flex items-center justify-center gap-2.5 whitespace-nowrap transition-transform duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-charcoal"
            >
              <span>{nav.ctaLabel}</span>
              <span
                aria-hidden="true"
                className="w-8 h-8 rounded-full bg-charcoal text-meadow inline-flex items-center justify-center shrink-0"
              >
                <ArrowDownRight className="w-4 h-4" />
              </span>
            </a>
          </div>
        </div>
      </div>

      <div
        ref={guaranteeRef}
        className={`reveal-card reveal-delay-1 flex lg:col-span-5 ${guaranteeVisible ? 'is-visible' : ''}`}
      >
        <div className="bento-card-dark bg-dot-matrix-dark rounded-3xl p-6 sm:p-8 text-surface relative overflow-hidden flex flex-col justify-between w-full">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(156, 198, 75, 0.16) 0%, transparent 70%)',
            }}
          />

          <CornerCrosshair className="hidden sm:block absolute top-4 right-4 text-meadow/35" />

          <div>
            <div className="relative inline-flex items-center gap-2 rounded-full bg-charcoal-secondary border border-meadow/35 px-3.5 py-1.5 text-xs sm:text-sm font-bold tracking-tight text-surface shadow-tactile-sm">
              <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                <span className="animate-ping will-change-transform absolute inline-flex h-full w-full rounded-full bg-meadow opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-meadow" />
              </span>
              <span>{guarantee.badge}</span>
              <Zap className="w-3.5 h-3.5 text-meadow shrink-0" aria-hidden="true" />
            </div>

            <h2 className="relative display-title font-extrabold text-[1.45rem] sm:text-[1.85rem] lg:text-[1.95rem] text-surface mt-4">
              {guarantee.title}
            </h2>

            <p className="relative text-surface/85 text-[15px] sm:text-base leading-relaxed mt-3">
              {guarantee.description}
            </p>
          </div>

          <ul className="relative mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            {guarantee.highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 rounded-2xl bg-charcoal-secondary/95 border border-surface/10 hover:border-meadow/45 px-4 py-3 text-[15px] font-medium text-surface shadow-tactile-sm"
              >
                <CheckCircle2
                  className="w-4 h-4 text-meadow shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
