import { GraduationCap } from 'lucide-react'
import { siteConfig } from '../config/siteConfig.js'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pb-10">
      <div className="rounded-3xl bg-surface border border-border px-5 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-center sm:text-left">
        <div className="space-y-1">
          <p className="font-heading font-semibold text-sm text-charcoal">
            &copy; {year} {siteConfig.teamName}
          </p>
          <p className="text-[15px] text-muted leading-relaxed">
            {siteConfig.footer.note}
          </p>
        </div>

        <span className="inline-flex items-center justify-center gap-1.5 self-center sm:self-auto rounded-full bg-canvas border border-border px-3 py-1.5 text-xs font-medium text-charcoal text-center shrink-0">
          <GraduationCap className="w-3.5 h-3.5 text-muted shrink-0" aria-hidden="true" />
          <span>{siteConfig.footer.badge}</span>
        </span>
      </div>
    </footer>
  )
}
