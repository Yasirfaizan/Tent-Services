import { useState } from 'react'
import {
  Tent, Star, Shield, Utensils, Truck, Award, Users, ArrowRight,
  ChevronDown, Sparkles, CheckCircle2, Phone, PartyPopper, MapPin,
  Target, Eye, Camera, ZoomIn, ChevronLeft, ChevronRight, X, MessageCircle
} from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

// Images
import img1 from '../assest/1.webp'
import img2 from '../assest/2.webp'
import img3 from '../assest/3.webp'
import img4 from '../assest/4.webp'
import img5 from '../assest/5.webp'
import img6 from '../assest/6.webp'
import img7 from '../assest/7.webp'
import ownerImg from '../assest/Owner/Shahab.jpeg'

import './Home.css'

// --- DATA ---
const stats = [
  { number: '20+', label: 'Years Experience' },
  { number: '15K+', label: 'Happy Clients' },
  { number: '800+', label: 'Events Served' },
  { number: '100%', label: 'Quality Service' },
]

const services = [
  {
    icon: Tent,
    title: 'Tent Service in Peshawar',
    desc: 'Luxury marquees and beautifully decorated tents for weddings, mehndi, birthdays and corporate events across Peshawar.',
  },
  {
    icon: Utensils,
    title: 'Catering Service in Peshawar',
    desc: 'Fresh, hygienic and halal food for weddings, family functions and office events with flexible per-head catering packages.',
  },
  {
    icon: PartyPopper,
    title: 'Crockery & Decoration Services',
    desc: 'Premium crockery rental, stage décor, lighting and seating setups tailored for weddings, birthdays and corporate functions.',
  },
  {
    icon: Award,
    title: 'Trusted Local Event Partner',
    desc: 'Known as one of the best catering and tent providers in Peshawar with thousands of happy clients and repeat bookings.',
  },
]

const galleryItems = [
  { id: 1, src: img6, title: 'Grand Wedding Marquee', category: 'Wedding' },
  { id: 2, src: img1, title: 'Elegant Interior Decor', category: 'Wedding' },
  { id: 3, src: img4, title: 'Premium Catering Buffet', category: 'Catering' },
  { id: 4, src: img7, title: 'Outdoor Gathering', category: 'Events' },
  { id: 5, src: img2, title: 'Banquet Setup', category: 'Catering' },
  { id: 6, src: img3, title: 'Elite Sofa Seating', category: 'Events' },
  { id: 7, src: img5, title: 'Stage Flower Decor', category: 'Wedding' },
]

const timeline = [
  { year: '2003', title: 'The Beginning', desc: 'Started as a small tent provider in Peshawar with a commitment to quality.' },
  { year: '2010', title: 'Catering Launch', desc: 'Expanded into full-service catering to provide a complete event solution.' },
  { year: '2018', title: 'Modern Marquees', desc: 'Introduced high-end luxury marquees and imported event furniture.' },
  { year: '2024', title: 'Market Leader', desc: 'Becoming Peshawar\'s most trusted name for premium event services.' },
]

