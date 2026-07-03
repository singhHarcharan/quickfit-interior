import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { COMPANY } from '../constants'
import { revealViewport } from '../utils'

export default function MapEmbed() {
  return (
    <section aria-label="Our location" className="bg-white pb-20 md:pb-28">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={revealViewport}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl border border-primary/5 shadow-card"
        >
          {/* floating address chip */}
          <div className="absolute left-5 top-5 z-10 hidden max-w-xs rounded-2xl bg-white/90 p-5 shadow-soft backdrop-blur-md sm:block">
            <div className="flex items-center gap-2 text-primary">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-gradient text-primary">
                <MapPin className="h-4.5 w-4.5" />
              </span>
              <h3 className="font-heading font-semibold">Find Us Here</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-body">
              {COMPANY.address.line1}, {COMPANY.address.line2}
              <br />
              {COMPANY.address.city} {COMPANY.address.postcode}
            </p>
            <a
              href="https://www.google.com/maps?q=32+Boultwood+Road,+Beckton,+London+E6+5QQ"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block text-sm font-semibold text-accent-dark hover:underline"
            >
              Get Directions →
            </a>
          </div>

          <iframe
            title={`Map showing ${COMPANY.name} location in Beckton, London`}
            src={COMPANY.mapEmbed}
            width="100%"
            height="460"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            className="block w-full grayscale-[0.2]"
          />
        </motion.div>
      </div>
    </section>
  )
}
