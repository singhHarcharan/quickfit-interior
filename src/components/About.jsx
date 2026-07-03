import { motion } from 'framer-motion'
import { Target, Eye, Award, HeartHandshake, ArrowRight } from 'lucide-react'
import { COMPANY } from '../constants'
import { slideRight, slideLeft, staggerContainer, slideUp, revealViewport } from '../utils'
import LazyImage from './ui/LazyImage'
import Button from './ui/Button'
import { useCountUp } from '../hooks/useCountUp'

const pillars = [
  {
    icon: Target,
    title: 'Our Mission',
    text: 'To craft bespoke interiors that blend beautiful design with flawless functionality — delivered on time, on budget and beyond expectation.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    text: "To be the UK's most trusted name in bespoke kitchens, wardrobes and premium fit-outs, one exceptional space at a time.",
  },
  {
    icon: Award,
    title: 'Premium Craftsmanship',
    text: 'Meticulous attention to detail and premium materials on every project, from the first cut to the final finish.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer-First',
    text: 'We listen, advise and adapt around you — your ideas lead, and our expertise makes them real.',
  },
]

function ExperienceBadge() {
  const { count, ref } = useCountUp(10, { duration: 1800 })
  return (
    <div
      ref={ref}
      className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-white p-5 shadow-card sm:block"
    >
      <div className="flex items-center gap-4">
        <span className="font-heading text-4xl font-bold text-gradient-gold">
          {count}+
        </span>
        <span className="text-sm font-medium leading-tight text-primary">
          Years of
          <br />
          Excellence
        </span>
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="section-padding overflow-hidden bg-white">
      <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Image side */}
        <motion.div
          variants={slideRight()}
          initial="hidden"
          whileInView="show"
          viewport={revealViewport}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-4xl shadow-card">
            <LazyImage
              src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1100&q=80"
              alt="QuickFit craftsman installing a bespoke fitted kitchen"
              className="aspect-[4/5] w-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
          </div>

          {/* secondary floating image */}
          <div className="absolute -right-4 -top-6 hidden h-40 w-32 overflow-hidden rounded-3xl border-4 border-white shadow-card md:block lg:h-48 lg:w-40">
            <LazyImage
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=500&q=80"
              alt="Detail of a luxury media wall"
              className="h-full w-full"
            />
          </div>

          <ExperienceBadge />
        </motion.div>

        {/* Content side */}
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={revealViewport}
        >
          <motion.span variants={slideUp()} className="eyebrow">
            <span className="h-px w-8 bg-accent" />
            About QuickFit
          </motion.span>

          <motion.h2
            variants={slideUp(0.05)}
            className="mt-4 text-3xl font-bold leading-tight text-primary sm:text-4xl md:text-[2.6rem]"
          >
            Craftsmanship You Can See, Service You Can Trust
          </motion.h2>

          <motion.p
            variants={slideUp(0.1)}
            className="mt-5 text-base leading-relaxed text-body md:text-lg"
          >
            Founded and led by {COMPANY.owner}, {COMPANY.name} designs and
            installs bespoke kitchens, custom wardrobes, media walls, feature
            walls, reception areas and premium flooring across the UK. We built
            our reputation the honest way — through immaculate workmanship,
            premium materials and a genuine, customer-first approach.
          </motion.p>

          <motion.p
            variants={slideUp(0.15)}
            className="mt-4 text-base leading-relaxed text-body"
          >
            Every project is treated as if it were our own home. From the first
            consultation to the final inspection, our experienced installation
            team takes care of every detail so you can simply enjoy the result.
          </motion.p>

          <motion.div
            variants={slideLeft(0.2)}
            className="mt-8 grid gap-5 sm:grid-cols-2"
          >
            {pillars.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-accent/12 text-accent-dark">
                  <Icon className="h-5.5 w-5.5" strokeWidth={1.9} />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-primary">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-body">{text}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div variants={slideUp(0.25)} className="mt-9">
            <Button href="#contact" icon={ArrowRight}>
              Start Your Project
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
