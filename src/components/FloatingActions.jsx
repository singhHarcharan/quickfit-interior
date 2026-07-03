import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Phone, MessageCircle, X, Sparkles } from 'lucide-react'
import { COMPANY } from '../constants'
import { useScrolled } from '../hooks/useScrollSpy'
import { scrollToId } from '../utils'

// WhatsApp deep link (strip non-digits from the phone number)
const waNumber = COMPANY.phone.replace(/\D/g, '')
const waHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(
  "Hi QuickFit, I'd like a free quote for my project."
)}`

export default function FloatingActions() {
  const [open, setOpen] = useState(false)
  const visible = useScrolled(600)

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3"
        >
          <AnimatePresence>
            {open && (
              <>
                <motion.a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 12, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.8 }}
                  className="flex items-center gap-3 rounded-full bg-white py-2.5 pl-4 pr-5 shadow-card"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white">
                    <MessageCircle className="h-4.5 w-4.5" />
                  </span>
                  <span className="text-sm font-semibold text-primary">
                    WhatsApp
                  </span>
                </motion.a>
                <motion.a
                  href={COMPANY.phoneHref}
                  initial={{ opacity: 0, y: 12, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.8 }}
                  transition={{ delay: 0.05 }}
                  className="flex items-center gap-3 rounded-full bg-white py-2.5 pl-4 pr-5 shadow-card"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-accent">
                    <Phone className="h-4.5 w-4.5" />
                  </span>
                  <span className="text-sm font-semibold text-primary">Call</span>
                </motion.a>
                <motion.button
                  type="button"
                  onClick={() => {
                    scrollToId('#contact')
                    setOpen(false)
                  }}
                  initial={{ opacity: 0, y: 12, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.8 }}
                  transition={{ delay: 0.1 }}
                  className="flex items-center gap-3 rounded-full bg-white py-2.5 pl-4 pr-5 shadow-card"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-gradient text-primary">
                    <Sparkles className="h-4.5 w-4.5" />
                  </span>
                  <span className="text-sm font-semibold text-primary">
                    Free Quote
                  </span>
                </motion.button>
              </>
            )}
          </AnimatePresence>

          <motion.button
            type="button"
            onClick={() => setOpen((v) => !v)}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            aria-label={open ? 'Close quick actions' : 'Open quick actions'}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-gold-gradient text-primary shadow-gold"
          >
            <motion.span animate={{ rotate: open ? 90 : 0 }}>
              {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
            </motion.span>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
