import { Check, Lock, MessageSquare, Target, Trophy, type LucideIcon } from 'lucide-react'
import { whyChooseUs } from '../../data/content'
import { GlassCard, Reveal, SectionHeading } from '../ui/SectionHeading'

const iconMap: Record<string, LucideIcon> = {
  Target,
  MessageSquare,
  Lock,
  Trophy,
}

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-cream dark:bg-navy">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Counsel Built on Trust"
          description="Four pillars that define how we partner with every client — from first consultation to final resolution."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {whyChooseUs.map((item, index) => {
            const Icon = iconMap[item.icon] ?? Check
            return (
              <Reveal key={item.title} delay={index * 0.08}>
                <GlassCard className="h-full text-center group">
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-dark to-gold text-navy shadow-[0_8px_24px_rgba(201,162,39,0.3)] group-hover:scale-110 transition-transform duration-300">
                    <Icon className="h-6 w-6" aria-hidden />
                  </div>
                  <div className="flex items-center justify-center gap-1.5 mb-3">
                    <Check className="h-4 w-4 text-gold" aria-hidden />
                    <h3 className="font-display text-lg font-semibold text-navy dark:text-cream">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-navy-muted dark:text-cream/65 leading-relaxed">
                    {item.description}
                  </p>
                </GlassCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
