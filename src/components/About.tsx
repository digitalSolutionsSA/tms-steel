import { useRef } from 'react'
import { motion, useInView, type Variants } from 'framer-motion'

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } },
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="about"
      ref={ref}
      style={{
        padding: '6rem 1.5rem',
        background: 'var(--steel-dark)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background accent */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '4px',
        height: '100%',
        background: 'linear-gradient(180deg, transparent, var(--red), transparent)',
      }} />

      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '4rem',
          alignItems: 'center',
        }}>
          {/* Text side */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <p style={{
              color: 'var(--red)',
              fontFamily: 'var(--font-heading)',
              letterSpacing: '0.2em',
              fontSize: '0.8rem',
              marginBottom: '1rem',
              textTransform: 'uppercase',
            }}>
              Who We Are
            </p>
            <h2 style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 700,
              lineHeight: 1.1,
              marginBottom: '1.5rem',
            }}>
              PRECISION STEEL<br />
              <span style={{ color: 'var(--red)' }}>MANUFACTURING</span>
            </h2>
            <p style={{ color: 'var(--gray-light)', lineHeight: 1.8, marginBottom: '1rem' }}>
              Tswelepelo Manufacturing and Suppliers (PTY) Ltd — registered 2013 — is a
              Vaal Triangle-based steel manufacturer and supplier specialising in light
              steel frame (LSF) construction, steel doors, windows, and roofing solutions.
            </p>
            <p style={{ color: 'var(--gray-light)', lineHeight: 1.8, marginBottom: '2rem' }}>
              With our own LSF machine in-house, we manufacture structural components
              on-site. Our engineer-certified roof designs and powder coating service
              mean every product is built to last.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              {[
                { label: 'Reg No', value: '2013/34768/07' },
                { label: 'VAT No', value: '4450280237' },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    border: '1px solid var(--steel-border)',
                    padding: '0.75rem 1.25rem',
                    borderRadius: '4px',
                    flex: '1',
                    minWidth: '140px',
                  }}
                >
                  <div style={{ color: 'var(--gray-mid)', fontSize: '0.75rem', letterSpacing: '0.1em' }}>
                    {item.label}
                  </div>
                  <div style={{ color: 'var(--white)', fontFamily: 'var(--font-heading)', fontSize: '0.95rem', marginTop: '2px' }}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image side */}
          <motion.div
            variants={{ hidden: { opacity: 0, x: 40 }, visible: { opacity: 1, x: 0, transition: { duration: 0.8 } } }}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            style={{ position: 'relative' }}
          >
            {/* Main image — click to open catalogue */}
            <a
              href="/CATALOGUE.pdf"
              target="_blank"
              rel="noopener noreferrer"
              title="View our product catalogue"
              style={{ display: 'block', textDecoration: 'none' }}
            >
              <div style={{
                borderRadius: '4px',
                overflow: 'hidden',
                border: '1px solid var(--steel-border)',
                aspectRatio: '4/3',
                background: 'var(--steel-panel)',
                position: 'relative',
                cursor: 'pointer',
                transition: 'border-color 0.3s',
              }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--red)')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--steel-border)')}
              >
                <img
                  src="/images/lsf-building-1.jpg"
                  alt="TMS Steel LSF building — click to view catalogue"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%', display: 'block' }}
                  onError={(e) => {
                    const el = e.target as HTMLImageElement
                    el.style.display = 'none'
                    const parent = el.parentElement!
                    parent.innerHTML = `
                      <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0.75rem;color:#555">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                          <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>
                        </svg>
                        <span style="font-size:0.8rem;font-family:var(--font-heading);letter-spacing:0.1em">ADD: lsf-building-1.jpg</span>
                      </div>`
                  }}
                />
                {/* Catalogue overlay hint */}
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                  padding: '1.5rem 1rem 0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: 'white',
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-heading)',
                  letterSpacing: '0.1em',
                }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                  </svg>
                  VIEW CATALOGUE
                </div>
              </div>
            </a>
            {/* Accent badge */}
            <div style={{
              position: 'absolute',
              bottom: '-1.5rem',
              right: '-1rem',
              background: 'var(--red)',
              padding: '1rem 1.5rem',
              borderRadius: '4px',
              textAlign: 'center',
            }}>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: 'white', fontWeight: 700 }}>LSF</div>
              <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.8)', letterSpacing: '0.1em' }}>IN-HOUSE<br/>MACHINE</div>
            </div>
          </motion.div>
        </div>

        {/* Key facts row */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.3 } } }}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.5rem',
            marginTop: '5rem',
            paddingTop: '3rem',
            borderTop: '1px solid var(--steel-border)',
          }}
        >
          {[
            { icon: '🏗️', title: 'Engineer Certified', desc: 'Roof designs signed off by a structural engineer' },
            { icon: '🎨', title: 'Powder Coating', desc: 'In-house powder coating in any colour' },
            { icon: '📐', title: 'Custom Sizes', desc: 'Steel windows and doors in any size you need' },
            { icon: '🏭', title: 'Own Manufacturing', desc: 'LSF machine on-site — faster lead times, better quality control' },
          ].map((fact) => (
            <div
              key={fact.title}
              style={{
                padding: '1.5rem',
                border: '1px solid var(--steel-border)',
                borderRadius: '4px',
                background: 'var(--steel-panel)',
                transition: 'border-color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--red)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--steel-border)')}
            >
              <div style={{ fontSize: '1.8rem', marginBottom: '0.75rem' }}>{fact.icon}</div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
                {fact.title}
              </h3>
              <p style={{ color: 'var(--gray-mid)', fontSize: '0.9rem', lineHeight: 1.6 }}>{fact.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
