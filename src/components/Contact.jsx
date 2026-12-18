import { Github, Linkedin, Mail } from 'lucide-react'
import Section from './Section'
import { profile } from '../data/content'

export default function Contact() {
  return (
    <Section id="contact" eyebrow="05 / contact" title="Let's work together">
      <div className="glass relative overflow-hidden rounded-3xl p-8 text-center sm:p-14">
        <div className="pointer-events-none absolute -top-20 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-400/30 to-violet-500/30 blur-3xl" />
        <p className="relative mx-auto max-w-xl text-lg">
          I'm looking for my next role building reliable Java backends and polished full-stack products. If that
          sounds like your team, I'd love to hear from you.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="relative mt-8 inline-flex max-w-full items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 sm:px-6 sm:text-base"
        >
          <Mail size={18} className="shrink-0" /> <span className="break-all">{profile.email}</span>
        </a>
        <div className="relative mt-8 flex justify-center gap-5 text-slate-500 dark:text-slate-400">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition hover:text-cyan-500"><Github size={22} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition hover:text-cyan-500"><Linkedin size={22} /></a>
        </div>
      </div>
      <p className="mt-10 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {profile.name} · Built with React &amp; Tailwind CSS
      </p>
    </Section>
  )
}
