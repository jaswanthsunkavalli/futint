import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle({ theme, setTheme }) {
  return (
    <button
      type="button"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/80 text-slate-200 transition hover:border-cyan-300 hover:text-cyan-300"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}
