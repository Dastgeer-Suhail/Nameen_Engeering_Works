import { Link } from 'react-router-dom'
import './NotFound.css'

export default function NotFound() {
  return (
    <section className="nf">
      <div className="nf-bg" aria-hidden="true">
        <img src="/images/products_background.png" alt="" />
        <div className="nf-overlay" />
      </div>

      <div className="nf-inner">
        <span className="nf-code">404</span>
        <h1 className="nf-title">
          Page <span className="nf-red">not found</span>
        </h1>
        <div className="nf-divider" />
        <p className="nf-desc">
          The page you're looking for doesn't exist or may have been moved.
        </p>
        <div className="nf-actions">
          <Link to="/" className="nf-btn nf-btn--solid">Back to Home</Link>
          <Link to="/products" className="nf-btn nf-btn--outline">View Products</Link>
        </div>
      </div>
    </section>
  )
}
