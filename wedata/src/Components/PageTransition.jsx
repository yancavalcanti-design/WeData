import { createContext, useCallback, useContext, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import gsap from 'gsap'

const COLS = 8
const TransitionContext = createContext(() => {})
export const useTransitionNavigate = () => useContext(TransitionContext)

export function PageTransitionProvider({ children }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const root = useRef(null)
  const label = useRef(null)
  const busy = useRef(false)

  const go = useCallback(
    (to, title = '') => {
      if (busy.current || to === pathname) return

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduce) {
        navigate(to)
        window.scrollTo(0, 0)
        return
      }

      busy.current = true
      const el = root.current
      const cols = el.querySelectorAll('.pt__col')
      label.current.textContent = title

      el.style.visibility = 'visible'
      el.style.pointerEvents = 'auto'

      const tl = gsap.timeline({
        onComplete: () => {
          el.style.visibility = 'hidden'
          el.style.pointerEvents = 'none'
          busy.current = false
        },
      })

      tl.set(cols, { scaleY: 0, transformOrigin: 'bottom' })
        // 1) os degraus sobem da base
        .to(cols, { scaleY: 1, duration: 0.6, ease: 'power3.inOut', stagger: 0.05 })
        .to(label.current, { autoAlpha: 1, duration: 0.2 }, '-=0.25')
        // 2) troca de página por trás do azul
        .add(() => {
          navigate(to)
          window.scrollTo(0, 0)
        })
        .to({}, { duration: 0.3 })
        // 3) o azul recua, revelando a página nova
        .to(label.current, { autoAlpha: 0, duration: 0.15 })
        .to(cols, { scaleY: 0, duration: 0.6, ease: 'power3.inOut', stagger: 0.05 }, '<')
    },
    [navigate, pathname]
  )

  return (
    <TransitionContext.Provider value={go}>
      {children}
      <div className="pt" ref={root} aria-hidden="true">
        {Array.from({ length: COLS }, (_, i) => (
          <div className="pt__col" key={i} />
        ))}
        <span className="pt__label" ref={label} />
      </div>
    </TransitionContext.Provider>
  )
}

// Link que dispara a transição em vez de navegar direto.
export function TLink({ to, title, className = '', children, ...rest }) {
  const go = useTransitionNavigate()
  const { pathname } = useLocation()
  const active = pathname === to || (to === '/work' && pathname === '/')

  return (
    <Link
      to={to}
      className={`${className}${active ? ' is-active' : ''}`}
      onClick={(e) => {
        e.preventDefault()
        go(to, title)
      }}
      {...rest}
    >
      {children}
    </Link>
  )
}