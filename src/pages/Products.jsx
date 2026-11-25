import { Link } from 'react-router-dom'
import './Products.css'

const products = [
  {
    id: 1,
    number: '01',
    badge: 'BEST SELLER',
    category: 'HEAD REFACER',
    title: 'Head Refacer Machine',
    desc: 'Precision head refacing machine for resurfacing cylinder heads and engine blocks. Ensures perfect flatness and surface finish for optimal engine performance.',
    specs: ['MAGNETIC CHUCK', 'AUTO LUBRICATION'],
    image: '/images/head-refacer-cutout.png',
    originalImage: '/images/headreFacer.png',
    detailPath: '/products/head-refacer',
  },
  {
    id: 2,
    number: '02',
    badge: 'POPULAR',
    category: 'HONING',
    title: 'Hydraulic Honing Machine',
    desc: 'Vertical hydraulic honing machine for precision honing of engine cylinders and bores. Achieves superior surface finish and perfect roundness with digital readout.',
    specs: ['DIGITAL READOUT', 'VERTICAL HYDRAULIC'],
    image: '/images/honing-cutout.png',
    originalImage: '/images/boring_machine.png',
    detailPath: '/products/hydraulic-honing',
  },
  {
    id: 3,
    number: '03',
    badge: 'NEW',
    category: 'HYDRAULIC',
    title: 'Hydraulic Press',
    desc: 'Heavy duty H-frame hydraulic press for metal forming, bearing pressing, and straightening operations. Fitted with precision pressure gauge and adjustable ram.',
    specs: ['H-FRAME STRUCTURE', 'PRESSURE GAUGE'],
    image: '/images/hydraulic-press-cutout.png',
    originalImage: '/images/press.png',
    detailPath: '/products/hydraulic-press',
  },
  {
    id: 4,
    number: '04',
    badge: 'HEAVY DUTY',
    category: 'ROD BORING',
    title: 'Rod Boring Machine',
    desc: 'Precision rod boring machine for reboring connecting rods to exact tolerances. Essential for engine reconditioning workshops and automotive repair centers.',
    specs: ['DUAL SPINDLE', 'COOLANT SYSTEM'],
    image: '/images/rod-boring-cutout.png',
    originalImage: '/images/rod_boring.png',
    detailPath: '/products/rod-boring',
  },
  {
    id: 5,
    number: '05',
    badge: 'FLAGSHIP',
    category: 'CRANKSHAFT',
    title: 'Crankshaft Grinder',
    desc: 'Heavy-duty crankshaft grinding machine for precise grinding of crankshaft journals, pins, and bearing surfaces in automotive engines.',
    specs: ['WIDE BED DESIGN', 'PLC CONTROL'],
    image: '/images/crankshaft-cutout.png',
    originalImage: '/images/grinderNewMachine.png',
    detailPath: '/products/crankshaft-grinding',
  },
]

