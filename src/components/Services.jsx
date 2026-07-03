import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Clock, ArrowRight } from 'lucide-react'
import { services } from '../data/services'
import { slideUp, staggerContainer, revealViewport } from '../utils'
import SectionHeading from './ui/SectionHeading'
import LazyImage from './ui/LazyImage'
import Modal from './ui/Modal'
import Button from './ui/Button'

function ServiceCard({ service, onOpen }) {
  const { icon: Icon, title, short } = service
  return (
    <motion.article
      variants={slideUp()}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-primary/5 bg-white p-8 shadow-soft transition-all duration-500 ease-out-expo hover:-translate-y-2 hover:border-accent/30 hover:shadow-card"
    >
      {/* gold glow on hover */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-accent transition-all duration-500 group-hover:bg-gold-gradient group-hover:text-primary">
        <Icon className="h-8 w-8" strokeWidth={1.75} />
      </div>

      <h3 className="text-xl font-semibold text-primary">{title}</h3>
      <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-body">{short}</p>

      <button
        type="button"
        onClick={() => onOpen(service)}
        className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary transition-colors hover:text-accent-dark"
      >
        Learn More
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>
    </motion.article>
  )
}

function ServiceModal({ service, onClose }) {
  if (!service) return null
  const { icon: Icon, title, description, features, image, timeline, priceFrom } =
    service

  return (
    <div className="grid md:grid-cols-2">
      <LazyImage
        src={image}
        alt={title}
        className="h-56 w-full md:h-full"
        imgClassName="md:min-h-[26rem]"
      />
      <div className="p-8 md:p-10">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-gradient text-primary">
          <Icon className="h-7 w-7" strokeWidth={1.75} />
        </div>
        <h3 id="service-modal-title" className="text-2xl font-bold text-primary">
          {title}
        </h3>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-body">
          {description}
        </p>

        <ul className="mt-6 grid gap-3">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-3 text-sm text-primary/90">
              <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-accent/15 text-accent-dark">
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-xs font-semibold text-primary">
            <Clock className="h-4 w-4 text-accent-dark" /> {timeline}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-xs font-semibold text-primary">
            From {priceFrom}
          </span>
        </div>

        <Button
          href="#contact"
          className="mt-8 w-full"
          icon={ArrowRight}
          onClick={onClose}
        >
          Request This Service
        </Button>
      </div>
    </div>
  )
}

export default function Services() {
  const [active, setActive] = useState(null)

  return (
    <section id="services" className="section-padding bg-surface">
      <div className="container">
        <SectionHeading
          eyebrow="What We Do"
          title="Premium Interior Fit-Out Services"
          subtitle="Beautifully designed, expertly installed. Explore the bespoke services that bring our clients' homes and workspaces to life."
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={revealViewport}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} onOpen={setActive} />
          ))}
        </motion.div>
      </div>

      <Modal
        open={Boolean(active)}
        onClose={() => setActive(null)}
        labelledBy="service-modal-title"
      >
        <ServiceModal service={active} onClose={() => setActive(null)} />
      </Modal>
    </section>
  )
}
