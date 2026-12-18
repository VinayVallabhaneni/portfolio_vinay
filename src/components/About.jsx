import { GraduationCap } from 'lucide-react'
import Section from './Section'
import { education, summary } from '../data/content'

export default function About() {
  return (
    <Section id="about" eyebrow="01 / about" title="Engineer first, always shipping">
      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-4 text-base leading-relaxed">
          {summary.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="glass h-fit rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-violet-500/15 p-2.5 text-violet-500 dark:text-violet-300">
              <GraduationCap size={22} />
            </div>
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">Education</h3>
          </div>
          <p className="mt-4 font-medium text-slate-900 dark:text-white">{education.degree}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {education.school} · {education.year}
          </p>
        </div>
      </div>
    </Section>
  )
}
