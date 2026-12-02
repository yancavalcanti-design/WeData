import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Cursor() {
  const el = useRef(null)
  const text = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return

    const x = gsap.quickTo(el.current, 'x', { duration: 0.35, ease: 'power3' })
    const y = gsap.quickTo(el.current, 'y', { duration: 0.35, ease: 'power3' })

    const move = (e) => {
      el.current.style.opacity = 1
      x(e.clientX)
      y(e.clientY)
    }
    const over = (e) => {
      const target = e.target.closest?.('[data-cursor]')
      const label = target?.dataset.cursor || ''
      el.current.dataset.state = label ? 'label' : ''
      text.current.textContent = label
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
    }
  }, [])

  return (
    <div className="cursor" ref={el} aria-hidden="true">
      <span ref={text} />
    </div>
  )
}