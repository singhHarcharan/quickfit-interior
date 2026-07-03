import { motion } from 'framer-motion'
import { stats } from '../data'
import { useCountUp } from '../hooks/useCountUp'
import { slideUp, staggerContainer, revealViewport } from '../utils'

function StatItem({ value, suffix, label }) {
  const { count, ref } = useCountUp(value, { duration: 2200 })
  return (
    <motion.div variants={slideUp()} className="text-center">
      <div
        ref={ref}
        className="font-heading text-4xl font-bold text-primary sm:text-5xl md:text-6xl"
      >
        <span className="text-gradient-gold">
          {count}
          {suffix}
        </span>
      </div>
      <p className="mt-2 text-sm font-medium uppercase tracking-wider text-body sm:text-base">
        {label}
      </p>
    </motion.div>
  )
}

export default function Stats() {
  return (
    <section className="relative -mt-16 z-10">
      <div className="container">
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={revealViewport}
          className="grid grid-cols-2 gap-6 rounded-4xl border border-primary/5 bg-white p-8 shadow-card sm:p-10 lg:grid-cols-4 lg:gap-8"
        >
          {stats.map((stat, i) => (
            <div key={stat.label} className="relative">
              {i !== 0 && (
                <span className="absolute -left-3 top-1/2 hidden h-12 -translate-y-1/2 w-px bg-primary/10 lg:block" />
              )}
              <StatItem {...stat} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
