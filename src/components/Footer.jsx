import { Link } from "react-router-dom";
import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaEnvelope,
  FaWhatsapp,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaCogs,
  FaClock,
  FaHeadset,
} from "react-icons/fa";
import { ADDRESS, EMAIL } from "../data/company";
import "./Footer.css";

const YEAR = new Date().getFullYear();

const MACHINERY_LINKS = [
  { label: "Crankshaft Grinder", to: "/products/crankshaft-grinding" },
  { label: "Head Refacer", to: "/products/head-refacer" },
  { label: "Hydraulic Honing", to: "/products/hydraulic-honing" },
  { label: "Rod Boring", to: "/products/rod-boring" },
  { label: "Hydraulic Press", to: "/products/hydraulic-press" },
  { label: "Cylinder Boring", to: "/products/cylinder-boring" },
];

const SOCIALS = [
  { label: "WhatsApp", href: "https://wa.me/923004387427", Icon: FaWhatsapp, brand: "wa" },
  { label: "Facebook", href: "#", Icon: FaFacebookF, brand: "fb" },
  { label: "LinkedIn", href: "#", Icon: FaLinkedinIn, brand: "in" },
  { label: "YouTube", href: "#", Icon: FaYoutube, brand: "yt" },
];

function LinkList({ items }) {
  return (
    <ul className="ft-links">
      {items.map((item) => (
        <li key={item.label}>
          <Link to={item.to} className="ft-link">{item.label}</Link>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className="ft">
      <div className="ft-wrap">
        <div className="ft-grid">
          {/* Brand */}
          <div className="ft-brand-col">
            <Link to="/" className="ft-brand">
              <img
                src="/images/updatedLogo.png"
                alt="Naeem Engineering Works Logo"
                className="ft-logo"
              />
              <span className="ft-brand-name">
                Naeem Engineering Works
              </span>
            </Link>
            <p className="ft-brand-desc">
              Precision automobile machinery and plant installations since 2000.
            </p>
            <div className="ft-socials">
              {SOCIALS.map(({ label, href, Icon, brand }) => (
                <a
                  key={label}
                  href={href}
                  className={`ft-social ft-social--${brand}`}
                  aria-label={label}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Machinery */}
          <nav className="ft-col" aria-label="Machinery">
            <h4 className="ft-heading"><span className="ft-heading-icon"><FaCogs /></span>Machinery</h4>
            <LinkList items={MACHINERY_LINKS} />
          </nav>

          {/* Working hours */}
          <div className="ft-col">
            <h4 className="ft-heading"><span className="ft-heading-icon"><FaClock /></span>Working Hours</h4>
            <ul className="ft-hours">
              <li>
                <span>Mon – Sat</span>
                <span className="ft-hours-time">9:00 AM – 7:00 PM</span>
              </li>
              <li>
                <span>Sunday</span>
                <span className="ft-hours-closed">Closed</span>
              </li>
            </ul>          </div>

          {/* Contact */}
          <div className="ft-col">
            <h4 className="ft-heading"><span className="ft-heading-icon"><FaHeadset /></span>Contact</h4>
            <ul className="ft-contact">
              <li>
                <span className="ft-contact-icon"><FaPhoneAlt /></span>
                <div className="ft-contact-phones">
                  <span>+92 300 4387427</span>
                  <span>+92 306 4929258</span>
                </div>
              </li>
              <li>
                <span className="ft-contact-icon"><FaEnvelope /></span>
                <span>{EMAIL}</span>
              </li>
              <li>
                <span className="ft-contact-icon"><FaMapMarkerAlt /></span>
                <span>{ADDRESS}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="ft-bottom">
        <div className="ft-wrap ft-bottom-in">
          <p className="ft-copy">© {YEAR} Naeem Engineering Works. All rights reserved.</p>
          <p className="ft-tagline">Precision. Power. Performance.</p>
        </div>
      </div>
    </footer>
  );
}
