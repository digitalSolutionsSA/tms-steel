import { motion } from 'framer-motion'
import ThreeBackground from './ThreeBackground'

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #0D0D0D 0%, #1A1A1A 50%, #0D0D0D 100%)',
      }}
    >
      <ThreeBackground />

      {/* Dark overlay gradient */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at center, rgba(217,59,59,0.08) 0%, rgba(13,13,13,0.6) 70%)',
        zIndex: 1,
      }} />

      {/* Red bottom accent line */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '3px',
        background: 'linear-gradient(90deg, transparent, var(--red), transparent)',
        zIndex: 2,
      }} />

      <div style={{
        position: 'relative',
        zIndex: 2,
        textAlign: 'center',
        padding: '0 1.5rem',
        maxWidth: '900px',
      }}>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          style={{
            color: 'var(--red)',
            fontFamily: 'var(--font-heading)',
            letterSpacing: '0.25em',
            fontSize: '0.85rem',
            marginBottom: '1.25rem',
            textTransform: 'uppercase',
          }}
        >
          Tswelepelo Manufacturing & Suppliers (PTY) Ltd
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          style={{
            fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
            fontWeight: 700,
            lineHeight: 1.05,
            color: 'var(--white)',
            marginBottom: '1.5rem',
          }}
        >
          BUILT WITH{' '}
          <span style={{
            color: 'var(--red)',
            display: 'inline-block',
            position: 'relative',
          }}>
            STEEL
            <span style={{
              position: 'absolute',
              bottom: '-4px',
              left: 0,
              right: 0,
              height: '3px',
              background: 'var(--red)',
            }} />
          </span>
          <br />BUILT TO LAST
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          style={{
            color: 'var(--gray-light)',
            fontSize: '1.1rem',
            lineHeight: 1.7,
            maxWidth: '600px',
            margin: '0 auto 2.5rem',
          }}
        >
          Premium light steel frame buildings, steel doors, windows, IBR roofing
          and structural solutions — engineered for quality, delivered with precision.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <a
            href="#products"
            style={{
              background: 'var(--red)',
              color: 'white',
              padding: '0.85rem 2.2rem',
              borderRadius: '4px',
              textDecoration: 'none',
              fontFamily: 'var(--font-heading)',
              fontSize: '1rem',
              letterSpacing: '0.1em',
              transition: 'background 0.2s, transform 0.2s',
              display: 'inline-block',
              cursor: 'pointer',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--red-dark)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--red)'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            VIEW PRODUCTS
          </a>
          <a
            href="#contact"
            style={{
              border: '1px solid var(--steel-border)',
              color: 'var(--white)',
              padding: '0.85rem 2.2rem',
              borderRadius: '4px',
              textDecoration: 'none',
              fontFamily: 'var(--font-heading)',
              fontSize: '1rem',
              letterSpacing: '0.1em',
              transition: 'border-color 0.2s, transform 0.2s',
              display: 'inline-block',
              cursor: 'pointer',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--red)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--steel-border)'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            GET A QUOTE
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          style={{
            display: 'flex',
            gap: '3rem',
            justifyContent: 'center',
            marginTop: '4rem',
            flexWrap: 'wrap',
          }}
        >
          {[
            { value: '10+', label: 'Years Experience' },
            { value: 'LSF', label: 'Machine In-House' },
            { value: 'VAT', label: 'Registered' },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '2rem',
                color: 'var(--red)',
                fontWeight: 700,
              }}>
                {stat.value}
              </div>
              <div style={{ color: 'var(--gray-mid)', fontSize: '0.8rem', letterSpacing: '0.1em' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
        }}
      >
        <div style={{
          width: '24px',
          height: '40px',
          border: '2px solid var(--steel-border)',
          borderRadius: '12px',
          display: 'flex',
          justifyContent: 'center',
          paddingTop: '6px',
        }}>
          <div style={{
            width: '4px',
            height: '8px',
            background: 'var(--red)',
            borderRadius: '2px',
          }} />
        </div>
      </motion.div>
    </section>
  )
}
