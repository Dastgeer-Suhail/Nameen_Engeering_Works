import { Link, useLocation } from "react-router-dom";
import {
  FaPhone,
  FaMapMarkerAlt,
  FaEnvelope,
  FaClock,
  FaWhatsapp,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaArrowRight,
  FaShieldAlt,
} from "react-icons/fa";
import "../index.css";

const YEAR = new Date().getFullYear();

const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "All Machinery", to: "/products" },
  { label: "ISO Quality Standards", to: "/about" },
  { label: "Request a Quote", to: "/contact" },
  { label: "Contact Factory", to: "/contact" },
];

const MACHINERY_LINKS = [
  { label: "Crankshaft Grinding Machine", to: "/products/crankshaft-grinding" },
  { label: "Head Refacer & Surface Grinder", to: "/products/head-refacer" },
  { label: "Hydraulic Honing Machine", to: "/products/hydraulic-honing" },
  { label: "Connecting Rod & Cylinder Boring", to: "/products/rod-boring" },
  { label: "Heavy Duty Hydraulic Press", to: "/products/hydraulic-press" },
];

export default function Footer() {
  const location = useLocation();
  const isProducts = location.pathname === '/products';

  if (isProducts) {
    return (
      <footer className="products-slim-footer">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div>
              © NAEEM ENGINEERING WORKS. 1991 - {YEAR}
            </div>
            <div className="d-flex gap-4">
              <Link to="/">HOME</Link>
              <Link to="/about">ABOUT US</Link>
              <Link to="/contact">CONTACT</Link>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="footer-redesign">
      {/* Top Value / Accreditation strip */}
      {/* <div className="footer-top-strip">
        <div className="footer-container footer-strip-inner">
          <div className="footer-strip-item">
            <span className="footer-strip-icon">⚙️</span>
            <div>
              <strong>Heavy Duty Machinery</strong>
              <span>Custom-built for maximum industrial output</span>
            </div>
          </div>
          <div className="footer-strip-item">
            <span className="footer-strip-icon"><FaShieldAlt /></span>
            <div>
              <strong>ISO Certified Quality</strong>
              <span>Rigorous precision testing & durability</span>
            </div>
          </div>
          <div className="footer-strip-item">
            <span className="footer-strip-icon">🌍</span>
            <div>
              <strong>Delivering Worldwide</strong>
              <span>100+ projects completed across 15+ countries</span>
            </div>
          </div>
        </div>
      </div> */}

      {/* Main Footer Content */}
      <div className="footer-main">
        <div className="footer-container footer-grid">
          {/* Brand Info */}
          <div className="footer-col footer-col-brand">
            <Link to="/" className="footer-brand">
              <img
                src="/images/updatedLogo.png"
                alt="Naeem Engineering Works Logo"
                className="footer-logo-img"
              />
              <span className="footer-brand-name">
                Naeem Engineering <span className="footer-red">Works</span>
              </span>
            </Link>
            <p className="footer-brand-desc">
              Premier industrial equipment manufacturer and automobile solutions provider since 2000.
              Specializing in precision crankshaft grinders, cylinder boring, head refacers, and turnkey plant installations.
            </p>
            <div className="footer-socials">
              <a
                href="https://wa.me/923004387427"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn footer-wa-btn"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
              <a href="#" className="footer-social-btn" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="#" className="footer-social-btn" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>
              <a href="#" className="footer-social-btn" aria-label="YouTube">
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* Machinery */}
          <div className="footer-col">
            <h4 className="footer-heading">Precision Machinery</h4>
            <ul className="footer-links">
              {MACHINERY_LINKS.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="footer-link">
                    <FaArrowRight className="footer-link-arrow" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="footer-link">
                    <FaArrowRight className="footer-link-arrow" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="footer-col footer-col-contact">
            <h4 className="footer-heading">Factory & Office</h4>
            <ul className="footer-contact-list">
              <li>
                <FaMapMarkerAlt className="footer-contact-icon" />
                <address className="footer-address">
                  Main Bund Road, Mozu Khokhar Village, Near Shad Bagh Underpass, Lahore, Pakistan
                </address>
              </li>
              <li>
                <FaPhone className="footer-contact-icon" />
                <div className="footer-contact-phones">
                  <a href="tel:+923004387427">+92 300 4387427</a>
                  <a href="tel:+923064929258">+92 306 4929258</a>
                </div>
              </li>
              <li>
                <FaEnvelope className="footer-contact-icon" />
                <a href="mailto:info@naeemengineering.com" className="footer-email">
                  info@naeemengineering.com
                </a>
              </li>
              <li>
                <FaClock className="footer-contact-icon" />
                <span className="footer-hours">Mon – Sat: 9:00 AM – 7:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="footer-container footer-bottom-inner">
          <p className="footer-copyright">
            © {YEAR} Naeem Engineering Works (Pvt) Ltd. All rights reserved.
          </p>
          <div className="footer-tagline">
            <span>Est. 2000</span>
            <span className="footer-tag-dot">•</span>
            <span>ISO Certified</span>
            <span className="footer-tag-dot">•</span>
            <span className="footer-red-text">Precision. Power. Performance.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
