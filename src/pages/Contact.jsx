import { useState } from 'react'
import useImageRatio from '../hooks/useImageRatio'
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaCheckCircle, FaWhatsapp, FaArrowRight } from 'react-icons/fa'
import { ADDRESS, EMAIL, MAPS_URL, MAPS_EMBED_URL } from '../data/company'
import './Contact.css'

const WHATSAPP_NUMBER = '923004387427'

const contactInfo = [
  { Icon: FaMapMarkerAlt, label: 'Address', value: ADDRESS },
  {
    Icon: FaPhoneAlt,
    label: 'Phone',
    links: [
      { value: '+92 300 4387427', href: 'tel:+923004387427' },
      { value: '+92 306 4929258', href: 'tel:+923064929258' },
    ],
  },
  { Icon: FaEnvelope, label: 'Email', links: [{ value: EMAIL, href: `mailto:${EMAIL}` }] },
  { Icon: FaClock, label: 'Working Hours', value: 'Mon – Sat: 9:00 AM – 7:00 PM' },
]

const SUBJECTS = ['Request for Quotation', 'Product Inquiry', 'Technical Support', 'General Inquiry']

const EMPTY_FORM = { name: '', phone: '', company: '', subject: '', message: '' }

export default function Contact() {
  const [heroRatio, onHeroLoad] = useImageRatio(16 / 9)
  const [form, setForm] = useState(EMPTY_FORM)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()

    // Open Gmail's compose window addressed to the factory, pre-filled with the form details.
    // (The email is sent from whichever Gmail account the visitor is signed in to.)
    // Only what the visitor entered — empty optional fields are left out.
    const subject = form.subject
    const body = [
      form.message.trim(),
      '',
      `Name: ${form.name}`,
      form.phone ? `Phone: ${form.phone}` : null,
      form.company ? `Company: ${form.company}` : null,
    ]
      .filter((line) => line !== null)
      .join('\n')

    const gmailUrl =
      'https://mail.google.com/mail/?view=cm&fs=1' +
      `&to=${encodeURIComponent(EMAIL)}` +
      `&su=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`
    window.open(gmailUrl, '_blank', 'noopener,noreferrer')

    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
    setForm(EMPTY_FORM)
  }

  return (
    <div className="ct-page">
      {/* ── HERO ─────────────────────────────────────── */}
      <section className="ct-hero hero-fit" style={heroRatio}>
        <div className="ct-hero-bg hero-fit-bg" aria-hidden="true">
          <img src="/images/pro_back.png" alt="" className="ct-hero-img" onLoad={onHeroLoad} />
          <div className="ct-hero-overlay hero-fit-overlay" />
        </div>

        <div className="ct-hero-container hero-fit-content">
         

          <div className="ct-hero-copy">
            <span className="ct-badge">Get In Touch</span>
            <h1 className="ct-hero-title">
              Contact <span className="ct-red">US</span>
            </h1>
            <div className="ct-hero-divider" />
            <p className="ct-hero-desc">
              Ready to start your next automobile project? The NEW engineering team is standing by to provide expert advice and project quotes.
            </p>
            <p className="ct-hero-sub">
              Whether you need a custom crankshaft grinder, head refacer or a complete plant setup, our engineers review
              your requirement and send an <strong>itemized quote within 24 hours</strong>.
            </p>

            {/* <ul className="ct-hero-facts">
              <li>
                <span className="ct-hero-fact-value">24h</span>
                <span className="ct-hero-fact-label">Quote turnaround</span>
              </li>
              <li>
                <span className="ct-hero-fact-value">Mon – Sat</span>
                <span className="ct-hero-fact-label">9:00 AM – 7:00 PM</span>
              </li>
              <li>
                <span className="ct-hero-fact-value">Lahore</span>
                <span className="ct-hero-fact-label">Shad Bagh, Pakistan</span>
              </li>
            </ul> */}
          </div>
        </div>
      </section>

      {/* ── FORM + INFO ──────────────────────────────── */}
      <section className="ct-main">
        <div className="ct-main-grid">
          {/* Form card */}
          <div className="ct-form-card">
            <span className="ct-section-badge">Send Us a Message</span>
            <h2 className="ct-section-title">
              Get a free <span className="ct-red">quote</span>
            </h2>

            {submitted && (
              <div className="ct-success" role="status">
                <FaCheckCircle />
                <span>Thank you! Your message is ready in Gmail — just press Send. We'll respond within 24 hours.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="ct-form">
              <div className="ct-field">
                <label htmlFor="ct-name">Full Name *</label>
                <input id="ct-name" name="name" value={form.name} onChange={handleChange} required placeholder="Enter Name" />
              </div>
              <div className="ct-field">
                <label htmlFor="ct-phone">Phone Number</label>
                <input id="ct-phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="Enter Contact Number" />
              </div>
              <div className="ct-field">
                <label htmlFor="ct-company">Company Name</label>
                <input id="ct-company" name="company" value={form.company} onChange={handleChange} placeholder="Enter Company Name" />
              </div>
              <div className="ct-field">
                <label htmlFor="ct-subject">Subject *</label>
                <select id="ct-subject" name="subject" value={form.subject} onChange={handleChange} required>
                  <option value="">— Select Subject —</option>
                  {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="ct-field ct-field--full">
                <label htmlFor="ct-message">Message *</label>
                <textarea id="ct-message" name="message" value={form.message} onChange={handleChange} required rows={5} placeholder="Enter Message..." />
              </div>
              <div className="ct-field--full">
                <button type="submit" className="ct-submit">
                  Send Message <FaArrowRight />
                </button>
              </div>
            </form>
          </div>

          {/* Info column */}
          <aside className="ct-info">
            <span className="ct-section-badge">Our Location</span>
            <h2 className="ct-section-title">
              Reach <span className="ct-red">us</span>
            </h2>

            <ul className="ct-info-list">
              {contactInfo.map(({ Icon, label, value, links }) => (
                <li key={label} className="ct-info-item">
                  <span className="ct-info-icon"><Icon /></span>
                  <div>
                    <span className="ct-info-label">{label}</span>
                    {links
                      ? links.map((l) => (
                          <a key={l.href} href={l.href} className="ct-info-value ct-info-link">{l.value}</a>
                        ))
                      : <span className="ct-info-value">{value}</span>}
                  </div>
                </li>
              ))}
            </ul>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="ct-whatsapp"
            >
              <FaWhatsapp />
              Chat on WhatsApp
            </a>
          </aside>
        </div>
      </section>

      {/* ── MAP BANNER ───────────────────────────────── */}
      <section className="ct-map">
        {/* Live Google Map in the background */}
        <div className="ct-map-bg">
          <iframe
            src={MAPS_EMBED_URL}
            title="Naeem Engineering Works location on Google Maps"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            tabIndex={-1}
          />
        </div>
        <div className="ct-map-shade" aria-hidden="true" />

        <div className="ct-map-inner">
          <div className="ct-map-card">
            <span className="ct-map-pin"><FaMapMarkerAlt /></span>
            <span className="ct-map-label">Visit our factory</span>
            <p className="ct-map-text">{ADDRESS}</p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ct-map-btn"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
