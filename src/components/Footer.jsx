import { Link } from "react-router-dom";
import "../index.css"

const NAV = [
  ["Home", "/"],
  ["About us", "/about"],
  ["Products", "/products"],
  ["Contact", "/contact"],
];

const YEAR = new Date().getFullYear();
const SOCIAL = [
  ["Facebook", "#"],
  ["X", "#"],
  ["LinkedIn", "#"],
  ["YouTube", "#"],
]; // add the real profile URLs

export default function Footer() {
  return (
    <footer className="nw nw-foot">
      <div className="nw-wrap nw-foot-in">
        <p>Automobile solutions provider since 2000. Precision-engineered machinery and heavy equipment for demanding environments.</p>
        <nav aria-label="Footer">{NAV.map(([t, to]) => <Link key={t} to={to}>{t}</Link>)}</nav>
        <nav aria-label="Social">{SOCIAL.map(([t, h]) => <a key={t} href={h}>{t}</a>)}</nav>
      </div>
      <div className="nw-wrap nw-copy">© {YEAR} Naeem Engineering Works</div>
    </footer>
  );
}