import { CheckCircle2, Code2, Info, MessageCircle, Wrench } from 'lucide-react'
import { siteConfig } from '../config/siteConfig.js'
import { useReveal } from '../hooks/useReveal.js'

function StepConnectorSvg({ direction = 'right' }) {
  if (direction === 'down') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5 text-meadow mx-auto"
        aria-hidden="true"
      >
        <path
          d="M12 3v15m0 0l-5-5m5 5l5-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 28 16"
      className="w-6 h-4 text-meadow shrink-0"
      aria-hidden="true"
    >
      <circle cx="3" cy="8" r="2.2" fill="currentColor" />
      <path
        d="M5.5 8h18m0 0l-4.5-4.5M23.5 8L19 12.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ProcessRailSvg({ steps }) {
  return (
    <div className="mt-4 mb-3 px-1" aria-hidden="true">
      <svg viewBox="0 0 400 28" className="w-full h-7 overflow-visible">
        <line
          x1="28"
          y1="14"
          x2="372"
          y2="14"
          stroke="#DCE3D3"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <line
          x1="28"
          y1="14"
          x2="372"
          y2="14"
          stroke="#9CC64B"
          strokeWidth="2"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
        {steps.map((item, idx) => {
          const cx = 28 + idx * (344 / (steps.length - 1))
          return (
            <g key={item.step}>
              <circle cx={cx} cy="14" r="11" fill="#1B201C" />
              <circle
                cx={cx}
                cy="14"
                r="9.5"
                fill="none"
                stroke="#9CC64B"
                strokeWidth="1.2"
                strokeOpacity="0.65"
              />
              <text
                x={cx}
                y="17.5"
                textAnchor="middle"
                fill="#9CC64B"
                fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
                fontWeight="800"
                fontSize="8.5"
              >
                {item.step}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export default function ServicesSection() {
  const { digitalServices, hardwareServices, hardwareProcess, pricingNote } =
    siteConfig

  const [primaryHardwareImg, ...secondaryHardwareImgs] = hardwareServices.images
  const [digitalRef, digitalVisible] = useReveal()
  const [hardwareRef, hardwareVisible] = useReveal()
  const [processRef, processVisible] = useReveal()
  const [pricingRef, pricingVisible] = useReveal()

  return (
    <section id="services" className="space-y-5 lg:space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
        {/* Card 1: Digital Solutions Visual Showcase */}
        <div
          ref={digitalRef}
          className={`reveal-card flex ${digitalVisible ? 'is-visible' : ''}`}
        >
          <article className="bento-card tactile-card-interactive group rounded-3xl overflow-hidden flex flex-col w-full">
            <div className="p-3 pb-0">
              <div className="grid grid-cols-2 gap-2.5 h-56 sm:h-64 lg:h-72">
                {digitalServices.images.map((img) => (
                  <div
                    key={img.src}
                    className="relative rounded-2xl overflow-hidden border border-border bg-charcoal/5 h-full"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] will-change-transform"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent"
                    />
                    <span className="absolute bottom-2.5 left-2.5 max-w-[calc(100%-1.25rem)] truncate rounded-full bg-charcoal/85 border border-surface/15 px-2.5 py-1 text-xs font-semibold text-surface">
                      {img.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 sm:p-6 flex flex-col flex-1">
              <div className="flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className="w-10 h-10 rounded-2xl bg-meadow/30 border border-meadow/40 text-charcoal flex items-center justify-center shrink-0"
                >
                  <Code2 className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-heading font-extrabold text-lg sm:text-xl leading-snug text-charcoal">
                    {digitalServices.title}
                  </h2>
                  <p className="text-[15px] text-muted mt-0.5">
                    {digitalServices.subtitle}
                  </p>
                </div>
              </div>

              <ul className="mt-4 divide-y divide-border/80 flex-1">
                {digitalServices.items.map((item) => (
                  <li key={item.title} className="py-3 first:pt-1 last:pb-0 flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-meadow-hover shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <span className="font-heading font-bold text-[15px] text-charcoal">
                        {item.title}
                      </span>
                      <p className="text-[15px] text-muted leading-snug mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>

        {/* Card 2: Computer System Servicing & Hardware Visual Showcase */}
        <div
          ref={hardwareRef}
          className={`reveal-card reveal-delay-1 flex ${hardwareVisible ? 'is-visible' : ''}`}
        >
          <article className="bento-card tactile-card-interactive group rounded-3xl overflow-hidden flex flex-col w-full">
            <div className="p-3 pb-0">
              <div className="grid grid-cols-3 gap-2.5 h-56 sm:h-64 lg:h-72">
                <div className="col-span-2 relative rounded-2xl overflow-hidden border border-border bg-charcoal/5 h-full">
                  <img
                    src={primaryHardwareImg.src}
                    alt={primaryHardwareImg.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] will-change-transform"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent"
                  />
                  <span className="absolute bottom-2.5 left-2.5 max-w-[calc(100%-1.25rem)] truncate rounded-full bg-charcoal/85 border border-surface/15 px-2.5 py-1 text-xs font-semibold text-surface">
                    {primaryHardwareImg.tag}
                  </span>
                </div>

                <div className="flex flex-col gap-2.5 h-full min-h-0">
                  {secondaryHardwareImgs.map((img) => (
                    <div
                      key={img.src}
                      className="relative flex-1 min-h-0 rounded-2xl overflow-hidden border border-border bg-charcoal/5"
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] will-change-transform"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/15 to-transparent"
                      />
                      <span className="absolute bottom-2 left-2 max-w-[calc(100%-1rem)] truncate rounded-full bg-charcoal/85 border border-surface/15 px-2 py-0.5 text-[11px] font-semibold text-surface">
                        {img.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6 flex flex-col flex-1">
              <div className="flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className="w-10 h-10 rounded-2xl bg-charcoal text-meadow shadow-tactile-sm flex items-center justify-center shrink-0"
                >
                  <Wrench className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-heading font-extrabold text-lg sm:text-xl leading-snug text-charcoal">
                    {hardwareServices.title}
                  </h2>
                  <p className="text-[15px] text-muted mt-0.5">
                    {hardwareServices.subtitle}
                  </p>
                </div>
              </div>

              <ul className="mt-4 divide-y divide-border/80 flex-1">
                {hardwareServices.items.map((item) => (
                  <li key={item.title} className="py-2.5 first:pt-1 last:pb-0 flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-charcoal shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <span className="font-heading font-bold text-[15px] text-charcoal">
                        {item.title}
                      </span>
                      <p className="text-[15px] text-muted leading-snug mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>

        {/* Card 3: Full-width 4-Step Hardware Process */}
        <div
          ref={processRef}
          className={`md:col-span-2 reveal-card reveal-delay-2 ${processVisible ? 'is-visible' : ''}`}
        >
          <article className="bento-card tactile-card-interactive rounded-3xl p-5 sm:p-6 lg:p-7">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h2 className="font-heading font-extrabold text-lg sm:text-xl leading-snug text-charcoal">
                  {hardwareProcess.title}
                </h2>
                <p className="text-[15px] text-muted mt-0.5">
                  {hardwareProcess.subtitle}
                </p>
              </div>
            </div>

            <ProcessRailSvg steps={hardwareProcess.steps} />

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {hardwareProcess.steps.map((item, index) => {
                const isLast = index === hardwareProcess.steps.length - 1
                return (
                  <li key={item.step} className="flex flex-col gap-1.5">
                    <div className="rounded-2xl bg-canvas border border-border hover:border-meadow/60 p-4 flex items-start lg:flex-col gap-3 shadow-tactile-sm h-full">
                      <div className="flex items-center justify-between lg:w-full shrink-0">
                        <span className="w-9 h-9 rounded-xl bg-charcoal text-meadow font-heading font-extrabold text-xs flex items-center justify-center shrink-0">
                          {item.step}
                        </span>
                        {!isLast && (
                          <span className="hidden lg:inline-flex" aria-hidden="true">
                            <StepConnectorSvg direction="right" />
                          </span>
                        )}
                      </div>
                      <div className="min-w-0 flex-1 w-full">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-heading font-bold text-[15px] sm:text-base text-charcoal">
                            {item.title}
                          </h3>
                          {!isLast && (
                            <span className="hidden sm:inline-flex lg:hidden" aria-hidden="true">
                              <StepConnectorSvg direction="right" />
                            </span>
                          )}
                        </div>
                        <p className="text-[15px] text-muted leading-relaxed mt-1">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    {!isLast && (
                      <div className="sm:hidden" aria-hidden="true">
                        <StepConnectorSvg direction="down" />
                      </div>
                    )}
                  </li>
                )
              })}
            </ol>

            <div className="mt-4 rounded-2xl bg-canvas border border-border px-4 py-3.5 flex flex-col sm:flex-row items-start gap-2.5 sm:gap-3 shadow-tactile-sm">
              <span className="inline-flex items-center gap-1 rounded-full bg-meadow/30 border border-meadow/40 text-charcoal px-2.5 py-1 text-xs font-bold whitespace-nowrap shrink-0">
                <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{hardwareProcess.boundaryLabel}</span>
              </span>
              <p className="text-[15px] text-muted leading-relaxed">
                {hardwareProcess.boundaryText}
              </p>
            </div>
          </article>
        </div>
      </div>

      {/* Subtle direct pricing note */}
      <div
        ref={pricingRef}
        className={`reveal-card reveal-delay-3 ${pricingVisible ? 'is-visible' : ''}`}
      >
        <div className="bento-card rounded-2xl px-4 py-3 flex items-start sm:items-center gap-2.5 text-[15px] text-muted">
          <MessageCircle
            className="w-4 h-4 text-charcoal shrink-0 mt-0.5 sm:mt-0"
            aria-hidden="true"
          />
          <p className="leading-relaxed">{pricingNote}</p>
        </div>
      </div>
    </section>
  )
}
