import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, EffectCoverflow } from 'swiper/modules'
import { Star, Quote } from 'lucide-react'
import { motion } from 'framer-motion'
import { testimonials } from '../data'
import { revealViewport } from '../utils'
import SectionHeading from './ui/SectionHeading'

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/effect-coverflow'

function Stars({ rating }) {
  return (
    <div
      className="flex gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={i < rating ? 'h-4.5 w-4.5 fill-accent text-accent' : 'h-4.5 w-4.5 text-primary/20'}
        />
      ))}
    </div>
  )
}

function TestimonialCard({ t }) {
  return (
    <figure className="flex h-full flex-col rounded-3xl border border-primary/5 bg-white p-8 shadow-soft">
      <Quote className="h-9 w-9 text-accent/30" />
      <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-body">
        “{t.review}”
      </blockquote>
      <div className="mt-6 flex items-center gap-4 border-t border-primary/5 pt-6">
        <img
          src={t.avatar}
          alt={t.name}
          loading="lazy"
          className="h-14 w-14 rounded-full object-cover ring-2 ring-accent/30"
        />
        <figcaption>
          <p className="font-semibold text-primary">{t.name}</p>
          <p className="text-sm text-body">{t.location}</p>
          <div className="mt-1.5">
            <Stars rating={t.rating} />
          </div>
        </figcaption>
      </div>
    </figure>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding overflow-hidden bg-white">
      <div className="container">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by Homeowners Across the UK"
          subtitle="We measure our success by the smiles at handover. Here's what our clients say about working with QuickFit."
        />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={revealViewport}
        transition={{ duration: 0.6 }}
        className="mt-16"
      >
        <Swiper
          modules={[Autoplay, Pagination, EffectCoverflow]}
          className="testimonial-swiper !px-5 !pb-16"
          spaceBetween={28}
          loop
          autoplay={{ delay: 4200, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          grabCursor
          breakpoints={{
            0: { slidesPerView: 1.1, centeredSlides: true },
            640: { slidesPerView: 2, centeredSlides: false },
            1024: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id} className="h-auto">
              <TestimonialCard t={t} />
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>
    </section>
  )
}
