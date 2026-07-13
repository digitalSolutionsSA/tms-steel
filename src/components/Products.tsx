import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

type Product = {
  id: string
  title: string
  subtitle: string
  desc: string
  image: string
  tag: string | null
  fit?: 'cover' | 'contain'
  position?: string
}

const products: Product[] = [
  {
    id: 'lsf-building',
    title: 'LSF Buildings',
    subtitle: 'Light Steel Frame Structures',
    desc: 'Complete light steel frame buildings — homes, offices, wendy houses — manufactured with our own LSF machine for fast, precise construction.',
    image: '/images/lsf-building-2.jpeg',
    position: 'center 30%',
    tag: 'FLAGSHIP',
  },
  {
    id: 'steel-door-frame',
    title: 'Steel Door Frames',
    subtitle: 'Heavy-Duty Frames',
    desc: 'Robust steel door frames manufactured in-house to precise specifications. Compatible with all standard and custom door sizes.',
    image: '/images/steel-door-frame.jpeg',
    fit: 'contain',
    tag: null,
  },
  {
    id: 'steel-door',
    title: 'Steel Doors',
    subtitle: 'Security & Style',
    desc: 'Solid steel panel doors for residential and commercial use. Durable, secure, and available in multiple finishes via powder coating.',
    image: '/images/steel-door.jpeg',
    fit: 'contain',
    tag: null,
  },
  {
    id: 'combi-door',
    title: 'Combi Doors',
    subtitle: 'Combination Door Systems',
    desc: 'Steel combi doors combining security with ventilation. Ideal for homes, offices and light industrial applications.',
    image: '/images/combi-door.jpeg',
    fit: 'contain',
    tag: null,
  },
  {
    id: 'container-office',
    title: 'Container Conversions',
    subtitle: 'Container-to-Office',
    desc: 'Shipping containers converted into fully-fitted site offices — doors, windows and insulation included. Delivered to site on our own trucks.',
    image: '/images/container-office.jpeg',
    tag: 'NEW',
  },
  {
    id: 'steel-windows',
    title: 'Steel Windows',
    subtitle: 'Various Sizes Available',
    desc: 'Custom-manufactured steel windows in a range of sizes. Strong, weather-resistant, and available with powder coat finishes.',
    image: '/images/steel-windows.jpeg',
    fit: 'contain',
    tag: 'CUSTOM SIZES',
  },
  {
    id: 'ibr-roofing',
    title: 'IBR Roof Sheeting',
    subtitle: 'Industrial Roofing',
    desc: 'IBR (Inverted Box Rib) roof sheeting in different thicknesses and colours. Strong, lightweight and weatherproof.',
    image: '/images/ibr-roofing.jpeg',
    tag: null,
  },
  {
    id: 'corrugated',
    title: 'Corrugated Sheets',
    subtitle: 'Classic Roof & Wall Cladding',
    desc: 'Corrugated galvanised and colour-coated sheets in various thicknesses. Perfect for roofing, walls and fencing.',
    image: '/images/corrugated-sheets.jpeg',
    tag: null,
  },
  {
    id: 'snap-lock',
    title: 'Snap Lock Sheeting',
    subtitle: 'Modern Standing Seam',
    desc: 'Snap lock roof sheeting for a clean, modern aesthetic. Available in different thicknesses and a range of colours.',
    image: '/images/snap-lock-sheeting.jpeg',
    tag: 'POPULAR',
  },
  {
    id: 'lsf-truss',
    title: 'LSF Roof Trusses',
    subtitle: 'Engineer-Certified Structures',
    desc: 'Light steel frame roof trusses designed from your plans and signed off by a structural engineer. Precise, strong and fast to erect.',
    image: '/images/lsf-truss.jpeg',
    tag: 'CERTIFIED',
  },
  {
    id: 'lsf-frame',
    title: 'LSF Wall Frames',
    subtitle: 'Full Structural Systems',
    desc: 'Complete LSF wall frame systems for multi-storey construction. Manufactured to engineering specifications with full structural integrity.',
    image: '/images/lsf-wall-2.jpeg',
    tag: null,
  },
  {
    id: 'electric-box',
    title: 'Electric Boxes',
    subtitle: 'Custom Steel Enclosures',
    desc: 'Robust steel electric boxes manufactured in-house to size, with powder coating available in any colour for a durable, weatherproof finish.',
    image: '/images/electric-box.jpeg',
    fit: 'contain',
    tag: null,
  },
  {
    id: 'powder-coating',
    title: 'Powder Coating',
    subtitle: 'Professional Finish Service',
    desc: 'In-house powder coating in a wide range of colours. Applied to steel doors, windows, frames, electric boxes and any other steel components.',
    image: '/images/electric-box-powder.jpeg',
    fit: 'contain',
    tag: 'SERVICE',
  },
]

