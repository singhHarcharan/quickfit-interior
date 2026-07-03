import { motion } from 'framer-motion'
import { ArrowRight, Phone } from 'lucide-react'
import { COMPANY } from '../constants'
import { revealViewport, slideUp, staggerContainer } from '../utils'
import Button from './ui/Button'

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-primary py-20 md:py-28">
      {/* background image + overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=80"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="h-full w-full object-cover opacity-20"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-primary-dark via-primary/90 to-primary-dark/80" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,175,55,0.18),_transparent_60%)]" />

      {/* floating shapes */}
      <span className="pointer-events-none absolute left-[10%] top-10 h-20 w-20 animate-float rounded-3xl border border-accent/20" />
      <span className="pointer-events-none absolute bottom-10 right-[12%] h-16 w-16 animate-float-slow rounded-full bg-accent/10" />

      <motion.div
        variants={staggerContainer(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={revealViewport}
        className="container relative text-center"
      >
        <motion.span
          variants={slideUp()}
          className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent-light"
        >
          Free, No-Obligation Quote
        </motion.span>

        <motion.h2
          variants={slideUp(0.05)}
          className="mx-auto mt-6 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl"
        >
          Ready to Transform Your Home?
        </motion.h2>

        <motion.p
          variants={slideUp(0.1)}
          className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg"
        >
          Let's bring your vision to life with bespoke craftsmanship and premium
          materials. Book your free consultation with {COMPANY.shortName} today.
        </motion.p>

        <motion.div
          variants={slideUp(0.15)}
          className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button href="#contact" size="lg" icon={ArrowRight}>
            Request Your Free Quote
          </Button>
          <Button href={COMPANY.phoneHref} size="lg" variant="outline" icon={Phone} iconRight={false}>
            {COMPANY.phone}
          </Button>
        </motion.div>
      </motion.div>
    </section>
  )
}
