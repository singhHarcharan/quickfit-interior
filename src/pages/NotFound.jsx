import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, ArrowRight } from 'lucide-react'
import SEO from '../components/SEO'
import { COMPANY } from '../constants'

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" description="The page you're looking for doesn't exist." path="/404" />
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-primary px-6 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,175,55,0.15),_transparent_60%)]" />
        <span className="pointer-events-none absolute left-[15%] top-1/4 h-24 w-24 animate-float rounded-3xl border border-accent/20" />
        <span className="pointer-events-none absolute bottom-1/4 right-[18%] h-16 w-16 animate-float-slow rounded-full bg-accent/10" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <p className="font-heading text-[7rem] font-bold leading-none text-gradient-gold sm:text-[9rem]">
            404
          </p>
          <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            This Room Doesn't Exist Yet
          </h1>
          <p className="mx-auto mt-4 max-w-md text-white/70">
            The page you're looking for may have moved. Let's get you back to
            somewhere beautiful.
          </p>
          <Link
            to="/"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-gold-gradient px-8 py-4 font-heading font-semibold text-primary shadow-gold transition hover:scale-105"
          >
            <Home className="h-4.5 w-4.5" />
            Back to {COMPANY.shortName}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </section>
    </>
  )
}
