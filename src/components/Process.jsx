import { motion } from 'framer-motion'
import { processSteps } from '../data'
import { slideUp, staggerContainer, revealViewport } from '../utils'
import SectionHeading from './ui/SectionHeading'

export default function Process() {
  return (
    <section className="section-padding relative overflow-hidden bg-surface">
      <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-accent/5 blur-3xl" />
      <div className="container relative">
        <SectionHeading
          eyebrow="How It Works"
          title="Your Journey From Idea to Installation"
          subtitle="A clear, five-step process designed to keep you informed, involved and completely at ease from start to finish."
        />

        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={revealViewport}
          className="relative mt-16"
        >
          {/* connecting line (desktop) */}
          <div className="absolute left-0 right-0 top-[3.25rem] hidden h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent lg:block" />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {processSteps.map(({ number, icon: Icon, title, text }) => (
              <motion.div
                key={number}
                variants={slideUp()}
                className="group relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 mb-6 flex h-[6.5rem] w-[6.5rem] items-center justify-center rounded-full border border-primary/5 bg-white shadow-soft transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-card">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-accent transition-colors duration-500 group-hover:bg-gold-gradient group-hover:text-primary">
                    <Icon className="h-8 w-8" strokeWidth={1.75} />
                  </span>
                  <span className="absolute -right-1 -top-1 flex h-8 w-8 items-center justify-center rounded-full bg-gold-gradient font-heading text-sm font-bold text-primary shadow-gold">
                    {number}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-primary">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-body">{text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
