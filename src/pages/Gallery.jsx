import { useState } from 'react'
import { X, ZoomIn, Camera, ChevronLeft, ChevronRight } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'
import img1 from '../assest/1.webp'
import img2 from '../assest/2.webp'
import img3 from '../assest/3.webp'
import img4 from '../assest/4.webp'
import img5 from '../assest/5.webp'
import img6 from '../assest/6.webp'
import img7 from '../assest/7.webp'
import './Gallery.css'

const galleryItems = [
  { id: 1, src: img6, title: 'Grand Wedding Marquee', category: 'Wedding', desc: 'Luxury wedding tent with gold draping, chandeliers, and floral stage' },
  { id: 2, src: img1, title: 'Elegant White Tent Setup', category: 'Wedding', desc: 'White satin tent interior with fairy lights and seated dinner arrangement' },
  { id: 3, src: img4, title: 'Premium Catering Buffet', category: 'Catering', desc: 'Full catering buffet setup inside beautifully decorated tent' },
  { id: 4, src: img7, title: 'Night Event with Buffet', category: 'Catering', desc: 'Outdoor evening function with warm lights and professional catering' },
  { id: 5, src: img2, title: 'Outdoor Banquet Tables', category: 'Events', desc: 'Outdoor garden event with blue and white table settings' },
  { id: 6, src: img3, title: 'Corporate Conference Setup', category: 'Events', desc: 'White sofa conference arrangement on red carpet' },
  { id: 7, src: img5, title: 'Garden Wedding Decor', category: 'Wedding', desc: 'White floral arch and garden event setup at dusk' },
]

const galleryFilters = ['All', 'Wedding', 'Catering', 'Events']

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [lightboxIdx, setLightboxIdx] = useState(null)
  const pageRef = useReveal()

  const filtered = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter(g => g.category === activeFilter)

  const openLightbox = (idx) => setLightboxIdx(idx)
  const closeLightbox = () => setLightboxIdx(null)
  const prev = () => setLightboxIdx(i => (i - 1 + filtered.length) % filtered.length)
  const next = () => setLightboxIdx(i => (i + 1) % filtered.length)
  const current = lightboxIdx !== null ? filtered[lightboxIdx] : null

  return (
    <div className="gallery-page page-enter" ref={pageRef}>
      {/* Hero */}
      <section className="page-hero gallery-hero">
        <div className="page-hero-blob" />
        <div className="container page-hero-content">
          <div className="section-tag reveal"><Camera size={13} /> Gallery</div>
          <h1 className="page-hero-title reveal">
            Our Events in<br />
            <span className="gradient-text">Peshawar & KPK</span>
          </h1>
          <p className="page-hero-subtitle reveal">
            Browse through our real event portfolio — weddings, catering, and 
            corporate events delivered across KPK with perfection.
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section">
        <div className="container">
          {/* Filter */}
          <div className="filter-bar reveal">
            {galleryFilters.map((f) => (
              <button
                key={f}
                className={`filter-tab${activeFilter === f ? ' filter-tab--active' : ''}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="gallery-grid">
            {filtered.map(({ id, src, title, category }, i) => (
              <div
                key={id}
                className={`gallery-item gallery-item--${i % 5 === 0 ? 'large' : 'small'} reveal`}
                style={{ transitionDelay: `${i * 0.07}s` }}
                onClick={() => openLightbox(i)}
              >
                <div className="gallery-visual">
                  <img src={src} alt={title} loading="lazy" />
                  <div className="gallery-overlay">
                    <ZoomIn size={28} />
                  </div>
                </div>
                <div className="gallery-info">
                  <div className="gallery-cat">{category}</div>
                  <div className="gallery-title">{title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {current && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox}>
            <X size={22} />
          </button>
          <button className="lightbox-nav lightbox-nav--prev" onClick={(e) => { e.stopPropagation(); prev() }}>
            <ChevronLeft size={28} />
          </button>
          <button className="lightbox-nav lightbox-nav--next" onClick={(e) => { e.stopPropagation(); next() }}>
            <ChevronRight size={28} />
          </button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-visual">
              <img src={current.src} alt={current.title} />
            </div>
            <div className="lightbox-info">
              <div className="badge">{current.category}</div>
              <h3 className="lightbox-title">{current.title}</h3>
              <p className="lightbox-desc">{current.desc}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
