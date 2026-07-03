import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { faqs } from '../data'
import { slideUp, staggerContainer, revealViewport } from '../utils'
import SectionHeading from './ui/SectionHeading'
import Button from './ui/Button'

function AccordionItem({ faq, isOpen, onToggle, index }) {
  const contentId = `faq-content-${index}`
  const buttonId = `faq-button-${index}`
  return (
    <motion.div
      variants={slideUp()}
      className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
        isOpen
          ? 'border-accent/40 bg-white shadow-soft'
          : 'border-primary/10 bg-white/60'
      }`}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={contentId}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        >
          <span className="text-base font-semibold text-primary md:text-lg">
            {faq.q}
          </span>
          <span
            className={`flex h-9 w-9 flex-none items-center justify-center rounded-full transition-all duration-300 ${
              isOpen
                ? 'rotate-45 bg-gold-gradient text-primary'
                : 'bg-primary/5 text-primary'
            }`}
          >
            <Plus className="h-5 w-5" />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={contentId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="px-6 pb-6 text-[0.95rem] leading-relaxed text-body">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="section-padding bg-surface">
      <div className="container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Left intro */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title="Questions? We Have Answers"
            subtitle="Everything you need to know about working with QuickFit. Can't find what you're looking for? We're only a message away."
          />
          <div className="mt-8 hidden lg:block">
            <Button href="#contact" variant="dark">
              Ask Us Anything
            </Button>
          </div>
        </div>

        {/* Accordion */}
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={revealViewport}
          className="flex flex-col gap-4"
        >
          {faqs.map((faq, i) => (
            <AccordionItem
              key={faq.q}
              faq={faq}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
