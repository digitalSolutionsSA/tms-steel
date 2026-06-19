import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: '0 2rem',
        height: '70px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: scrolled ? 'rgba(13,13,13,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid #333' : '1px solid transparent',
        transition: 'background 0.4s ease, border-color 0.4s ease',
      }}
    >
      {/* Logo */}
      <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
        <img
          src="/images/logo.png"
          alt="TMS Steel logo"
          style={{ height: '44px', objectFit: 'contain' }}
          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
        />
        <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', color: 'var(--white)', letterSpacing: '0.06em' }}>
          TMS <span style={{ color: 'var(--red)' }}>STEEL</span>
        </span>
      </a>

      {/* Desktop Links */}
      <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none', margin: 0 }} className="desktop-nav">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              style={{
                color: 'var(--gray-light)',
                textDecoration: 'none',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.95rem',
                letterSpacing: '0.08em',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--red)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray-light)')}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      <a
        href="tel:0718768163"
        className="desktop-nav"
        style={{
          background: 'var(--red)',
          color: 'white',
          padding: '0.5rem 1.25rem',
          borderRadius: '4px',
          textDecoration: 'none',
          fontFamily: 'var(--font-heading)',
          fontSize: '0.9rem',
          letterSpacing: '0.06em',
          transition: 'background 0.2s',
          cursor: 'pointer',
        }}
        onMouseEnter={e => (e.currentTarget.style.background = 'var(--red-dark)')}
        onMouseLeave={e => (e.currentTarget.style.background = 'var(--red)')}
      >
        071 876 8163
      </a>

      {/* Hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
        className="hamburger"
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          display: 'none',
          flexDirection: 'column',
          gap: '5px',
          padding: '6px',
        }}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            style={{
              display: 'block',
              width: '24px',
              height: '2px',
              background: i === 1 && menuOpen ? 'transparent' : 'var(--white)',
              transform: menuOpen
                ? i === 0 ? 'rotate(45deg) translate(5px, 5px)' : i === 2 ? 'rotate(-45deg) translate(5px, -5px)' : 'none'
                : 'none',
              transition: 'all 0.3s',
            }}
          />
        ))}
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              position: 'absolute',
              top: '70px',
              left: 0,
              right: 0,
              background: 'rgba(13,13,13,0.98)',
              backdropFilter: 'blur(12px)',
              borderBottom: '1px solid #333',
              padding: '1.5rem 2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
            }}
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  color: 'var(--white)',
                  textDecoration: 'none',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.2rem',
                  letterSpacing: '0.06em',
                }}
              >
                {l.label}
              </a>
            ))}
            <a
              href="tel:0718768163"
              style={{
                color: 'var(--red)',
                textDecoration: 'none',
                fontFamily: 'var(--font-heading)',
                fontSize: '1.1rem',
              }}
            >
              071 876 8163
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </motion.nav>
  )
}
