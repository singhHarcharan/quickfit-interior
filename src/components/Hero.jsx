import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Star, ShieldCheck, Sparkles } from 'lucide-react'
import { COMPANY } from '../constants'
import { slideUp, staggerContainer, fadeIn } from '../utils'
import Button from './ui/Button'

const trustBadges = [
  { icon: Star, label: '5.0 Rated Service' },
  { icon: ShieldCheck, label: 'Fully Insured' },
  { icon: Sparkles, label: 'Bespoke Craftsmanship' },
]

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  // Subtle parallax on the background image
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.4])

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Background image with parallax */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-20 scale-110">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=80"
          alt="Luxury bespoke interior kitchen by QuickFit"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
      </motion.div>
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-dark/90 via-primary/80 to-primary-dark/70"
      />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_rgba(212,175,55,0.22),_transparent_55%)]" />

      {/* Floating decorative shapes */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <span className="absolute left-[8%] top-[22%] h-24 w-24 animate-float rounded-3xl border border-accent/30 bg-accent/5 backdrop-blur-sm" />
        <span className="absolute right-[12%] top-[28%] h-16 w-16 animate-float-slow rounded-full border border-white/20 bg-white/5" />
        <span className="absolute bottom-[18%] left-[16%] h-14 w-14 animate-float-slow rounded-2xl bg-accent/20 blur-[1px]" />
        <span className="absolute bottom-[26%] right-[20%] h-28 w-28 animate-float rounded-full bg-accent/10 blur-xl" />
      </div>

      {/* Content */}
      <motion.div style={{ y: contentY }} className="container relative pt-28 pb-20">
        <motion.div
          variants={staggerContainer(0.14, 0.1)}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          <motion.span
            variants={slideUp()}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-md"
          >
            <span className="flex h-2 w-2">
              <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-accent opacity-75" />
              <span className="inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Bespoke Interiors Across the UK
          </motion.span>

          <motion.h1
            variants={slideUp(0.05)}
            className="mt-6 text-4xl font-bold leading-[1.08] text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Transform Your Living Space with{' '}
            <span className="text-gradient-gold">Bespoke Interiors</span>
          </motion.h1>

          <motion.p
            variants={slideUp(0.1)}
            className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg"
          >
            From made-to-measure kitchens and fitted wardrobes to luxury media
            walls and premium flooring, {COMPANY.name} delivers exceptional
            craftsmanship across the UK.
          </motion.p>

          <motion.div
            variants={slideUp(0.15)}
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Button href="#contact" size="lg" icon={ArrowRight}>
              Get Free Quote
            </Button>
            <Button href="#projects" size="lg" variant="outline" icon={ArrowRight}>
              Our Projects
            </Button>
          </motion.div>

          {/* Trust badges */}
          <motion.ul
            variants={fadeIn(0.3)}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4"
          >
            {trustBadges.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2.5 text-sm font-medium text-white/80"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 text-accent-light">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                {label}
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#services"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/60 md:flex"
        aria-label="Scroll to services"
      >
        <span className="text-[0.65rem] uppercase tracking-[0.3em]">Scroll</span>
        <span className="flex h-10 w-6 items-start justify-center rounded-full border border-white/30 p-1.5">
          <motion.span
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="h-2 w-1 rounded-full bg-accent"
          />
        </span>
      </motion.a>
    </section>
  )
}
