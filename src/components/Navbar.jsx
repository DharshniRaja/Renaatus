import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { publicAsset } from '../utils/publicAsset'

const logo = publicAsset('/brand/renaatus.png')

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <header className={`site-nav ${scrolled ? 'is-scrolled' : ''}`}>
        <Link to="/" className="site-nav__brand" aria-label="Renaatus home" onClick={close} data-cursor="Home">
          <img src={logo} alt="Renaatus" />
        </Link>
        <nav className="site-nav__links" aria-label="Primary navigation">
          <NavLink to="/about" data-cursor="Discover">About</NavLink>
          <NavLink to="/journey" data-cursor="Legacy">Legacy</NavLink>
          <NavLink to="/projects" data-cursor="Explore">Projects</NavLink>
          <NavLink to="/manufacturing" data-cursor="Discover">Manufacturing</NavLink>
          <NavLink to="/project-status" data-cursor="View">Status</NavLink>
          <NavLink to="/contact" data-cursor="Contact">Contact</NavLink>
        </nav>
        <Link className="site-nav__enquire" to="/contact" data-cursor="Enquire">
          <span>Enquire</span>
        </Link>
        <button
          className="site-nav__toggle"
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>

      <div className={`mobile-nav ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Mobile navigation">
          {[
            ['Home', '/'],
            ['About', '/about'],
            ['Our Journey', '/journey'],
            ['Projects', '/projects'],
            ['Manufacturing', '/manufacturing'],
            ['Project Status', '/project-status'],
            ['Contact', '/contact'],
          ].map(([label, to], index) => (
            <Link key={to} to={to} onClick={close} style={{ '--nav-index': index }}>
              <span>0{index + 1}</span>{label}
            </Link>
          ))}
        </nav>
        <Link className="mobile-nav__cta" to="/contact" onClick={close}>Enquire Now</Link>
      </div>
    </>
  )
}
