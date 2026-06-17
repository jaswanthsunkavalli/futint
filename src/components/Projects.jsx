import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

export default function Projects({ projectFilters, activeFilter, setActiveFilter, filteredProjects }) {
  return (
    <section id="projects" className="py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Projects</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Showcasing intelligent product experiences.</h2>
        </motion.div>
        <div className="mb-8 flex flex-wrap gap-3">
          {projectFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`rounded-full border px-4 py-2 text-sm transition ${
                activeFilter === filter
                  ? 'border-cyan-400 bg-cyan-400/10 text-cyan-300'
                  : 'border-slate-700/60 bg-slate-900/80 text-slate-300 hover:border-cyan-300 hover:text-cyan-200'
              }`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="grid gap-6 xl:grid-cols-2">
          {filteredProjects.map((project) => (
            <motion.article
              key={project.title}
              className="glass-card rounded-[2rem] border border-slate-700/70 bg-slate-950/70 p-8 shadow-glow"
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-full bg-cyan-300/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-cyan-200">
                  {project.category}
                </span>
                <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-cyan-300 transition hover:text-cyan-100">
                  Live Demo <ExternalLink size={16} />
                </a>
              </div>
              <h3 className="mt-6 text-2xl font-semibold text-slate-100">{project.title}</h3>
              <p className="mt-4 text-slate-300">{project.description}</p>
              <ul className="mt-6 space-y-3 text-slate-400">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-1 inline-block h-2 w-2 rounded-full bg-cyan-300" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
