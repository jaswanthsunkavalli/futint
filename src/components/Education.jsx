import { motion } from 'framer-motion'
import { School } from 'lucide-react'

export default function Education({ education }) {
  return (
    <section id="education" className="py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Education</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Education and academic timeline.</h2>
        </motion.div>
        <motion.div
          className="glass-card rounded-[2rem] border border-slate-700/70 bg-slate-950/70 p-8 shadow-glow"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-start gap-6 sm:items-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-cyan-300/10 text-cyan-300">
              <School size={28} />
            </span>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Degree</p>
              <h3 className="mt-2 text-2xl font-semibold text-slate-100">{education.degree}</h3>
              <p className="mt-3 text-slate-400">{education.institution}</p>
              <p className="mt-2 text-slate-400">{education.year}</p>
            </div>
          </div>
          <p className="mt-6 max-w-2xl text-slate-300">{education.description}</p>
        </motion.div>
      </div>
    </section>
  )
}
