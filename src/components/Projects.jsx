import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MapPin, ArrowUpRight, ArrowRight } from 'lucide-react'
import { projects, projectCategories } from '../data/projects'
import { slideUp, staggerContainer, revealViewport } from '../utils'
import SectionHeading from './ui/SectionHeading'
import LazyImage from './ui/LazyImage'
import Modal from './ui/Modal'
import Button from './ui/Button'
import FilterPills from './ui/FilterPills'

function ProjectCard({ project, onOpen }) {
  return (
    <motion.article
      layout
      variants={slideUp()}
      initial="hidden"
      animate="show"
      exit={{ opacity: 0, scale: 0.95 }}
      className="group relative cursor-pointer overflow-hidden rounded-3xl shadow-soft"
      onClick={() => onOpen(project)}
    >
      <LazyImage
        src={project.image}
        alt={project.title}
        className="aspect-[4/3] w-full"
        imgClassName="transition-transform duration-700 ease-out-expo group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary/25 to-transparent opacity-90 transition-opacity duration-500" />

      <div className="absolute inset-x-0 bottom-0 translate-y-2 p-6 transition-transform duration-500 group-hover:translate-y-0">
        <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-semibold text-primary">
          {project.category}
        </span>
        <h3 className="mt-3 text-xl font-semibold text-white">{project.title}</h3>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-white/70">
          <MapPin className="h-3.5 w-3.5" /> {project.location}
        </p>
        <p className="mt-3 max-h-0 overflow-hidden text-sm leading-relaxed text-white/70 opacity-0 transition-all duration-500 group-hover:max-h-28 group-hover:opacity-100">
          {project.description}
        </p>
      </div>

      <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-primary opacity-0 backdrop-blur transition-all duration-500 group-hover:opacity-100 group-hover:rotate-45">
        <ArrowUpRight className="h-5 w-5" />
      </span>
    </motion.article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(null)

  const filtered = useMemo(
    () =>
      filter === 'All'
        ? projects
        : projects.filter((p) => p.category === filter),
    [filter]
  )

  return (
    <section id="projects" className="section-padding bg-surface">
      <div className="container">
        <SectionHeading
          eyebrow="Our Portfolio"
          title="Featured Projects"
          subtitle="A selection of recent transformations. Every space is bespoke, and every detail is delivered with pride."
        />

        <div className="mt-10">
          <FilterPills
            options={projectCategories}
            active={filter}
            onChange={setFilter}
          />
        </div>

        <motion.div
          layout
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={revealViewport}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={setActive}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project detail modal */}
      <Modal
        open={Boolean(active)}
        onClose={() => setActive(null)}
        labelledBy="project-modal-title"
      >
        {active && (
          <div>
            <LazyImage
              src={active.image}
              alt={active.title}
              className="h-64 w-full sm:h-80"
            />
            <div className="p-8 md:p-10">
              <span className="inline-flex items-center rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent-dark">
                {active.category}
              </span>
              <h3
                id="project-modal-title"
                className="mt-4 text-2xl font-bold text-primary"
              >
                {active.title}
              </h3>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-body">
                <MapPin className="h-4 w-4 text-accent-dark" /> {active.location}
              </p>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-body">
                {active.description}
              </p>
              <Button
                href="#contact"
                className="mt-8"
                icon={ArrowRight}
                onClick={() => setActive(null)}
              >
                Start a Similar Project
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
