import { motion } from 'framer-motion'
import { Award, BookOpen, GraduationCap, Scale } from 'lucide-react'
import { about } from '../../data/content'
import { GlassCard, Reveal, SectionHeading } from '../ui/SectionHeading'

export function About() {
  return (
    <section id="about" className="section-padding bg-cream dark:bg-navy relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold/5 to-transparent pointer-events-none" />

      <div className="container-premium relative">
        <SectionHeading
          eyebrow="About Counsel"
          title="A Legacy of Legal Excellence"
          description="Strategic counsel grounded in integrity, discretion, and a deep understanding of how businesses succeed."
        />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal className="lg:col-span-5" direction="left">
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-xl border border-navy/5 dark:border-white/10">
                <img
                  src={about.portrait}
                  alt={`Professional portrait of ${about.name}`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-5 -right-3 md:right-6 glass rounded-2xl px-5 py-4 max-w-[220px]">
                <p className="font-display text-lg font-semibold text-navy dark:text-cream">
                  {about.name}
                </p>
                <p className="text-xs text-navy-muted dark:text-cream/60 mt-1 leading-snug">
                  {about.title}
                </p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7 space-y-8">
            <Reveal delay={0.1}>
              <h3 className="font-display text-2xl font-semibold text-navy dark:text-cream mb-3">
                Biography
              </h3>
              <p className="text-navy-muted dark:text-cream/70 leading-relaxed">{about.biography}</p>
            </Reveal>

            <Reveal delay={0.15}>
              <h3 className="font-display text-2xl font-semibold text-navy dark:text-cream mb-3">
                Career Journey
              </h3>
              <p className="text-navy-muted dark:text-cream/70 leading-relaxed">{about.journey}</p>
            </Reveal>

            <div className="grid sm:grid-cols-2 gap-4">
              <Reveal delay={0.2}>
                <GlassCard hover={false} className="h-full !p-5">
                  <div className="flex items-center gap-2 text-gold mb-3">
                    <GraduationCap className="h-5 w-5" />
                    <h4 className="font-semibold text-navy dark:text-cream">Education</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-navy-muted dark:text-cream/70">
                    {about.education.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-gold mt-1">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </Reveal>

              <Reveal delay={0.25}>
                <GlassCard hover={false} className="h-full !p-5">
                  <div className="flex items-center gap-2 text-gold mb-3">
                    <Award className="h-5 w-5" />
                    <h4 className="font-semibold text-navy dark:text-cream">Certifications</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-navy-muted dark:text-cream/70">
                    {about.certifications.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-gold mt-1">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </Reveal>

              <Reveal delay={0.3}>
                <GlassCard hover={false} className="h-full !p-5">
                  <div className="flex items-center gap-2 text-gold mb-3">
                    <Scale className="h-5 w-5" />
                    <h4 className="font-semibold text-navy dark:text-cream">Bar Memberships</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-navy-muted dark:text-cream/70">
                    {about.barMemberships.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-gold mt-1">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </Reveal>

              <Reveal delay={0.35}>
                <GlassCard hover={false} className="h-full !p-5">
                  <div className="flex items-center gap-2 text-gold mb-3">
                    <BookOpen className="h-5 w-5" />
                    <h4 className="font-semibold text-navy dark:text-cream">Professional Values</h4>
                  </div>
                  <ul className="space-y-2.5 text-sm">
                    {about.values.map((v) => (
                      <li key={v.title}>
                        <span className="font-semibold text-navy dark:text-cream">{v.title}</span>
                        <span className="text-navy-muted dark:text-cream/65"> — {v.description}</span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Mini timeline strip */}
        <div className="mt-16 md:mt-20 relative">
          <div className="absolute top-5 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent hidden md:block" />
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {['2003', '2008', '2013', '2018', '2025'].map((year, i) => (
              <motion.div
                key={year}
                className="relative text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="mx-auto mb-3 h-3 w-3 rounded-full bg-gold ring-4 ring-gold/20" />
                <p className="font-display text-xl font-semibold text-navy dark:text-cream">{year}</p>
                <p className="text-xs text-navy-muted dark:text-cream/60 mt-1">
                  {['Associate', 'Senior Assoc.', 'Partner', 'Managing Partner', 'Consultant'][i]}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
