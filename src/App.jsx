import { useMemo, useState } from 'react'
import './App.css'

const categories = [
  { name: 'Plumbing', icon: '🔧', count: '120+ pros' },
  { name: 'Electrical', icon: '💡', count: '85+ pros' },
  { name: 'Cleaning', icon: '🧹', count: '200+ pros' },
  { name: 'Painting', icon: '🖌️', count: '64+ pros' },
  { name: 'Carpentry', icon: '🪚', count: '48+ pros' },
  { name: 'Gardening', icon: '🌿', count: '92+ pros' },
]

const professionals = [
  {
    name: 'Marcus Chen',
    trade: 'Plumbing',
    description: 'Repairs, leaks & installations',
    rating: '4.98',
    reviews: 128,
    price: '$65',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&h=240&q=80',
    badge: 'Top pro',
  },
  {
    name: 'Aisha Patel',
    trade: 'Electrical',
    description: 'Lighting, wiring & safety checks',
    rating: '4.96',
    reviews: 96,
    price: '$72',
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&h=240&q=80',
    badge: 'Background checked',
  },
  {
    name: 'Daniel Rivera',
    trade: 'Painting',
    description: 'Interior painting & finishing',
    rating: '4.93',
    reviews: 84,
    price: '$55',
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=240&h=240&q=80',
    badge: 'Top pro',
  },
  {
    name: 'Olivia Brooks',
    trade: 'Cleaning',
    description: 'Deep cleans & regular upkeep',
    rating: '4.99',
    reviews: 152,
    price: '$48',
    image:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=240&h=240&q=80',
    badge: 'Background checked',
  },
]

const serviceOptions = ['Any service', ...categories.map(({ name }) => name)]

function Logo() {
  return (
    <a className="brand" href="#home" aria-label="Good Neighbor home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 34 34" fill="none">
          <path d="M5 16.2 17 6l12 10.2" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9.5 14.5v13h15v-13M14 27.5v-8h6v8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span>goodneighbor<span className="brand-period">.</span></span>
    </a>
  )
}

