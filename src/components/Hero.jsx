import { ArrowDown, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { useCountUp, useTypewriter } from '../hooks'
import { profile, stats } from '../data/content'
import Tilt from './Tilt'
import Particles from './Particles'
import Reveal from './Reveal'

const code = `@RestController
@RequestMapping("/api/v1/reports")
public class ReportController {

  @GetMapping("/{id}")
  public ResponseEntity<Report> get(
      @PathVariable Long id) {
    return ResponseEntity.ok(service.find(id));
  }
}`

// Floating chips sit at different depths (translateZ) so they parallax when the card tilts.
const chips = [
  { label: 'Java', pos: '-top-5 -left-1 sm:-left-6', z: 70, delay: '0s', color: 'from-orange-400 to-red-500' },
  { label: 'Spring Boot', pos: 'top-14 -right-1 sm:-right-2', z: 90, delay: '1.2s', color: 'from-green-400 to-emerald-600' },
  { label: 'React', pos: 'bottom-28 -left-1 sm:-left-8', z: 80, delay: '2.1s', color: 'from-cyan-300 to-sky-500' },
  { label: 'AWS', pos: '-bottom-4 right-8', z: 60, delay: '.6s', color: 'from-amber-300 to-orange-500' },
  { label: 'Kafka', pos: 'bottom-10 -right-1 sm:-right-2', z: 100, delay: '1.6s', color: 'from-violet-400 to-fuchsia-500' },
]

function Stat({ s, i }) {
  const [ref, v] = useCountUp(s.to)
  return (
    <Reveal delay={i * 90}>
      <Tilt max={14} className="glass rounded-2xl p-5 text-center">
        <div ref={ref} className="text-gradient font-display text-3xl font-bold">
          {v}
          {s.suffix}
        </div>
        <div className="mt-1 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">{s.label}</div>
      </Tilt>
    </Reveal>
  )
}

export default function Hero() {
  const typed = useTypewriter(profile.roles)

  return (
    <section id="home" className="relative overflow-hidden px-4 pb-20 pt-32 sm:px-6 lg:pt-40">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <Particles />
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 animate-pulse rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-40 h-80 w-80 animate-pulse rounded-full bg-violet-500/20 blur-3xl [animation-delay:1.5s]" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div className="hero-in min-w-0">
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
              className="shine relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-cyan-500/30 transition hover:-translate-y-0.5 hover:shadow-cyan-500/50"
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

          <div className="mt-8 flex flex-wrap items-center gap-4 text-slate-500 dark:text-slate-400">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition hover:-translate-y-0.5 hover:text-cyan-500"><Github size={20} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition hover:-translate-y-0.5 hover:text-cyan-500"><Linkedin size={20} /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="transition hover:-translate-y-0.5 hover:text-cyan-500"><Mail size={20} /></a>
            <span className="flex items-center gap-1.5 text-sm"><MapPin size={16} /> {profile.location}</span>
          </div>
        </div>

        {/* 3D code card */}
        <div className="relative min-w-0 animate-float">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-400 to-violet-500 opacity-30 blur-xl" />
          <Tilt max={12} scale={1.03} className="rounded-2xl" style={{ transformStyle: 'preserve-3d' }}>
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
            {chips.map((c) => (
              <span
                key={c.label}
                className={`pointer-events-none absolute ${c.pos}`}
                style={{ transform: `translateZ(${c.z}px)` }}
              >
                <span
                  className={`block animate-float rounded-xl bg-gradient-to-br ${c.color} px-3 py-1.5 font-mono text-xs font-bold text-slate-900 shadow-xl`}
                  style={{ animationDelay: c.delay }}
                >
                  {c.label}
                </span>
              </span>
            ))}
          </Tilt>
        </div>
      </div>

      <div className="relative mx-auto mt-20 grid max-w-6xl grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((s, i) => (
          <Stat key={s.label} s={s} i={i} />
        ))}
      </div>
    </section>
  )
}
