import { useState } from 'react'
import Magnetic from './Magnetic'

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
      <label>Full Name *<input name="name" value={form.name} onChange={update} required minLength={2} autoComplete="name" /></label>
      <label>Email *<input name="email" value={form.email} onChange={update} required type="email" autoComplete="email" /></label>
      <label>Phone Number<input name="phone" value={form.phone} onChange={update} type="tel" autoComplete="tel" /></label>
      <label>Interested Project
        <select name="project" value={form.project} onChange={update}>
          <option>Renaatus Varam</option>
          <option>Renaatus Irumathi</option>
          <option>Renaatus Jawahiru</option>
          <option>Renacon Materials</option>
          <option>Other</option>
        </select>
      </label>
      <label>Enquiry Type
        <select name="type" value={form.type} onChange={update}>
          <option>Renaatus Varam</option>
          <option>A project</option>
          <option>Renacon</option>
          <option>Partnership</option>
          <option>Site visit</option>
        </select>
      </label>
      <label>Message *<textarea name="message" value={form.message} onChange={update} required minLength={5} rows={5} /></label>
      <label><input name="consent" type="checkbox" checked={form.consent} onChange={update} required />I consent to Renaatus storing this enquiry to reply to me.</label>
      {status === 'error' && <p role="alert">{error}</p>}
      <Magnetic>
        <button type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Sending...' : 'Send Enquiry'}</button>
      </Magnetic>
      <p>Prefer WhatsApp? <a href="https://wa.me/919500444222" target="_blank" rel="noreferrer">Message the Renaatus team</a>.</p>
    </form>
  )
}
