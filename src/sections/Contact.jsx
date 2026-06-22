import { useState } from 'react'
import SectionHeading from '../components/SectionHeading.jsx'
import { profile } from '../data/resume.js'

const SOCIALS = [
  { key: 'github', label: 'github.com/ItsDee19', href: profile.github },
  { key: 'linkedin', label: 'linkedin.com/in/deepak-sahu', href: profile.linkedin },
  { key: 'email', label: profile.email, href: `mailto:${profile.email}` },
  { key: 'phone', label: profile.phone, href: profile.phoneHref },
]

const isInternal = (key) => key === 'email' || key === 'phone'

/**
 * Contact - "POST /contact" form + socials.
 * The form needs no backend: submitting composes a pre-filled email to
 * Deepak in the visitor's own mail app (a serverless-friendly default -
 * swap the handler for a form service endpoint if one is added later).
 */
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const update = (field) => (e) => {
    const { value } = e.target
    setSent(false)
    setForm((current) => ({ ...current, [field]: value }))
  }

  const submit = (e) => {
    e.preventDefault()

    const name = form.name.trim()
    const email = form.email.trim()
    const message = form.message.trim()
    if (!name || !email || !message) return

    const subject = encodeURIComponent(`Portfolio contact - ${name}`)
    const body = encodeURIComponent(`${message}\n\n- ${name} (${email})`)
    window.location.assign(`mailto:${profile.email}?subject=${subject}&body=${body}`)
    setSent(true)
  }

  return (
    <section className="section section--clip contact" id="contact">
      <div
        className="ambient ambient--cyan"
        data-parallax="0.06"
        style={{ width: 520, height: 520, bottom: -240, left: -200 }}
        aria-hidden="true"
      />
      <div className="wrap">
        <SectionHeading
          route="contact"
          method="POST"
          title="Let's build something"
          lede="Open to interesting backend, full-stack and platform work. The inbox is monitored."
        />

        <div className="contact__grid">
          <div className="contact__aside" data-reveal>
            <p className="contact__pitch">
              Whether it's a role, a project or a question about something on this site - send it
              over. Based in {profile.location} (IST, UTC+5:30).
            </p>

            <ul className="contact__socials">
              {SOCIALS.map((social) => (
                <li key={social.key}>
                  <a
                    className="contact__social"
                    href={social.href}
                    target={isInternal(social.key) ? undefined : '_blank'}
                    rel={isInternal(social.key) ? undefined : 'noopener noreferrer'}
                    data-tilt
                  >
                    <span className="contact__social-key">{social.key}</span>
                    <span className="contact__social-val">{social.label}</span>
                    <span className="contact__social-arrow" aria-hidden="true">
                      &rarr;
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form className="contact__form" data-reveal style={{ '--d': '120ms' }} onSubmit={submit}>
            <div className="field">
              <label className="field__label" htmlFor="contact-name">
                name
              </label>
              <input
                id="contact-name"
                className="field__input"
                type="text"
                required
                autoComplete="name"
                placeholder="Ada Lovelace"
                value={form.name}
                onChange={update('name')}
              />
            </div>

            <div className="field">
              <label className="field__label" htmlFor="contact-email">
                email
              </label>
              <input
                id="contact-email"
                className="field__input"
                type="email"
                required
                autoComplete="email"
                placeholder="you@company.com"
                value={form.email}
                onChange={update('email')}
              />
            </div>

            <div className="field">
              <label className="field__label" htmlFor="contact-message">
                message
              </label>
              <textarea
                id="contact-message"
                className="field__input field__input--area"
                required
                rows={5}
                placeholder="Tell me about the role or the problem..."
                value={form.message}
                onChange={update('message')}
              />
            </div>

            <button className="btn btn--primary contact__send" type="submit">
              Send message <span aria-hidden="true">&nearr;</span>
            </button>

            <p className="contact__hint" role="status">
              {sent
                ? 'Draft opened in your email app - hit send there and it lands in my inbox.'
                : 'Submitting opens a pre-filled email in your mail app.'}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
