import { Link } from 'react-router-dom'
import { FaCheck, FaChevronDown, FaRulerCombined } from 'react-icons/fa'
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
    desc,
    highlight,
    image,
    specs,
    workingCapacity,
    lists = [],
  } = product

  return (
    <div className="pd-page">
      {/* ── DETAILS ──────────────────────────────────── */}
      <section className="pd-main">
        <div className="pd-main-grid">
          <nav className="pd-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link to="/products">Products</Link>
            <span aria-hidden="true">›</span>
            <span className="pd-breadcrumb-current">{breadcrumb}</span>
          </nav>
        </div>
        <div className="pd-main-grid pd-layout">
          {/* Left: photo card */}
          <div className="pd-media">
            <div className="pd-media-main">
              <img src={image} alt={breadcrumb} />
            </div>
          </div>

          {/* Right: name, description, specs, actions, capacity */}
          <div className="pd-info-col">
            {highlight && <div className="pd-highlight">★ {highlight}</div>}

            <div className="pd-hero-badges">
              <span className="pd-badge pd-badge--outline">{category}</span>
              <span className="pd-badge">{tag}</span>
            </div>
            <h1 className="pd-hero-title">
              {title.lead} <span className="pd-red">{title.red}</span>
              {title.tail ? ` ${title.tail}` : ''}
            </h1>

            <details className="pd-panel" open>
              <summary className="pd-panel-head">
                <span>Description</span>
                <FaChevronDown className="pd-panel-chevron" aria-hidden="true" />
              </summary>
              <p className="pd-panel-text">{desc}</p>
            </details>

            {specs && (
              <div className="pd-chips-block">
                <h3 className="pd-chips-title">Specifications</h3>
                <ul className="pd-chips">
                  {specs.map((spec) => (
                    <li key={spec} className="pd-chip">{spec}</li>
                  ))}
                </ul>
                <p className="pd-chips-note">★ All based on international standard</p>
              </div>
            )}

            {workingCapacity?.length > 0 && (
            <details className="pd-panel" open>
              <summary className="pd-panel-head">
                <span>Working Capacity</span>
                <FaChevronDown className="pd-panel-chevron" aria-hidden="true" />
              </summary>
              <dl className="pd-cap-grid">
                {workingCapacity.map((item) => (
                  <div key={item.label} className="pd-cap-item">
                    <span className="pd-cap-icon" aria-hidden="true"><FaRulerCombined /></span>
                    <div>
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </details>
            )}

            {/* Optional extra lists (e.g. models, accessories) — always visible.
                variant 'tiles' shows a grid of model tiles; default is a checklist. */}
            {lists.map((list) => (
              <section key={list.title} className="pd-list-card">
                <h3 className="pd-list-title">{list.title}</h3>
                {list.variant === 'tiles' ? (
                  <ul className="pd-tiles">
                    {list.items.map((item) => {
                      const [, code, note] = item.match(/^(.*?)\s*(?:\((.*)\))?$/)
                      return (
                        <li key={item} className="pd-tile">
                          <span className="pd-tile-code">{code}</span>
                          {note && <span className="pd-tile-note">{note}</span>}
                        </li>
                      )
                    })}
                  </ul>
                ) : (
                  <ul className="pd-checklist">
                    {list.items.map((item) => (
                      <li key={item}>
                        <span className="pd-check" aria-hidden="true"><FaCheck /></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="pd-actions">
              <Link to="/contact" className="pd-action pd-action--solid">Request a Quote</Link>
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
