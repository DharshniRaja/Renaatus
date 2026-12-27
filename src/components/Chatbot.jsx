import { useEffect, useRef, useState } from 'react'
import {
  Bot,
  MessageCircle,
  RefreshCw,
  Send,
  Sparkles,
  X,
} from 'lucide-react'
import { contactPhoneDisplay } from '../data/contact'

const welcomeMessage = {
  role: 'assistant',
  text: 'Welcome to Renaatus. I can help you explore our projects, Renaatus Varam, Renacon materials and site visits. What would you like to know?',
}

const suggestions = [
  'Tell me about Renaatus',
  'Explore Renaatus Varam',
  'What amenities are available?',
  'How can I schedule a site visit?',
]

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState([welcomeMessage])
  const [notice, setNotice] = useState('')
  const endRef = useRef(null)
  const inputRef = useRef(null)
  const abortRef = useRef(null)
  const requestIdRef = useRef(0)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, loading])

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 180)
      return () => window.clearTimeout(timer)
    }
  }, [open])

  useEffect(() => () => abortRef.current?.abort(), [])

  const startNewChat = () => {
    requestIdRef.current += 1
    abortRef.current?.abort()
    abortRef.current = null
    setMessages([welcomeMessage])
    setInput('')
    setLoading(false)
    setNotice('New conversation started')
    window.setTimeout(() => setNotice(''), 2200)
    inputRef.current?.focus()
  }

  const send = async (value = input) => {
    const text = value.trim()
    if (!text || loading) return

    const nextMessages = [...messages, { role: 'user', text }]
    const requestId = ++requestIdRef.current
    const controller = new AbortController()
    abortRef.current = controller

    setMessages(nextMessages)
    setInput('')
    setLoading(true)
    setNotice('')

    try {
      const response = await fetch(`${API_BASE_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          messages: nextMessages
            .filter((item) => item.role === 'user' || item.role === 'assistant')
            .slice(-14)
            .map(({ role, text: content }) => ({ role, content })),
        }),
      })

      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.error || 'The assistant could not respond. Please try again.')
      if (requestId !== requestIdRef.current) return

      setMessages((current) => [...current, {
        role: 'assistant',
        text: data.answer || 'I could not prepare an answer just now. Please try again.',
      }])
    } catch (error) {
      if (error.name === 'AbortError' || requestId !== requestIdRef.current) return
      setMessages((current) => [...current, {
        role: 'assistant',
        text: error.message || `I could not connect just now. Please try again or call ${contactPhoneDisplay}.`,
      }])
    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false)
        abortRef.current = null
      }
    }
  }

  return (
    <aside className="chatbot" aria-label="Renaatus AI Assistant">
      {open && (
        <section className="chatbot__panel" aria-label="Renaatus AI Assistant chat">
          <header className="chatbot__header">
            <div className="chatbot__identity">
              <span className="chatbot__avatar"><Bot size={20} /></span>
              <div>
                <h2>Renaatus AI</h2>
                <p><span className="chatbot__online" /> AI assistant · Here to help</p>
              </div>
            </div>
            <div className="chatbot__tools">
              <button type="button" onClick={startNewChat} aria-label="Start a new conversation" title="Start a new conversation">
                <RefreshCw size={17} />
              </button>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant" title="Close">
                <X size={19} />
              </button>
            </div>
          </header>

          <div className="chatbot__messages" aria-live="polite" aria-relevant="additions">
            <div className="chatbot__welcome-label"><Sparkles size={13} /> RENAATUS ASSISTANT</div>
            {messages.map((message, index) => (
              <div className="chatbot__message-row" data-role={message.role} key={`${index}-${message.role}`}>
                {message.role === 'assistant' && <span className="chatbot__message-avatar"><Bot size={15} /></span>}
                <p data-role={message.role}>{message.text}</p>
              </div>
            ))}
            {loading && (
              <div className="chatbot__message-row" data-role="assistant">
                <span className="chatbot__message-avatar"><Bot size={15} /></span>
                <p className="chatbot__typing" aria-label="Assistant is typing"><i /><i /><i /></p>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {messages.length === 1 && !loading && (
            <div className="chatbot__suggestions">
              <span>QUICK QUESTIONS</span>
              {suggestions.map((suggestion) => (
                <button type="button" key={suggestion} onClick={() => send(suggestion)}>{suggestion}</button>
              ))}
            </div>
          )}

          {notice && <p className="chatbot__notice" role="status">{notice}</p>}

          <form className="chatbot__composer" onSubmit={(event) => { event.preventDefault(); send() }}>
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask us anything..."
              aria-label="Your question"
              maxLength={800}
              disabled={loading}
            />
            <button type="submit" aria-label="Send message" disabled={loading || !input.trim()}>
              <Send size={17} />
            </button>
          </form>
          <p className="chatbot__privacy">Please avoid sharing sensitive personal information.</p>
        </section>
      )}
      <button
        className="chatbot__toggle"
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Close Renaatus AI Assistant' : 'Open Renaatus AI Assistant'}
        aria-expanded={open}
        data-cursor="AI"
      >
        {open ? <X /> : <MessageCircle />}
      </button>
    </aside>
  )
}