export default function Home() {
  const pageRef = useReveal()
  const [lightboxIdx, setLightboxIdx] = useState(null)
  
  const openLightbox = (idx) => setLightboxIdx(idx)
  const closeLightbox = () => setLightboxIdx(null)
  const nextImg = () => setLightboxIdx(i => (i + 1) % galleryItems.length)
  const prevImg = () => setLightboxIdx(i => (i - 1 + galleryItems.length) % galleryItems.length)
  
  return (
    <div className="single-page" ref={pageRef}>
      {/* ===== HERO SECTION ===== */}
      <section id="home" className="hero-section">
        <div className="hero-bg-glow" />
        <div className="container hero-container">
          <div className="hero-content-left reveal-left">
            <div className="hero-badge">
              <Sparkles size={14} />
              <span>Tent &amp; Catering Service in Peshawar</span>
            </div>
            <h1 className="hero-main-title">
              Shahab Tent &amp;<br />
              <span className="gradient-text">Catering Service Peshawar</span>
            </h1>
            <p className="hero-description">
              Complete tent, catering and crockery rental solution for weddings, birthdays and corporate events in Peshawar.
              From luxury marquees to hygienic food and elegant décor, we handle everything so you can enjoy your day.
            </p>
            <div className="hero-btns">
              <a href="https://wa.me/923111243131" target="_blank" rel="noreferrer" className="btn-whatsapp">
                <MessageCircle size={20} />
                <span>Message 0311 1243131</span>
              </a>
              <a href="#gallery" className="btn-explore">
                Explore Work <ArrowRight size={18} />
              </a>
            </div>
          </div>

          <div className="hero-content-right reveal-right">
            <div className="owner-card">
              <div className="owner-image-wrapper">
                <img src={ownerImg} alt="Shahab Khan" className="owner-image" />
                <div className="owner-experience-badge">
                  <span>23+</span>
                  <small>Years</small>
                </div>
              </div>
              <div className="owner-info">
                <h3 className="owner-name">Shahab Khan</h3>
                <p className="owner-title">Founder & Owner</p>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-scroll-down">
          <ChevronDown size={24} />
        </div>
      </section>

      {/* ===== GALLERY SECTION (Moved Below Hero) ===== */}
      <section id="gallery" className="section gallery-section">
        <div className="container">
          <div className="section-header center">
            <div className="section-tag"><Camera size={14} /> Our Work</div>
            <h2 className="section-title">A Glimpse of Our Events</h2>
            <div className="divider center" />
          </div>

          <div className="gallery-layout grid-gallery">
            {galleryItems.map((item, i) => (
              <div 
                key={item.id} 
                className={`gallery-card reveal ${i % 3 === 0 ? 'large' : ''}`}
                onClick={() => openLightbox(i)}
              >
                <img src={item.src} alt={item.title} loading="lazy" />
                <div className="gallery-card-overlay">
                  <div className="gallery-card-info">
                    <span className="gallery-card-cat">{item.category}</span>
                    <h4 className="gallery-card-title">{item.title}</h4>
                  </div>
                  <div className="gallery-card-icon"><ZoomIn size={20} /></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES SECTION ===== */}
      <section id="services" className="section services-section">
        <div className="container">
          <div className="section-header center">
            <div className="section-tag"><Star size={14} /> Our Services</div>
            <h2 className="section-title">Tent, Catering &amp; Crockery Rental in Peshawar</h2>
            <div className="divider center" />
          </div>

          <div className="services-grid">
            {services.map((s, i) => (
              <div key={s.title} className="service-card glass-card reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="service-icon-box">
                  <s.icon size={26} />
                </div>
                <h3 className="service-card-title">{s.title}</h3>
                <p className="service-card-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US SECTION ===== */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <div className="section-tag"><Shield size={14} /> Why Choose Us</div>
            <h2 className="section-title">Your Trusted Tent &amp; Catering Partner in Peshawar</h2>
            <div className="divider center" />
          </div>

          <div className="services-grid">
            <div className="service-card glass-card reveal">
              <div className="service-icon-box">
                <Users size={26} />
              </div>
              <h3 className="service-card-title">Local Experience You Can Trust</h3>
              <p className="service-card-desc">
                Over two decades serving Peshawar Saddar, University Road, Hayatabad and Ring Road Peshawar with reliable
                wedding catering, birthday event catering and complete tent solutions.
              </p>
            </div>
            <div className="service-card glass-card reveal" style={{ transitionDelay: '0.1s' }}>
              <div className="service-icon-box">
                <CheckCircle2 size={26} />
              </div>
              <h3 className="service-card-title">Hygienic Food &amp; Quality Crockery</h3>
              <p className="service-card-desc">
                We maintain strict hygiene in our kitchen and provide premium crockery and decoration services so every
                plate, glass and serving dish reflects your standards.
              </p>
            </div>
            <div className="service-card glass-card reveal" style={{ transitionDelay: '0.2s' }}>
              <div className="service-icon-box">
                <Truck size={26} />
              </div>
              <h3 className="service-card-title">On-Time Setup &amp; Smooth Execution</h3>
              <p className="service-card-desc">
                Our team arrives early with tents, catering and crockery, sets up quickly and manages your event flow so
                guests experience a seamless function from start to finish.
              </p>
            </div>
            <div className="service-card glass-card reveal" style={{ transitionDelay: '0.3s' }}>
              <div className="service-icon-box">
                <Shield size={26} />
              </div>
              <h3 className="service-card-title">Affordable Packages, Clear Pricing</h3>
              <p className="service-card-desc">
                Choose from affordable tent service Peshawar packages, wedding catering, corporate event catering and
                crockery rental options with transparent per-head and bundle pricing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ABOUT SECTION (Merged) ===== */}
      <section id="about" className="section about-section alt-bg">
        <div className="container">
          <div className="about-layout">
            <div className="about-text-content reveal-left">
              <div className="section-tag"><Tent size={14} /> About Us</div>
              <h2 className="section-title">Tent &amp; Catering Service in Peshawar Since 2003</h2>
              <p className="about-para">
                Shahab Tent &amp; Catering Service is a family-run event partner based in Peshawar, trusted by thousands of
                families and businesses for more than 20 years. We specialize in complete tent and catering service in
                Peshawar, combining elegant setups, hygienic food and professional staff to make every gathering memorable.
              </p>
              <p className="about-para">
                From intimate family functions to large weddings and corporate events, we regularly serve areas like
                Peshawar Saddar, University Road Peshawar, Hayatabad and Ring Road Peshawar. Our focus is simple:
                comfortable seating, beautiful décor and reliable catering that reflects true Peshawari hospitality.
              </p>
              <div className="about-stats">
                {stats.map(s => (
                  <div key={s.label} className="about-stat-item">
                    <span className="stat-val">{s.number}</span>
                    <span className="stat-lab">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="about-timeline reveal-right">
              <h3 className="timeline-heading">Our Legacy</h3>
              <div className="timeline-vertical">
                {timeline.map((item) => (
                  <div key={item.year} className="timeline-point">
                    <div className="point-marker">{item.year}</div>
                    <div className="point-content">
                      <h4 className="point-title">{item.title}</h4>
                      <p className="point-desc">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="section">
        <div className="container">
          <div className="contact-container">
            <div className="contact-info-side reveal-left">
              <div className="section-tag"><Sparkles size={14} /> Plan Your Event</div>
              <h2 className="section-title">Book Your Event Today in Peshawar</h2>
              <p className="about-para">
                Whether you need wedding catering in Peshawar, birthday event catering Peshawar, corporate event catering
                Peshawar or simple crockery rental for a home gathering, our team is ready to help you plan every detail.
              </p>
              <p className="about-para">
                Share your date, location and guest count and we will suggest the best tent, catering and crockery
                combination to fit your budget.
              </p>
              <a href="https://wa.me/923111243131" target="_blank" rel="noreferrer" className="btn-whatsapp">
                <MessageCircle size={18} />
                Book Your Event on WhatsApp
              </a>
            </div>

            <div className="contact-map-side reveal-right">
              <div className="map-frame-wrapper plan-event-visual">
                <img
                  src={img6}
                  alt="Wedding tent and catering setup in Peshawar"
                  loading="lazy"
                />
                <div className="plan-event-overlay">
                  <div className="plan-event-chip">
                    <CheckCircle2 size={16} />
                    Wedding Catering in Peshawar
                  </div>
                  <div className="plan-event-chip">
                    <CheckCircle2 size={16} />
                    Corporate Event Catering Peshawar
                  </div>
                  <div className="plan-event-chip">
                    <CheckCircle2 size={16} />
                    Crockery Rental in Peshawar
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FAQ SECTION ===== */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <div className="section-tag"><CheckCircle2 size={14} /> Questions</div>
            <h2 className="section-title">FAQs About Our Tent &amp; Catering Service</h2>
            <div className="divider center" />
          </div>
          <div className="services-grid">
            <div className="service-card glass-card reveal">
              <h3 className="service-card-title">What services do you offer?</h3>
              <p className="service-card-desc">
                We provide complete tent and catering service in Peshawar including marquees, seating, stages, lighting,
                wedding catering, birthday event catering, corporate event catering and crockery and decoration services
                for all types of functions.
              </p>
            </div>
            <div className="service-card glass-card reveal" style={{ transitionDelay: '0.1s' }}>
              <h3 className="service-card-title">Which areas of Peshawar do you cover?</h3>
              <p className="service-card-desc">
                We mainly serve Peshawar Saddar, University Road Peshawar, Hayatabad and Ring Road Peshawar, and can
                discuss nearby locations depending on event size and timing.
              </p>
            </div>
            <div className="service-card glass-card reveal" style={{ transitionDelay: '0.2s' }}>
              <h3 className="service-card-title">Can I book only catering or only tents?</h3>
              <p className="service-card-desc">
                Yes, you can book only catering, only tent service or only crockery rental in Peshawar, or combine them
                into a full event package depending on your needs.
              </p>
            </div>
            <div className="service-card glass-card reveal" style={{ transitionDelay: '0.3s' }}>
              <h3 className="service-card-title">Is your food hygienic and halal?</h3>
              <p className="service-card-desc">
                All food is prepared using fresh, halal ingredients in a clean kitchen with strict hygiene checks, so you
                can confidently serve your guests at weddings, birthdays and corporate events.
              </p>
            </div>
            <div className="service-card glass-card reveal" style={{ transitionDelay: '0.4s' }}>
              <h3 className="service-card-title">Do you offer affordable tent service packages?</h3>
              <p className="service-card-desc">
                We have affordable tent service Peshawar packages for small family events up to large weddings, with
                options for basic setups or premium décor, depending on your budget.
              </p>
            </div>
            <div className="service-card glass-card reveal" style={{ transitionDelay: '0.5s' }}>
              <h3 className="service-card-title">How early should I book my event?</h3>
              <p className="service-card-desc">
                For weddings and large functions we recommend booking 3–4 weeks in advance, while smaller events can
                often be managed on shorter notice subject to availability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CONTACT SECTION ===== */}
      <section id="contact" className="section contact-section">
        <div className="container">
          <div className="contact-container">
            <div className="contact-info-side reveal-left">
              <div className="section-tag"><MapPin size={14} /> Reach Us</div>
              <h2 className="section-title">Serving All of Peshawar</h2>
              <p className="about-para">
                Our office in Saeedabad allows us to quickly reach major event locations across the city including
                Peshawar Saddar, University Road Peshawar, Hayatabad and Ring Road Peshawar.
              </p>
              <div className="contact-details">
                <div className="contact-detail-item">
                  <MapPin className="detail-icon" size={20} />
                  <div>
                    <p className="detail-label">Office Address</p>
                    <p className="detail-value">Shahab Tent and Catering,<br />2HC7+XXH, Saeedabad Peshawar, Pakistan</p>
                  </div>
                </div>
                <div className="contact-detail-item">
                  <Phone className="detail-icon" size={20} />
                  <div>
                    <p className="detail-label">Direct Contact</p>
                    <p className="detail-value">0311 1243131</p>
                  </div>
                </div>
                <div className="contact-detail-item">
                  <MessageCircle className="detail-icon" size={20} />
                  <div>
                    <p className="detail-label">WhatsApp Support</p>
                    <p className="detail-value">+92 311 1243131</p>
                  </div>
                </div>
              </div>
              <a href="https://wa.me/923111243131" target="_blank" rel="noreferrer" className="btn-whatsapp">
                <MessageCircle size={18} />
                Chat with Owner
              </a>
            </div>

            <div className="contact-map-side reveal-right">
              <div className="map-frame-wrapper">
                <iframe
                  title="Shahab Tent Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13230.158765432!2d71.516126!3d34.010512!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d9176865612f0f%3A0xc6cb5a30ed976fba!2sSaeedabad%2C%20Peshawar%2C%20Pakistan!5e0!3m2!1sen!2s!4v1709280000000!5m2!1sen!2s"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp for Mobile */}
      <a href="https://wa.me/923111243131" target="_blank" rel="noreferrer" className="floating-whatsapp">
        <MessageCircle size={28} />
      </a>

      {/* Lightbox Component */}
      {lightboxIdx !== null && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <button className="lb-close" onClick={closeLightbox}><X size={24} /></button>
          <button className="lb-nav lb-prev" onClick={(e) => { e.stopPropagation(); prevImg(); }}><ChevronLeft size={30} /></button>
          <button className="lb-nav lb-next" onClick={(e) => { e.stopPropagation(); nextImg(); }}><ChevronRight size={30} /></button>
          <div className="lb-content" onClick={(e) => e.stopPropagation()}>
            <img src={galleryItems[lightboxIdx].src} alt={galleryItems[lightboxIdx].title} />
            <div className="lb-info">
              <span>{galleryItems[lightboxIdx].category}</span>
              <h3>{galleryItems[lightboxIdx].title}</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
