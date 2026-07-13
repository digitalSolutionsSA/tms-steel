import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const steps = [
  {
    step: '01',
    title: 'Consultation & Quote',
    desc: 'Contact us with your requirements. We discuss your project, take measurements or review your plans, and provide a competitive quote.',
  },
  {
    step: '02',
    title: 'Engineering & Design',
    desc: 'Our structural engineer reviews and approves designs. We fabricate your components with our in-house LSF machine and steel equipment.',
  },
  {
    step: '03',
    title: 'Manufacturing',
    desc: 'Precision manufacturing of your steel products — frames, doors, windows, trusses or roofing — with strict quality control throughout.',
  },
  {
    step: '04',
    title: 'Powder Coating & Finish',
    desc: 'Optional powder coating in your choice of colour. Professional finish that protects against corrosion and looks great for years.',
  },
  {
    step: '05',
    title: 'Delivery / Collection',
    desc: 'Delivered to site on our own trucks, or available for collection from our premises at 23 Houtkop Road, Unitas Park.',
  },
]

const whyUs = [
  {
    title: 'In-House LSF Machine',
    desc: 'We own our manufacturing equipment — no outsourcing, faster lead times, better price control.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 6V2H8" /><path d="m8 18-4 4V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2Z" />
        <path d="M2 12h2" /><path d="M9 11v2" /><path d="M15 11v2" /><path d="M20 12h2" />
      </svg>
    ),
  },
  {
    title: 'Engineer Certified',
    desc: 'All structural designs are reviewed and signed off by a qualified structural engineer — your project is compliant and safe.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" /><path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Custom Sizes',
    desc: 'No standard-size limitation. We manufacture steel windows, doors and frames to your exact measurements.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 7V5a2 2 0 0 1 2-2h2" /><path d="M17 3h2a2 2 0 0 1 2 2v2" /><path d="M21 17v2a2 2 0 0 1-2 2h-2" /><path d="M7 21H5a2 2 0 0 1-2-2v-2" />
        <rect x="7" y="7" width="10" height="10" />
      </svg>
    ),
  },
  {
    title: 'Full Powder Coat',
    desc: 'In-house powder coating means you get a professional finish in any colour without sending your products elsewhere.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
      </svg>
    ),
  },
  {
    title: 'VAT Registered',
    desc: 'Formal, registered business with CIPC and SARS. Full tax invoices provided. Reg: 2013/34768/07.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" />
      </svg>
    ),
  },
  {
    title: 'Vaal-Based',
    desc: 'Located in Unitas Park — serving the Vaal Triangle, Johannesburg South, and surrounding areas with fast turnaround.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    title: 'Own Delivery Trucks',
    desc: 'We run our own truck fleet for deliveries — no waiting on third-party couriers, so your order gets to site on time.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="1" y="7" width="14" height="11" rx="1" /><path d="M15 10h3.5a1 1 0 0 1 .8.4l2.2 2.9a1 1 0 0 1 .2.6V18a1 1 0 0 1-1 1H15" />
        <circle cx="6" cy="19" r="2" /><circle cx="18" cy="19" r="2" />
      </svg>
    ),
  },
]

export default function Services() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true })
  const whyRef = useRef(null)
  const whyInView = useInView(whyRef, { once: true, margin: '-80px' })

  return (
    <section id="services" style={{ background: 'var(--steel-dark)', padding: '6rem 1.5rem' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* How it works */}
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
          }}>
            HOW IT WORKS
          </p>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700 }}>
            OUR <span style={{ color: 'var(--red)' }}>PROCESS</span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {steps.map((step, i) => {
            const ref = useRef(null)
            const inView = useInView(ref, { once: true, margin: '-60px' })
            return (
              <motion.div
                key={step.step}
                ref={ref}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                style={{
                  display: 'flex',
                  gap: '2rem',
                  alignItems: 'flex-start',
                  padding: '2rem 0',
                  borderBottom: i < steps.length - 1 ? '1px solid var(--steel-border)' : 'none',
                }}
              >
                <div style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '3rem',
                  fontWeight: 700,
                  color: 'var(--steel-border)',
                  lineHeight: 1,
                  minWidth: '64px',
                  flexShrink: 0,
                }}>
                  {step.step}
                </div>
                <div>
                  <h3 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.25rem',
                    color: 'var(--white)',
                    marginBottom: '0.5rem',
                  }}>
                    {step.title}
                  </h3>
                  <p style={{ color: 'var(--gray-mid)', lineHeight: 1.7, maxWidth: '600px' }}>
                    {step.desc}
                  </p>
                </div>
                <div style={{
                  marginLeft: 'auto',
                  width: '6px',
                  minWidth: '6px',
                  alignSelf: 'stretch',
                  background: i === 0 ? 'var(--red)' : 'transparent',
                  borderRadius: '3px',
                  flexShrink: 0,
                }} />
              </motion.div>
            )
          })}
        </div>

        {/* Why us */}
        <div ref={whyRef} style={{ marginTop: '5rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={whyInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            style={{ textAlign: 'center', marginBottom: '3rem' }}
          >
            <p style={{
              color: 'var(--red)',
              fontFamily: 'var(--font-heading)',
              letterSpacing: '0.2em',
              fontSize: '0.8rem',
              marginBottom: '1rem',
            }}>
              WHY CHOOSE TMS
            </p>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700 }}>
              THE <span style={{ color: 'var(--red)' }}>TMS ADVANTAGE</span>
            </h2>
          </motion.div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.25rem',
          }}>
            {whyUs.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={whyInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                style={{
                  padding: '1.5rem',
                  background: 'var(--steel-panel)',
                  border: '1px solid var(--steel-border)',
                  borderRadius: '6px',
                  transition: 'border-color 0.2s',
                  cursor: 'default',
                }}
                whileHover={{ scale: 1.02 }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--red)')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--steel-border)')}
              >
                <div style={{ color: 'var(--red)', marginBottom: '1rem' }}>{item.icon}</div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem', marginBottom: '0.5rem' }}>
                  {item.title}
                </h3>
                <p style={{ color: 'var(--gray-mid)', fontSize: '0.9rem', lineHeight: 1.65 }}>
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
