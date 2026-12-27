import { useState } from 'react'
import Magnetic from './Magnetic'
import { contactWhatsAppHref } from '../data/contact'

const initial = {
  name: '',
  email: '',
  phone: '',
  project: 'Renaatus Varam',
  type: 'Renaatus Varam',
  message: '',
  consent: false,
}

export default function EnquiryForm() {
  const [form, setForm] = useState(initial)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const update = (event) => {
    const { name, value, checked, type } = event.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  const submit = async (event) => {
    event.preventDefault()
    setStatus('loading')
    setError('')
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Unable to send enquiry.')
      setStatus('success')
      setForm(initial)
    } catch (requestError) {
      setStatus('error')
      setError(requestError.message)
    }
  }

  if (status === 'success') {
    return (
      <div role="status">
        <h3>Thank you for writing to Renaatus.</h3>
        <p>A member of the team will reply within one working day.</p>
        <button type="button" onClick={() => setStatus('idle')}>Send another enquiry</button>
      </div>
    )
  }

  return (
    <form className="enquiry-form" onSubmit={submit}>
      <div className="enquiry-form__grid">
        <label><span>Full Name *</span><input name="name" value={form.name} onChange={update} required minLength={2} autoComplete="name" /></label>
        <label><span>Email *</span><input name="email" value={form.email} onChange={update} required type="email" autoComplete="email" /></label>
        <label><span>Phone Number</span><input name="phone" value={form.phone} onChange={update} type="tel" autoComplete="tel" /></label>
        <label><span>Interested Project</span>
          <select name="project" value={form.project} onChange={update}>
            <option>Renaatus Varam</option>
            <option>Renaatus Irumathi</option>
            <option>Renaatus Jawahiru</option>
            <option>Renacon Materials</option>
            <option>Other</option>
          </select>
        </label>
        <label><span>Enquiry Type</span>
          <select name="type" value={form.type} onChange={update}>
            <option>Renaatus Varam</option>
            <option>A project</option>
            <option>Renacon</option>
            <option>Partnership</option>
            <option>Site visit</option>
          </select>
        </label>
        <label className="enquiry-form__message"><span>Message *</span><textarea name="message" value={form.message} onChange={update} required minLength={5} rows={6} /></label>
      </div>
      <label className="enquiry-form__consent"><input name="consent" type="checkbox" checked={form.consent} onChange={update} required /><span>I consent to Renaatus storing this enquiry to reply to me.</span></label>
      {status === 'error' && <p role="alert">{error}</p>}
      <div className="enquiry-form__actions">
        <Magnetic>
          <button className="button button--gold" type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Sending...' : 'Send Enquiry'}</button>
        </Magnetic>
        <a className="button button--outline" href={contactWhatsAppHref} target="_blank" rel="noreferrer">Message on WhatsApp</a>
      </div>
    </form>
  )
}
