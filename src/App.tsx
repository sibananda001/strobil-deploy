import { type ChangeEvent, type FormEvent, useEffect, useState } from 'react'
import './App.css'
import {
  aiAccelerators,
  cases,
  credentials,
  differentiators,
  engagementModels,
  executiveSnapshot,
  industries,
  services,
  stockTickerItems,
  testimonials,
  timelineSteps,
  trustLogos,
} from './content'

type FormState = {
  name: string
  email: string
  company: string
  role: string
  project: string
  budget: string
  timeline: string
}

const initialFormState: FormState = {
  name: '',
  email: '',
  company: '',
  role: '',
  project: '',
  budget: 'Select budget',
  timeline: 'Select timeline',
}

declare global {
  interface Window {
    dataLayer: Array<Record<string, unknown>>
  }
}

function App() {
  const [formState, setFormState] = useState<FormState>(initialFormState)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (!window.dataLayer) {
      window.dataLayer = []
    }
    window.dataLayer.push({
      event: 'page_view',
      page: 'home',
    })
  }, [])

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    const nextErrors: Record<string, string> = {}
    if (!formState.name.trim()) {
      nextErrors.name = 'Please enter your name.'
    }
    if (!formState.email.trim()) {
      nextErrors.email = 'Please enter a business email.'
    }
    if (!formState.company.trim()) {
      nextErrors.company = 'Please enter your company name.'
    }
    if (!formState.project.trim()) {
      nextErrors.project = 'Share a quick overview of your project.'
    }
    if (formState.budget === 'Select budget') {
      nextErrors.budget = 'Select a budget range.'
    }
    if (formState.timeline === 'Select timeline') {
      nextErrors.timeline = 'Select a timeline.'
    }
    return nextErrors
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      setIsSubmitting(true)
      setSubmitted(false)
      setSubmitMessage('')
      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formState),
        })
        if (!response.ok) {
          throw new Error('Request failed')
        }
        window.dataLayer.push({
          event: 'lead_submit',
          payload: formState,
        })
        setSubmitted(true)
        setSubmitMessage('Thanks! We will be in touch within 24 hours.')
        setFormState(initialFormState)
      } catch (error) {
        setSubmitted(false)
        setSubmitMessage(
          'Something went wrong while sending your request. Please try again.'
        )
      } finally {
        setIsSubmitting(false)
      }
    }
  }

  return (
    <div className="page">
      <header className="nav">
        <div className="logo">
          <img className="logo-mark" src="/strobil-mark.svg" alt="Strobil" />
          strobil.io
        </div>
        <nav className="nav-links">
          <a href="#services">Services</a>
          <a href="#industries">Industries</a>
          <a href="#approach">Approach</a>
          <a href="#proof">Case Studies</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="nav-actions">
          <a className="btn ghost" href="#contact">
            Book a call
          </a>
          <a className="btn solid" href="#contact">
            Start a project
          </a>
        </div>
      </header>

      <main>
        <section className="ticker-section">
          <div className="ticker-head">
            <span>Live market pulse</span>
            <p>Real-time style stock feed for executive dashboards.</p>
          </div>
          <div className="ticker">
            <div className="ticker-track">
              {[...stockTickerItems, ...stockTickerItems].map((item, index) => (
                <div className="ticker-item" key={`${item.symbol}-${index}`}>
                  <span className="ticker-symbol">{item.symbol}</span>
                  <span className="ticker-price">{item.price}</span>
                  <span
                    className={`ticker-change ${
                      item.change.startsWith('-') ? 'down' : 'up'
                    }`}
                  >
                    {item.change}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">
              SaaS + IT consulting for fintech and regulated tech
            </p>
            <h1>Lead your market with governed generative AI platforms.</h1>
            <p className="lead">
              Strobil helps ambitious teams become pioneers in enterprise AI. We turn
              complex compliance into clear delivery so you can launch trusted products
              faster and prove value with confidence.
            </p>
            <div className="hero-actions">
              <a className="btn solid" href="#contact">
                Get a delivery plan
              </a>
              <a className="btn outline" href="#services">
                View capabilities
              </a>
            </div>
            <div className="hero-metrics">
              <div className="metric">
                <span className="metric-value">95%</span>
                <span className="metric-label">On-time delivery rate</span>
              </div>
              <div className="metric">
                <span className="metric-value">40%</span>
                <span className="metric-label">Faster compliance readiness</span>
              </div>
              <div className="metric">
                <span className="metric-value">24/7</span>
                <span className="metric-label">Ops & reliability coverage</span>
              </div>
            </div>
          </div>

          <div className="hero-panel">
            <div className="panel-top">
              <span>Executive snapshot</span>
              <p>What leaders see in the first 90 days.</p>
            </div>
            <div className="panel-list">
              {executiveSnapshot.map((item) => (
                <div key={item.title}>
                  <h4>{item.title}</h4>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
            <div className="panel-card">
              <h3>AI launch readiness</h3>
              <p>Audit-proof architecture, model governance, and go-live checklists.</p>
            </div>
            <div className="panel-card">
              <h3>Risk & compliance</h3>
              <p>PCI, SOC 2, ISO 27001, model risk, and vendor oversight.</p>
            </div>
            <div className="panel-card">
              <h3>Modern AI stack</h3>
              <p>Event-driven systems, RAG, real-time data, and resilient cloud platforms.</p>
            </div>
            <div className="panel-highlight">
              <p>Deliver AI outcomes in 6-12 week increments with clear ROI checkpoints.</p>
              <span>Roadmap + execution</span>
            </div>
          </div>
        </section>

        <section className="trust">
          <p>
            Trusted by product teams in financial services, insurance, payments, and
            regulated SaaS.
          </p>
          <div className="trust-logos">
            {trustLogos.map((logo) => (
              <span key={logo}>{logo}</span>
            ))}
          </div>
        </section>

        <section className="section credentials">
          <div className="section-head">
            <h2>Credibility that de-risks AI adoption</h2>
            <p>Certifications, controls, and governance frameworks built-in.</p>
          </div>
          <div className="pill-grid">
            {credentials.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </section>

        <section id="services" className="section">
          <div className="section-head">
            <h2>What we deliver</h2>
            <p>
              Everything a serious buyer needs to reach scale, reduce risk, and prove
              AI value.
            </p>
          </div>
          <div className="grid cards">
            {services.map((service) => (
              <article className="card" key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section split">
          <div className="section-head">
            <h2>Why clients choose Strobil</h2>
            <p>
              Clear governance, senior leadership, and AI outcomes that stakeholders can
              trust.
            </p>
            <div className="pill-grid">
              {aiAccelerators.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
          <div className="grid cards compact">
            {differentiators.map((item) => (
              <article className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="industries" className="section">
          <div className="section-head">
            <h2>Industries we know deeply</h2>
            <p>Focused expertise across niche technologies with regulatory complexity.</p>
          </div>
          <div className="pill-grid">
            {industries.map((industry) => (
              <span key={industry}>{industry}</span>
            ))}
          </div>
        </section>

        <section id="approach" className="section split">
          <div>
            <h2>How we engage</h2>
            <p>
              We embed senior teams that balance strategy, build, and governance from day
              one. Clients choose us for clarity, speed, and AI results that withstand
              audits.
            </p>
            <ul className="checklist">
              <li>Discovery sprint to define AI scope, outcomes, and regulatory impact</li>
              <li>Architecture blueprint with model governance and cost modeling</li>
              <li>Delivery pods that ship AI increments every 2-3 weeks</li>
              <li>Executive reporting on KPIs, model risk, and burn</li>
            </ul>
          </div>
          <div className="timeline">
            {timelineSteps.map((item) => (
              <div className="timeline-item" key={item.step}>
                <span>{item.step}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <h2>Engagement models</h2>
            <p>Flexible ways to start fast, prove impact, and scale responsibly.</p>
          </div>
          <div className="grid cards compact">
            {engagementModels.map((item) => (
              <article className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="proof" className="section">
          <div className="section-head">
            <h2>Proof that matters</h2>
            <p>Measured outcomes that investors, regulators, and boards respect.</p>
          </div>
          <div className="grid cases">
            {cases.map((item) => (
              <article className="case" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <span>{item.proof}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section testimonials">
          <div className="section-head">
            <h2>Client confidence</h2>
            <p>Leaders trust Strobil to move fast without compromising governance.</p>
          </div>
          <div className="grid quotes">
            {testimonials.map((item) => (
              <blockquote key={item.author}>
                “{item.quote}”
                <span>{item.author}</span>
              </blockquote>
            ))}
          </div>
        </section>

        <section id="contact" className="section cta">
          <div>
            <h2>Ready to build with confidence?</h2>
            <p>
              Tell us where you are in the AI journey. We will respond with a tailored
              delivery plan, timeline, and commercial model within 48 hours.
            </p>
            <div className="contact-highlights">
              <span>AI-first delivery</span>
              <span>Global engineering pods</span>
              <span>Model governance</span>
            </div>
          </div>
          <div className="cta-actions">
            <a className="btn solid" href="#contact">
              Schedule a consult
            </a>
            <a className="btn outline" href="#contact">
              Request proposal
            </a>
          </div>
        </section>

        <section className="section form-section">
          <div className="section-head">
            <h2>Start a project</h2>
            <p>Share a few details and we will respond within 1 business day.</p>
          </div>
          <form className="lead-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <label>
                Full name
                <input
                  type="text"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="Jane Park"
                />
                {errors.name ? <span className="error">{errors.name}</span> : null}
              </label>
              <label>
                Business email
                <input
                  type="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="jane@company.com"
                />
                {errors.email ? <span className="error">{errors.email}</span> : null}
              </label>
              <label>
                Company
                <input
                  type="text"
                  name="company"
                  value={formState.company}
                  onChange={handleChange}
                  placeholder="Strobil Labs"
                />
                {errors.company ? <span className="error">{errors.company}</span> : null}
              </label>
              <label>
                Role
                <input
                  type="text"
                  name="role"
                  value={formState.role}
                  onChange={handleChange}
                  placeholder="CTO, Head of Product"
                />
              </label>
              <label>
                Budget range
                <select name="budget" value={formState.budget} onChange={handleChange}>
                  <option>Select budget</option>
                  <option>$50k - $150k</option>
                  <option>$150k - $300k</option>
                  <option>$300k - $600k</option>
                  <option>$600k+</option>
                </select>
                {errors.budget ? <span className="error">{errors.budget}</span> : null}
              </label>
              <label>
                Timeline
                <select name="timeline" value={formState.timeline} onChange={handleChange}>
                  <option>Select timeline</option>
                  <option>Immediate (0-4 weeks)</option>
                  <option>Near term (1-3 months)</option>
                  <option>Mid term (3-6 months)</option>
                  <option>Exploratory</option>
                </select>
                {errors.timeline ? <span className="error">{errors.timeline}</span> : null}
              </label>
            </div>
            <label className="full-width">
              Project overview
              <textarea
                name="project"
                value={formState.project}
                onChange={handleChange}
                placeholder="What are you building and what outcomes matter most?"
                rows={4}
              />
              {errors.project ? <span className="error">{errors.project}</span> : null}
            </label>
            <div className="form-footer">
              <button className="btn solid" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send project brief'}
              </button>
              <p className="form-note">
                We treat all information as confidential. NDAs available upon request.
              </p>
            </div>
            {submitMessage ? (
              <div className={submitted ? 'form-success' : 'form-error'}>
                {submitMessage}
              </div>
            ) : null}
          </form>
        </section>
      </main>

      <footer className="footer">
        <div>
          <div className="logo">
            <img className="logo-mark" src="/strobil-mark.svg" alt="Strobil" />
            strobil.io
          </div>
          <p>SaaS + IT consulting for fintech and niche technologies.</p>
        </div>
        <div className="footer-cols">
          <div>
            <h4>Capabilities</h4>
            <a href="#services">Strategy</a>
            <a href="#services">Engineering</a>
            <a href="#services">Compliance</a>
            <a href="#services">Data</a>
          </div>
          <div>
            <h4>Industries</h4>
            <a href="#industries">Fintech</a>
            <a href="#industries">InsurTech</a>
            <a href="#industries">RegTech</a>
            <a href="#industries">Energy</a>
          </div>
          <div>
            <h4>Contact</h4>
            <span>hello@strobil.io</span>
            <span>New York, London, Singapore</span>
            <span>24/7 delivery coverage</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
