import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar({ navLinks }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b border-slate-700/30 bg-slate-950/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-10">
        <a href="#home" className="font-semibold uppercase tracking-[0.3em] text-slate-200/80">
          JAS
        </a>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-sm text-slate-300 transition hover:text-cyan-300"
            >
              {link.title}
            </a>
          ))}
        </nav>
        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/75 text-slate-200 transition hover:border-cyan-300 hover:text-cyan-300 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="border-t border-slate-700/30 bg-slate-950/95 md:hidden"
        >
          <div className="flex flex-col gap-3 px-5 py-4">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="rounded-xl px-3 py-2 text-slate-200 transition hover:bg-slate-900/80 hover:text-cyan-300"
                onClick={() => setOpen(false)}
              >
                {link.title}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </header>
  )
}
