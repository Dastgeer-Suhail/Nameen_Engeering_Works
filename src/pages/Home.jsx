import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { LuGauge as Gauge, LuAnvil as Anvil, LuPackage as Package, LuHardHat as HardHat, LuDraftingCompass as DraftingCompass, LuBuilding2 as Building2 } from "react-icons/lu";
import "../index.css";

/* ------------------------------------------------------------------
   Home page (main content only). Rendered by the router between
   <Navbar /> and <Footer />. The hero is a live gear train whose teeth really mesh;
   it turns slowly and also responds to scrolling.
------------------------------------------------------------------- */

/* ---------- gear geometry ---------- */
const rad = (d) => (d * Math.PI) / 180;
const pt = (r, d) => [r * Math.cos(rad(d)), r * Math.sin(rad(d))];
const f = (n) => n.toFixed(2);

function gearPath(N, m, phase) {
  const R = (m * N) / 2, Rt = R + m, Rr = R - 1.25 * m;
  const p = 360 / N, hr = 0.31 * p, ht = 0.15 * p;
  let d = "";
  for (let k = 0; k < N; k++) {
    const a = phase + k * p;
    const [x0, y0] = pt(Rr, a - hr), [x1, y1] = pt(Rt, a - ht);
    const [x2, y2] = pt(Rt, a + ht), [x3, y3] = pt(Rr, a + hr);
    const [nx, ny] = pt(Rr, a + p - hr);
    if (k === 0) d += `M${f(x0)} ${f(y0)}`;
    d += `L${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}L${f(x3)} ${f(y3)}A${f(Rr)} ${f(Rr)} 0 0 1 ${f(nx)} ${f(ny)}`;
  }
  return d + "Z";
}
function sector(r1, r2, a1, a2) {
  const [x1, y1] = pt(r2, a1), [x2, y2] = pt(r2, a2);
  const [x3, y3] = pt(r1, a2), [x4, y4] = pt(r1, a1);
  return `M${f(x1)} ${f(y1)}A${r2} ${r2} 0 0 1 ${f(x2)} ${f(y2)}L${f(x3)} ${f(y3)}A${r1} ${r1} 0 0 0 ${f(x4)} ${f(y4)}Z`;
}

const holes = (n, r, hr) =>
  Array.from({ length: n }, (_, i) => {
    const [x, y] = pt(r, (i * 360) / n);
    return <circle key={i} cx={f(x)} cy={f(y)} r={hr} className="nw-hole" />;
  });

// Three gears, same module, phases solved so the teeth interleave.
const M = 9, Rp = (n) => (M * n) / 2, Pp = (n) => 360 / n;
const A12 = -35, A23 = 40;
const c1 = [250, 330];
const c2 = [c1[0] + (Rp(40) + Rp(22)) * Math.cos(rad(A12)), c1[1] + (Rp(40) + Rp(22)) * Math.sin(rad(A12))];
const c3 = [c2[0] + (Rp(22) + Rp(30)) * Math.cos(rad(A23)), c2[1] + (Rp(22) + Rp(30)) * Math.sin(rad(A23))];
const ph1 = A12;
const ph2 = A12 + 180 - Pp(22) / 2;
const ph3 = A23 + 180 - Pp(30) * ((ph2 - A23) / Pp(22) + 0.5);
const RATIOS = [1, -40 / 22, 40 / 30];
const mesh1 = [c1[0] + Rp(40) * Math.cos(rad(A12)), c1[1] + Rp(40) * Math.sin(rad(A12))];
const mesh2 = [c2[0] + Rp(22) * Math.cos(rad(A23)), c2[1] + Rp(22) * Math.sin(rad(A23))];

const GEARS = [
  {
    c: c1, d: gearPath(40, M, ph1), fill: "var(--nw-lathe)", cls: "nw-lt",
    detail: (<><circle r="150" /><circle r="34" /><circle r="15" className="nw-hole" /><rect x="-3.5" y="-21" width="7" height="8" className="nw-hole" />{holes(6, 92, 26)}</>),
  },
  {
    c: c2, d: gearPath(22, M, ph2), fill: "var(--nw-blue)", cls: "",
    detail: (<><circle r="20" /><circle r="9" className="nw-hole" />{holes(4, 55, 12)}</>),
  },
  {
    c: c3, d: gearPath(30, M, ph3), fill: "var(--nw-sand)", cls: "",
    detail: (<><circle r="30" /><circle r="12" className="nw-hole" />
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={sector(38, 96, i * 72 + 9, i * 72 + 63)} className="nw-hole" />)}</>),
  },
];

/* ---------- services ---------- */

