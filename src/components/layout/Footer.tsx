import { Mail, MapPin, Phone } from 'lucide-react'
import { firm, navLinks, practiceAreas } from '../../data/content'

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy text-cream">
      <div className="container-premium section-padding !pb-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <a href="#home" className="inline-flex items-center gap-3 mb-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold text-navy font-display text-lg font-bold">
                A
              </span>
              <span className="font-display text-2xl font-semibold">{firm.name}</span>
            </a>
            <p className="text-cream/65 leading-relaxed mb-6 max-w-xs">
              Premier corporate legal counsel for businesses that demand excellence,
              discretion, and results.
            </p>
            <div className="space-y-3 text-sm text-cream/70">
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-gold shrink-0" aria-hidden />
                <span>
                  {firm.address.line1}
                  <br />
                  {firm.address.line2}, {firm.address.city}
                </span>
              </p>
              <a
                href={`tel:${firm.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-2 hover:text-gold transition-colors"
              >
                <Phone className="h-4 w-4 text-gold" aria-hidden />
                {firm.phone}
              </a>
              <a
                href={`mailto:${firm.email}`}
                className="flex items-center gap-2 hover:text-gold transition-colors"
              >
                <Mail className="h-4 w-4 text-gold" aria-hidden />
                {firm.email}
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold mb-5 text-gold">Quick Links</h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-cream/70 hover:text-gold transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold mb-5 text-gold">Practice Areas</h3>
            <ul className="space-y-3">
              {practiceAreas.slice(0, 6).map((area) => (
                <li key={area.id}>
                  <a
                    href="#practice"
                    className="text-cream/70 hover:text-gold transition-colors text-sm"
                  >
                    {area.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold mb-5 text-gold">Legal</h3>
            <ul className="space-y-3 mb-8">
              <li>
                <a href="#contact" className="text-cream/70 hover:text-gold transition-colors text-sm">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#contact" className="text-cream/70 hover:text-gold transition-colors text-sm">
                  Terms of Engagement
                </a>
              </li>
              <li>
                <a href="#appointment" className="text-cream/70 hover:text-gold transition-colors text-sm">
                  Book Consultation
                </a>
              </li>
            </ul>
            <a
              href={firm.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cream/20 text-cream hover:border-gold hover:text-gold transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-cream/50">
          <p>
            © {year} {firm.name}. All rights reserved.
          </p>
          <p>Trust · Expertise · Confidentiality · Success</p>
        </div>
      </div>
    </footer>
  )
}
