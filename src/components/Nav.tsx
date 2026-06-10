import { useEffect, useState } from 'react'
import { site } from '../data/site'

const links = [
  { href: '#services', label: 'Services' },
  { href: '#showroom', label: 'Showroom' },
  { href: '#histoire', label: 'L’atelier' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goToServices = () =>
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}`} id="nav">
      <nav className="nav-left">
        {links.map((link) => (
          <a key={link.href} className="nav-link" href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <a className="brand" href="#top">
        ATELIER KADOR<small>Strasbourg</small>
      </a>
      <div className="nav-right">
        <a className="nav-link" href="#guides">
          Nos guides
        </a>
        <span className="nav-phone">{site.phone}</span>
        <a className="btn nav-cta" href="#contact">
          Rendez-vous <span className="arr">→</span>
        </a>
        <button className="burger" aria-label="Menu" onClick={goToServices}>
          <i></i>
          <i></i>
          <i></i>
        </button>
      </div>
    </header>
  )
}
