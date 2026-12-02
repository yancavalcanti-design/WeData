import { TLink } from '. ./PageTransition.jsx'

export default function Header() {
  return (
    <header className="header">
      <TLink to="/work" title="Work" className="header__logo">
        SEU NOME
      </TLink>
      <nav className="header__nav">
        <TLink to="/work" title="Work">Work</TLink>
        <TLink to="/about" title="About">About</TLink>
      </nav>
    </header>
  )
}