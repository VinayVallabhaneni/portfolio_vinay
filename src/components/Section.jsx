import { useReveal } from '../hooks'

export default function Section({ id, eyebrow, title, children }) {
  const ref = useReveal()
  return (
    <section id={id} className="px-4 py-20 sm:px-6">
      <div ref={ref} className="reveal mx-auto max-w-6xl">
        <p className="font-mono text-sm text-cyan-600 dark:text-cyan-300">{eyebrow}</p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {title}
        </h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}
