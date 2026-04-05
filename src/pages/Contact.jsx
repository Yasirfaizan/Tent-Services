import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'
import './Contact.css'

const contactInfo = [
  { icon: MapPin, title: 'Address', lines: ['Hayatabad, Peshawar', 'Khyber Pakhtunkhwa, Pakistan'] },
  { icon: Phone, title: 'Phone', lines: ['+92 300 1234567', '+92 91 1234567'] },
  { icon: Mail, title: 'Email', lines: ['info@shahabtent.com', 'bookings@shahabtent.com'] },
  { icon: Clock, title: 'Working Hours', lines: ['Mon – Sat: 9am – 8pm', 'Sunday: By Appointment'] },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', eventType: '', guests: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const pageRef = useReveal()

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <div className="contact-page page-enter" ref={pageRef}>
      {/* Hero */}
      <section className="page-hero contact-hero">
        <div className="page-hero-blob" />
        <div className="container page-hero-content">
          <div className="section-tag reveal"><MessageSquare size={13} /> Book Your Event</div>
          <h1 className="page-hero-title reveal">
            Let's Make Your<br />
            <span className="gradient-text">Event Unforgettable</span>
          </h1>
          <p className="page-hero-subtitle reveal">
            Based in Peshawar, we serve all of KPK for weddings, parties, and corporate events.
            Contact us for a free consultation and custom package.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section">
        <div className="container">
          <div className="contact-layout">
            {/* Info Cards */}
            <div className="contact-info reveal-left">
              <h2 className="contact-info-title">Get in Touch</h2>
              <p className="contact-info-desc">
                Our team is ready to help you plan the perfect event — from tent setup
                to full catering. We bring your vision to life across Peshawar and KPK.
              </p>
              <div className="info-cards">
                {contactInfo.map(({ icon: Icon, title, lines }) => (
                  <div key={title} className="info-card glass-card">
                    <div className="info-card-icon">
                      <Icon size={20} />
                    </div>
                    <div>
                      <div className="info-card-title">{title}</div>
                      {lines.map((line) => (
                        <div key={line} className="info-card-line">{line}</div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="contact-form-wrapper glass-card reveal-right">
              {submitted ? (
                <div className="form-success">
                  <div className="success-icon">
                    <CheckCircle2 size={48} />
                  </div>
                  <h3 className="success-title">Booking Request Sent!</h3>
                  <p className="success-text">
                    Thank you! We'll get back to you within a few hours to confirm your event details.
                  </p>
                  <button className="btn btn-outline" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', eventType: '', guests: '', message: '' }) }}>
                    Send Another Request
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="form-title">Book Your Event</h2>
                  <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="name">Full Name *</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Muhammad Ali"
                          required
                          className="form-input"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="phone">Phone Number *</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+92 300 0000000"
                          required
                          className="form-input"
                        />
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="eventType">Event Type *</label>
                        <select
                          id="eventType"
                          name="eventType"
                          value={form.eventType}
                          onChange={handleChange}
                          required
                          className="form-input form-select"
                        >
                          <option value="">Select event type</option>
                          <option value="wedding">Wedding (Shadi)</option>
                          <option value="walima">Walima</option>
                          <option value="birthday">Birthday Party</option>
                          <option value="corporate">Corporate Event</option>
                          <option value="mehndi">Mehndi Ceremony</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label htmlFor="guests">Expected Guests</label>
                        <select
                          id="guests"
                          name="guests"
                          value={form.guests}
                          onChange={handleChange}
                          className="form-input form-select"
                        >
                          <option value="">Select guest count</option>
                          <option value="50-100">50 – 100</option>
                          <option value="100-200">100 – 200</option>
                          <option value="200-500">200 – 500</option>
                          <option value="500+">500+</option>
                        </select>
                      </div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="ali@example.com"
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="message">Event Details *</label>
                      <textarea
                        id="message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us about your event — date, venue, location in Peshawar, and any special requirements..."
                        required
                        rows={4}
                        className="form-input form-textarea"
                      />
                    </div>
                    <button
                      type="submit"
                      className={`btn btn-primary submit-btn${loading ? ' loading' : ''}`}
                      disabled={loading}
                    >
                      {loading ? (
                        <span className="spinner" />
                      ) : (
                        <>
                          <Send size={17} />
                          Send Booking Request
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Google Map Embed */}
      <section className="section-sm">
        <div className="container">
          <div className="section-header" style={{ marginBottom: 32 }}>
            <div className="section-tag reveal">
              <MapPin size={13} />
              Find Us
            </div>
            <h2 className="section-title reveal">We're in Peshawar</h2>
          </div>
          <div className="map-container reveal">
            <iframe
              title="Shahab Tent Location - Peshawar"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d213113.87437434878!2d71.41048815!3d33.9884196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d917b6bf2b73d1%3A0xa9416d924741dc6!2sPeshawar%2C%20Khyber%20Pakhtunkhwa%2C%20Pakistan!5e0!3m2!1sen!2sus!4v1709000000000!5m2!1sen!2sus"
              width="100%"
              height="420"
              style={{ border: 0, display: 'block' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
