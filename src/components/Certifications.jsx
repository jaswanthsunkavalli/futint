import { motion } from 'framer-motion'
import { Award } from 'lucide-react'

export default function Certifications({ certifications }) {
  return (
    <section id="certifications" className="py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Certifications</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Validated learning from industry and academic programs.</h2>
        </motion.div>
        <div className="space-y-6">
          {certifications.map((cert) => (
            <motion.article
              key={cert.title}
              className="glass-card rounded-[2rem] border border-slate-700/70 bg-slate-950/70 p-6 shadow-glow"
              whileHover={{ x: 6 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-3xl bg-cyan-400/10 text-cyan-300">
                  <Award size={24} />
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-slate-100">{cert.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{cert.date}</p>
                </div>
              </div>
              <p className="mt-5 text-slate-300">{cert.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
