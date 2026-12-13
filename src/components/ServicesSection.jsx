import { Code2, Info, MessageCircle, Wrench } from 'lucide-react'
import { siteConfig } from '../config/siteConfig.js'

export default function ServicesSection() {
  const { digitalServices, hardwareServices, hardwareProcess, pricingNote } =
    siteConfig

  return (
    <section id="services" className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Card 1: Digital Solutions */}
        <article className="rounded-3xl bg-surface border border-border p-5 sm:p-6 flex flex-col">
          <div className="flex items-center gap-3">
            <div
              aria-hidden="true"
              className="w-10 h-10 rounded-2xl bg-meadow/25 text-charcoal flex items-center justify-center shrink-0"
            >
              <Code2 className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="font-heading font-bold text-lg sm:text-xl leading-snug text-charcoal">
                {digitalServices.title}
              </h2>
              <p className="text-[15px] text-muted mt-0.5">
                {digitalServices.subtitle}
              </p>
            </div>
          </div>

          <ul className="mt-5 space-y-3 flex-1">
            {digitalServices.items.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl bg-canvas border border-border p-4"
              >
                <h3 className="font-heading font-semibold text-[15px] sm:text-base text-charcoal">
                  {item.title}
                </h3>
                <p className="text-[15px] text-muted leading-relaxed mt-1">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </article>

        {/* Card 2: Computer System Servicing & Hardware */}
        <article className="rounded-3xl bg-surface border border-border p-5 sm:p-6 flex flex-col">
          <div className="flex items-center gap-3">
            <div
              aria-hidden="true"
              className="w-10 h-10 rounded-2xl bg-charcoal text-meadow flex items-center justify-center shrink-0"
            >
              <Wrench className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="font-heading font-bold text-lg sm:text-xl leading-snug text-charcoal">
                {hardwareServices.title}
              </h2>
              <p className="text-[15px] text-muted mt-0.5">
                {hardwareServices.subtitle}
              </p>
            </div>
          </div>

          <ul className="mt-5 space-y-3 flex-1">
            {hardwareServices.items.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl bg-canvas border border-border p-4"
              >
                <h3 className="font-heading font-semibold text-[15px] sm:text-base text-charcoal">
                  {item.title}
                </h3>
                <p className="text-[15px] text-muted leading-relaxed mt-1">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </article>

        {/* Card 3: Full-width 4-Step Hardware Process */}
        <article className="md:col-span-2 rounded-3xl bg-surface border border-border p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h2 className="font-heading font-bold text-lg sm:text-xl leading-snug text-charcoal">
                {hardwareProcess.title}
              </h2>
              <p className="text-[15px] text-muted mt-0.5">
                {hardwareProcess.subtitle}
              </p>
            </div>
          </div>

          <ol className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {hardwareProcess.steps.map((item) => (
              <li
                key={item.step}
                className="rounded-2xl bg-canvas border border-border p-4 flex items-start gap-3"
              >
                <span className="w-9 h-9 rounded-xl bg-charcoal text-meadow font-heading font-bold text-xs flex items-center justify-center shrink-0">
                  {item.step}
                </span>
                <div className="min-w-0">
                  <h3 className="font-heading font-semibold text-sm sm:text-[15px] text-charcoal">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed mt-1">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-4 rounded-2xl bg-canvas border border-border px-4 py-3.5 flex flex-col sm:flex-row items-start gap-2.5 sm:gap-3">
            <span className="inline-flex items-center gap-1 rounded-full bg-meadow/25 text-charcoal px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0">
              <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{hardwareProcess.boundaryLabel}</span>
            </span>
            <p className="text-[15px] text-muted leading-relaxed">
              {hardwareProcess.boundaryText}
            </p>
          </div>
        </article>
      </div>

      {/* Subtle direct pricing note */}
      <div className="rounded-2xl bg-surface border border-border px-4 py-3 flex items-start sm:items-center gap-2.5 text-[15px] text-muted">
        <MessageCircle
          className="w-4 h-4 text-charcoal shrink-0 mt-0.5 sm:mt-0"
          aria-hidden="true"
        />
        <p className="leading-relaxed">{pricingNote}</p>
      </div>
    </section>
  )
}
