import { Link } from 'react-router-dom'
import useImageRatio from '../hooks/useImageRatio'
import './NotFound.css'

export default function NotFound() {
  const [heroRatio, onHeroLoad] = useImageRatio(16 / 9)
  return (
    <section className="nf hero-fit" style={heroRatio}>
      <div className="nf-bg hero-fit-bg" aria-hidden="true">
        <img src="/images/products_background.png" alt="" onLoad={onHeroLoad} />
        <div className="nf-overlay hero-fit-overlay" />
      </div>

      <div className="nf-inner hero-fit-content">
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
