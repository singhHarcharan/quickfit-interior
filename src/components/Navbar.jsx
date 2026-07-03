import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { COMPANY, NAV_LINKS } from '../constants'
import { useScrolled, useScrollSpy } from '../hooks/useScrollSpy'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll'
import { scrollToId, cn } from '../utils'
import Button from './ui/Button'
import Logo from './ui/Logo'

const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''))

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled(24)
  const active = useScrollSpy(sectionIds)
  useLockBodyScroll(open)

  const handleNav = (href) => {
    setOpen(false)
    scrollToId(href)
  }

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled
            ? 'border-b border-primary/5 bg-white/80 py-3 shadow-soft backdrop-blur-xl'
            : 'bg-transparent py-5'
        )}
      >
        <nav className="container flex items-center justify-between gap-4">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              handleNav('#home')
            }}
            aria-label={`${COMPANY.name} home`}
          >
            <Logo dark={scrolled} />
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.href.replace('#', '')
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNav(link.href)
                    }}
                    className={cn(
                      'relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300',
                      isActive
                        ? 'text-accent-dark'
                        : scrolled
                          ? 'text-primary/80 hover:text-accent-dark'
                          : 'text-white/90 hover:text-white'
                    )}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent"
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={COMPANY.phoneHref}
              className={cn(
                'flex items-center gap-2 text-sm font-semibold transition-colors',
                scrolled ? 'text-primary hover:text-accent-dark' : 'text-white'
              )}
            >
              <Phone className="h-4 w-4" />
              <span className="hidden xl:inline">{COMPANY.phone}</span>
            </a>
            <Button href="#contact" size="sm">
              Free Quote
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className={cn(
              'flex h-11 w-11 items-center justify-center rounded-full transition lg:hidden',
              scrolled || open
                ? 'bg-primary/5 text-primary'
                : 'bg-white/10 text-white backdrop-blur'
            )}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-primary-dark/50 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 top-0 z-50 flex h-full w-[82%] max-w-sm flex-col bg-white p-6 shadow-card lg:hidden"
            >
              <div className="mb-8 flex items-center justify-between">
                <Logo dark />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/5 text-primary"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault()
                        handleNav(link.href)
                      }}
                      className="block rounded-2xl px-4 py-3.5 text-lg font-medium text-primary transition hover:bg-surface hover:text-accent-dark"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto space-y-4 border-t border-primary/10 pt-6">
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center gap-3 text-primary"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 text-accent-dark">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span className="font-semibold">{COMPANY.phone}</span>
                </a>
                <Button
                  href="#contact"
                  className="w-full"
                  onClick={() => setOpen(false)}
                >
                  Get Free Quote
                </Button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
