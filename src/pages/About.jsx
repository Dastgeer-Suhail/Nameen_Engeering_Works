import { Link } from 'react-router-dom';
import useImageRatio from '../hooks/useImageRatio';
import {
  FaCheck,
  FaAward,
  FaHandshake,
  FaLightbulb,
  FaUsers,
  FaBullseye,
  FaEye,
} from 'react-icons/fa';

export default function About() {
  const [heroRatio, onHeroLoad] = useImageRatio(2);
  return (
    <div className="about-page-wrapper">
      {/* ---------------- Exact About Hero Banner ---------------- */}
      <section className="about-hero-section">
        <div className="about-hero-stage hero-fit" style={heroRatio}>
          {/* Background machine canvas */}
          <div className="about-hero-bg hero-fit-bg">
            <img
              src="/images/cylinder_boring_machine.png"
              alt="Naeem Engineering Works - Industrial Machinery"
              className="about-hero-img"
              onLoad={onHeroLoad}
            />
            <div className="about-hero-overlay hero-fit-overlay" />
          </div>

          {/* Foreground content container */}
          <div className="about-hero-container hero-fit-content">
            

            <div className="about-hero-copy">
              <span className="about-badge">WHO WE ARE</span>
              <h1 className="about-hero-title">
                Our<br />
                <span className="about-hero-title-red">Legacy.</span>
              </h1>
              <div className="about-hero-desc">
                <p className="about-hero-lead">
                  For more than <strong>25 years</strong>, Naeem Engineering Works has delivered reliable industrial solutions for Pakistan&apos;s leading industries and global markets.
                </p>
                <p className="about-hero-sub">
                  We design, build, supply and install precision machinery and complete plant systems, backed by a team of <strong>20+ engineers and technicians</strong> and trusted by clients in <strong>15 countries</strong>.
                </p>
              </div>
              <div className="exact-hero-cta about-hero-cta">
                <Link to="/products" className="exact-btn-solid">See our products</Link>
                <Link to="/contact" className="exact-btn-outline">Request a quote</Link>
              </div>
            </div>

            {/* Key figures strip */}
       

            {/* Bottom-right machine badge */}
            {/* <div className="about-hero-bottom">
              <div className="about-machine-badge">
                <span className="about-machine-dot" />
                <span>NEW PRECISION AUTO MACHINERY</span>
              </div>
            </div> */}
          </div>
        </div>
      </section>

      {/* ---------------- Our Story & Mission/Vision ---------------- */}
      <section className="about-story-section">
        <div className="about-story-container">
          <div className="about-story-grid">
            {/* Left Story Column */}
            <div className="about-story-col">
              <span className="about-badge">OUR STORY</span>
              <h2 className="about-story-title">
                25 years of
                <span className="about-story-title-red">engineering</span>
              </h2>
              <p className="about-story-text">
                Engineering Excellence. Built on Trust. Driven by Innovation.

                At Naeem Engineering Works , we believe Pakistan's industrial future deserves world-class engineering. Founded in 2000, our journey began as a small workshop in Lahore with a big vision to deliver quality, precision, and engineering excellence that industries can rely on.

                Over the years, we've transformed that vision into reality, growing into one of South Asia's trusted industrial engineering companies.

                From a small workshop to international recognition, our commitment remains unchanged: engineering quality, building trust, and powering industries forward.

                With every project, we strive to turn challenges into opportunities and ideas into lasting industrial solutions.              </p>
              <p className="about-story-text">
                Today, our team of 20+ skilled engineers and technicians delivers precision machinery and advanced industrial solutions to clients across 15 countries.              </p>

              <div className="about-checklist">
                <div className="about-check-item">
                  <div className="about-check-icon">
                    <FaCheck />
                  </div>
                  <span className="about-check-label">International Standards Manufacturer</span>
                </div>
                <div className="about-check-item">
                  <div className="about-check-icon">
                    <FaCheck />
                  </div>
                  <span className="about-check-label">Over 100 Successful Project Deliveries</span>
                </div>
              </div>
            </div>

            {/* Right Mission / Vision Column */}
            <div className="about-cards-stack">
              <div className="about-mv-card">
                <div className="about-mv-header">
                  <span className="about-mv-icon">
                    <FaBullseye />
                  </span>
                  <span className="about-mv-title">MISSION</span>
                </div>
                <p className="about-mv-body">
                  To engineer the future of industry by delivering superior quality, reliable machinery, and comprehensive industrial solutions that power economies.
                </p>
              </div>

              <div className="about-mv-card">
                <div className="about-mv-header">
                  <span className="about-mv-icon">
                    <FaEye />
                  </span>
                  <span className="about-mv-title">VISION</span>
                </div>
                <p className="about-mv-body">
                  To be the most trusted industrial partner across Asia and the Middle East, recognized for excellence, integrity, and innovation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Core Values ---------------- */}
      <section className="about-values-section">
        <div className="about-values-container">
          <div className="about-values-header">
            <span className="about-badge">WHAT DRIVES US</span>
            <h2 className="about-values-title">
              Our core <span className="about-values-title-red">values</span>
            </h2>
          </div>

          <div className="about-values-grid">
            <div className="about-value-card">
              <div className="about-value-icon-box">
                <FaAward />
              </div>
              <div className="about-value-content">
                <h3 className="about-value-name">Quality First</h3>
                <p className="about-value-desc">
                  Every component is held to the highest international standards.
                </p>
              </div>
            </div>

            <div className="about-value-card">
              <div className="about-value-icon-box">
                <FaHandshake />
              </div>
              <div className="about-value-content">
                <h3 className="about-value-name">Integrity</h3>
                <p className="about-value-desc">
                  Transparent dealings and honest commitments to every client.
                </p>
              </div>
            </div>

            <div className="about-value-card">
              <div className="about-value-icon-box">
                <FaLightbulb />
              </div>
              <div className="about-value-content">
                <h3 className="about-value-name">Innovation</h3>
                <p className="about-value-desc">
                  Constantly evolving our processes with cutting-edge technology.
                </p>
              </div>
            </div>

            <div className="about-value-card">
              <div className="about-value-icon-box">
                <FaUsers />
              </div>
              <div className="about-value-content">
                <h3 className="about-value-name">Teamwork</h3>
                <p className="about-value-desc">
                  A united team of engineers, managers, and specialists.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Facility Requirement CTA Banner ---------------- */}
      {/* <section className="about-cta-section">
        <div className="about-cta-container">
          <div className="about-cta-left">
            <h2 className="about-cta-title">Tell us what your facility needs.</h2>
            <p className="about-cta-subtitle">Get an itemized quote within 24 hours.</p>
          </div>
          <div className="about-cta-right">
            <Link to="/contact" className="about-btn-quote">
              GET A QUOTE
            </Link>
            <a
              href="https://wa.me/923004387427"
              target="_blank"
              rel="noopener noreferrer"
              className="about-btn-whatsapp"
            >
              WhatsApp us
            </a>
          </div>
        </div>
      </section> */}
    </div>
  );
}
