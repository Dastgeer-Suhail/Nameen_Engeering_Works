import { Link, NavLink } from "react-router-dom";
import "../index.css";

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
          <img
            src="/images/updatedLogo.png"
            alt="Naeem Engineering Works Logo"
            className="nw-logo-img"
          />
          <span>Naeem Engineering Works</span>
        </Link>
        <nav aria-label="Main">
          {NAV.map(([label, to]) => (
            <NavLink key={label} to={to} end={to === "/"}>{label}</NavLink>
          ))}
          <Link to="/contact" className="nw-nav-quote-btn">Get a quote</Link>
        </nav>
      </div>
    </header>
  );
}
