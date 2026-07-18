import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { useEffect, useState } from 'react'
import { testimonials } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const active = testimonials[index]

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)
  const next = () => setIndex((i) => (i + 1) % testimonials.length)

  return (
    <section id="testimonials" className="section-padding bg-cream dark:bg-navy overflow-hidden">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Client Voices"
          title="Trusted by Business Leaders"
          description="What discerning clients say about partnering with Ashworth & Vale."
        />

        <div className="relative max-w-4xl mx-auto">
          <div className="glass rounded-3xl p-8 md:p-12 min-h-[320px] flex flex-col justify-center relative overflow-hidden">
            <Quote className="absolute top-6 right-8 h-16 w-16 text-gold/15" aria-hidden />

            <AnimatePresence mode="wait">
              <motion.div
                key={active.name}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
              >
                <div className="flex gap-1 mb-5" aria-label={`${active.rating} out of 5 stars`}>
                  {Array.from({ length: active.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-gold text-gold" />
                  ))}
                </div>

                <blockquote className="font-display text-xl md:text-2xl lg:text-3xl text-navy dark:text-cream leading-relaxed mb-8">
                  “{active.quote}”
                </blockquote>

                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <p className="font-semibold text-navy dark:text-cream">{active.name}</p>
                    <p className="text-sm text-navy-muted dark:text-cream/60">{active.role}</p>
                  </div>
                  <div className="flex h-12 items-center rounded-xl border border-navy/10 dark:border-white/10 px-5 font-display text-lg font-semibold text-gold tracking-wide">
                    {active.company}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 dark:border-white/15 text-navy dark:text-cream hover:border-gold hover:text-gold transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? 'w-8 bg-gold' : 'w-2 bg-navy/20 dark:bg-white/20'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 dark:border-white/15 text-navy dark:text-cream hover:border-gold hover:text-gold transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Logo strip */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 md:gap-10 opacity-60">
            {testimonials.map((t) => (
              <span
                key={t.company}
                className="font-display text-lg md:text-xl tracking-widest uppercase text-navy dark:text-cream"
              >
                {t.company}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
