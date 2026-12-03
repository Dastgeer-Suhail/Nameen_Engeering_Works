import { Link } from "react-router-dom";
import useImageRatio from "../hooks/useImageRatio";
import {
  LuGauge as Gauge,
  LuPackage as Package,
  LuHardHat as HardHat,
  LuDraftingCompass as DraftingCompass,
  LuBuilding2 as Building2,
} from "react-icons/lu";
import "../index.css";

// eslint-disable-next-line no-unused-vars -- used by the commented-out stage bar below; kept so it can be re-enabled
const LOGO_GEAR_PATH = "M8.09 -1.60L13.14 -1.24L13.14 1.24L8.09 1.60A8.25 8.25 0 0 1 7.49 3.47L11.36 6.72L9.90 8.73L5.61 6.05A8.25 8.25 0 0 1 4.02 7.20L5.24 12.11L2.88 12.88L0.98 8.19A8.25 8.25 0 0 1 -0.98 8.19L-2.88 12.88L-5.24 12.11L-4.02 7.20A8.25 8.25 0 0 1 -5.61 6.05L-9.90 8.73L-11.36 6.72L-7.49 3.47A8.25 8.25 0 0 1 -8.09 1.60L-13.14 1.24L-13.14 -1.24L-8.09 -1.60A8.25 8.25 0 0 1 -7.49 -3.47L-11.36 -6.72L-9.90 -8.73L-5.61 -6.05A8.25 8.25 0 0 1 -4.02 -7.20L-5.24 -12.11L-2.88 -12.88L-0.98 -8.19A8.25 8.25 0 0 1 0.98 -8.19L2.88 -12.88L5.24 -12.11L4.02 -7.20A8.25 8.25 0 0 1 5.61 -6.05L9.90 -8.73L11.36 -6.72L7.49 -3.47A8.25 8.25 0 0 1 8.09 -1.60Z";

/* ---------- services ---------- */
const SERVICES = [
  {
    name: "Heavy machinery",
    desc: "Industrial machines engineered for maximum output and durability.",
    cap: "Hydraulic press, front view",
    Icon: Gauge,
  },
  {
    name: "Equipment supply",
    desc: "We source industrial equipment and manage delivery to your site, so it arrives when the installation team needs it.",
    cap: "Flatbed delivery, side view",
    Icon: Package,
  },
  {
    name: "Maintenance & safety",
    desc: "ISO-certified maintenance programs that keep machinery running safely and within compliance.",
    cap: "Pressure gauge",
    Icon: HardHat,
  },
  {
    name: "Engineering consulting",
    desc: "Advice for plants that want to run leaner and lose less time to downtime.",
    cap: "Downtime over time",
    Icon: DraftingCompass,
  },
  {
    name: "Plant installation",
    desc: "Complete plant setup: design, civil work and commissioning.",
    cap: "Plant layout, plan view",
    Icon: Building2,
  },
];

