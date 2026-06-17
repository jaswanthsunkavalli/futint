import { motion } from 'framer-motion'
import { ArrowRight, DownloadCloud, Linkedin, Github, Mail } from 'lucide-react'
import { useEffect, useState } from 'react'

const socialIcons = {
  LinkedIn: Linkedin,
  GitHub: Github,
  Email: Mail
}

export default function Hero({ heroDetails, socials }) {
  const typedWords = ['Cybersecurity', 'Ethical Hacking', 'AI/ML', 'Software Development']
  const [wordIndex, setWordIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => setWordIndex((prev) => (prev + 1) % typedWords.length), 2800)
    return () => window.clearInterval(timer)
  }, [])

  const ActiveIcon = socialIcons[socials[0].name]

  return (
    <section id="home" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="glass-card relative overflow-hidden rounded-3xl border border-slate-700/70 p-10 shadow-glow"
        >
          <div className="absolute inset-0 bg-hero-gradient opacity-60" />
          <div className="relative space-y-8">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Hello, I&apos;m Jaswanth</p>
              <h2 className="text-4xl font-semibold sm:text-5xl">Building secure systems and intelligent experiences.</h2>
              <p className="max-w-2xl text-slate-300 sm:text-lg">{heroDetails.description}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 px-5 py-4 ring-1 ring-white/5 shadow-xl shadow-slate-900/30">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Focus</p>
              <p className="mt-2 text-2xl font-semibold text-cyan-200">{typedWords[wordIndex]}</p>
            </div>
            <div className="grid gap-6 lg:grid-cols-[1.7fr_1fr]">
              <div className="space-y-4">
                <div className="rounded-3xl border border-slate-700/60 bg-slate-950/75 p-6 shadow-xl shadow-slate-900/30">
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Academic profile</p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-3xl bg-slate-900/80 p-4">
                      <p className="text-xs uppercase tracking-[0.32em] text-slate-500">College</p>
                      <p className="mt-2 text-sm text-slate-200">Lakireddy Bali Reddy College of Engineering</p>
                    </div>
                    <div className="rounded-3xl bg-slate-900/80 p-4">
                      <p className="text-xs uppercase tracking-[0.32em] text-slate-500">CGPA</p>
                      <p className="mt-2 text-sm text-slate-200">8.95</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-6 text-slate-300 shadow-xl shadow-slate-900/20">
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Connect</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  {socials.map((social) => {
                    const Icon = socialIcons[social.name]
                    return (
                      <a
                        key={social.name}
                        href={social.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-3xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-300 hover:text-cyan-300"
                      >
                        {Icon ? <Icon size={18} /> : <ActiveIcon size={18} />}
                        {social.name}
                      </a>
                    )
                  })}
                </div>
                <a
                  href={heroDetails.resumeLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  <DownloadCloud size={18} /> Resume Download
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