function ProductCard({ product, index }: { product: typeof products[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: 'easeOut' }}
      style={{
        background: 'var(--steel-panel)',
        border: '1px solid var(--steel-border)',
        borderRadius: '6px',
        overflow: 'hidden',
        cursor: 'default',
        transition: 'border-color 0.3s, transform 0.3s',
      }}
      whileHover={{ y: -6 }}
      onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--red)')}
      onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--steel-border)')}
    >
      {/* Image */}
      <div style={{
        position: 'relative',
        aspectRatio: '4/3',
        background: product.fit === 'contain' ? '#f2f2f2' : 'var(--steel-mid)',
        overflow: 'hidden',
      }}>
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: product.fit ?? 'cover',
            objectPosition: product.position ?? 'center',
            display: 'block',
            transition: 'transform 0.5s ease',
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
          onError={(e) => {
            const el = e.target as HTMLImageElement
            el.style.display = 'none'
            const parent = el.parentElement!
            const placeholder = document.createElement('div')
            placeholder.style.cssText = 'width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0.5rem;color:#444;background:#1e1e1e'
            placeholder.innerHTML = `
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>
              </svg>
              <span style="font-size:0.7rem;font-family:Oswald,sans-serif;letter-spacing:0.1em;text-align:center;padding:0 1rem">ADD IMAGE:<br/>${product.image.split('/').pop()}</span>`
            parent.appendChild(placeholder)
          }}
        />
        {product.tag && (
          <span style={{
            position: 'absolute',
            top: '0.75rem',
            left: '0.75rem',
            background: 'var(--red)',
            color: 'white',
            fontSize: '0.65rem',
            fontFamily: 'var(--font-heading)',
            letterSpacing: '0.12em',
            padding: '0.25rem 0.6rem',
            borderRadius: '2px',
          }}>
            {product.tag}
          </span>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: '1.25rem' }}>
        <p style={{ color: 'var(--red)', fontSize: '0.72rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.15em', marginBottom: '0.4rem' }}>
          {product.subtitle}
        </p>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '0.6rem', color: 'var(--white)' }}>
          {product.title}
        </h3>
        <p style={{ color: 'var(--gray-mid)', fontSize: '0.88rem', lineHeight: 1.65 }}>
          {product.desc}
        </p>
        <a
          href="#contact"
          style={{
            display: 'inline-block',
            marginTop: '1rem',
            color: 'var(--red)',
            fontFamily: 'var(--font-heading)',
            fontSize: '0.8rem',
            letterSpacing: '0.1em',
            textDecoration: 'none',
            borderBottom: '1px solid transparent',
            transition: 'border-color 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--red)')}
          onMouseLeave={e => (e.currentTarget.style.borderColor = 'transparent')}
        >
          ENQUIRE NOW →
        </a>
      </div>
    </motion.article>
  )
}

export default function Products() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true })

  return (
    <section id="products" style={{ padding: '6rem 1.5rem', background: 'var(--black)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <p style={{
            color: 'var(--red)',
            fontFamily: 'var(--font-heading)',
            letterSpacing: '0.2em',
            fontSize: '0.8rem',
            marginBottom: '1rem',
            textTransform: 'uppercase',
          }}>
            What We Make
          </p>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 700,
            marginBottom: '1rem',
          }}>
            OUR <span style={{ color: 'var(--red)' }}>PRODUCTS</span>
          </h2>
          <p style={{ color: 'var(--gray-mid)', maxWidth: '540px', margin: '0 auto', lineHeight: 1.7 }}>
            From structural steel frames to doors, windows and roofing — everything manufactured to the highest standard.
          </p>
        </motion.div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}>
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
