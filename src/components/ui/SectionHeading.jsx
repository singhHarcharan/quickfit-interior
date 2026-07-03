import { motion } from 'framer-motion'
import { slideUp, staggerContainer, revealViewport } from '../../utils'
import { cn } from '../../utils'

/**
 * Consistent section header: eyebrow label, large heading, optional subtitle.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  className,
}) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <motion.div
      variants={staggerContainer(0.1)}
      initial="hidden"
      whileInView="show"
      viewport={revealViewport}
      className={cn('max-w-2xl', alignment, className)}
    >
      {eyebrow && (
        <motion.span
          variants={slideUp()}
          className={cn(
            'eyebrow',
            align === 'center' && 'justify-center'
          )}
        >
          <span className="h-px w-8 bg-accent" />
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        variants={slideUp(0.05)}
        className={cn(
          'mt-4 text-3xl font-bold leading-tight sm:text-4xl md:text-[2.75rem]',
          light ? 'text-white' : 'text-primary'
        )}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={slideUp(0.1)}
          className={cn(
            'mt-5 text-base leading-relaxed md:text-lg',
            light ? 'text-white/70' : 'text-body'
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  )
}
