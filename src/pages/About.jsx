import { Tent, Target, Eye, Users, Award, Sparkles, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useReveal } from '../hooks/useReveal'
import './About.css'

const timeline = [
  { year: '2003', title: 'First Event in Peshawar', desc: 'Started as a small family-run tent provider serving neighbourhood weddings and gatherings in Peshawar.' },
  { year: '2010', title: 'Catering Services Launched', desc: 'Introduced full wedding catering in Peshawar so clients could get food and tents from one trusted team.' },
  { year: '2015', title: 'Crockery & Décor Expansion', desc: 'Added premium crockery rental and modern event décor to create complete event experiences.' },
  { year: '2020', title: 'Corporate & Brand Events', desc: 'Began managing corporate event catering in Peshawar for offices, seminars and brand activations.' },
  { year: '2024', title: 'Leading Local Event Partner', desc: 'Recognized as one of Peshawar’s most reliable names for tent, catering and crockery services.' },
]

const values = [
  { icon: Target, title: 'Our Mission', desc: 'To provide reliable tent and catering service in Peshawar that makes every event comfortable, memorable and stress-free for our clients.' },
  { icon: Eye, title: 'Our Vision', desc: 'To be recognised as Peshawar’s most trusted partner for weddings, birthdays, corporate events and family functions.' },
  { icon: Award, title: 'Our Promise', desc: 'Honest pricing, hygienic food, clean crockery and on-time setup at every single event we manage.' },
]

const team = [
  { name: 'Muhammad Shahab', role: 'Founder & Owner', initial: 'S' },
  { name: 'Event Operations Team', role: 'Event Planning & Coordination', initial: 'E' },
  { name: 'Kitchen & Catering Team', role: 'Food Preparation & Service', initial: 'K' },
  { name: 'Support & Logistics', role: 'Delivery, Setup & On-site Support', initial: 'L' },
]

export default function About() {
  const pageRef = useReveal()

  return (
    <div className="about page-enter" ref={pageRef}>
      {/* Page Hero */}
      <section className="page-hero about-hero">
        <div className="page-hero-blob" />
        <div className="container page-hero-content">
          <div className="section-tag reveal"><Tent size={13} /> Our Story</div>
          <h1 className="page-hero-title reveal">
            Shahab Tent &amp; Catering<br />
            <span className="gradient-text">Peshawar’s Event Partner</span>
          </h1>
          <p className="page-hero-subtitle reveal">
            From a small neighbourhood setup in Peshawar to a complete tent, catering and crockery rental service,
            our journey has always been about honest work, hospitality and making your events feel special.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container">
          <div className="grid-3">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <div key={title} className="value-card glass-card reveal" style={{ transitionDelay: `${i * 0.12}s` }}>
                <div className="value-icon">
                  <Icon size={26} />
                </div>
                <h3 className="value-title">{title}</h3>
                <p className="value-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section timeline-section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag"><Sparkles size={13} /> Our Journey</div>
            <h2 className="section-title">A Legacy of Events in Peshawar</h2>
            <div className="divider" />
          </div>
          <div className="timeline">
            {timeline.map(({ year, title, desc }, i) => (
              <div key={year} className={`timeline-item ${i % 2 === 0 ? 'reveal-left' : 'reveal-right'}`}>
                <div className="timeline-dot" />
                <div className="timeline-card glass-card">
                  <div className="timeline-year">{year}</div>
                  <h3 className="timeline-title">{title}</h3>
                  <p className="timeline-desc">{desc}</p>
                </div>
              </div>
            ))}
            <div className="timeline-line" />
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section team-section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag"><Users size={13} /> The Team</div>
            <h2 className="section-title">People Behind Your Events</h2>
            <div className="divider" />
          </div>
          <div className="grid-4">
            {team.map(({ name, role, initial }, i) => (
              <div key={name} className="team-card glass-card reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="team-avatar">
                  {initial}
                  <div className="team-avatar-ring" />
                </div>
                <div className="team-name">{name}</div>
                <div className="team-role">{role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm">
        <div className="container">
          <div className="about-cta glass-card reveal">
            <h2 className="about-cta-title">Ready to Work Together?</h2>
            <p className="about-cta-text">Planning a wedding, corporate function or family event in Peshawar? Our team is ready to help with tents, catering and crockery from one reliable source.</p>
            <Link to="/contact" className="btn btn-primary">
              Contact Us <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
