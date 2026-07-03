import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, ArrowUp } from 'lucide-react'
import { FaInstagram as Instagram } from 'react-icons/fa'
import { COMPANY, NAV_LINKS } from '../constants'
import { services } from '../data/services'
import { scrollToId } from '../utils'
import Logo from './ui/Logo'

export default function Footer() {
  const year = new Date().getFullYear()

  const handleAnchor = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      scrollToId(href)
    }
  }

  return (
    <footer className="relative overflow-hidden bg-primary-dark text-white/70">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(212,175,55,0.1),_transparent_55%)]" />

      <div className="container relative">
        {/* Top */}
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              Bespoke kitchens, wardrobes, media walls and premium fit-outs,
              expertly designed and installed across the United Kingdom.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={COMPANY.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white transition hover:bg-gold-gradient hover:text-primary"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={COMPANY.emailHref}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white transition hover:bg-gold-gradient hover:text-primary"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href={COMPANY.phoneHref}
                aria-label="Phone"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white transition hover:bg-gold-gradient hover:text-primary"
              >
                <Phone className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-heading text-base font-semibold text-white">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleAnchor(e, link.href)}
                    className="transition hover:text-accent-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading text-base font-semibold text-white">
              Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <a
                    href="#services"
                    onClick={(e) => handleAnchor(e, '#services')}
                    className="transition hover:text-accent-light"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-base font-semibold text-white">
              Get In Touch
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 flex-none text-accent" />
                <span>{COMPANY.address.full}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 flex-none text-accent" />
                <a href={COMPANY.phoneHref} className="hover:text-accent-light">
                  {COMPANY.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 flex-none text-accent" />
                <a href={COMPANY.emailHref} className="hover:text-accent-light">
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="h-5 w-5 flex-none text-accent" />
                <a
                  href={COMPANY.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent-light"
                >
                  {COMPANY.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-xs text-white/50 sm:flex-row">
          <p>
            © {year} {COMPANY.name}. All rights reserved. · Company No.{' '}
            {COMPANY.companyNumber}
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="transition hover:text-accent-light">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition hover:text-accent-light">
              Terms &amp; Conditions
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-white transition hover:bg-gold-gradient hover:text-primary"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
