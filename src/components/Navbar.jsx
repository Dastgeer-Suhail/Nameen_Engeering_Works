import { Link, NavLink } from "react-router-dom";
import "../index.css";

const LOGO_GEAR = "M8.09 -1.60L13.14 -1.24L13.14 1.24L8.09 1.60A8.25 8.25 0 0 1 7.49 3.47L11.36 6.72L9.90 8.73L5.61 6.05A8.25 8.25 0 0 1 4.02 7.20L5.24 12.11L2.88 12.88L0.98 8.19A8.25 8.25 0 0 1 -0.98 8.19L-2.88 12.88L-5.24 12.11L-4.02 7.20A8.25 8.25 0 0 1 -5.61 6.05L-9.90 8.73L-11.36 6.72L-7.49 3.47A8.25 8.25 0 0 1 -8.09 1.60L-13.14 1.24L-13.14 -1.24L-8.09 -1.60A8.25 8.25 0 0 1 -7.49 -3.47L-11.36 -6.72L-9.90 -8.73L-5.61 -6.05A8.25 8.25 0 0 1 -4.02 -7.20L-5.24 -12.11L-2.88 -12.88L-0.98 -8.19A8.25 8.25 0 0 1 0.98 -8.19L2.88 -12.88L5.24 -12.11L4.02 -7.20A8.25 8.25 0 0 1 5.61 -6.05L9.90 -8.73L11.36 -6.72L7.49 -3.47A8.25 8.25 0 0 1 8.09 -1.60Z";

const NAV = [
  ["Home", "/"],
  ["About us", "/about"],
  ["Products", "/products"],
  ["Contact", "/contact"],
];
export default function Navbar() {
  return (
    <header className="nw nw-bar">
      <div className="nw-wrap nw-bar-in">
        <Link to="/" className="nw-mark">
          <svg viewBox="-14 -14 28 28" width="26" height="26" aria-hidden="true">
            <path d={LOGO_GEAR} fill="#BC0202" />
            <circle r="3" fill="#ffffff" />
          </svg>
          <span>Naeem Engineering <span style={{ color: '#BC0202' }}>Works</span></span>
        </Link>
        <nav aria-label="Main">
          {NAV.map(([label, to]) => (
            <NavLink key={label} to={to} end={to === "/"}>{label}</NavLink>
          ))}
          <Link to="/contact" className="nw-btn nw-btn-solid nw-sm">Get a quote</Link>
        </nav>
      </div>
    </header>
  );
}
