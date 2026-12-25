import { useEffect, useRef, useState } from 'react'
import { Bot, MessageCircle, Send, X } from 'lucide-react'

const suggestions = [
  'Tell me about Renaatus',
  'Explore Renaatus Varam',
  'What amenities are available?',
  'How can I schedule a site visit?',
]

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Welcome to Renaatus. How can I help you explore the group today?' },
  ])
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const send = async (text = input) => {
    const message = text.trim()
    if (!message || loading) return
    setMessages((current) => [...current, { role: 'user', text: message }])
    setInput('')
    setLoading(true)
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Unable to answer right now.')
      setMessages((current) => [...current, { role: 'assistant', text: data.answer }])
    } catch (error) {
      setMessages((current) => [
        ...current,
        { role: 'assistant', text: error.message || 'Please call +91 95004 44222 for immediate help.' },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <aside className="chatbot" aria-label="Renaatus AI Assistant">
      {open && (
        <section className="chatbot__panel" aria-label="Renaatus AI Assistant chat">
          <header>
            <div>
              <h2><Bot /> Renaatus AI Assistant</h2>
              <p>Verified company guidance</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant"><X /></button>
          </header>
          <div className="chatbot__messages" aria-live="polite">
            {messages.map((message, index) => (
              <p key={`${message.role}-${index}`} data-role={message.role}>{message.text}</p>
            ))}
            {loading && <p data-role="assistant">Typing...</p>}
            <div ref={endRef} />
          </div>
          {messages.length === 1 && (
            <div className="chatbot__suggestions">
              {suggestions.map((suggestion) => (
                <button type="button" key={suggestion} onClick={() => send(suggestion)}>{suggestion}</button>
              ))}
            </div>
          )}
          <form onSubmit={(event) => { event.preventDefault(); send() }}>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask Renaatus..."
              aria-label="Your question"
              maxLength={800}
            />
            <button type="submit" aria-label="Send message" disabled={loading}><Send /></button>
          </form>
        </section>
      )}
      <button
        className="chatbot__toggle"
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close Renaatus AI Assistant' : 'Open Renaatus AI Assistant'}
        aria-expanded={open}
        data-cursor="AI"
      >
        {open ? <X /> : <MessageCircle />}
      </button>
    </aside>
  )
}
