import { motion } from 'framer-motion'

export default function Skills({ skills }) {
  return (
    <section id="skills" className="py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Skills</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Technical skillset with modern polish.</h2>
        </motion.div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((item) => (
            <motion.div
              key={item.skill}
              className="glass-card rounded-[2rem] border border-slate-700/70 bg-slate-950/70 p-6 shadow-glow"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-4 flex items-center justify-between">
                <p className="text-lg font-semibold text-slate-100">{item.skill}</p>
                <span className="text-sm text-slate-400">{item.level}%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500" style={{ width: `${item.level}%` }} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
