import { useState, useEffect } from 'react'
import { Tent, Utensils, Menu, X, Phone, MessageCircle } from 'lucide-react'
import './Navbar.css'

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* Logo Section */}
        <div className="navbar-brand">
          <a href="#home" className="logo-link">
            <div className="logo-visual">
              <Tent className="logo-icon-primary" size={24} />
              <Utensils className="logo-icon-secondary" size={16} />
            </div>
            <div className="logo-text-group">
              <span className="logo-main">Shahab Tent</span>
              <span className="logo-sub">& Catering Service</span>
            </div>
          </a>
        </div>

        {/* Centered Navigation */}
        <div className="navbar-nav-centered">
          <ul className="nav-menu">
            {navLinks.map((link) => (
              <li key={link.href} className="nav-item">
                <a href={link.href} className="nav-link">
                  {link.label}
                  <span className="nav-indicator"></span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Action / Contact Section */}
        <div className="navbar-actions">
          <a href="https://wa.me/923111243131" target="_blank" rel="noreferrer" className="nav-whatsapp-btn">
            <MessageCircle size={18} />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </nav>
  )
}
