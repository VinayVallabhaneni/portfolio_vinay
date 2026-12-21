import { useEffect, useRef, useState } from 'react'
import './Loader.css'

const FACES = [
  ['front', 'Java'],
  ['back', 'Spring'],
  ['right', 'React'],
  ['left', 'AWS'],
  ['top', 'SQL'],
  ['bottom', 'Docker'],
]

const STATUS = [
  'Initializing environment',
  'Booting Spring services',
  'Compiling React components',
  'Connecting to the cloud',
  'Almost ready',
]

// Deterministic floating dots (no randomness, so renders are stable).
const DOTS = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 47) % 100,
  size: 2 + (i % 3),
  duration: 6 + (i % 5) * 1.4,
  delay: -((i * 1.3) % 9),
  depth: i % 2 === 0 ? 'near' : 'far',
}))

const MIN_MS = 2600
const EXIT_MS = 1000

export default function Loader({ onReveal, onDone }) {
  const rootRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration = reduced ? 700 : MIN_MS
    const start = performance.now()
    let raf
    let ready = false
    let timer

    const pageLoaded = new Promise((resolve) => {
      if (document.readyState === 'complete') resolve()
      else window.addEventListener('load', resolve, { once: true })
    })
    const fontsLoaded = document.fonts?.ready ?? Promise.resolve()
    Promise.race([
      Promise.all([pageLoaded, fontsLoaded]),
      new Promise((resolve) => setTimeout(resolve, 6000)),
    ]).then(() => {
      ready = true
    })

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      const p = Math.min(eased * 100, ready ? 100 : 92)
      setProgress(p)
      if (p >= 100) {
        timer = setTimeout(() => setLeaving(true), 300)
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
    }
  }, [])

  // Lock page scroll while the loader is visible.
  useEffect(() => {
    if (leaving) return
    const html = document.documentElement
    const prev = html.style.overflow
    html.style.overflow = 'hidden'
    return () => {
      html.style.overflow = prev
    }
  }, [leaving])

  // Exit: reveal the site underneath, then remove the loader.
  useEffect(() => {
    if (!leaving) return
    onReveal?.()
    const t = setTimeout(() => onDone?.(), EXIT_MS)
    return () => clearTimeout(t)
  }, [leaving, onReveal, onDone])

  // Subtle mouse parallax on the 3D scene (desktop only).
  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse' || !rootRef.current) return
    const x = (e.clientX / window.innerWidth - 0.5) * 2
    const y = (e.clientY / window.innerHeight - 0.5) * 2
    rootRef.current.style.setProperty('--px', x.toFixed(3))
    rootRef.current.style.setProperty('--py', y.toFixed(3))
  }

  const pct = Math.round(progress)
  const status = STATUS[Math.min(Math.floor(progress / 20), STATUS.length - 1)]

  return (
    <div
      ref={rootRef}
      className={`ld-root${leaving ? ' is-leaving' : ''}`}
      onPointerMove={onPointerMove}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      aria-valuetext={`${pct}% — ${status}`}
    >
      {/* Background layers */}
      <div className="ld-vignette" />
      <div className="ld-orb ld-orb-a" />
      <div className="ld-orb ld-orb-b" />
      <div className="ld-orb ld-orb-c" />
      <div className="ld-grid" />
      <div className="ld-beam" />

      <div className="ld-dots" aria-hidden="true">
        {DOTS.map((d, i) => (
          <span
            key={i}
            className={`ld-dot ld-dot-${d.depth}`}
            style={{
              left: `${d.left}%`,
              width: d.size,
              height: d.size,
              animationDuration: `${d.duration}s`,
              animationDelay: `${d.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Foreground content */}
      <div className="ld-content">
        <div className="ld-scene" aria-hidden="true">
          <div className="ld-aura" />
          <div className="ld-stage">
            <div className="ld-ring ld-ring-a" />
            <div className="ld-ring ld-ring-b" />
            <div className="ld-ring ld-ring-c" />
            <div className="ld-cube">
              {FACES.map(([side, label]) => (
                <div key={side} className={`ld-face ld-${side}`}>
                  <span>{label}</span>
                </div>
              ))}
              <div className="ld-core" />
            </div>
          </div>
          <div className="ld-shadow" />
        </div>

        <h1 className="ld-name">Vinay Vallabhaneni</h1>
        <p className="ld-role">Java Full Stack Developer</p>

        <div className="ld-progress">
          <div
            className="ld-track"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
          >
            <div className="ld-fill" style={{ transform: `scaleX(${progress / 100})` }} />
          </div>
          <div className="ld-meta">
            <span className="ld-status">
              {status}
              <i className="ld-caret" />
            </span>
            <span className="ld-pct">{String(pct).padStart(2, '0')}%</span>
          </div>
        </div>
      </div>
    </div>
  )
}