export default function Home() {
  const [heroRatio, onHeroLoad] = useImageRatio(2);
  return (
    <main className="nw nw-home">
      {/* ---------------- Exact Hero Banner ---------------- */}
      <section className="exact-hero">
        <div className="exact-hero-stage hero-fit" style={heroRatio}>
          {/* Background machine canvas */}
          <div className="exact-hero-bg hero-fit-bg">
            <img
              src="/images/grinderNewMachine2.png"
              alt="Naeem Engineering Works - Industrial Machinery"
              className="exact-hero-img"
              onLoad={onHeroLoad}
            />
            <div className="exact-hero-overlay hero-fit-overlay" />
          </div>

          {/* Foreground content container */}
          <div className="exact-hero-container hero-fit-content">
            <div className="exact-hero-copy">
              <div className="exact-hero-badge">EST. 2000 </div>
              <h1 className="exact-hero-title">
                We build,<br />
                supply and<br />
                install<br />
                <span className="exact-hero-title-red">industrial<br />machinery.</span>
              </h1>
              <p className="exact-hero-desc">
                Since 2000, Naeem Engineering Works has been manufacturing high-performance, heavy-duty engine reconditioning machinery. From crankshaft grinders to cylinder boring machines, we deliver precision-engineered solutions designed to meet the demanding needs of automotive workshops and industrial applications.
              </p>
              <div className="exact-hero-cta">
                <Link to="/products" className="exact-btn-solid">See our products</Link>
                <Link to="/contact" className="exact-btn-outline">Request a quote</Link>
              </div>
            </div>

            {/* Bottom stage bar (above the red line) */}
            {/* <div className="exact-stage-bottom">
              <div className="exact-stage-brand">
                <svg viewBox="-14 -14 28 28" width="13" height="13" aria-hidden="true">
                  <path d={LOGO_GEAR_PATH} fill="#BC0202" />
                  <circle r="3" fill="#ffffff" />
                </svg>
                <span>NEW PRECISION AUTO MACHINERY</span>
              </div>
              <div className="exact-stage-badge">
                <span className="exact-stage-badge-accent" />
                <span>NEW PRECISION AUTO MACHINERY</span>
              </div>
            </div> */}
          </div>
        </div>

        {/* ---------------- Bottom Stats Bar ---------------- */}
        <div className="exact-stats-bar">
          <div className="exact-stats-container">
            <div className="exact-stat-item">
              <div className="exact-stat-value">25+</div>
              <div className="exact-stat-label">YEARS IN INDUSTRY</div>
            </div>
            <div className="exact-stat-item">
              <div className="exact-stat-value">ISO</div>
              <div className="exact-stat-label">CERTIFIED QUALITY</div>
            </div>
            <div className="exact-stat-item">
              <div className="exact-stat-value">100+</div>
              <div className="exact-stat-label">MACHINES INSTALLED</div>
            </div>
            <div className="exact-stat-item">
              <div className="exact-stat-value">500+</div>
              <div className="exact-stat-label">CLIENTS SERVED</div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- services ---------------- */}
      <section className="nw-svc" aria-labelledby="svc-h">
        <div className="nw-wrap nw-svc-in">
          <header className="nw-svc-head">
            <p className="nw-kicker">Capabilities</p>
            <h2 id="svc-h">What we do</h2>
            <p className="nw-svc-lead">From the machine on the floor to the plant that houses it, we build, supply, maintain and install industrial equipment.</p>
          </header>
          <ul className="nw-cards">
            {SERVICES.map((x, i) => (
              <li className="nw-card" key={x.name}>
                <span className="nw-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="nw-ico" aria-hidden="true"><x.Icon size={26} strokeWidth={1.75} /></span>
                <h3>{x.name}</h3>
                <p>{x.desc}</p>
                <Link className="nw-more" to="/contact">Ask about {x.name.toLowerCase()}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- Facility Requirement Section (Above Footer) ---------------- */}
      <section className="facility-cta-section" aria-labelledby="facility-heading">
        <div className="facility-cta-wrap">
          <div className="facility-cta-grid">
            {/* Left Content */}
            <div className="facility-cta-left">
              <div className="facility-badge">
                <span>CONSULT WITH AN ENGINEER</span>
              </div>
              <h2 id="facility-heading" className="facility-title">
                Tell us what your<br />
                <span className="facility-title-red">facility needs.</span>
              </h2>
              <p className="facility-desc">
                Whether you need a custom crankshaft grinder, head refacer or a complete turnkey plant setup,
                our engineers review your requirement and send an itemized quote within 24 hours.
              </p>

              <div className="facility-steps">
                <div className="facility-step-item">
                  <div className="facility-step-num">01</div>
                  <div className="facility-step-body">
                    <h3 className="facility-step-title">Send your requirement</h3>
                    <p className="facility-step-text">Custom specs, engineered to your exact workpiece tolerances.</p>
                  </div>
                </div>

                <div className="facility-step-item">
                  <div className="facility-step-num">02</div>
                  <div className="facility-step-body">
                    <h3 className="facility-step-title">Get an itemized quote in 24 hours</h3>
                    <p className="facility-step-text">Clear pricing, delivery time and spare parts availability.</p>
                  </div>
                </div>

                <div className="facility-step-item">
                  <div className="facility-step-num">03</div>
                  <div className="facility-step-body">
                    <h3 className="facility-step-title">Delivery and on-site setup</h3>
                    <p className="facility-step-text">Installation and operator commissioning, ISO-grade factory testing.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Machine Showcase Card */}
            <div className="facility-cta-right">
              <div className="facility-card-scene">
                {/* Viewfinder corner bracket on top-right */}
                <span className="facility-corner-bracket" aria-hidden="true" />

                {/* Red Geometric Backing Plate */}
                <div className="facility-red-backing" aria-hidden="true" />

                {/* Foreground Image Card */}
                <div className="facility-machine-card">
                  <div className="facility-image-wrap">
                    <img
                      src="/images/headreFacer2.png"
                      alt="NEW Precision Auto Machinery"
                      className="facility-machine-img"
                    />
                    <div className="facility-image-caption">
                      <span className="caption-dot" />
                      <span>NEW PRECISION AUTO MACHINERY</span>
                    </div>
                  </div>

                  {/* <div className="facility-card-footer">
                    <div className="facility-card-client">
                      <span className="client-red-square" />
                      <span>INSTALLED AT [CLIENT], [CITY]</span>
                    </div>
                    <div className="facility-card-year">
                      <span>[YEAR]</span>
                    </div>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
