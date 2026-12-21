import { Award, BadgeCheck, ExternalLink } from 'lucide-react'
import Section from './Section'
import Reveal from './Reveal'
import Tilt from './Tilt'
import { certificates } from '../data/content'

const theme = {
  skill: { card: 'bg-green-700', flap: 'bg-green-300', ribbon: 'bg-green-300 text-green-900', label: 'SKILL' },
  role: { card: 'bg-[#0a3278]', flap: 'bg-blue-300', ribbon: 'bg-blue-200 text-blue-900', label: 'ROLE' },
}

function CertCard({ c }) {
  const t = theme[c.type]
  const inner = (
    <Tilt
      max={14}
      scale={1.05}
      className={`flex min-h-[150px] flex-col justify-between p-4 text-white ${t.card}`}
      style={{ clipPath: 'polygon(0 0, calc(100% - 40px) 0, 100% 40px, 100% 100%, 0 100%)' }}
    >
      <span
        className={`absolute right-0 top-0 h-10 w-10 ${t.flap}`}
        style={{ clipPath: 'polygon(0 0, 0 100%, 100% 100%)' }}
      />
      <Award size={30} strokeWidth={1.6} className="drop-shadow" />
      <p className="pr-1 text-sm font-medium leading-snug">{c.title}</p>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1 text-sm font-bold">
          Verified
          {c.url ? <ExternalLink size={12} className="opacity-70" /> : <BadgeCheck size={13} className="opacity-70" />}
        </span>
        <span
          className={`-mr-4 px-3 py-0.5 text-[10px] font-extrabold tracking-wider ${t.ribbon}`}
          style={{ clipPath: 'polygon(8px 0, 100% 0, 100% 100%, 8px 100%, 0 50%)' }}
        >
          {t.label}
        </span>
      </div>
    </Tilt>
  )

  const wrap = 'block drop-shadow-[0_12px_18px_rgba(0,0,0,0.3)]'
  return c.url ? (
    <a href={c.url} target="_blank" rel="noreferrer" aria-label={`${c.title} certificate on HackerRank`} className={wrap}>
      {inner}
    </a>
  ) : (
    <div className={wrap}>{inner}</div>
  )
}

export default function Certificates() {
  return (
    <Section id="certifications" eyebrow="05 / certifications" title="Verified on HackerRank">
      <p className="mb-8 max-w-2xl text-base">
        Skill certificates in SQL, Java and REST APIs, plus role certificates for Frontend (React) and Software
        Engineer. Click a card to verify it on HackerRank.
      </p>
      <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        {certificates.map((c, i) => (
          <Reveal key={c.title} delay={i * 70}>
            <CertCard c={c} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
