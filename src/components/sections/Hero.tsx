import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { stats } from '../../data/content'
import { AnimatedCounter } from '../ui/AnimatedCounter'
import { Button } from '../ui/Button'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 60])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen overflow-hidden bg-navy text-cream"
      aria-label="Hero"
    >
      {/* Atmospheric layers */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(201,162,39,0.12),transparent_50%),radial-gradient(ellipse_at_80%_60%,rgba(58,80,107,0.4),transparent_55%)]" />
      <motion.div
        className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/3 -right-20 h-96 w-96 rounded-full bg-navy-muted/40 blur-3xl"
        animate={{ x: [0, -30, 0], y: [0, 50, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative container-premium section-padding !pt-32 md:!pt-40 !pb-16 min-h-screen flex flex-col justify-center">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div style={{ y: contentY, opacity }} className="relative z-10">
            <motion.p
              className="mb-5 text-sm font-semibold tracking-[0.25em] uppercase text-gold"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Corporate Legal Counsel
            </motion.p>

            <motion.h1
              className="font-display text-4xl sm:text-5xl xl:text-6xl font-semibold leading-[1.12] mb-6"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Protecting Businesses.{' '}
              <span className="text-gradient-gold">Resolving Complex Legal Challenges.</span>
            </motion.h1>

            <motion.p
              className="text-base md:text-lg text-cream/75 leading-relaxed max-w-xl mb-9"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              With over 20 years of experience in Corporate Law, Mergers & Acquisitions,
              Compliance, Commercial Litigation, and Business Advisory, we help businesses
              make confident legal decisions.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Button href="#appointment">
                Book Consultation
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="#practice" variant="outline" className="!border-cream/40 !text-cream hover:!bg-white/10">
                View Expertise
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative"
            style={{ y: imageY }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div className="relative aspect-[4/5] md:aspect-[5/6] lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80"
                alt="Corporate legal counsel in a professional boardroom setting"
                className="h-full w-full object-cover"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <p className="font-display text-xl md:text-2xl text-cream">Ashworth & Vale</p>
                <p className="text-sm text-cream/70 mt-1">Trusted counsel for discerning businesses</p>
              </div>
            </div>

            <motion.div
              className="absolute -bottom-6 -left-4 md:left-6 glass-dark rounded-2xl px-5 py-4 border border-gold/30"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <p className="text-gold text-sm font-semibold tracking-wide">Since 2003</p>
              <p className="text-cream/80 text-xs mt-0.5">International Practice</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          className="mt-16 md:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md px-5 py-6 text-center hover:border-gold/40 hover:bg-white/[0.07] transition-colors"
            >
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                className="font-display text-3xl md:text-4xl font-semibold text-gold"
              />
              <p className="mt-2 text-sm text-cream/65">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