export default function Products() {
  return (
    <div className="products-page-wrapper">

      {/* ── HERO ─────────────────────────────────────── */}
      <section className="products-hero-section">
        <div className="products-hero-stage">
          {/* Background machine image */}
          <div className="products-hero-bg">
            <img
              src="/images/products_background.png"
              alt="Naeem Engineering Works precision machinery"
              className="products-hero-img"
            />
            <div className="products-hero-overlay" />
          </div>

          {/* Foreground copy */}
          <div className="products-hero-container">
            <div className="products-hero-copy">
              <span className="products-hero-badge">WHAT WE OFFER</span>
              <h1 className="products-hero-title">
                OUR <span className="products-hero-title-red">PRODUCTS</span>
              </h1>
              <div className="products-hero-divider" />
              <div className="products-hero-desc">
                <p className="products-hero-lead">
                  Precision-engineered automobile machines by <strong>Naeem Engineering Works</strong>, built to perform in the world's most demanding environments.
                </p>
                <p className="products-hero-sub">
                  From crankshaft grinders to hydraulic presses — every machine is manufactured to <strong>international standards</strong> with ISO-grade factory testing.
                </p>
              </div>
              {/* <div className="products-hero-cta">
                <Link to="/contact" className="products-btn-solid">Request a Quote</Link>
                <a
                  href="https://wa.me/923004387427"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="products-btn-outline"
                >
                  WhatsApp Us
                </a>
              </div> */}
            </div>
          </div>
        </div>

        {/* Stats bar */}
        {/* <div className="products-stats-bar">
          <div className="products-stats-inner">
            <div className="products-stat-item">
              <div className="products-stat-value">5+</div>
              <div className="products-stat-label">MACHINE CATEGORIES</div>
            </div>
            <div className="products-stat-item">
              <div className="products-stat-value">ISO</div>
              <div className="products-stat-label">CERTIFIED QUALITY</div>
            </div>
            <div className="products-stat-item">
              <div className="products-stat-value">100+</div>
              <div className="products-stat-label">MACHINES INSTALLED</div>
            </div>
            <div className="products-stat-item">
              <div className="products-stat-value">24h</div>
              <div className="products-stat-label">QUOTE TURNAROUND</div>
            </div>
          </div>
        </div> */}
      </section>

      {/* ── PRODUCTS GRID ────────────────────────────── */}
      <section className="products-grid-section">
        <div className="products-grid-container">
          {/* Section header */}
          <div className="products-section-header">
            <span className="products-section-badge">PRECISION MACHINERY</span>
            <h2 className="products-section-title">
              All <span className="products-section-title-red">Machines</span>
            </h2>
            <p className="products-section-lead">
              Every machine is built to your specification and ships with full operator documentation, spare parts list, and on-site commissioning support.
            </p>
          </div>

          <div className="products-cards-grid">
            {products.map((p) => (
              <div key={p.id} className="product-card">
                {/* Image area */}
                <div className="product-card-media">
                  <div className="product-card-img-container">
                    <img
                      src={p.originalImage || p.image}
                      alt={p.title}
                      onError={(e) => {
                        if (p.originalImage && e.currentTarget.src !== p.originalImage) {
                          e.currentTarget.src = p.originalImage
                        }
                      }}
                    />
                  </div>
                  {/* Category badge overlaid on image */}
                  <div className="product-card-cat-overlay">
                    <span className="product-card-cat-dot" />
                    <span>{p.category}</span>
                  </div>
                </div>

                {/* Info body */}
                <div className="product-card-info">
                  <h2 className="product-card-title">{p.title}</h2>
                  <p className="product-card-desc">{p.desc}</p>

                  <div className="product-card-specs">
                    {p.specs.map((spec, si) => (
                      <span key={si} className="product-card-spec-pill">{spec}</span>
                    ))}
                  </div>

                  <div className="product-card-actions">
                    <Link to="/contact" className="product-btn-quote">
                      <span>Get a Quote</span>
                      <span className="product-btn-arrow">→</span>
                    </Link>
                    {p.detailPath ? (
                      <Link to={p.detailPath} className="product-btn-specs">View Specs</Link>
                    ) : (
                      <Link to="/contact" className="product-btn-specs">View Specs</Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ───────────────────────────────── */}
      <section className="products-cta-section">
        <div className="products-cta-grid">
          {/* Left text */}
          <div className="products-cta-left">
            <div className="products-cta-badge">
              <span>CONSULT WITH AN ENGINEER</span>
            </div>
            <h2 className="products-cta-title">
              Can't find the<br />
              <span className="products-cta-title-red">machine you need?</span>
            </h2>
            <p className="products-cta-desc">
              We build to your exact specification. Our engineers review your requirement and send an itemized quote with delivery timelines within 24 hours.
            </p>
            <div className="products-cta-steps">
              <div className="products-cta-step">
                <div className="products-cta-step-num">01</div>
                <div>
                  <h3 className="products-cta-step-title">Send your requirement</h3>
                  <p className="products-cta-step-text">Custom specs, engineered to your exact workpiece tolerances.</p>
                </div>
              </div>
              <div className="products-cta-step">
                <div className="products-cta-step-num">02</div>
                <div>
                  <h3 className="products-cta-step-title">Get an itemized quote in 24h</h3>
                  <p className="products-cta-step-text">Clear pricing, delivery time and spare parts availability.</p>
                </div>
              </div>
              <div className="products-cta-step">
                <div className="products-cta-step-num">03</div>
                <div>
                  <h3 className="products-cta-step-title">Delivery and on-site setup</h3>
                  <p className="products-cta-step-text">Installation and operator commissioning, ISO-grade factory testing.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right machine showcase */}
          {/* <div className="products-cta-right">
            <div className="products-cta-card-scene">
              <span className="products-cta-corner-bracket" aria-hidden="true" />
              <div className="products-cta-red-backing" aria-hidden="true" />
              <div className="products-cta-machine-card">
                <div className="products-cta-img-wrap">
                  <img
                    src="/images/headreFacer.png"
                    alt="Naeem Engineering Works precision machinery"
                    className="products-cta-machine-img"
                  />
                  <div className="products-cta-img-caption">
                    <span className="products-cta-caption-dot" />
                    <span>NEW PRECISION AUTO MACHINERY</span>
                  </div>
                </div>
              </div>
            </div>
          </div> */}
        </div>
      </section>

    </div>
  )
}
