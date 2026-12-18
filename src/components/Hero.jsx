import { ArrowDown, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { useTypewriter } from '../hooks'
import { profile, stats } from '../data/content'

const code = `@RestController
@RequestMapping("/api/v1/reports")
public class ReportController {

  @GetMapping("/{id}")
  public ResponseEntity<Report> get(
      @PathVariable Long id) {
    return ResponseEntity.ok(service.find(id));
  }
}`

export default function Hero() {
  const typed = useTypewriter(profile.roles)

  return (
    <section id="home" className="relative overflow-hidden px-4 pb-20 pt-32 sm:px-6 lg:pt-40">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-40 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        <div className="min-w-0">
          <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Open to new opportunities
          </span>

          <h1 className="mt-6 font-display text-[2.1rem] font-bold leading-[1.1] tracking-tight text-slate-900 dark:text-white min-[400px]:text-4xl sm:text-6xl">
            Hi, I'm <span className="text-gradient">{profile.name.split(' ')[0]}</span>.
            <br />
            I build things that scale.
          </h1>

          <p className="mt-5 min-h-[3.5rem] font-mono text-base text-cyan-600 dark:text-cyan-300 sm:min-h-8 sm:text-lg">
            &gt; {typed}
            <span className="animate-blink">▍</span>
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5"
            >
              View my work <ArrowDown size={16} />
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="glass inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5"
            >
              <Download size={16} /> Download CV
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4 text-slate-500 dark:text-slate-400">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition hover:text-cyan-500"><Github size={20} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition hover:text-cyan-500"><Linkedin size={20} /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="transition hover:text-cyan-500"><Mail size={20} /></a>
            <span className="flex items-center gap-1.5 text-sm"><MapPin size={16} /> {profile.location}</span>
          </div>
        </div>

        {/* Code card */}
        <div className="relative min-w-0 animate-float">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-400 to-violet-500 opacity-30 blur-xl" />
          <div className="relative min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1426] shadow-2xl">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400/80" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              <span className="ml-3 font-mono text-xs text-slate-400">ReportController.java</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-slate-300">
              <code>{code}</code>
            </pre>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="glass rounded-2xl p-5 text-center">
            <div className="text-gradient font-display text-3xl font-bold">{s.value}</div>
            <div className="mt-1 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
