import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const form = e.currentTarget
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      phone: (form.elements.namedItem('phone') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      product: (form.elements.namedItem('product') as HTMLSelectElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
    }

    try {
      const res = await fetch('/.netlify/functions/send-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Failed to send')
      setSent(true)
    } catch {
      setError('Something went wrong. Please call us on 071 876 8163.')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    background: 'var(--steel-panel)',
    border: '1px solid var(--steel-border)',
    borderRadius: '4px',
    padding: '0.85rem 1rem',
    color: 'var(--white)',
    fontFamily: 'var(--font-body)',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'border-color 0.2s',
  }

  return (
    <section
      id="contact"
      ref={ref}
      style={{ padding: '6rem 1.5rem', background: 'var(--black)', position: 'relative', overflow: 'hidden' }}
    >
      {/* Red glow top */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '600px',
        height: '2px',
        background: 'linear-gradient(90deg, transparent, var(--red), transparent)',
      }} />

      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <p style={{
            color: 'var(--red)',
            fontFamily: 'var(--font-heading)',
            letterSpacing: '0.2em',
            fontSize: '0.8rem',
            marginBottom: '1rem',
          }}>
            GET IN TOUCH
          </p>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700 }}>
            REQUEST A <span style={{ color: 'var(--red)' }}>QUOTE</span>
          </h2>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '4rem',
          alignItems: 'start',
        }}>
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', marginBottom: '2rem' }}>
              CONTACT DETAILS
            </h3>

            {[
              {
                label: 'Address',
                value: '23 Houtkop Road\nUnitas Park, 1943',
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" />
                  </svg>
                ),
                href: 'https://maps.google.com/?q=23+Houtkop+Road,+Unitas+Park',
              },
              {
                label: 'Phone',
                value: '071 876 8163',
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.71 3.38 2 2 0 0 1 3.68 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.64a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                ),
                href: 'tel:0718768163',
              },
              {
                label: 'Email',
                value: 'info@tms-steel.co.za',
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                ),
                href: 'mailto:info@tms-steel.co.za',
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.label === 'Address' ? '_blank' : undefined}
                rel="noreferrer"
                style={{
                  display: 'flex',
                  gap: '1rem',
                  alignItems: 'flex-start',
                  marginBottom: '1.5rem',
                  textDecoration: 'none',
                  color: 'inherit',
                  padding: '1rem',
                  border: '1px solid var(--steel-border)',
                  borderRadius: '4px',
                  background: 'var(--steel-panel)',
                  transition: 'border-color 0.2s',
                  cursor: 'pointer',
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--red)')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--steel-border)')}
              >
                <span style={{ color: 'var(--red)', flexShrink: 0, marginTop: '2px' }}>{item.icon}</span>
                <div>
                  <div style={{ color: 'var(--gray-mid)', fontSize: '0.75rem', letterSpacing: '0.1em', fontFamily: 'var(--font-heading)', marginBottom: '0.2rem' }}>
                    {item.label}
                  </div>
                  <div style={{ color: 'var(--white)', whiteSpace: 'pre-line', lineHeight: 1.5 }}>
                    {item.value}
                  </div>
                </div>
              </a>
            ))}

            {/* Business hours */}
            <div style={{
              border: '1px solid var(--steel-border)',
              borderRadius: '4px',
              padding: '1rem',
              background: 'var(--steel-panel)',
            }}>
              <p style={{ color: 'var(--gray-mid)', fontSize: '0.75rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
                BUSINESS REGISTRATION
              </p>
              <p style={{ color: 'var(--gray-light)', fontSize: '0.88rem', lineHeight: 1.8 }}>
                Reg No: 2013/34768/07<br />
                VAT No: 4450280237
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {sent ? (
              <div style={{
                border: '1px solid var(--red)',
                borderRadius: '6px',
                padding: '3rem',
                textAlign: 'center',
                background: 'rgba(217,59,59,0.05)',
              }}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--red)" strokeWidth="1.5" style={{ marginBottom: '1rem' }}>
                  <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" /><path d="m9 12 2 2 4-4" />
                </svg>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', marginBottom: '0.75rem' }}>Message Sent!</h3>
                <p style={{ color: 'var(--gray-light)' }}>We'll get back to you as soon as possible.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label htmlFor="name" style={{ display: 'block', color: 'var(--gray-mid)', fontSize: '0.78rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.1em', marginBottom: '0.4rem' }}>
                      YOUR NAME *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="John Smith"
                      style={inputStyle}
                      onFocus={e => (e.target.style.borderColor = 'var(--red)')}
                      onBlur={e => (e.target.style.borderColor = 'var(--steel-border)')}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" style={{ display: 'block', color: 'var(--gray-mid)', fontSize: '0.78rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.1em', marginBottom: '0.4rem' }}>
                      PHONE NUMBER *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="071 000 0000"
                      style={inputStyle}
                      onFocus={e => (e.target.style.borderColor = 'var(--red)')}
                      onBlur={e => (e.target.style.borderColor = 'var(--steel-border)')}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" style={{ display: 'block', color: 'var(--gray-mid)', fontSize: '0.78rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.1em', marginBottom: '0.4rem' }}>
                    EMAIL ADDRESS
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    style={inputStyle}
                    onFocus={e => (e.target.style.borderColor = 'var(--red)')}
                    onBlur={e => (e.target.style.borderColor = 'var(--steel-border)')}
                  />
                </div>

                <div>
                  <label htmlFor="product" style={{ display: 'block', color: 'var(--gray-mid)', fontSize: '0.78rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.1em', marginBottom: '0.4rem' }}>
                    PRODUCT / SERVICE
                  </label>
                  <select
                    id="product"
                    name="product"
                    style={{ ...inputStyle, cursor: 'pointer' }}
                    onFocus={e => (e.target.style.borderColor = 'var(--red)')}
                    onBlur={e => (e.target.style.borderColor = 'var(--steel-border)')}
                  >
                    <option value="">Select a product...</option>
                    <option>LSF Building / Structure</option>
                    <option>Steel Door Frames</option>
                    <option>Steel Doors</option>
                    <option>Combi Doors</option>
                    <option>Steel Windows</option>
                    <option>IBR Roof Sheeting</option>
                    <option>Corrugated Sheets</option>
                    <option>Snap Lock Sheeting</option>
                    <option>LSF Roof Trusses</option>
                    <option>LSF Wall Frames</option>
                    <option>Electric Boxes</option>
                    <option>Powder Coating</option>
                    <option>Container Conversions</option>
                    <option>Other / Multiple</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" style={{ display: 'block', color: 'var(--gray-mid)', fontSize: '0.78rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.1em', marginBottom: '0.4rem' }}>
                    MESSAGE / REQUIREMENTS *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Describe your project, sizes needed, quantities, etc."
                    style={{ ...inputStyle, resize: 'vertical', minHeight: '120px' }}
                    onFocus={e => (e.target.style.borderColor = 'var(--red)')}
                    onBlur={e => (e.target.style.borderColor = 'var(--steel-border)')}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    background: loading ? 'var(--steel-panel)' : 'var(--red)',
                    color: 'white',
                    border: 'none',
                    padding: '0.95rem',
                    borderRadius: '4px',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1rem',
                    letterSpacing: '0.1em',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    transition: 'background 0.2s',
                  }}
                  onMouseEnter={e => { if (!loading) e.currentTarget.style.background = 'var(--red-dark)' }}
                  onMouseLeave={e => { if (!loading) e.currentTarget.style.background = 'var(--red)' }}
                >
                  {loading ? 'SENDING...' : 'SEND ENQUIRY'}
                </button>

                {error && (
                  <p style={{ color: 'var(--red)', fontSize: '0.85rem', textAlign: 'center', margin: 0 }}>
                    {error}
                  </p>
                )}

                <p style={{ color: 'var(--gray-mid)', fontSize: '0.8rem', textAlign: 'center' }}>
                  Or call us directly: <a href="tel:0718768163" style={{ color: 'var(--red)', textDecoration: 'none' }}>071 876 8163</a>
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
