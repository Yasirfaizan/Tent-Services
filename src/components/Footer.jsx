import { Tent, Phone, MapPin, MessageCircle, Instagram, Facebook, Mail } from 'lucide-react'
import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-gradient-top"></div>
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-icon-box">
                <Tent size={28} />
              </div>
              <div className="logo-text-box">
                <span className="logo-title">Shahab Tent</span>
                <span className="logo-tag">& Catering Service</span>
              </div>
            </div>
            <p className="footer-desc">
              Peshawar's most trusted partner for luxury event management since 2003. 
              We blend tradition with excellence to make your moments unforgettable.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-link" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="mailto:info@shahabtent.com" className="social-link" aria-label="Email">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-nav">
            <h4 className="footer-heading">Quick Navigation</h4>
            <ul className="footer-links">
              <li><a href="#home">Home Experience</a></li>
              <li><a href="#gallery">Service Gallery</a></li>
              <li><a href="#services">Our Offerings</a></li>
              <li><a href="#about">The Legacy</a></li>
              <li><a href="#contact">Get in Touch</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="footer-contact">
            <h4 className="footer-heading">Visit Our Office</h4>
            <div className="contact-list">
              <div className="contact-item">
                <MapPin size={18} className="contact-icon" />
                <span>2HC7+XXH, Saeedabad Peshawar, Pakistan</span>
              </div>
              <a href="tel:923111243131" className="contact-item">
                <Phone size={18} className="contact-icon" />
                <span>0311 1243131</span>
              </a>
              <a href="https://wa.me/923111243131" className="contact-item">
                <MessageCircle size={18} className="contact-icon" />
                <span>WhatsApp: 923111243131</span>
              </a>
            </div>
          </div>

          {/* Availability */}
          <div className="footer-extra">
            <h4 className="footer-heading">Service Hours</h4>
            <p className="footer-avail-text">
              Our team is available 24/7 for event inquiries and consultations. 
              Visit us between 9:00 AM - 9:00 PM.
            </p>
            <div className="footer-badge">
              <span className="status-dot"></span>
              Open for Bookings
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p className="copyright">
            &copy; {currentYear} <span className="highlight">Shahab Tent & Catering</span>. All rights reserved.
          </p>
          <div className="made-with">
            Crafted with ❤️ in Peshawar, Pakistan
          </div>
        </div>
      </div>
    </footer>
  )
}
