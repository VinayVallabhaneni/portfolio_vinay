import { useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useActiveSection, useTheme } from '../hooks'
import { profile } from '../data/content'

const links = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['certifications', 'Certificates'],
  ['contact', 'Contact'],
]
const ids = ['home', ...links.map(([id]) => id)]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [dark, toggle] = useTheme()
  const active = useActiveSection(ids)

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="glass mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 sm:px-6">
        <a href="#home" className="font-display text-lg font-bold tracking-tight">
          <span className="text-gradient">VV</span>
          <span className="text-slate-900 dark:text-white">.dev</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                  active === id
                    ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-500/10 dark:text-slate-300"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href={profile.resumeUrl}
            download
            className="hidden rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-1.5 text-sm font-semibold text-slate-900 transition hover:opacity-90 sm:block"
          >
            Resume
          </a>
          <button
            className="rounded-lg p-2 text-slate-600 dark:text-slate-300 md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-4 mt-2 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-[#0f172a]/95 md:hidden">
          {links.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-sm font-medium hover:bg-slate-500/10"
            >
              {label}
            </a>
          ))}
          <a
            href={profile.resumeUrl}
            download
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 px-3 py-3 text-center text-sm font-semibold text-slate-900"
          >
            Download Resume
          </a>
        </div>
      )}
    </header>
  )
}
