import { ExternalLink } from 'lucide-react'
import Section from './Section'
import Reveal from './Reveal'
import Tilt from './Tilt'
import { projects } from '../data/content'

export default function Projects() {
  return (
    <Section id="projects" eyebrow="04 / projects" title="Things I've built">
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 120} className="h-full">
            <Tilt max={6} className="glass flex h-full flex-col overflow-hidden rounded-2xl">
              <div className={`h-1.5 bg-gradient-to-r ${p.accent}`} />
              <div className="flex flex-1 flex-col p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">{p.domain}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-slate-900 dark:text-white">{p.title}</h3>
                <p className="mt-1 text-xs text-cyan-600 dark:text-cyan-300">{p.role}</p>
                <p className="mt-4 text-sm leading-relaxed">{p.blurb}</p>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm marker:text-violet-400">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-xs dark:border-white/10 dark:bg-white/5">
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto inline-flex w-fit items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 pt-2 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                  style={{ marginTop: '1.5rem' }}
                >
                  Live demo <ExternalLink size={14} />
                </a>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
