import { useEffect, useRef } from 'react'

// Thin gradient bar at the top showing scroll progress.
export function ScrollProgress() {
  const ref = useRef(null)
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      const p = h > 0 ? window.scrollY / h : 0
      if (ref.current) ref.current.style.transform = `scaleX(${p})`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div
      ref={ref}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-gradient-to-r from-cyan-400 via-violet-500 to-pink-500"
    />
  )
}

// Soft spotlight that follows the mouse (desktop only).
export function CursorGlow() {
  const ref = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const onMove = (e) => {
      if (ref.current) ref.current.style.transform = `translate3d(${e.clientX - 200}px, ${e.clientY - 200}px, 0)`
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])
  return (
    <div
      ref={ref}
      className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[400px] w-[400px] rounded-full bg-cyan-400/10 blur-3xl transition-transform duration-200 ease-out md:block dark:bg-cyan-400/[0.07]"
    />
  )
}

const items = [
  'Java', 'Spring Boot', 'Microservices', 'React.js', 'Tailwind CSS', 'Apache Kafka', 'Docker',
  'Kubernetes', 'AWS', 'MySQL', 'MongoDB', 'REST APIs', 'JUnit 5', 'Hibernate', 'CI/CD', 'Git',
]

// Infinite scrolling technology strip.
export function TechMarquee() {
  const row = [...items, ...items]
  return (
    <div className="marquee-mask relative overflow-hidden border-y border-slate-200 py-4 dark:border-white/10">
      <div className="marquee-track flex w-max gap-4">
        {row.map((t, i) => (
          <span
            key={i}
            className="glass whitespace-nowrap rounded-full px-5 py-2 font-mono text-sm text-slate-700 dark:text-slate-200"
          >
            <span className="mr-2 text-cyan-500">●</span>
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}
