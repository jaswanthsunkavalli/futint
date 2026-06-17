import { Heart } from 'lucide-react'

export default function Footer({ socials }) {
  return (
    <footer className="border-t border-slate-700/30 bg-slate-950/90 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
        <p>© 2026 Sunkavalli Jaswanth Chowdary. Built with React, Tailwind, and motion.</p>
        <div className="flex flex-wrap items-center gap-4">
          {socials.map((social) => (
            <a key={social.name} href={social.link} target="_blank" rel="noreferrer" className="transition hover:text-cyan-300">
              {social.name}
            </a>
          ))}
          <span className="inline-flex items-center gap-2 text-cyan-300">
            Made with <Heart size={16} />
          </span>
        </div>
      </div>
    </footer>
  )
}
