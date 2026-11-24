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
    <div className="products-page-container">
      {/* ---------------- PAGE HERO ---------------- */}
      <section className="products-hero-section">
        <div className="container">
          <div className="products-badge-offer">WHAT WE OFFER</div>
          <h1 className="products-main-title">
            Our <span className="products-title-red">Products</span>
          </h1>
          <p className="products-main-desc">
            Precision-engineered automobile machines by Naeem Engineering Works, built to perform in the world's most demanding environments.
          </p>
          {/* <nav className="products-breadcrumb-nav" aria-label="Breadcrumb">
            <Link to="/">HOME</Link>
            <span className="products-breadcrumb-sep">›</span>
            <span className="products-breadcrumb-curr">PRODUCTS</span>
          </nav> */}
          <div className="products-hero-divider-line" />
        </div>
      </section>

      {/* ---------------- PRODUCTS 3x2 GRID ---------------- */}
      <section className="products-grid-section">
        <div className="container">
          <div className="row g-4">
            {products.map((p) => (
              <div key={p.id} className="col-lg-4 col-md-6 col-12">
                <div className="product-card-wrap">
                  {/* Top Graphic Header */}
                  <div className="product-card-media">
                    {/* <div className="product-card-slant-graphic" /> */}
                    {/* <div className="product-card-outline-number">{p.number}</div> */}

                    {/* {p.badge && (
                      <div className="product-card-badge-tag">{p.badge}</div>
                    )} */}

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
                  </div>

                  {/* Card Info Body */}
                  <div className="product-card-info">
                    <div className="product-card-cat-label">
                      <span className="product-card-cat-bullet" />
                      <span>{p.category}</span>
                    </div>

                    <h2 className="product-card-heading">{p.title}</h2>
                    <p className="product-card-description">{p.desc}</p>

                    <div className="product-card-specs-row">
                      {p.specs.map((spec, si) => (
                        <span key={si} className="product-card-spec-pill">
                          {spec}
                        </span>
                      ))}
                    </div>

                    <div className="product-card-btn-row">
                      <Link to="/contact" className="btn-card-quote">
                        <span>Get a quote</span>
                        <span className="btn-card-arrow-divider">→</span>
                      </Link>

                      {p.detailPath ? (
                        <Link to={p.detailPath} className="btn-card-specs">
                          View specs
                        </Link>
                      ) : (
                        <Link to="/contact" className="btn-card-specs">
                          View specs
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- BOTTOM CTA ---------------- */}
      <section className="product-custom-cta-wrapper">
        <div className="container">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-4">
            <div>
              <h2 className="product-cta-heading">Can't find the machine you need?</h2>
              <p className="product-cta-subheading">
                We build to your specification. Get an itemized quote within 24 hours.
              </p>
            </div>
            <div className="d-flex flex-wrap align-items-center gap-3">
              <Link to="/contact" className="btn-custom-build-cta">
                <span>Request a custom build</span>
                <span className="btn-custom-arrow-divider">→</span>
              </Link>
              <a
                href="https://wa.me/923004387427"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp-outline-cta"
              >
                WhatsApp us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
