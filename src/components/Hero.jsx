import { CheckCircle2, Zap } from 'lucide-react'
import { siteConfig } from '../config/siteConfig.js'

export default function Hero() {
  const { brand, guarantee } = siteConfig

  return (
    <section id="top" className="space-y-4">
      <div className="rounded-3xl bg-surface border border-border p-5 sm:p-7">
        <div className="flex items-start gap-3.5">
          <div
            aria-hidden="true"
            className="w-12 h-12 rounded-2xl bg-charcoal text-meadow font-heading font-extrabold text-lg flex items-center justify-center shrink-0"
          >
            {siteConfig.logoInitials}
          </div>

          <div className="min-w-0">
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl leading-tight tracking-tight text-charcoal">
              {siteConfig.teamName}
            </h1>
            <p className="text-[15px] font-medium text-muted mt-0.5">
              {brand.subtitle}
            </p>
          </div>
        </div>

        <p className="text-muted text-[15px] sm:text-base leading-relaxed mt-5">
          {brand.mission}
        </p>
      </div>

      <div className="rounded-3xl bg-charcoal border border-charcoal-secondary p-5 sm:p-7 text-surface">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-meadow text-charcoal px-3.5 py-1.5 text-xs sm:text-sm font-bold tracking-tight">
          <Zap className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{guarantee.badge}</span>
        </div>

        <h2 className="font-heading font-bold text-xl sm:text-2xl leading-snug text-surface mt-4">
          {guarantee.title}
        </h2>

        <p className="text-surface/80 text-[15px] sm:text-base leading-relaxed mt-2.5">
          {guarantee.description}
        </p>

        <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {guarantee.highlights.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 rounded-2xl bg-charcoal-secondary px-4 py-3 text-[15px] font-medium text-surface"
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
    </section>
  )
}
