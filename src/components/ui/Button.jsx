import { motion } from 'framer-motion'
import { cn, scrollToId } from '../../utils'

const base =
  'relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-heading font-semibold tracking-wide transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60'

const sizes = {
  sm: 'px-5 py-2.5 text-sm',
  md: 'px-7 py-3.5 text-sm md:text-base',
  lg: 'px-9 py-4 text-base',
}

const variants = {
  primary: 'bg-gold-gradient text-primary shadow-gold hover:shadow-lg',
  dark: 'bg-primary text-white shadow-soft hover:bg-primary-dark',
  outline:
    'border-2 border-white/70 text-white hover:border-white bg-white/0 hover:bg-white/10 backdrop-blur-sm',
  outlineDark:
    'border-2 border-primary/20 text-primary hover:border-accent hover:text-accent-dark',
  ghost: 'text-primary hover:text-accent-dark',
}

/**
 * Versatile button. Renders <a>, <button>, or an in-page smooth-scroll link
 * depending on props. Includes a gold ripple / sheen on hover.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  type = 'button',
  className,
  icon: Icon,
  iconRight = true,
  ...rest
}) {
  const classes = cn(base, sizes[size], variants[variant], className)

  const content = (
    <>
      {/* sheen sweep */}
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      {Icon && !iconRight && <Icon className="h-4 w-4" strokeWidth={2.2} />}
      <span className="relative z-10">{children}</span>
      {Icon && iconRight && <Icon className="h-4 w-4" strokeWidth={2.2} />}
    </>
  )

  const motionProps = {
    whileHover: { scale: 1.035 },
    whileTap: { scale: 0.97 },
    className: cn('group', classes),
  }

  // In-page anchor → smooth scroll
  if (href?.startsWith('#')) {
    return (
      <motion.a
        href={href}
        onClick={(e) => {
          e.preventDefault()
          scrollToId(href)
          onClick?.(e)
        }}
        {...motionProps}
        {...rest}
      >
        {content}
      </motion.a>
    )
  }

  if (href) {
    return (
      <motion.a href={href} {...motionProps} {...rest}>
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button type={type} onClick={onClick} {...motionProps} {...rest}>
      {content}
    </motion.button>
  )
}