const SERVICES = [
  {
    name: "Heavy machinery",
    desc: "Industrial machines engineered for maximum output and durability.",
    cap: "Hydraulic press, front view",
    Icon: Gauge,
  },
  {
    name: "Steel fabrication",
    desc: "Structural and industrial components fabricated to CNC-grade accuracy.",
    cap: "I-beam cross-section",
    Icon: Anvil,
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
  const gearRefs = useRef([]);
  const heroRef = useRef(null);

  // gear train: slow idle turn + direct response to scrolling
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf, visible = true;
    const t0 = performance.now();
    const apply = (now) => {
      const a = reduce ? 0 : ((now - t0) / 1000) * 5 + window.scrollY * 0.1;
      gearRefs.current.forEach((g, i) => g && g.setAttribute("transform", `rotate(${f(a * RATIOS[i])})`));
    };
    const tick = (now) => { if (visible) apply(now); raf = requestAnimationFrame(tick); };
    apply(t0);
    if (!reduce) raf = requestAnimationFrame(tick);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    heroRef.current && io.observe(heroRef.current);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);

  return (
    <main className="nw nw-home">
      {/* ---------------- hero ---------------- */}
      <section className="nw-hero" ref={heroRef}>
        <div className="nw-wrap nw-hero-in">
          <div className="nw-hero-copy">
            <h1>We build, supply and install industrial machinery.</h1>
            <p>Naeem Engineering Works has delivered heavy machinery, steel fabrication and complete plant installations for automobile and manufacturing clients since 2000.</p>
            <div className="nw-cta-row">
              <Link to="/products" className="nw-btn nw-btn-solid">See our products</Link>
              <Link to="/contact" className="nw-btn nw-btn-line">Request a quote</Link>
            </div>
          </div>

          <svg className="nw-drawing" viewBox="0 0 820 610" aria-hidden="true">
            <defs>
              <marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M0 1L10 5L0 9Z" fill="#BC0202" /></marker>
            </defs>
            <g className="nw-guides">
              {GEARS.map((g, i) => {
                const n = [40, 22, 30][i], r = Rp(n) + M + 28;
                return (
                  <g key={i}>
                    <line x1={g.c[0] - r} y1={g.c[1]} x2={g.c[0] + r} y2={g.c[1]} className="nw-cl" />
                    <line x1={g.c[0]} y1={g.c[1] - r} x2={g.c[0]} y2={g.c[1] + r} className="nw-cl" />
                    <circle cx={g.c[0]} cy={g.c[1]} r={Rp(n)} className="nw-pc" />
                  </g>
                );
              })}
            </g>
            {GEARS.map((g, i) => (
              <g key={i} transform={`translate(${f(g.c[0])} ${f(g.c[1])})`} className={g.cls}>
                <g ref={(el) => (gearRefs.current[i] = el)}>
                  <path d={g.d} className="nw-gfill" fill={g.fill} />
                  <path d={g.d} className="nw-gline" style={{ animationDelay: `${i * 0.25}s` }} pathLength={1} />
                  <g className="nw-gdetail">{g.detail}</g>
                </g>
              </g>
            ))}
            <g className="nw-ann-in">
              <circle cx={f(mesh1[0])} cy={f(mesh1[1])} r="5" fill="#BC0202" stroke="#ffffff" strokeWidth="1.5" />
              <circle cx={f(mesh1[0])} cy={f(mesh1[1])} r="12" fill="none" stroke="#BC0202" />
              <circle cx={f(mesh2[0])} cy={f(mesh2[1])} r="5" fill="#BC0202" stroke="#ffffff" strokeWidth="1.5" />
              <circle cx={f(mesh2[0])} cy={f(mesh2[1])} r="12" fill="none" stroke="#BC0202" />
              <g className="nw-dim">
                <line x1="70" y1="330" x2="70" y2="572" className="nw-ext" /><line x1="430" y1="330" x2="430" y2="572" className="nw-ext" />
                <line x1="70" y1="562" x2="430" y2="562" markerStart="url(#ah)" markerEnd="url(#ah)" />
              </g>
              <text x="250" y="553" textAnchor="middle" className="nw-ann">Ø360 pitch diameter</text>
              <path d="M116 196L88 166H34" className="nw-ext" /><text x="34" y="158" className="nw-ann">Z40, module 9</text>
              <path d="M479 62V36H548" className="nw-ext" /><text x="554" y="41" className="nw-ann">Z22</text>
              <path d="M730 445L752 476H800" className="nw-ext" /><text x="756" y="470" className="nw-ann">Z30</text>
            </g>
          </svg>
        </div>

        <div className="nw-wrap">
          <dl className="nw-tb">
            <div><dt>Company</dt><dd>Naeem Engineering Works, Lahore</dd></div>
            <div><dt>Established</dt><dd>2000</dd></div>
            <div><dt>Delivered</dt><dd>100+ projects in 15 countries</dd></div>
            <div><dt>Quality</dt><dd>ISO certified</dd></div>
          </dl>
        </div>
      </section>

      {/* ---------------- services ---------------- */}
      <section className="nw-svc" aria-labelledby="svc-h">
        <div className="nw-wrap nw-svc-in">
          <header className="nw-svc-head">
            <div>
              <p className="nw-kicker">Capabilities</p>
              <h2 id="svc-h">What we do</h2>
            </div>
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

      {/* ---------------- contact ---------------- */}
      <section className="nw-contact" aria-labelledby="ct-h">
        <div className="nw-wrap nw-contact-in">
          <div>
            <h2 id="ct-h">Tell us what the plant needs.</h2>
            <p>Describe what you need built, supplied or installed and we will get back to you with a quote.</p>
            <div className="nw-cta-row">
              <Link to="/contact" className="nw-btn nw-btn-pale">Request a quote</Link>
              <Link to="/products" className="nw-btn nw-btn-ghost">View products</Link>
            </div>
          </div>
          <ul className="nw-reach">
            <li><a href="tel:+923004387427"><span>Call</span><span>+92 300 4387427</span></a></li>
            <li><a href="tel:+923064929258"><span>Call</span><span>+92 306 4929258</span></a></li>
            <li><a href="https://wa.me/923004387427"><span>WhatsApp</span><span>Send a message</span></a></li>
            <li className="nw-visit"><span>Visit</span><address>Main Bund Road, Mozu Khokhar Village, near Shad Bagh Underpass, Lahore, Pakistan</address></li>
          </ul>
        </div>
      </section>
    </main>
  );
}