import { useMemo, useState, useCallback, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { createPortal } from 'react-dom'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import { gallery, galleryCategories } from '../data/gallery'
import { revealViewport, cn } from '../utils'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll'
import SectionHeading from './ui/SectionHeading'
import LazyImage from './ui/LazyImage'
import FilterPills from './ui/FilterPills'

function Lightbox({ items, index, onClose, onNav }) {
  useLockBodyScroll(index !== null)

  useEffect(() => {
    if (index === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(1)
      if (e.key === 'ArrowLeft') onNav(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, onClose, onNav])

  const item = index !== null ? items[index] : null

  return createPortal(
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-primary-dark/95 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button
            type="button"
            aria-label="Close gallery"
            onClick={onClose}
            className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:rotate-90 hover:bg-accent hover:text-primary"
          >
            <X className="h-6 w-6" />
          </button>

          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation()
              onNav(-1)
            }}
            className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-accent hover:text-primary md:left-8"
          >
            <ChevronLeft className="h-7 w-7" />
          </button>

          <motion.figure
            key={item.id}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-5xl"
          >
            <img
              src={item.src.replace('w=900', 'w=1400')}
              alt={item.alt}
              className="max-h-[80vh] w-auto rounded-2xl object-contain shadow-card"
            />
            <figcaption className="mt-4 text-center text-sm text-white/70">
              <span className="font-semibold text-accent-light">
                {item.category}
              </span>{' '}
              — {item.alt}
            </figcaption>
          </motion.figure>

          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation()
              onNav(1)
            }}
            className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-accent hover:text-primary md:right-8"
          >
            <ChevronRight className="h-7 w-7" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}

export default function Gallery() {
  const [filter, setFilter] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const filtered = useMemo(
    () =>
      filter === 'All' ? gallery : gallery.filter((g) => g.category === filter),
    [filter]
  )

  const navigate = useCallback(
    (dir) => {
      setLightboxIndex((prev) => {
        if (prev === null) return prev
        return (prev + dir + filtered.length) % filtered.length
      })
    },
    [filtered.length]
  )

  return (
    <section id="gallery" className="section-padding bg-white">
      <div className="container">
        <SectionHeading
          eyebrow="Gallery"
          title="A Closer Look at Our Craft"
          subtitle="Browse the finishes, textures and details that define a QuickFit interior. Tap any image to view it full size."
        />

        <div className="mt-10">
          <FilterPills
            idBase="gallery"
            options={galleryCategories}
            active={filter}
            onChange={setFilter}
          />
        </div>

        {/* Masonry via CSS columns */}
        <motion.div
          layout
          initial="hidden"
          whileInView="show"
          viewport={revealViewport}
          className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5"
        >
          <AnimatePresence>
            {filtered.map((item, i) => (
              <motion.button
                type="button"
                key={item.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.05 }}
                onClick={() => setLightboxIndex(i)}
                aria-label={`View ${item.alt}`}
                className={cn(
                  'group relative block w-full break-inside-avoid overflow-hidden rounded-3xl shadow-soft',
                  item.span === 'tall' ? 'aspect-[3/4]' : 'aspect-square'
                )}
              >
                <LazyImage
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700 ease-out-expo group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-primary-dark/0 transition-colors duration-500 group-hover:bg-primary-dark/40">
                  <span className="flex h-12 w-12 scale-0 items-center justify-center rounded-full bg-white/90 text-primary transition-transform duration-500 group-hover:scale-100">
                    <ZoomIn className="h-5 w-5" />
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <Lightbox
        items={filtered}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNav={navigate}
      />
    </section>
  )
}
