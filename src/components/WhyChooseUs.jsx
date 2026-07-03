import { motion } from 'framer-motion'
import { whyChooseUs } from '../data'
import { scaleIn, staggerContainer, revealViewport } from '../utils'
import SectionHeading from './ui/SectionHeading'

export default function WhyChooseUs() {
  return (
    <section className="section-padding relative overflow-hidden bg-primary">
      {/* ambient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(212,175,55,0.12),_transparent_60%)]" />
      <div className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-accent/5 blur-3xl" />

      <div className="container relative">
        <SectionHeading
          light
          eyebrow="Why Choose Us"
          title="The QuickFit Difference"
          subtitle="We combine craftsmanship, premium materials and a customer-first attitude to deliver interiors that stand the test of time."
        />

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={revealViewport}
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {whyChooseUs.map(({ icon: Icon, title, text }) => (
            <motion.div
              key={title}
              variants={scaleIn()}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl transition-colors duration-500 hover:border-accent/40 hover:bg-white/[0.08]"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-gradient text-primary shadow-gold transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                <Icon className="h-7 w-7" strokeWidth={1.85} />
              </div>
              <h3 className="text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/60">{text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
