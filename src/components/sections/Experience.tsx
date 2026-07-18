import { motion } from 'framer-motion'
import { careerTimeline } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'

export function Experience() {
  return (
    <section id="experience" className="section-padding bg-navy text-cream relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,162,39,0.08),transparent_50%)]" />

      <div className="container-premium relative">
        <SectionHeading
          eyebrow="Career Path"
          title="Experience Timeline"
          description="Two decades of progressive leadership in corporate and commercial law across global markets."
          light
        />

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/60 via-gold/30 to-transparent md:-translate-x-px" />

          <div className="space-y-10 md:space-y-14">
            {careerTimeline.map((item, index) => {
              const isLeft = index % 2 === 0
              return (
                <motion.div
                  key={item.year}
                  className={`relative flex md:items-center ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                >
                  <div
                    className={`ml-12 md:ml-0 md:w-1/2 ${
                      isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'
                    }`}
                  >
                    <div className="glass-dark rounded-2xl p-5 md:p-6 border border-gold/20 hover:border-gold/50 transition-colors group">
                      <p className="text-gold font-display text-2xl font-semibold mb-1">
                        {item.year}
                      </p>
                      <h3 className="font-display text-xl font-medium text-cream mb-2 group-hover:text-gold transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-cream/65 leading-relaxed">{item.description}</p>
                    </div>
                  </div>

                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-navy border-2 border-gold shadow-[0_0_16px_rgba(201,162,39,0.4)] z-10">
                    <div className="h-2.5 w-2.5 rounded-full bg-gold" />
                  </div>

                  <div className="hidden md:block md:w-1/2" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
