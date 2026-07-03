import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { COMPANY } from '../constants'
import SEO from '../components/SEO'

/**
 * Shared shell for Privacy / Terms. Pass a title, path, intro and sections.
 */
export default function LegalPage({ title, path, description, updated, sections }) {
  return (
    <>
      <SEO title={title} description={description} path={path} />
      {/* header band */}
      <header className="relative overflow-hidden bg-primary pt-36 pb-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(212,175,55,0.15),_transparent_60%)]" />
        <div className="container relative">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-white/70 transition hover:text-accent-light"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
          <h1 className="mt-6 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            {title}
          </h1>
          <p className="mt-3 text-sm text-white/60">Last updated: {updated}</p>
        </div>
      </header>

      <article className="section-padding bg-white">
        <div className="container max-w-3xl">
          <p className="text-base leading-relaxed text-body">{description}</p>
          {sections.map((section) => (
            <section key={section.heading} className="mt-10">
              <h2 className="text-xl font-semibold text-primary md:text-2xl">
                {section.heading}
              </h2>
              {section.body.map((p, i) => (
                <p key={i} className="mt-3 text-[0.95rem] leading-relaxed text-body">
                  {p}
                </p>
              ))}
            </section>
          ))}

          <div className="mt-12 rounded-2xl border border-primary/5 bg-surface p-6">
            <h2 className="text-lg font-semibold text-primary">Contact Us</h2>
            <p className="mt-2 text-sm leading-relaxed text-body">
              Questions about this policy? Reach {COMPANY.name} at{' '}
              <a href={COMPANY.emailHref} className="font-medium text-accent-dark">
                {COMPANY.email}
              </a>{' '}
              or{' '}
              <a href={COMPANY.phoneHref} className="font-medium text-accent-dark">
                {COMPANY.phone}
              </a>
              . Registered office: {COMPANY.address.full}. Company No.{' '}
              {COMPANY.companyNumber}.
            </p>
          </div>
        </div>
      </article>
    </>
  )
}
