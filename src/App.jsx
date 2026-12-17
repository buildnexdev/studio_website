import { useEffect, useState } from 'react';
import { faqs, flow, modules, pains, plans, product, quotes } from './data/content';
import { registerStudio } from './lib/api';

function Logo() {
  return (
    <a href="#home" className="logo">
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="4" y="6" width="24" height="20" rx="2" stroke="#c4784a" strokeWidth="1.6" />
        <circle cx="16" cy="16" r="5" stroke="#e8c9a8" strokeWidth="1.4" />
      </svg>
      Framedesk
    </a>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [glow, setGlow] = useState({ x: -400, y: -400 });
  const [planId, setPlanId] = useState('starter');
  const [signup, setSignup] = useState({ sending: false, error: '', done: null });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    ['#product', 'Product'],
    ['#modules', 'Modules'],
    ['#plans', 'Plans'],
    ['#register', 'Book a free demo'],
  ];

  return (
    <div onMouseMove={(e) => setGlow({ x: e.clientX, y: e.clientY })}>
      <div className="grain" />
      <div className="cursor-glow" style={{ left: glow.x, top: glow.y }} />

      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <Logo />
        <ul className="nav-links">
          {links.map(([href, label]) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <a className="nav-cta" href="#register">
          Book a free demo for 15 days
        </a>
        <button className="menu-btn" type="button" aria-label="Menu" onClick={() => setOpen((v) => !v)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </header>

      <nav className={`mobile-panel ${open ? 'open' : ''}`}>
        {links.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>

      <section className="hero" id="home">
        <div className="hero-media">
          <img
            src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&w=2000&q=80"
            alt=""
          />
        </div>
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow reveal">For photo & event studios</p>
          <h1 className="reveal d2">
            Run the studio
            <br />
            from one <em>desk.</em>
          </h1>
          <p className="hero-lead reveal d3">
            {product.name} is the project your studio logs into — bookings, live QR galleries, staff, payments, prints, and
            the shoot-day upload. Every new company starts with <strong>15 days free</strong>. After the trial, pay the plan
            you choose.
          </p>
          <p className="hero-trial reveal d3">
            <strong>15-day trial</strong> — no charge to start. Then Starter ₹799, Professional ₹1,399, or Business ₹2,499 a month.
          </p>
          <div className="hero-actions reveal d4">
            <a className="btn btn-fill" href="#modules">
              See the modules
            </a>
            <a className="btn btn-ghost" href="#register">
              Book a free demo for 15 days
            </a>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} style={{ display: 'flex', gap: 48 }}>
              {['Bookings', 'Live QR', 'Galleries', 'Staff', 'Payments', 'Print shop', 'Client pages', 'Shoot upload'].map(
                (word) => (
                  <span key={word + i}>
                    {word} <span className="dot">✦</span>
                  </span>
                ),
              )}
            </div>
          ))}
        </div>
      </div>

      <section className="section" id="product">
        <div className="wrap">
          <div className="section-head">
            <h2>The office behind the camera.</h2>
            <p>Studios already shoot well. Framedesk is for everything around the shoot — the same work you already do, in one project.</p>
          </div>
          <div className="pains">
            {pains.map((item) => (
              <article className="pain" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="modules">
        <div className="wrap">
          <div className="section-head">
            <h2>Every option the studio project already has.</h2>
            <p>Turn on what the house needs. Leave the rest off until you grow.</p>
          </div>
          <div className="module-grid">
            {modules.map((item, i) => (
              <article className="module-card" key={item.id}>
                <span>0{i + 1}</span>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section desk-preview">
        <div className="wrap">
          <div className="section-head">
            <h2>What the team opens every morning.</h2>
            <p>Dashboard, jobs, galleries, money — one login per role.</p>
          </div>
          <div className="desk">
            <div className="desk-bar">
              <b>Framedesk</b>
              <em>Studio admin</em>
              <span>Today · events · payments</span>
            </div>
            <div className="desk-cards">
              <div>
                <small>Bookings</small>
                <strong>Enquiries & advances</strong>
              </div>
              <div>
                <small>Live today</small>
                <strong>Event QR & upload</strong>
              </div>
              <div>
                <small>Collections</small>
                <strong>Payments desk</strong>
              </div>
              <div>
                <small>Delivery</small>
                <strong>Prints & albums</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="flow">
        <div className="wrap">
          <div className="section-head">
            <h2>How a studio goes live.</h2>
            <p>From signup to the first guest scan.</p>
          </div>
          <div className="steps">
            {flow.map((step) => (
              <article className="step" key={step.n}>
                <em>{step.n}</em>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>From studios that run the same kind of day.</h2>
          </div>
          <div className="quotes">
            {quotes.map((item) => (
              <blockquote className="quote" key={item.name}>
                <p>“{item.quote}”</p>
                <cite>
                  {item.name} — {item.event}
                </cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Questions from studio owners.</h2>
          </div>
          <div className="faq">
            {faqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="plans">
        <div className="wrap">
          <div className="section-head">
            <h2>Choose a plan before you log in.</h2>
            <p>
              Every new company gets <strong>15 days free</strong>. After that you pay monthly. Storage is a total quota.
              Photo delivery resets each billing cycle. Nothing is unlimited.
            </p>
          </div>
          <p className="plan-support">
            Need help choosing a plan? Message us on WhatsApp or send an email — we will walk you through it.
            <span className="plan-support-links">
              <a
                className="support-chip"
                href="https://wa.me/919486075434?text=Hi%20Framedesk%2C%20I%20need%20help%20with%20plans"
                target="_blank"
                rel="noreferrer"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.78 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01zm-7.01 15.24h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.8-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.10-.23-.17-.48-.29z"
                  />
                </svg>
                9486075434
              </a>
              <a className="support-chip" href="mailto:buildnexdev@gmail.com">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5L4 8V6l8 5 8-5v2z"
                  />
                </svg>
                buildnexdev@gmail.com
              </a>
            </span>
          </p>
          <div className="plan-grid">
            {plans.map((plan) => (
              <button
                type="button"
                key={plan.id}
                className={`plan-card ${planId === plan.id ? 'is-on' : ''}`}
                onClick={() => setPlanId(plan.id)}
              >
                <small>After <strong>15-day trial</strong></small>
                <h3>{plan.name}</h3>
                <p className="plan-price">
                  ₹{plan.amountInr.toLocaleString('en-IN')}
                  <span className="plan-period"> / month</span>
                </p>
                <ul>
                  <li>{plan.storageGb} GB total storage</li>
                  <li>{plan.bandwidthGb} GB monthly photo delivery</li>
                  <li>Client galleries, viewing and downloads</li>
                  <li>{plan.prioritySupport ? 'Priority support' : 'Standard support'}</li>
                </ul>
                <span>{plan.blurb}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="register">
        <div className="wrap">
          <div className="contact-box">
            <div>
              <p className="eyebrow">Free 15-day demo</p>
              <h2>Book a free demo for 15 days.</h2>
              <p style={{ color: 'var(--dust)', marginTop: 16 }}>
                Tell us your studio details. You get <strong>15 days free</strong> on the plan you selected. After the demo, pay that amount to keep using Framedesk. Login is on the
                studio app:{' '}
                <a href={product.loginUrl} style={{ color: 'var(--copper-2)' }}>
                  studio.buildnexdev.in
                </a>
                .
              </p>
            </div>
            {signup.done ? (
              <div className="signup-done">
                <p>
                  <strong>{signup.done.companyName}</strong> is registered.{' '}
                  <strong>{signup.done.trialDays} days free</strong>, then{' '}
                  {signup.done.plan?.name} (₹{signup.done.plan?.amountInr}).
                </p>
                <a className="btn btn-fill" href={signup.done.loginUrl || product.loginUrl}>
                  Login to the studio app
                </a>
              </div>
            ) : (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const data = new FormData(e.currentTarget);
                  setSignup({ sending: true, error: '', done: null });
                  try {
                    const json = await registerStudio({
                      companyName: String(data.get('companyName') || ''),
                      ownerName: String(data.get('ownerName') || ''),
                      phone: String(data.get('phone') || '').replace(/\D/g, '').slice(-10),
                      email: String(data.get('email') || ''),
                      city: String(data.get('city') || ''),
                      planId,
                    });
                    setSignup({ sending: false, error: '', done: json.data });
                  } catch (err) {
                    setSignup({ sending: false, error: err.message || 'Could not register', done: null });
                  }
                }}
              >
                <input name="companyName" required placeholder="Company / studio name" />
                <input name="ownerName" required placeholder="Owner name" />
                <input name="phone" required inputMode="numeric" placeholder="10-digit phone" />
                <input name="email" type="email" required placeholder="Email" />
                <input name="city" placeholder="City" />
                <p className="plan-picked">
                  Selected plan: <strong>{plans.find((p) => p.id === planId)?.name}</strong> — <strong>15 days free</strong>, then ₹
                  {plans.find((p) => p.id === planId)?.amountInr.toLocaleString('en-IN')}
                </p>
                {signup.error ? <p className="form-error">{signup.error}</p> : null}
                <button className="btn btn-fill" type="submit" disabled={signup.sending}>
                  {signup.sending ? 'Sending…' : 'Book a free demo for 15 days'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <div className="wrap">
        <footer>
          <Logo />
          <p>© {new Date().getFullYear()} {product.name}. Software for photo & event studios.</p>
        </footer>
      </div>

      <a className="float-cta" href="#register">
        Book a free demo for 15 days
      </a>
    </div>
  );
}