function App() {
  const [service, setService] = useState('Any service')
  const [location, setLocation] = useState('')
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('')
  const [booking, setBooking] = useState(null)
  const [bookingSent, setBookingSent] = useState(false)
  const [theme, setTheme] = useState('light')

  const visiblePros = useMemo(() => {
    const category = activeCategory || service
    const term = query.trim().toLowerCase()
    return professionals.filter((pro) => {
      const matchesCategory = category === 'Any service' || !category || pro.trade === category
      const matchesSearch =
        !term ||
        `${pro.name} ${pro.trade} ${pro.description}`.toLowerCase().includes(term)
      return matchesCategory && matchesSearch
    })
  }, [activeCategory, query, service])

  function searchPros(event) {
    event.preventDefault()
    setActiveCategory('')
    document.getElementById('pros')?.scrollIntoView({ behavior: 'smooth' })
  }

  function chooseCategory(name) {
    setActiveCategory((current) => (current === name ? '' : name))
    setService('Any service')
    document.getElementById('pros')?.scrollIntoView({ behavior: 'smooth' })
  }

  function openBooking(pro) {
    setBooking(pro)
    setBookingSent(false)
  }

  function closeBooking() {
    setBooking(null)
    setBookingSent(false)
  }

  return (
    <div id="home" data-theme={theme}>
      <header className="site-header">
        <div className="header-inner">
          <Logo />
          <nav className="main-nav" aria-label="Main navigation">
            <a href="#services">Services</a>
            <a href="#pros">Find a pro</a>
            <a href="#how-it-works">How it works</a>
          </nav>
          <div className="header-actions">
            <button
              className="theme-toggle"
              type="button"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              aria-pressed={theme === 'dark'}
              onClick={() => setTheme((current) => (current === 'light' ? 'dark' : 'light'))}
            >
              {theme === 'light' ? (
                <svg className="theme-toggle-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M20.2 15.1A8.4 8.4 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <svg className="theme-toggle-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              )}
              <span className="theme-toggle-label">{theme === 'light' ? 'Dark mode' : 'Light mode'}</span>
            </button>
            <a className="pro-link" href="#join">Are you a pro?</a>
            <a className="button button-dark button-small" href="#pros">Get started <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> A better kind of home service</div>
            <h1>Home feels better<br />when it’s <span>taken care of.</span></h1>
            <p className="hero-description">
              Meet the good people who keep your home running smoothly. Trusted local pros, ready when you are.
            </p>
            <form className="search-panel" onSubmit={searchPros}>
              <label className="search-field search-service">
                <span className="field-label">What do you need?</span>
                <select value={service} onChange={(event) => setService(event.target.value)} aria-label="Choose a service">
                  {serviceOptions.map((option) => <option key={option}>{option}</option>)}
                </select>
              </label>
              <span className="search-divider" />
              <label className="search-field search-location">
                <span className="field-label">Where?</span>
                <input
                  type="text"
                  placeholder="City or ZIP code"
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  aria-label="City or ZIP code"
                />
              </label>
              <button className="search-button" type="submit" aria-label="Find a professional">
                Find a pro <span aria-hidden="true">→</span>
              </button>
            </form>
            <div className="hero-note">
              <span className="avatar-stack" aria-hidden="true">
                {professionals.slice(0, 3).map((pro) => <img key={pro.name} src={pro.image} alt="" />)}
              </span>
              <span><strong>2,400+</strong> neighbors found their pro this month</span>
            </div>
          </div>
          <div className="hero-visual">
            <img
              className="hero-image"
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"
              alt="A warm, sunlit home with a welcoming garden"
            />
            <div className="image-wash" />
            <div className="floating-review">
              <span className="review-stars" aria-label="5 out of 5 stars">★★★★★</span>
              <strong>“Such a relief.”</strong>
              <span>Our leaky sink was fixed the same day.</span>
              <small>— Jenna, a neighbor nearby</small>
            </div>
            <div className="image-caption"><span className="caption-dot" /> Good work, right around the corner.</div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Why neighbors choose Good Neighbor">
          <div><span className="trust-icon">✓</span> Every pro is identity checked</div>
          <div><span className="trust-icon">♡</span> Neighbors’ honest reviews</div>
          <div><span className="trust-icon">⌂</span> Local help you can count on</div>
          <div className="trust-rating"><span>★★★★★</span> 4.9/5 from 8,000+ reviews</div>
        </section>

        <section className="section services-section" id="services">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> A little help goes a long way</div>
              <h2>What can we help <span>with?</span></h2>
            </div>
            <a className="text-link" href="#pros">Explore all services <span aria-hidden="true">↗</span></a>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <button
                className={`category-card${activeCategory === category.name ? ' selected' : ''}`}
                key={category.name}
                type="button"
                onClick={() => chooseCategory(category.name)}
                aria-pressed={activeCategory === category.name}
              >
                <span className="category-icon" aria-hidden="true">{category.icon}</span>
                <span className="category-name">{category.name}</span>
                <span className="category-count">{category.count}</span>
                <span className="category-arrow" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
        </section>

        <section className="section pros-section" id="pros">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> Good people, good work</div>
              <h2>Meet your <span>neighbors in the know.</span></h2>
            </div>
            <label className="pro-search">
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                placeholder="Search a trade or pro"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Search professionals"
              />
            </label>
          </div>
          {location && <p className="location-note">Showing trusted pros near <strong>{location}</strong></p>}
          {visiblePros.length > 0 ? (
            <div className="pro-grid">
              {visiblePros.map((pro) => (
                <article className="pro-card" key={pro.name}>
                  <div className="pro-photo-wrap">
                    <img className="pro-photo" src={pro.image} alt={pro.name} />
                    <span className="pro-badge"><span aria-hidden="true">✓</span> {pro.badge}</span>
                    <button className="save-button" type="button" aria-label={`Save ${pro.name}`} onClick={(event) => event.currentTarget.classList.toggle('saved')}>♡</button>
                  </div>
                  <div className="pro-card-content">
                    <div className="pro-name-row"><h3>{pro.name}</h3><span className="pro-price">{pro.price}<small>/hr</small></span></div>
                    <p className="pro-trade">{pro.trade} <span>·</span> {pro.description}</p>
                    <div className="pro-bottom-row">
                      <span className="pro-rating"><span aria-hidden="true">★</span> {pro.rating} <small>({pro.reviews})</small></span>
                      <button className="book-button" type="button" onClick={() => openBooking(pro)}>View & book <span aria-hidden="true">→</span></button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span aria-hidden="true">⌕</span>
              <h3>No pros found just yet</h3>
              <p>Try another service or search term to find a good match.</p>
              <button className="text-link" type="button" onClick={() => { setService('Any service'); setActiveCategory(''); setQuery('') }}>Clear filters <span aria-hidden="true">↗</span></button>
            </div>
          )}
          <div className="browse-all"><a className="button button-outline" href="#services">Browse all local pros <span aria-hidden="true">→</span></a></div>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="how-inner">
            <div className="how-intro">
              <div className="eyebrow"><span className="eyebrow-line" /> Simple as it should be</div>
              <h2>From “oh no”<br />to <span>all taken care of.</span></h2>
              <p>Good help shouldn’t be hard to find. We make it easy to get back to feeling at home.</p>
              <a className="button button-dark" href="#pros">Find your pro <span aria-hidden="true">→</span></a>
            </div>
            <div className="steps">
              <article className="step-card">
                <span className="step-number">01</span>
                <span className="step-icon" aria-hidden="true">⌕</span>
                <h3>Tell us what’s up</h3>
                <p>Pick a service and find trusted pros in your neighborhood.</p>
              </article>
              <article className="step-card">
                <span className="step-number">02</span>
                <span className="step-icon" aria-hidden="true">♡</span>
                <h3>Choose your person</h3>
                <p>Compare real reviews, fair prices, and people you’ll feel good about.</p>
              </article>
              <article className="step-card">
                <span className="step-number">03</span>
                <span className="step-icon" aria-hidden="true">✓</span>
                <h3>Feel right at home</h3>
                <p>Book a time that works and let a good pro take it from here.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="join-section" id="join">
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> Good work deserves good neighbors</div>
            <h2>Are you the person<br />people call to <span>fix things?</span></h2>
            <p>Bring your skills to a community that values great work and the people behind it.</p>
            <a className="button button-dark" href="mailto:hello@goodneighbor.example?subject=Join%20Good%20Neighbor">Join our pro community <span aria-hidden="true">→</span></a>
          </div>
          <div className="join-illustration" aria-hidden="true">
            <div className="join-sun" />
            <div className="join-house"><span /><i /><b /></div>
            <div className="join-plant">✳</div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <Logo />
        <p>Good people make a good home.</p>
        <span>© 2025 Good Neighbor. Made for the neighborhood.</span>
      </footer>

      {booking && (
        <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) closeBooking() }}>
          <section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
            <button className="modal-close" type="button" onClick={closeBooking} aria-label="Close booking dialog">×</button>
            {bookingSent ? (
              <div className="booking-confirmation">
                <span className="confirmation-check">✓</span>
                <div className="eyebrow"><span className="eyebrow-line" /> You’re all set</div>
                <h2>Thanks for reaching out!</h2>
                <p>{booking.name} will be in touch soon to talk through your {booking.trade.toLowerCase()} project.</p>
                <button className="button button-dark" type="button" onClick={closeBooking}>Done <span aria-hidden="true">→</span></button>
              </div>
            ) : (
              <>
                <div className="modal-pro">
                  <img src={booking.image} alt="" />
                  <div><strong>{booking.name}</strong><span>{booking.trade} <span aria-hidden="true">·</span> ★ {booking.rating}</span></div>
                </div>
                <div className="eyebrow"><span className="eyebrow-line" /> Start a conversation</div>
                <h2 id="booking-title">What do you need help with?</h2>
                <p className="modal-description">Share a few details and {booking.name.split(' ')[0]} will get back to you about availability.</p>
                <form className="booking-form" onSubmit={(event) => { event.preventDefault(); setBookingSent(true) }}>
                  <label>Your name<input name="name" autoComplete="name" placeholder="e.g. Taylor Smith" required /></label>
                  <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
                  <label>What needs fixing?<textarea name="details" rows="3" placeholder="Tell us a little about the job..." required /></label>
                  <button className="button button-dark" type="submit">Request a callback <span aria-hidden="true">→</span></button>
                  <small>No payment needed to reach out.</small>
                </form>
              </>
            )}
          </section>
        </div>
      )}
    </div>
  )
}

export default App
