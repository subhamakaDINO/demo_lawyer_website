import { TrendingUp } from 'lucide-react'
import { caseResults } from '../../data/content'
import { GlassCard, Reveal, SectionHeading } from '../ui/SectionHeading'

export function CaseResults() {
  return (
    <section className="section-padding bg-white dark:bg-navy-light/30">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Case Results"
          title="Outcomes That Matter"
          description="Anonymised results from matters where strategic counsel delivered measurable commercial value."
        />

        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
          {caseResults.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <GlassCard className="h-full !bg-cream/90 dark:!bg-navy/60 border-l-4 border-l-gold group">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-gold group-hover:shadow-[0_0_20px_rgba(201,162,39,0.35)] transition-shadow">
                    <TrendingUp className="h-5 w-5" aria-hidden />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold mb-1">
                      {item.title}
                    </p>
                    <h3 className="font-display text-xl md:text-2xl font-semibold text-navy dark:text-cream mb-3">
                      {item.result}
                    </h3>
                    <p className="text-sm text-navy-muted dark:text-cream/65 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
