// Shared Framer Motion variants + small helpers.

export const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] } },
})

export const slideUp = (delay = 0, distance = 40) => ({
  hidden: { opacity: 0, y: distance },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
  },
})

export const slideLeft = (delay = 0, distance = 60) => ({
  hidden: { opacity: 0, x: distance },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
  },
})

export const slideRight = (delay = 0, distance = 60) => ({
  hidden: { opacity: 0, x: -distance },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
  },
})

export const scaleIn = (delay = 0) => ({
  hidden: { opacity: 0, scale: 0.92 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
  },
})

// Parent container that staggers its children.
export const staggerContainer = (stagger = 0.12, delayChildren = 0) => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren },
  },
})

// Standard viewport config for scroll-reveal sections.
export const revealViewport = { once: true, amount: 0.2, margin: '0px 0px -80px 0px' }

// Smooth-scroll to an in-page anchor, accounting for the sticky navbar.
export const scrollToId = (href) => {
  if (!href?.startsWith('#')) return
  const el = document.querySelector(href)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export const cn = (...classes) => classes.filter(Boolean).join(' ')
