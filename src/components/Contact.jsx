import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  UploadCloud,
  CheckCircle2,
  Loader2,
} from 'lucide-react'
import { FaInstagram as Instagram } from 'react-icons/fa'
import { COMPANY, SERVICE_OPTIONS, BUDGET_OPTIONS } from '../constants'
import { slideRight, slideLeft, revealViewport } from '../utils'
import SectionHeading from './ui/SectionHeading'

const inputBase =
  'w-full rounded-xl border border-primary/10 bg-surface px-4 py-3.5 text-sm text-primary placeholder:text-body/60 transition focus:border-accent focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/30'

const contactCards = [
  {
    icon: MapPin,
    label: 'Visit Us',
    value: COMPANY.address.full,
    href: 'https://www.google.com/maps?q=32+Boultwood+Road,+Beckton,+London+E6+5QQ',
  },
  { icon: Phone, label: 'Call Us', value: COMPANY.phone, href: COMPANY.phoneHref },
  { icon: Mail, label: 'Email Us', value: COMPANY.email, href: COMPANY.emailHref },
  {
    icon: Instagram,
    label: 'Follow Us',
    value: COMPANY.instagramHandle,
    href: COMPANY.instagram,
  },
]

function Field({ label, error, required, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-primary">
        {label} {required && <span className="text-accent-dark">*</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-500">{error}</span>}
    </label>
  )
}

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm()
  const [submitted, setSubmitted] = useState(false)
  const fileName = watch('images')?.[0]?.name

  const onSubmit = async (data) => {
    // Simulate an async submission (wire up to your backend / email service).
    await new Promise((r) => setTimeout(r, 1200))
    // eslint-disable-next-line no-console
    console.log('Quote request:', data)
    setSubmitted(true)
    reset()
    setTimeout(() => setSubmitted(false), 6000)
  }

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build Something Beautiful"
          subtitle="Tell us about your project and we'll get back to you with a free, no-obligation quote."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Left: company info */}
          <motion.div
            variants={slideRight()}
            initial="hidden"
            whileInView="show"
            viewport={revealViewport}
            className="flex flex-col gap-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {contactCards.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="group flex flex-col gap-3 rounded-2xl border border-primary/5 bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-soft"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-accent transition-colors group-hover:bg-gold-gradient group-hover:text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-accent-dark">
                      {label}
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-primary">
                      {value}
                    </span>
                  </span>
                </a>
              ))}
            </div>

            {/* Business hours */}
            <div className="rounded-2xl border border-primary/5 bg-surface p-6">
              <div className="flex items-center gap-2 text-primary">
                <Clock className="h-5 w-5 text-accent-dark" />
                <h3 className="font-semibold">Business Hours</h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {COMPANY.hours.map((h) => (
                  <li
                    key={h.day}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-body">{h.day}</span>
                    <span className="font-medium text-primary">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-primary p-6 text-white">
              <p className="text-sm text-white/70">Company Registration</p>
              <p className="mt-1 font-heading text-lg font-semibold">
                No. {COMPANY.companyNumber}
              </p>
              <p className="mt-1 text-sm text-white/60">
                {COMPANY.name} — registered in England &amp; Wales.
              </p>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            variants={slideLeft()}
            initial="hidden"
            whileInView="show"
            viewport={revealViewport}
            className="relative rounded-3xl border border-primary/5 bg-white p-6 shadow-card sm:p-8 lg:p-10"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5 sm:grid-cols-2" noValidate>
              <Field label="Full Name" required error={errors.name?.message}>
                <input
                  type="text"
                  placeholder="John Smith"
                  className={inputBase}
                  {...register('name', { required: 'Please enter your name' })}
                />
              </Field>

              <Field label="Phone" required error={errors.phone?.message}>
                <input
                  type="tel"
                  placeholder="07477 169447"
                  className={inputBase}
                  {...register('phone', {
                    required: 'Please enter your phone number',
                    minLength: { value: 7, message: 'Enter a valid number' },
                  })}
                />
              </Field>

              <Field label="Email" required error={errors.email?.message}>
                <input
                  type="email"
                  placeholder="john@email.com"
                  className={inputBase}
                  {...register('email', {
                    required: 'Please enter your email',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'Enter a valid email',
                    },
                  })}
                />
              </Field>

              <Field label="Service" required error={errors.service?.message}>
                <select
                  className={inputBase}
                  defaultValue=""
                  {...register('service', { required: 'Please choose a service' })}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {SERVICE_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Budget">
                <select className={inputBase} defaultValue="" {...register('budget')}>
                  <option value="" disabled>
                    Select a budget
                  </option>
                  {BUDGET_OPTIONS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Preferred Start Date">
                <input type="date" className={inputBase} {...register('startDate')} />
              </Field>

              <div className="sm:col-span-2">
                <Field label="Project Details" required error={errors.details?.message}>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your space, style and what you'd like to achieve…"
                    className={`${inputBase} resize-none`}
                    {...register('details', {
                      required: 'Please tell us about your project',
                    })}
                  />
                </Field>
              </div>

              {/* Upload UI */}
              <div className="sm:col-span-2">
                <span className="mb-1.5 block text-sm font-medium text-primary">
                  Upload Images{' '}
                  <span className="text-body/60">(optional)</span>
                </span>
                <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-primary/15 bg-surface px-4 py-7 text-center transition hover:border-accent hover:bg-accent/5">
                  <UploadCloud className="h-7 w-7 text-accent-dark" />
                  <span className="text-sm font-medium text-primary">
                    {fileName || 'Click to upload inspiration or site photos'}
                  </span>
                  <span className="text-xs text-body/70">
                    PNG, JPG up to 10MB
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    {...register('images')}
                  />
                </label>
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gold-gradient px-8 py-4 font-heading font-semibold text-primary shadow-gold transition-all duration-300 hover:shadow-lg disabled:opacity-70"
                >
                  <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      Request Your Free Quote <Send className="h-4.5 w-4.5" />
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Success toast */}
            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="mt-5 flex items-center gap-3 rounded-2xl border border-green-200 bg-green-50 px-5 py-4 text-sm text-green-800"
                >
                  <CheckCircle2 className="h-5 w-5 flex-none text-green-600" />
                  Thank you! Your request has been received — we'll be in touch
                  within one business day.
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
