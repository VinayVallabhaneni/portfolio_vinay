import { useReveal } from '../hooks'

// Fade/slide in on scroll, with an optional stagger delay (ms).
export default function Reveal({ children, delay = 0, className = '' }) {
  const ref = useReveal()
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}
