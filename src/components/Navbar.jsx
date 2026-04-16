import React, { useState } from 'react'

const links = [
  { label: 'Presentation', href: '#presentation' },
  { label: 'Histoire', href: '#histoire' },
  { label: 'Fondateurs', href: '#fondateurs' },
  { label: 'Frise', href: '#frise' },
  { label: 'Produits', href: '#produits' },
  { label: 'Bibliographie', href: '#bibliographie' },
]

export default function Navbar({ scrolled, animIn }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleClick = (e) => {
    setMobileOpen(false)
  }

  return (
    <>
      <nav className={`nav${scrolled ? ' scrolled' : ''}${animIn ? ' anim-in' : ''}`}>
        <div className="nav-inner">
          <a className="nav-brand" href="#">
            <div className="nav-brand-dot" />
            <span className="nav-brand-text">Hugging Face</span>
          </a>
          <div className="nav-links">
            {links.map((l) => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
          </div>
          <button
            className={`nav-hamburger${mobileOpen ? ' open' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>
      <div className={`mobile-menu${mobileOpen ? ' open' : ''}`}>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={handleClick}>{l.label}</a>
        ))}
      </div>
    </>
  )
}
