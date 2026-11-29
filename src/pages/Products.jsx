import { Link } from 'react-router-dom'
import useImageRatio from '../hooks/useImageRatio'
import './Products.css'

const products = [
  {
    id: 5,
    number: '05',
    badge: 'FLAGSHIP',
    category: 'CRANKSHAFT',
    title: 'Crankshaft Grinder',
    desc: 'Heavy-duty crankshaft grinding machine for precise grinding of crankshaft journals, pins, and bearing surfaces in automotive engines.',
    specs: ['WIDE BED DESIGN', 'PLC CONTROL'],
    image: '/images/crankshaft-cutout.png',
    originalImage: '/images/grinderNewMachine2.png',
    detailPath: '/products/crankshaft-grinding',
  },
  {
    id: 1,
    number: '01',
    badge: 'BEST SELLER',
    category: 'HEAD REFACER',
    title: 'Head Refacer',
    desc: 'Precision head refacing machine for resurfacing cylinder heads and engine blocks. Ensures perfect flatness and surface finish for optimal engine performance.',
    specs: ['MAGNETIC CHUCK', 'AUTO LUBRICATION'],
    image: '/images/head-refacer-cutout.png',
    originalImage: '/images/headreFacer2.png',
    detailPath: '/products/head-refacer',
  },
  {
    id: 2,
    number: '02',
    badge: 'POPULAR',
    category: 'HONING',
    title: 'Hydraulic Honing',
    desc: 'Vertical hydraulic honing machine for precision honing of engine cylinders and bores. Achieves superior surface finish and perfect roundness with digital readout.',
    specs: ['DIGITAL READOUT', 'VERTICAL HYDRAULIC'],
    image: '/images/honing-cutout.png',
    originalImage: '/images/hydrolic_honning_machine.png',
    // 16:9 photo in a 2:1 card: frame the crop to keep the tall machine (spindle tips to feet) in view
    imagePosition: 'center 15%',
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
    originalImage: '/images/hydrolic_press.png',
    detailPath: '/products/hydraulic-press',
  },
  {
    id: 4,
    number: '04',
    badge: 'HEAVY DUTY',
    category: 'ROD BORING',
    title: 'Rod Boring',
    desc: 'Precision rod boring machine for reboring connecting rods to exact tolerances. Essential for engine reconditioning workshops and automotive repair centers.',
    specs: ['DUAL SPINDLE', 'COOLANT SYSTEM'],
    image: '/images/rod-boring-cutout.png',
    originalImage: '/images/rod_boring.png',
    detailPath: '/products/rod-boring',
  },
  {
    id: 6,
    number: '06',
    badge: 'NEW',
    category: 'BORING',
    title: 'Cylinder Boring',
    desc: 'Boring diameter range 30 to 200 mm, maximum boring length 500 mm and stepless spindle speeds from 160 to 580 RPM.',
    specs: ['30–200 MM BORING', 'STEPLESS SPINDLE SPEED'],
    originalImage: '/images/cylinder_boring_machine.png',
    // 16:9 photo in a 2:1 card: keep the motor on top of the column in view
    imagePosition: 'center 15%',
    detailPath: '/products/cylinder-boring',
  },
]

const CTA_STEPS = [
  { num: '01', title: 'Send your requirement', text: 'Custom specs, engineered to your exact workpiece tolerances.' },
  { num: '02', title: 'Get an itemized quote in 24h', text: 'Clear pricing, delivery time and spare parts availability.' },
  { num: '03', title: 'Delivery and on-site setup', text: 'Installation and operator commissioning, ISO-grade factory testing.' },
]

export default function Products() {
  const [heroRatio, onHeroLoad] = useImageRatio(16 / 9)
  return (
    <div className="products-page-wrapper">

      {/* ── HERO ─────────────────────────────────────── */}
      <section className="products-hero-section">
        <div className="products-hero-stage hero-fit" style={heroRatio}>
          {/* Background machine image */}
          <div className="products-hero-bg hero-fit-bg">
            <img
              src="/images/pro_back.png"
              alt="Naeem Engineering Works precision machinery"
              className="products-hero-img"
              onLoad={onHeroLoad}
            />
            <div className="products-hero-overlay hero-fit-overlay" />
          </div>

          {/* Foreground copy */}
          <div className="products-hero-container hero-fit-content">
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
                      style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined}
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
                  <h2 className="product-card-title">
                    {/* Stretched over the whole card (see .product-card-link), so clicking anywhere opens the specs page */}
                    <Link to={p.detailPath || '/contact'} className="product-card-link">{p.title}</Link>
                  </h2>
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
          {/* Left: pitch + actions */}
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
            <div className="products-cta-actions">
              <Link to="/contact" className="products-btn-solid">Request a Quote</Link>
              <a
                href="https://wa.me/923004387427"
                target="_blank"
                rel="noopener noreferrer"
                className="products-btn-outline"
              >
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* Right: how it works */}
          <div className="products-cta-right">
            <p className="products-cta-steps-label">How it works</p>
            <ol className="products-cta-steps">
              {CTA_STEPS.map((step) => (
                <li key={step.num} className="products-cta-step">
                  <span className="products-cta-step-num">{step.num}</span>
                  <div>
                    <h3 className="products-cta-step-title">{step.title}</h3>
                    <p className="products-cta-step-text">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

    </div>
  )
}
