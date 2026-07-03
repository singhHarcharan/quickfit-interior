import { motion } from 'framer-motion'
import { slideUp, revealViewport } from '../../utils'

/**
 * Lightweight scroll-reveal wrapper. Pass a custom `variants` or use the
 * default slide-up. Handy for wrapping arbitrary blocks.
 */
export default function Reveal({
  children,
  variants,
  delay = 0,
  className,
  as = 'div',
  ...rest
}) {
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag
      variants={variants || slideUp(delay)}
      initial="hidden"
      whileInView="show"
      viewport={revealViewport}
      className={className}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
