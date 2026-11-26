import { Link } from 'react-router-dom'
import { FaCheck, FaCog, FaRulerCombined } from 'react-icons/fa'
import './ProductDetail.css'

/**
 * Shared layout for every product specs page.
 * Each page passes its own content; the design lives here and in ProductDetail.css.
 */
export default function ProductDetail({ product }) {
  const {
    category,
    tag,
    title,
    breadcrumb,
    heroDesc,
    name,
    desc,
    highlight,
    image,
    specs,
    workingCapacity,
  } = product

  return (
    <div className="pd-page">
      {/* ── HERO ─────────────────────────────────────── */}
      <section className="pd-hero">
        <div className="pd-hero-bg" aria-hidden="true">
          <img src={image} alt="" className="pd-hero-img" />
          <div className="pd-hero-overlay" />
        </div>

        <div className="pd-hero-container">
          <nav className="pd-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/products">Products</Link>
            <span aria-hidden="true">›</span>
            <span className="pd-breadcrumb-current">{breadcrumb}</span>
          </nav>

          <div className="pd-hero-copy">
            <div className="pd-hero-badges">
              <span className="pd-badge pd-badge--outline">{category}</span>
              <span className="pd-badge">{tag}</span>
            </div>
            <h1 className="pd-hero-title">
              {title.lead} <span className="pd-red">{title.red}</span>
              {title.tail ? ` ${title.tail}` : ''}
            </h1>
            <div className="pd-hero-divider" />
            <p className="pd-hero-desc">{heroDesc}</p>
          </div>
        </div>
      </section>

      {/* ── DETAILS ──────────────────────────────────── */}
      <section className="pd-main">
        <div className="pd-main-grid">
          <div className="pd-info-col">
            {highlight && <div className="pd-highlight">★ {highlight}</div>}

            <h2 className="pd-name">{name}</h2>
            <p className="pd-desc">{desc}</p>

            <div className="pd-blocks">
              {/* Specifications */}
              <div className="pd-block">
                <div className="pd-block-head">
                  <span className="pd-block-icon"><FaCog /></span>
                  <h3 className="pd-block-title">Specifications</h3>
                </div>
                <p className="pd-block-note">★ All Based on International Standard</p>
                <ul className="pd-spec-list">
                  {specs.map((spec) => (
                    <li key={spec} className="pd-spec-item">
                      <span className="pd-spec-check"><FaCheck /></span>
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Working capacity */}
              <div className="pd-block">
                <div className="pd-block-head">
                  <span className="pd-block-icon"><FaRulerCombined /></span>
                  <h3 className="pd-block-title">Working Capacity</h3>
                </div>
                <dl className="pd-capacity">
                  {workingCapacity.map((item) => (
                    <div key={item.label} className="pd-capacity-row">
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BOTTOM BANNER ────────────────────────────── */}
      <section className="pd-cta">
        <div className="pd-cta-inner">
          <div>
            <h2 className="pd-cta-title">
              Need a custom <span className="pd-red">configuration?</span>
            </h2>
            <p className="pd-cta-desc">Naeem Engineering Works builds machines to your exact specifications.</p>
          </div>
          <Link to="/contact" className="pd-btn pd-btn--solid">Contact Our Team</Link>
        </div>
      </section>
    </div>
  )
}
