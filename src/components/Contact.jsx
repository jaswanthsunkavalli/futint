import { motion } from 'framer-motion'
import { Mail, Send, Smartphone } from 'lucide-react'

export default function Contact({ socials, resumeLink }) {
  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Contact</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Let&apos;s collaborate on secure, intelligent products.</h2>
        </motion.div>
        <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
          <motion.div
            className="glass-card rounded-[2rem] border border-slate-700/70 bg-slate-950/70 p-8 shadow-glow"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-slate-300 leading-8">I&apos;m always open to discussing new projects, internships, or collaborations in cybersecurity, AI, and software engineering.</p>
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3 rounded-3xl bg-slate-900/80 p-4">
                <Mail size={20} className="text-cyan-300" />
                <div>
                  <p className="text-sm text-slate-500">Email</p>
                  <p className="text-slate-100">your-email@example.com</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-3xl bg-slate-900/80 p-4">
                <Smartphone size={20} className="text-cyan-300" />
                <div>
                  <p className="text-sm text-slate-500">Message</p>
                  <p className="text-slate-100">Connect through LinkedIn or GitHub</p>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div
            className="rounded-[2rem] border border-slate-700/70 bg-slate-950/70 p-8 shadow-glow"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <div className="space-y-6">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Quick connect</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.link}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-3xl border border-slate-700/60 bg-slate-900/85 px-5 py-4 text-sm text-slate-200 transition hover:border-cyan-300 hover:text-cyan-300"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
              <a
                href={resumeLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                <Send size={18} /> Download Resume
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
