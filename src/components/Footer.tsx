export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{
      background: 'var(--steel-dark)',
      borderTop: '1px solid var(--steel-border)',
      padding: '3rem 1.5rem 2rem',
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem',
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <img
                src="/images/logo.png"
                alt="TMS Steel"
                style={{ height: '40px', objectFit: 'contain' }}
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
              />
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: 'var(--white)' }}>
                TMS <span style={{ color: 'var(--red)' }}>STEEL</span>
              </span>
            </div>
            <p style={{ color: 'var(--gray-mid)', fontSize: '0.88rem', lineHeight: 1.7 }}>
              Tswelepelo Manufacturing and Suppliers (PTY) Ltd — your trusted partner
              for light steel frame construction and steel products in the Vaal Triangle.
            </p>
          </div>

          {/* Products */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.9rem', letterSpacing: '0.15em', color: 'var(--white)', marginBottom: '1.25rem' }}>
              PRODUCTS
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {['LSF Buildings', 'Steel Doors & Frames', 'Steel Windows', 'IBR Roofing', 'Corrugated Sheets', 'Snap Lock Sheeting', 'LSF Trusses', 'Powder Coating'].map((item) => (
                <li key={item}>
                  <a
                    href="#products"
                    style={{ color: 'var(--gray-mid)', textDecoration: 'none', fontSize: '0.88rem', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--red)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray-mid)')}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.9rem', letterSpacing: '0.15em', color: 'var(--white)', marginBottom: '1.25rem' }}>
              CONTACT
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <p style={{ color: 'var(--gray-mid)', fontSize: '0.88rem', lineHeight: 1.6 }}>
                23 Houtkop Road<br />Unitas Park, 1943
              </p>
              <a href="tel:0718768163" style={{ color: 'var(--gray-mid)', textDecoration: 'none', fontSize: '0.88rem', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--red)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray-mid)')}>
                071 876 8163
              </a>
              <a href="mailto:info@tms-steel.co.za" style={{ color: 'var(--gray-mid)', textDecoration: 'none', fontSize: '0.88rem', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--red)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray-mid)')}>
                info@tms-steel.co.za
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid var(--steel-border)',
          paddingTop: '1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
        }}>
          <p style={{ color: 'var(--gray-mid)', fontSize: '0.8rem' }}>
            © {year} Tswelepelo Manufacturing and Suppliers (PTY) Ltd. All rights reserved.
          </p>
          <p style={{ color: 'var(--gray-mid)', fontSize: '0.8rem' }}>
            Reg: 2013/34768/07 | VAT: 4450280237
          </p>
        </div>
      </div>
    </footer>
  )
}
