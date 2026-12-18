import { Briefcase } from 'lucide-react'
import Section from './Section'
import { experience } from '../data/content'

export default function Experience() {
  return (
    <Section id="experience" eyebrow="03 / experience" title="Where I've worked">
      <ol className="relative space-y-10 border-l border-slate-300 pl-8 dark:border-white/15">
        {experience.map((job) => (
          <li key={job.role + job.company} className="relative">
            <span className="absolute -left-[45px] top-1 grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 text-slate-900">
              <Briefcase size={15} />
            </span>
            <div className="glass rounded-2xl p-6">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">{job.role}</h3>
                  <p className="text-sm text-cyan-600 dark:text-cyan-300">
                    {job.company} · {job.place}
                  </p>
                </div>
                <span className="rounded-full bg-slate-500/10 px-3 py-1 font-mono text-xs">{job.period}</span>
              </div>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-cyan-500">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {job.tags.map((t) => (
                  <span key={t} className="rounded-md bg-cyan-500/10 px-2 py-0.5 font-mono text-xs text-cyan-700 dark:text-cyan-300">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
