import { ArrowDownRight } from 'lucide-react'
import { siteConfig } from '../config/siteConfig.js'

export default function Navbar() {
  const handleContactClick = (event) => {
    const contactEl = document.getElementById('contact')
    if (contactEl) {
      event.preventDefault()
      contactEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-canvas/90 backdrop-blur-md border-b border-border">
      <div className="max-w-3xl mx-auto px-4 py-2.5 flex items-center justify-between gap-3">
        <a
          href="#top"
          className="min-h-[48px] flex items-center gap-2.5 min-w-0 rounded-full pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-meadow"
        >
          <span
            aria-hidden="true"
            className="w-9 h-9 rounded-xl bg-charcoal text-meadow font-heading font-extrabold text-sm flex items-center justify-center shrink-0"
          >
            {siteConfig.logoInitials}
          </span>
          <span className="font-heading font-bold text-charcoal text-sm sm:text-base truncate">
            {siteConfig.teamName}
          </span>
        </a>

        <a
          href="#contact"
          onClick={handleContactClick}
          className="min-h-[48px] px-4 sm:px-5 rounded-full bg-meadow hover:bg-meadow-hover active:scale-[0.98] text-charcoal font-semibold text-sm inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-[background-color,transform] focus:outline-none focus-visible:ring-2 focus-visible:ring-charcoal"
        >
          <span>{siteConfig.nav.ctaLabel}</span>
          <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </header>
  )
}
