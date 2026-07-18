import { Clock, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { firm } from '../../data/content'
import { GlassCard, Reveal, SectionHeading } from '../ui/SectionHeading'

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

export function Contact() {
  const mapSrc =
    'https://maps.google.com/maps?q=Marina%20Bay%20Financial%20Centre%20Singapore&t=&z=15&ie=UTF8&iwloc=&output=embed'

  return (
    <section id="contact" className="section-padding bg-cream dark:bg-navy">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Contact"
          title="Speak With Our Counsel"
          description="Reach us by phone, email, or visit our Financial District office. Confidentiality assured."
        />

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <Reveal direction="left" className="space-y-5">
            <GlassCard hover={false} className="!p-6 md:!p-8 space-y-6">
              <ContactRow
                icon={MapPin}
                title="Office Address"
                content={
                  <>
                    {firm.address.line1}
                    <br />
                    {firm.address.line2}
                    <br />
                    {firm.address.city}
                  </>
                }
              />
              <ContactRow
                icon={Phone}
                title="Phone"
                content={
                  <a href={`tel:${firm.phone.replace(/\s/g, '')}`} className="hover:text-gold transition-colors">
                    {firm.phone}
                  </a>
                }
              />
              <ContactRow
                icon={Mail}
                title="Email"
                content={
                  <a href={`mailto:${firm.email}`} className="hover:text-gold transition-colors">
                    {firm.email}
                  </a>
                }
              />
              <ContactRow
                icon={Clock}
                title="Office Hours"
                content={
                  <>
                    {firm.hours.weekdays}
                    <br />
                    {firm.hours.saturday}
                    <br />
                    {firm.hours.sunday}
                  </>
                }
              />
            </GlassCard>

            <div className="flex flex-wrap gap-3">
              <a
                href={firm.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-navy/10 dark:border-white/15 bg-white/70 dark:bg-navy/40 px-5 py-3 text-sm font-semibold text-navy dark:text-cream hover:border-gold hover:text-gold transition-colors"
              >
                <LinkedInIcon className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={`https://wa.me/${firm.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-navy/10 dark:border-white/15 bg-white/70 dark:bg-navy/40 px-5 py-3 text-sm font-semibold text-navy dark:text-cream hover:border-[#25D366] hover:text-[#25D366] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <div className="h-full min-h-[360px] rounded-3xl overflow-hidden border border-navy/10 dark:border-white/10 shadow-xl">
              <iframe
                title="Office location map"
                src={mapSrc}
                className="h-full w-full min-h-[360px] grayscale-[30%] contrast-[1.05]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function ContactRow({
  icon: Icon,
  title,
  content,
}: {
  icon: LucideIcon
  title: string
  content: ReactNode
}) {
  return (
    <div className="flex gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-gold">
        <Icon className="h-5 w-5" aria-hidden />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-gold mb-1">{title}</p>
        <div className="text-sm text-navy-muted dark:text-cream/70 leading-relaxed">{content}</div>
      </div>
    </div>
  )
}
