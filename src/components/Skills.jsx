import Section from './Section'
import Reveal from './Reveal'
import Tilt from './Tilt'
import { skills } from '../data/content'

export default function Skills() {
  return (
    <Section id="skills" eyebrow="02 / skills" title="Tools I work with">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.title} delay={i * 80}>
            <Tilt max={8} className="glass h-full rounded-2xl p-6 hover:border-cyan-400/40">
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">{g.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span
                    key={s}
                    className="rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700 transition hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-cyan-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-cyan-300"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
