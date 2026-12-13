import { useEffect, useRef, useState } from 'react'
import { Check, Clock, Copy, ExternalLink, Mail } from 'lucide-react'
import { CONTACT_EMAIL, siteConfig } from '../config/siteConfig.js'

export default function ContactSection() {
  const { contact } = siteConfig
  const [copied, setCopied] = useState(false)
  const timerRef = useRef(null)

  const encodedSubject = encodeURIComponent(contact.subject)
  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodedSubject}`
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodedSubject}`

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  const fallbackCopy = (text) => {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.left = '-9999px'
    document.body.appendChild(textarea)
    textarea.select()
    let success = false
    try {
      success = document.execCommand('copy')
    } catch {
      success = false
    }
    document.body.removeChild(textarea)
    return success
  }

  const handleCopyEmail = async () => {
    let copiedOk = false
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(CONTACT_EMAIL)
        copiedOk = true
      } catch {
        copiedOk = fallbackCopy(CONTACT_EMAIL)
      }
    } else {
      copiedOk = fallbackCopy(CONTACT_EMAIL)
    }

    if (copiedOk) {
      setCopied(true)
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
      timerRef.current = setTimeout(() => {
        setCopied(false)
      }, 2000)
    }
  }

  return (
    <section id="contact" className="scroll-mt-24">
      <div className="rounded-3xl bg-surface border border-border p-5 sm:p-7">
        {!contact.emailActive && (
          <div className="inline-flex items-center gap-1.5 rounded-full bg-canvas border border-border px-3 py-1.5 text-xs font-medium text-muted mb-4">
            <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{contact.statusBadge}</span>
          </div>
        )}

        <h2 className="font-heading font-extrabold text-xl sm:text-2xl leading-snug text-charcoal">
          {contact.heading}
        </h2>
        <p className="text-muted text-[15px] sm:text-base leading-relaxed mt-2">
          {contact.description}
        </p>

        <div className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-canvas border border-border px-3.5 py-2 text-[15px] font-medium text-charcoal break-all">
          <Mail className="w-4 h-4 text-muted shrink-0" aria-hidden="true" />
          <span>{CONTACT_EMAIL}</span>
        </div>

        <div className="mt-5 flex flex-col gap-3">
          <a
            href={mailtoHref}
            className="min-h-[52px] w-full rounded-full bg-meadow hover:bg-meadow-hover active:scale-[0.98] text-charcoal font-bold text-base inline-flex items-center justify-center gap-2 px-6 transition-[background-color,transform] focus:outline-none focus-visible:ring-2 focus-visible:ring-charcoal"
          >
            <Mail className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{contact.primaryCta}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="min-h-[48px] w-full rounded-full bg-canvas hover:bg-border/50 active:scale-[0.98] border border-border text-charcoal font-semibold text-sm inline-flex items-center justify-center gap-2 px-5 transition-[background-color,transform] focus:outline-none focus-visible:ring-2 focus-visible:ring-meadow"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-charcoal shrink-0" aria-hidden="true" />
                <span>{contact.copiedFeedback}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-muted shrink-0" aria-hidden="true" />
                <span>{contact.copyCta}</span>
              </>
            )}
          </button>

          <a
            href={gmailHref}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] w-full rounded-full text-muted hover:text-charcoal text-sm font-medium inline-flex items-center justify-center gap-1.5 px-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-meadow"
          >
            <span>{contact.gmailCta}</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
