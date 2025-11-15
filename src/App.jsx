import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [theme, setTheme] = useState('light')

  // Initialise theme from localStorage / system
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem('thelbe-theme')
      if (stored === 'light' || stored === 'dark') {
        setTheme(stored)
      } else if (
        window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: dark)').matches
      ) {
        setTheme('dark')
      }
    } catch {
      // ignore
    }
  }, [])

  // Apply theme to <html>
  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', theme)
    try {
      window.localStorage.setItem('thelbe-theme', theme)
    } catch {
      // ignore
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  return (
    <div className="app-shell">
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
      <main className="app-main">
        <Hero />
        <BigThree />
        <NumbersSection />
        <CalmSection />
        <SystemFlow />
        <ProcessSection />
        <TestimonialsSection />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  )
}

function SiteHeader({ theme, onToggleTheme }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#hero" className="brand">
          <div className="brand-mark">LBE</div>
          <div className="brand-text">
            <span className="brand-name">The LBE</span>
            <span className="brand-sub">Local Business Enablement</span>
          </div>
        </a>
        <nav className="nav-links">
          <a href="#big-three">Benefits</a>
          <a href="#numbers">Numbers</a>
          <a href="#system">System</a>
          <a href="#process">Process</a>
          <a href="#testimonials">Owners</a>
        </nav>
        <div className="header-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label="Toggle dark / light mode"
          >
            {theme === 'light' ? (
              <span className="theme-icon">
                {/* Moon */}
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="theme-svg"
                >
                  <path d="M21 12.79A9 9 0 0 1 11.21 3 7 7 0 1 0 21 12.79z" />
                </svg>
              </span>
            ) : (
              <span className="theme-icon">
                {/* Sun */}
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="theme-svg"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path
                    d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>
            )}
          </button>
          <a href="#contact" className="btn-primary header-cta">
            Book a System Call
          </a>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="hero" className="section hero-section">
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="eyebrow">LOCAL BUSINESS OPERATING SYSTEM</p>
          <h1 className="hero-title">Turn your shop into a system.</h1>
          <p className="hero-sub">
            More repeat customers. Stronger online presence. Fewer surprises.
          </p>
          <div className="hero-chips">
            <span className="chip chip-ghost">🧲 More customers coming back</span>
            <span className="chip chip-ghost">🌐 Stronger online presence</span>
            <span className="chip chip-ghost">
              📦 Efficient resource planning
            </span>
          </div>
          <div className="hero-cta-row">
            <a href="#contact" className="btn-primary">
              Book a System Call
            </a>
            <a href="#numbers" className="btn-ghost">
              See how it feels
            </a>
          </div>
          <p className="hero-footnote">
            We use the tools you already have – POS, booking, email and
            spreadsheets.
          </p>
        </div>
        <div className="hero-visual">
          <div className="hero-orbit">
            <div className="orbit-core">
              <span className="orbit-core-title">Your Control Room</span>
              <span className="orbit-core-sub">Today · This week · Next</span>
            </div>
            <div className="orbit-ring orbit-ring-one" />
            <div className="orbit-ring orbit-ring-two" />
            <div className="orbit-pill orbit-pill-one">
              <span className="pill-label">Repeat customers</span>
              <span className="pill-value">+18%</span>
            </div>
            <div className="orbit-pill orbit-pill-two">
              <span className="pill-label">Today&apos;s sales</span>
              <span className="pill-value">CA$ 4,260</span>
            </div>
            <div className="orbit-pill orbit-pill-three">
              <span className="pill-label">Tasks cleared</span>
              <span className="pill-value">7 / 8</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function BigThree() {
  return (
    <section id="big-three" className="section big-three-section">
      <div className="container">
        <h2 className="section-title center">
          Three wins owners feel right away.
        </h2>
        <p className="section-sub center">
          Less reading, more seeing. This is what changes when your tools become
          a system.
        </p>
        <div className="big-three-layout">
          <div className="big-three-row">
            <div className="benefit-block">
              <div className="benefit-icon">🧲</div>
              <div className="benefit-heading">More customers coming back</div>
              <div className="benefit-mini">
                A living customer list and automatic follow-ups.
              </div>
              <div className="benefit-bar-chart">
                <div className="bar-labels">
                  <span>New</span>
                  <span>Returning</span>
                </div>
                <div className="bar-row">
                  <div className="bar bar-new" />
                  <div className="bar bar-returning" />
                </div>
                <span className="benefit-tag">+18% repeat visits</span>
              </div>
            </div>

            <div className="benefit-block">
              <div className="benefit-icon">🌐</div>
              <div className="benefit-heading">Stronger online presence</div>
              <div className="benefit-mini">
                Google, reviews and offers that look consistent.
              </div>
              <div className="benefit-google-card">
                <div className="google-name-row">
                  <span className="google-name">Your Place · Calgary</span>
                  <span className="google-status">Open ⋅ Closes 9pm</span>
                </div>
                <div className="google-rating-row">
                  <span className="google-stars">★★★★☆</span>
                  <span className="google-rating">4.8</span>
                  <span className="google-count">132 reviews</span>
                </div>
                <div className="google-pill">+32 new reviews this month</div>
              </div>
            </div>
          </div>

          <div className="big-three-row big-three-row-bottom">
            <div className="benefit-block wide">
              <div className="benefit-icon">📦</div>
              <div className="benefit-heading">
                Efficient inventory & resource planning
              </div>
              <div className="benefit-mini">
                Stock, bookings and staff planned ahead instead of last-minute.
              </div>
              <div className="planning-board">
                <div className="planning-column">
                  <div className="planning-title">This week</div>
                  <div className="planning-item planning-item-ok">
                    Order coffee beans · Tue
                  </div>
                  <div className="planning-item planning-item-ok">
                    Confirm Friday bookings
                  </div>
                  <div className="planning-item planning-item-soon">
                    Staff schedule · next week
                  </div>
                </div>
                <div className="planning-column">
                  <div className="planning-title">Signals</div>
                  <div className="planning-badge planning-badge-green">
                    No low-stock alerts
                  </div>
                  <div className="planning-badge planning-badge-amber">
                    Sunday likely busy
                  </div>
                  <div className="planning-badge planning-badge-muted">
                    Supplier check in 3 days
                  </div>
                </div>
              </div>
              <div className="benefit-footnote">
                You see what&apos;s coming before it becomes a problem.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function NumbersSection() {
  return (
    <section id="numbers" className="section numbers-section">
      <div className="container numbers-inner">
        <div className="numbers-text">
          <p className="eyebrow">CLEAR PERFORMANCE</p>
          <h2 className="section-title">
            Know your numbers. Grow on purpose.
          </h2>
          <p className="section-sub">
            One daily view: sales, visits and what&apos;s working &mdash; so
            decisions aren&apos;t guesses.
          </p>
          <ul className="numbers-list">
            <li>Today vs last week at a glance.</li>
            <li>Which products actually drive revenue.</li>
            <li>When your best customers tend to visit.</li>
          </ul>
        </div>
        <div className="numbers-visual">
          <div className="numbers-dashboard">
            <div className="dash-header">
              <span>Today · Control Room</span>
              <span className="dash-date">Wed · 7:42 pm</span>
            </div>
            <div className="dash-main">
              <div className="dash-today">
                <span className="dash-label">Today&apos;s revenue</span>
                <span className="dash-value">CA$ 4,260</span>
                <span className="dash-delta">+19% vs last Wednesday</span>
              </div>
              <div className="dash-chart">
                <div className="dash-chart-bars">
                  <div className="dash-bar dash-bar-1" />
                  <div className="dash-bar dash-bar-2" />
                  <div className="dash-bar dash-bar-3" />
                  <div className="dash-bar dash-bar-4" />
                  <div className="dash-bar dash-bar-5" />
                  <div className="dash-bar dash-bar-6" />
                  <div className="dash-bar dash-bar-7" />
                </div>
                <div className="dash-chart-labels">
                  <span>M</span>
                  <span>T</span>
                  <span>W</span>
                  <span>T</span>
                  <span>F</span>
                  <span>S</span>
                  <span>S</span>
                </div>
              </div>
            </div>
            <div className="dash-bottom">
              <div className="dash-products">
                <div className="dash-products-title">Top drivers today</div>
                <div className="dash-product-row">
                  <span>Morning coffee combos</span>
                  <span className="dash-chip">↑ 24%</span>
                </div>
                <div className="dash-product-row">
                  <span>Afternoon pastry</span>
                  <span className="dash-chip">↑ 11%</span>
                </div>
                <div className="dash-product-row">
                  <span>Gift cards</span>
                  <span className="dash-chip dash-chip-muted">steady</span>
                </div>
              </div>
              <div className="dash-next">
                <div className="dash-next-label">Suggested focus</div>
                <div className="dash-next-main">
                  Extend morning offer by 1 hour.
                </div>
                <div className="dash-next-sub">Based on last 7 days.</div>
              </div>
            </div>
          </div>
          <div className="numbers-stat-row">
            <div className="numbers-stat">
              <span className="numbers-stat-value">2–4 hrs/week</span>
              <span className="numbers-stat-label">Owner reporting saved</span>
            </div>
            <div className="numbers-stat">
              <span className="numbers-stat-value">+10–25%</span>
              <span className="numbers-stat-label">Typical uplift in repeat visits</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function CalmSection() {
  return (
    <section id="calm" className="section calm-section">
      <div className="container calm-inner">
        <div className="calm-text">
          <p className="eyebrow">DAY-TO-DAY REALITY</p>
          <h2 className="section-title">Cut the chaos. Get evenings back.</h2>
          <p className="section-sub">
            We turn &quot;everything in your head&quot; into visible routines
            your team can run without you.
          </p>
        </div>
        <div className="calm-visual">
          <div className="calm-before-after">
            <div className="calm-column calm-before">
              <div className="calm-label">Before LBE</div>
              <div className="calm-item">
                <span className="calm-time">10:54 pm</span>
                <span className="calm-text-item">
                  Exporting POS reports into spreadsheets.
                </span>
              </div>
              <div className="calm-item">
                <span className="calm-time">Next morning</span>
                <span className="calm-text-item">
                  Staff asking &quot;What next?&quot;.
                </span>
              </div>
              <div className="calm-item">
                <span className="calm-time">Weekend</span>
                <span className="calm-text-item">
                  Realizing stock is low at the last minute.
                </span>
              </div>
            </div>
            <div className="calm-column calm-after">
              <div className="calm-label">After LBE</div>
              <div className="calm-item">
                <span className="calm-time">7:12 pm</span>
                <span className="calm-text-item">
                  Dashboard checked. Day signed off.
                </span>
              </div>
              <div className="calm-item">
                <span className="calm-time">Daily rhythm</span>
                <span className="calm-text-item">
                  Checklist runs the shift, not your inbox.
                </span>
              </div>
              <div className="calm-item">
                <span className="calm-time">Next week</span>
                <span className="calm-text-item">
                  Stock, bookings and staff planned on one board.
                </span>
              </div>
              <div className="calm-saved">
                <span className="calm-saved-pill">You get hours back.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SystemFlow() {
  return (
    <section id="system" className="section system-section">
      <div className="container">
        <p className="eyebrow center">HOW IT ALL CONNECTS</p>
        <h2 className="section-title center">
          We don&apos;t add another app. We connect what you already use.
        </h2>
        <p className="section-sub center system-sub">
          Tools → Data → Automations → Routines &mdash; designed as one logical
          operating system.
        </p>
        <div className="system-flow">
          <div className="system-node system-node-tools">
            <div className="system-node-title">Tools</div>
            <div className="system-node-row">
              <span className="system-pill">POS</span>
              <span className="system-pill">Booking</span>
              <span className="system-pill">Online orders</span>
              <span className="system-pill">Email</span>
            </div>
          </div>
          <div className="system-arrow">clean data</div>
          <div className="system-node system-node-data">
            <div className="system-node-title">Data</div>
            <div className="system-table">
              <div className="system-table-header">
                <span>Customer</span>
                <span>Visits</span>
                <span>Last seen</span>
                <span>Value</span>
              </div>
              <div className="system-table-row">
                <span>Sarah</span>
                <span>5</span>
                <span>3 days ago</span>
                <span>CA$ 128</span>
              </div>
              <div className="system-table-row">
                <span>Michael</span>
                <span>2</span>
                <span>1 week ago</span>
                <span>CA$ 74</span>
              </div>
              <div className="system-table-row">
                <span>Ayesha</span>
                <span>7</span>
                <span>Today</span>
                <span>CA$ 210</span>
              </div>
            </div>
          </div>
          <div className="system-arrow">smart automations</div>
          <div className="system-node system-node-auto">
            <div className="system-node-title">Automations</div>
            <div className="system-timeline">
              <div className="system-timeline-item">
                <span className="system-dot" />
                <div className="system-timeline-text">
                  <div>Visit #1</div>
                  <div className="system-timeline-sub">
                    Welcome & thank-you message
                  </div>
                </div>
              </div>
              <div className="system-timeline-item">
                <span className="system-dot" />
                <div className="system-timeline-text">
                  <div>After 3 visits</div>
                  <div className="system-timeline-sub">
                    Review + gentle offer
                  </div>
                </div>
              </div>
              <div className="system-timeline-item">
                <span className="system-dot" />
                <div className="system-timeline-text">
                  <div>30 days idle</div>
                  <div className="system-timeline-sub">
                    Win-back message with clear invite
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="system-arrow">calm rhythm</div>
          <div className="system-node system-node-routines">
            <div className="system-node-title">Routines</div>
            <div className="system-routines">
              <div className="routine-group">
                <div className="routine-label">Daily</div>
                <div className="routine-pill routine-pill-done">
                  Open & prep checklist
                </div>
                <div className="routine-pill routine-pill-done">
                  Review today&apos;s numbers
                </div>
              </div>
              <div className="routine-group">
                <div className="routine-label">Weekly</div>
                <div className="routine-pill">Stock & suppliers</div>
                <div className="routine-pill">Campaign tweak</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProcessSection() {
  return (
    <section id="process" className="section process-section">
      <div className="container">
        <p className="eyebrow center">HOW WE WORK</p>
        <h2 className="section-title center">
          From first call to running system.
        </h2>
        <p className="section-sub center">
          Most projects take 2–4 weeks. You stay focused on customers while we
          build in the background.
        </p>
        <div className="process-timeline">
          <div className="process-step">
            <div className="process-circle">1</div>
            <div className="process-body">
              <div className="process-title">Audit & map</div>
              <div className="process-text">
                We sit down, list every tool and surface the real bottlenecks.
              </div>
            </div>
          </div>
          <div className="process-step">
            <div className="process-circle">2</div>
            <div className="process-body">
              <div className="process-title">Design & build</div>
              <div className="process-text">
                We design your operating system, then connect data, dashboards
                and automations.
              </div>
            </div>
          </div>
          <div className="process-step">
            <div className="process-circle">3</div>
            <div className="process-body">
              <div className="process-title">Launch & train</div>
              <div className="process-text">
                We walk your team through it and stay close while it becomes a
                habit.
              </div>
            </div>
          </div>
        </div>
        <div className="process-cta-row">
          <a href="#contact" className="btn-primary">
            Map my operating system
          </a>
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  return (
    <section id="testimonials" className="section testimonials-section">
      <div className="container">
        <p className="eyebrow center">OWNERS LIKE YOU</p>
        <h2 className="section-title center">“I finally know what&apos;s going on.”</h2>
        <p className="section-sub center">
          Short, honest comments from the kind of businesses we&apos;re built
          for.
        </p>
        <div className="testimonials-row">
          <figure className="testimonial">
            <div className="testimonial-avatar">S</div>
            <blockquote>
              “Now I open one dashboard and know if today was a win. I don&apos;t
              chase three reports anymore.”
            </blockquote>
            <figcaption>Sarah · Café owner</figcaption>
          </figure>
          <figure className="testimonial">
            <div className="testimonial-avatar">M</div>
            <blockquote>
              “Our staff finally know what &apos;done&apos; looks like each day.
              I&apos;m not the bottleneck every morning.”
            </blockquote>
            <figcaption>Michael · Salon owner</figcaption>
          </figure>
          <figure className="testimonial">
            <div className="testimonial-avatar">A</div>
            <blockquote>
              “They worked with what we already had, not against it. The system
              feels like it&apos;s ours, not some app&apos;s.”
            </blockquote>
            <figcaption>Ayesha · Clinic director</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

function FinalCta() {
  return (
    <section id="contact" className="section final-cta-section">
      <div className="container final-cta-inner">
        <div className="final-cta-text">
          <p className="eyebrow">GET STARTED</p>
          <h2 className="section-title">Book your System Call.</h2>
          <p className="section-sub">
            We&apos;ll look at your current tools, map your operating system and
            show you what we&apos;d build &mdash; in plain language.
          </p>
        </div>
        <form
          className="final-cta-form"
          onSubmit={(e) => e.preventDefault()}
          aria-label="Book a System Call"
        >
          <div className="form-row">
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" type="text" placeholder="Jane Doe" />
          </div>
          <div className="form-row">
            <label htmlFor="business">Business name</label>
            <input
              id="business"
              name="business"
              type="text"
              placeholder="Neighbourhood Café"
            />
          </div>
          <div className="form-row form-row-inline">
            <div>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="phone">Phone number</label>
              <input
                id="phone"
                name="phone"
                type="text"
                placeholder="(403) 555-0123"
              />
            </div>
          </div>
          <div className="form-row">
            <label htmlFor="business-type">What kind of business?</label>
            <input
              id="business-type"
              name="business-type"
              type="text"
              placeholder="Café, salon, clinic, shop..."
            />
          </div>
          <div className="form-row">
            <label htmlFor="headache">Biggest headache right now</label>
            <textarea
              id="headache"
              name="headache"
              rows="4"
              placeholder="For example: no clear view of numbers, messy bookings, not enough reviews..."
            />
          </div>
          <button type="submit" className="btn-primary btn-full">
            Book my System Call
          </button>
          <div className="form-footnote">
            <span>Prefer to call? (403) 555-0123</span>
            <span>Typical response: within 1 business day.</span>
          </div>
        </form>
      </div>
    </section>
  )
}

function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <div className="footer-brand">The LBE</div>
          <div className="footer-text">
            LBE Inc. · Local Business Enablement · Calgary, Alberta
          </div>
        </div>
        <div className="footer-right">
          <a href="#hero">Back to top</a>
          <a href="#contact">Contact</a>
          <a href="mailto:hello@thelbe.ca">hello@thelbe.ca</a>
        </div>
      </div>
      <div className="footer-bottom">
        © {year} LBE Inc. All rights reserved.
      </div>
    </footer>
  )
}

export default App
