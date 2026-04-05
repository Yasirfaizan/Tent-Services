import { useState } from 'react'
import { Tent, Star, Filter, ArrowRight, CheckCircle2, ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useReveal } from '../hooks/useReveal'
import './Products.css'

const categories = ['All', 'Glamping', 'Events', 'Wedding', 'Military', 'Storage', 'Camping']

const allProducts = [
  { id: 1, name: 'Safari Luxury Tent', category: 'Glamping', price: 'PKR 95,000', originalPrice: 'PKR 110,000', rating: 4.9, reviews: 128, badge: 'Best Seller', features: ['Waterproof Canvas', 'Steel Frame', '5-Year Warranty', 'Full Setup Included'], color: '#c8860a' },
  { id: 2, name: 'Corporate Canopy XL', category: 'Events', price: 'PKR 55,000', originalPrice: null, rating: 4.8, reviews: 94, badge: 'Popular', features: ['UV Protection', 'Wind Resistant', 'Easy Assemble', 'Custom Branding'], color: '#1a6bc8' },
  { id: 3, name: 'Royal Wedding Marquee', category: 'Wedding', price: 'PKR 180,000', originalPrice: 'PKR 210,000', rating: 5.0, reviews: 67, badge: 'Premium', features: ['Decorative Lining', 'LED Compatible', 'Ventilation Windows', 'Flooring Option'], color: '#9b2e9b' },
  { id: 4, name: 'Military Dome Tent', category: 'Military', price: 'PKR 75,000', originalPrice: null, rating: 4.7, reviews: 43, badge: 'Certified', features: ['Camouflage Option', 'Extreme Weather', 'Fire Retardant', 'Portability Kit'], color: '#2e7d32' },
  { id: 5, name: 'Bulk Storage Shelter', category: 'Storage', price: 'PKR 65,000', originalPrice: 'PKR 72,000', rating: 4.6, reviews: 58, badge: 'Sale', features: ['Industrial Grade', 'Rust-Proof Frame', 'Ventilation Panels', 'Lockable Doors'], color: '#5d4037' },
  { id: 6, name: 'Adventure Camp Tent', category: 'Camping', price: 'PKR 28,000', originalPrice: null, rating: 4.8, reviews: 211, badge: 'Top Rated', features: ['3-4 Person', 'Lightweight', 'Quick Pitch', 'Carry Bag'], color: '#00695c' },
  { id: 7, name: 'Floating Pool Canopy', category: 'Events', price: 'PKR 42,000', originalPrice: null, rating: 4.5, reviews: 39, badge: null, features: ['Water-Resistant', 'Aluminum Frame', 'Side Curtains', 'Sun Shade'], color: '#0277bd' },
  { id: 8, name: 'Eco Glamping Bell Tent', category: 'Glamping', price: 'PKR 68,000', originalPrice: 'PKR 80,000', rating: 4.7, reviews: 82, badge: 'Eco', features: ['Organic Canvas', 'Bell Shape', 'Stove Jack', 'Ground Sheet'], color: '#6d4c41' },
  { id: 9, name: 'Micro Wedding Tent', category: 'Wedding', price: 'PKR 95,000', originalPrice: null, rating: 4.9, reviews: 44, badge: null, features: ['Elegant Fabric', 'String Lights Ready', 'Side Draping', 'Modular Size'], color: '#ad1457' },
]

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All')
  const pageRef = useReveal()

  const filtered = activeCategory === 'All'
    ? allProducts
    : allProducts.filter(p => p.category === activeCategory)

  return (
    <div className="products-page page-enter" ref={pageRef}>
      {/* Page Hero */}
      <section className="page-hero products-hero">
        <div className="page-hero-blob" />
        <div className="container page-hero-content">
          <div className="section-tag reveal"><Tent size={13} /> Our Products</div>
          <h1 className="page-hero-title reveal">
            Find Your Perfect<br />
            <span className="gradient-text">Tent Solution</span>
          </h1>
          <p className="page-hero-subtitle reveal">
            From compact camping tents to grand wedding marquees — browse our complete
            collection of premium quality tents and canopies.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="section">
        <div className="container">
          <div className="filter-bar reveal">
            <div className="filter-label"><Filter size={15} /> Filter By:</div>
            <div className="filter-tabs">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`filter-tab${activeCategory === cat ? ' filter-tab--active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="products-main-grid">
            {filtered.map(({ id, name, category, price, originalPrice, rating, reviews, badge, features, color }, i) => (
              <div
                key={id}
                className="prod-card glass-card reveal"
                style={{ transitionDelay: `${i * 0.07}s` }}
              >
                {/* Visual header */}
                <div className="prod-header" style={{ '--card-color': color }}>
                  <div className="prod-icon">
                    <Tent size={50} />
                  </div>
                  {badge && <span className="prod-badge" style={{ background: color }}>{badge}</span>}
                  {originalPrice && <span className="prod-discount">SALE</span>}
                </div>

                <div className="prod-body">
                  <div className="prod-cat">{category}</div>
                  <h3 className="prod-name">{name}</h3>

                  <div className="prod-rating">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} size={13} fill={j < Math.floor(rating) ? '#f0a830' : 'none'} stroke={j < Math.floor(rating) ? '#f0a830' : '#8899bb'} />
                    ))}
                    <span style={{ fontSize: '0.8rem', color: '#f0a830', fontWeight: 700 }}>{rating}</span>
                    <span style={{ fontSize: '0.77rem', color: 'var(--color-text-muted)' }}>({reviews})</span>
                  </div>

                  <ul className="prod-features">
                    {features.map((f) => (
                      <li key={f}>
                        <CheckCircle2 size={13} />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="prod-pricing">
                    <div className="prod-price">{price}</div>
                    {originalPrice && <div className="prod-original">{originalPrice}</div>}
                  </div>

                  <div className="prod-actions">
                    <Link to="/contact" className="btn btn-primary prod-btn">
                      <ShoppingCart size={15} />
                      Order Now
                    </Link>
                    <Link to="/contact" className="btn btn-outline prod-btn">
                      Quote
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="no-products">
              <Tent size={60} style={{ color: 'var(--color-text-muted)', opacity: 0.3 }} />
              <p>No products found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
