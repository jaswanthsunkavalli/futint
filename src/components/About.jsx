import { motion } from 'framer-motion'
import { BadgeCheck, ShieldCheck } from 'lucide-react'

export default function About({ aboutInfo }) {
  return (
    <section id="about" className="py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-8 flex items-center justify-between gap-4"
        >
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">About Me</p>
            <h2 className="text-3xl font-semibold sm:text-4xl">Crafting secure solutions with creative precision.</h2>
          </div>
          <div className="rounded-full border border-cyan-300/15 bg-cyan-300/5 px-4 py-2 text-sm text-cyan-200">
            Student & developer driven by modern security and AI
          </div>
        </motion.div>
        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <motion.div
            className="glass-card rounded-[2rem] border border-slate-700/70 bg-slate-950/70 p-8 shadow-glow"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75 }}
          >
            <p className="text-slate-300 leading-8">{aboutInfo.summary}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {aboutInfo.highlights.map((item) => (
                <div key={item} className="rounded-3xl bg-slate-900/85 p-5">
                  <p className="font-medium text-slate-50">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            className="space-y-6 rounded-[2rem] border border-slate-700/70 bg-slate-950/70 p-8 shadow-glow"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75 }}
          >
            <div className="rounded-3xl bg-slate-900/85 p-6">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Focus areas</p>
              <div className="mt-6 space-y-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck size={20} className="text-cyan-300" />
                  <p>Ethical hacking and vulnerability assessment</p>
                </div>
                <div className="flex items-center gap-3">
                  <BadgeCheck size={20} className="text-cyan-300" />
                  <p>Full lifecycle software development with secure deployment</p>
                </div>
              </div>
            </div>
            <div className="rounded-3xl bg-slate-900/85 p-6">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Academic achievement</p>
              <p className="mt-4 text-xl font-semibold text-slate-100">{aboutInfo.college}</p>
              <p className="text-sm text-slate-400 mt-2">CGPA: {aboutInfo.cgpa}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
