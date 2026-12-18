import { useEffect, useState } from 'react'
import './App.css'
import Waitlist from './components/Waitlist.jsx'
import content from './content.js'

function VictoryMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32">
      <path d="M10 28c-2 0-3.7-1.4-4.2-3.3l-1.4-5.2a2 2 0 0 1 3.8-1l.7 2.1-.2-9.7a2 2 0 0 1 4-.1l.2 4.1 2.2-10a2 2 0 1 1 3.9.9l-1.8 8.4 2.7-6.4a2 2 0 0 1 3.7 1.5l-2.7 6.5 2.2-2a2 2 0 0 1 2.7 3l-6.4 6.8a6 6 0 0 1-4.4 1.9H10Z" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833" />
    </svg>
  )
}

function ThemeIcon({ isDark }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      {isDark ? (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </>
      ) : (
        <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" />
      )}
    </svg>
  )
}

function FeatureIcon({ name }) {
  if (name === 'clock') {
    return (
      <svg aria-hidden="true" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="11.5" />
        <path d="M16 9v7l4.5 2.5" />
      </svg>
    )
  }

  if (name === 'sun') {
    return (
      <svg aria-hidden="true" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="5" />
        <path d="M16 2.5v4M16 25.5v4M29.5 16h-4M6.5 16h-4m23.046-9.546-2.829 2.829M9.283 22.717l-2.829 2.829m19.092 0-2.829-2.829M9.283 9.283 6.454 6.454" />
      </svg>
    )
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" fill="none">
      <path d="M5 8.5h22v15H5z" />
      <path d="M11 8.5v15m10-15v15M14 13h4m-4 6h4" />
    </svg>
  )
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading${centered ? ' section-heading-centered' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function App() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light'
  }, [isDark])

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label={content.brand}>
          <span className="brand-mark" aria-hidden="true">
            <VictoryMark />
          </span>
          <span>{content.brand}</span>
        </a>
        <nav className="main-nav" aria-label={content.navigationLabel}>
          {content.navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-action" href="#waitlist">
          {content.hero.action}
          <ArrowIcon />
        </a>
        <button
          className="theme-toggle"
          type="button"
          aria-label={isDark ? content.theme.switchToLight : content.theme.switchToDark}
          aria-pressed={isDark}
          onClick={() => setIsDark((current) => !current)}
        >
          <ThemeIcon isDark={isDark} />
        </button>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <p className="eyebrow">{content.hero.eyebrow}</p>
            <h1>{content.hero.title}</h1>
            <p className="hero-description">{content.hero.description}</p>
            <a className="button button-primary" href="#waitlist">
              {content.hero.action}
              <ArrowIcon />
            </a>
            <p className="hero-note">{content.hero.note}</p>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="sun-disc" />
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="ticket-card">
              <div className="ticket-topline">
                <span>{content.hero.ticket.label}</span>
                <span className="ticket-star">{content.decorativeMark}</span>
              </div>
              <div className="ticket-illustration">
                <div className="stage-lights">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <div className="stage" />
                <div className="stage-floor" />
                <div className="crowd crowd-one" />
                <div className="crowd crowd-two" />
                <div className="crowd crowd-three" />
                <div className="crowd crowd-four" />
                <div className="crowd crowd-five" />
              </div>
              <p className="ticket-title">{content.hero.ticket.title}</p>
              <div className="ticket-bottom">
                <span>{content.hero.ticket.detail}</span>
                <span className="ticket-status">{content.hero.ticket.status}</span>
              </div>
            </div>
            <span className="floating-spark spark-one">{content.decorativeMark}</span>
            <span className="floating-spark spark-two">{content.decorativeMark}</span>
            <span className="floating-dot dot-one" />
            <span className="floating-dot dot-two" />
          </div>
        </section>

        <section className="content-section problem-section" id="problem">
          <SectionHeading
            eyebrow={content.problem.eyebrow}
            title={content.problem.title}
            description={content.problem.description}
            centered
          />
          <div className="feature-grid">
            {content.problem.cards.map((card) => (
              <article className="feature-card problem-card" key={card.number}>
                <div className="card-topline">
                  <span className="card-number">{card.number}</span>
                  <span className="feature-icon">
                    <FeatureIcon name={card.icon} />
                  </span>
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section about-section" id="about">
          <SectionHeading
            eyebrow={content.about.eyebrow}
            title={content.about.title}
            description={content.about.description}
            centered
          />
          <div className="feature-grid">
            {content.about.cards.map((card) => (
              <article className="feature-card about-card" key={card.number}>
                <span className="about-number">{card.number}</span>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <span className="card-arrow" aria-hidden="true">
                  <ArrowIcon />
                </span>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section faq-section" id="faq">
          <SectionHeading
            eyebrow={content.faq.eyebrow}
            title={content.faq.title}
            description={content.faq.description}
            centered
          />
          <div className="faq-list">
            {content.faq.items.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>
                  <span>{item.question}</span>
                  <span className="faq-toggle" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <Waitlist />

        <section className="final-section" id="last">
          <div className="final-pattern" aria-hidden="true">
            <span>{content.decorativeMark}</span>
            <span>{content.decorativeMark}</span>
            <span>{content.decorativeMark}</span>
          </div>
          <div className="final-copy">
            <p className="eyebrow">{content.final.eyebrow}</p>
            <h2>{content.final.title}</h2>
            <p>{content.final.description}</p>
            <a className="button button-light" href="#waitlist">
              {content.final.action}
              <ArrowIcon />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark" aria-hidden="true">
            <VictoryMark />
          </span>
          <span>{content.brand}</span>
        </a>
        <p>{content.footer.tagline}</p>
        <small>{content.footer.copyright}</small>
      </footer>
    </>
  )
}

export default App
