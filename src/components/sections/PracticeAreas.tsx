import {
  Briefcase,
  Building2,
  Calculator,
  FileText,
  GitMerge,
  Lightbulb,
  Scale,
  ShieldCheck,
  Users,
  ArrowUpRight,
  type LucideIcon,
} from 'lucide-react'
import { practiceAreas } from '../../data/content'
import { GlassCard, Reveal, SectionHeading } from '../ui/SectionHeading'

const iconMap: Record<string, LucideIcon> = {
  Building2,
  Briefcase,
  GitMerge,
  FileText,
  Scale,
  ShieldCheck,
  Lightbulb,
  Users,
  Calculator,
}

export function PracticeAreas() {
  return (
    <section
      id="practice"
      className="section-padding bg-white dark:bg-navy-light/40 relative"
    >
      <div className="container-premium">
        <SectionHeading
          eyebrow="Practice Areas"
          title="Expertise Across the Corporate Spectrum"
          description="Comprehensive legal counsel tailored to the full lifecycle of your business — from formation to complex transactions and disputes."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {practiceAreas.map((area, index) => {
            const Icon = iconMap[area.icon] ?? Building2
            return (
              <Reveal key={area.id} delay={index * 0.05}>
                <GlassCard className="group h-full !bg-cream/80 dark:!bg-navy/50 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-gold/0 via-gold/0 to-gold/0 group-hover:from-gold/5 group-hover:to-gold/10 transition-all duration-500 pointer-events-none" />
                  <div className="relative">
                    <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold group-hover:scale-110 group-hover:shadow-[0_0_24px_rgba(201,162,39,0.35)] transition-all duration-300">
                      <Icon className="h-5 w-5" aria-hidden />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-navy dark:text-cream mb-2">
                      {area.title}
                    </h3>
                    <p className="text-sm text-navy-muted dark:text-cream/65 leading-relaxed mb-5">
                      {area.description}
                    </p>
                    <a
                      href="#appointment"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-dark dark:text-gold group-hover:gap-2.5 transition-all"
                    >
                      Learn More
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </GlassCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
