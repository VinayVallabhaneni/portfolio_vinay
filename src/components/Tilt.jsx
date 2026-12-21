import { useRef } from 'react'

// 3D tilt on mouse hover (desktop only) with a moving light glare.
export default function Tilt({ children, className = '', max = 10, scale = 1.02, as: Tag = 'div', ...rest }) {
  const ref = useRef(null)

  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.transform = `perspective(900px) rotateX(${((0.5 - y) * max).toFixed(2)}deg) rotateY(${((x - 0.5) * max).toFixed(2)}deg) scale3d(${scale},${scale},${scale})`
    el.style.setProperty('--gx', `${x * 100}%`)
    el.style.setProperty('--gy', `${y * 100}%`)
  }
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = ''
  }

  return (
    <Tag ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={`tilt relative ${className}`} {...rest}>
      {children}
      <span className="tilt-glare pointer-events-none absolute inset-0 rounded-[inherit]" />
    </Tag>
  )
}
