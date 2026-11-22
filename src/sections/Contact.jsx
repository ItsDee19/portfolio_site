import { useState } from 'react'
import { profile } from '../data/resume.js'

export default function Contact() {
  const [composed, setComposed] = useState(false)
  const [errors, setErrors] = useState({})

  function compose(event) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    const issues = {}
    if (!fields.get('name').trim()) issues.name = 'Enter your name.'
    if (!form.elements.email.validity.valid) issues.email = 'Enter a valid email address.'
    if (!fields.get('message').trim()) issues.message = 'Write a message to include in your draft.'
    setErrors(issues)
    const first = Object.keys(issues)[0]
    if (first) {
      form.elements[first].focus()
      return
    }
    const subject = encodeURIComponent('Portfolio enquiry from ' + fields.get('name').trim())
    const body = encodeURIComponent(fields.get('message').trim() + '\n\n' + fields.get('name').trim() + ' (' + fields.get('email').trim() + ')')
    window.location.href = 'mailto:' + profile.email + '?subject=' + subject + '&body=' + body
    setComposed(true)
  }

  function fieldProps(name) {
    return {
      name,
      required: true,
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': errors[name] ? name + '-error' : undefined,
    }
  }

  function errorText(name) {
    return errors[name] && <span className="field-error" id={name + '-error'}>{errors[name]}</span>
  }

  return (
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <div>
          <p className="kicker"><span className="signal" aria-hidden="true" /> Contact</p>
          <h2>Get in touch<span className="period">.</span></h2>
          <p>{profile.availability}.</p>
          <a className="contact-email" href={'mailto:' + profile.email}>{profile.email} <span aria-hidden="true">↗</span></a>
          <div className="socials">
            <a href={profile.github}>GitHub ↗</a><a href={profile.linkedin}>LinkedIn ↗</a><a href={profile.phoneHref}>{profile.phone}</a>
          </div>
        </div>
        <form noValidate onSubmit={compose} onChange={event => {
          setComposed(false)
          const name = event.target.name
          if (errors[name]) setErrors(current => ({ ...current, [name]: undefined }))
        }}>
          <div className="sender">
            <label>Name<input {...fieldProps('name')} autoComplete="name" />{errorText('name')}</label>
            <label>Email<input {...fieldProps('email')} type="email" autoComplete="email" />{errorText('email')}</label>
          </div>
          <label>Message<textarea className="message-input resize-none" rows="3" {...fieldProps('message')} />{errorText('message')}</label>
          <button className="button" type="submit">Compose email <span aria-hidden="true">↗</span></button>
          <p className="form-hint" role="status">{composed ? 'Continue in your email app, or use the email address here.' : 'Opens a draft in your email app.'}</p>
        </form>
      </div>
    </section>
  )
}
