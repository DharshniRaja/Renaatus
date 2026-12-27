import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import rateLimit from 'express-rate-limit'
import { appendFile, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { answerChat, validateChatMessages } from './api/chat-utils.js'

const app = express()
const port = Number(process.env.PORT || 3001)
const root = dirname(fileURLToPath(import.meta.url))

app.use(cors({ origin: true }))
app.use(express.json({ limit: '20kb' }))

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 40,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
})

const chatLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 50,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
})

app.post('/api/chat', chatLimiter, async (request, response) => {
  const messages = request.body?.messages
  const validationError = validateChatMessages(messages)
  if (validationError) return response.status(400).json({ error: validationError })

  const result = await answerChat(messages)
  return response.status(result.status).json(result.body)
})

app.post('/api/enquiry', apiLimiter, async (request, response) => {
  const { name, email, phone, project, type, message, consent } = request.body || {}
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || ''))
  if (
    typeof name !== 'string' ||
    name.trim().length < 2 ||
    !emailValid ||
    typeof message !== 'string' ||
    message.trim().length < 5 ||
    consent !== true
  ) {
    response.status(400).json({ error: 'Please complete the required fields and consent to being contacted.' })
    return
  }

  try {
    const dataDir = join(root, 'data')
    await mkdir(dataDir, { recursive: true })
    await appendFile(
      join(dataDir, 'enquiries.jsonl'),
      `${JSON.stringify({
        name: name.trim(),
        email: email.trim(),
        phone: String(phone || '').trim(),
        project: String(project || '').trim(),
        type: String(type || '').trim(),
        message: message.trim(),
        createdAt: new Date().toISOString(),
      })}\n`,
    )
    response.status(201).json({ success: true })
  } catch {
    response.status(500).json({ error: 'The enquiry could not be saved. Please call +91 95004 44222.' })
  }
})

app.use('/api', (_request, response) => {
  response.status(404).json({ error: 'API endpoint not found.' })
})

app.use('/Renaatus', express.static(join(root, 'dist')))
app.use(express.static(join(root, 'dist')))
app.get('*', (request, response) => {
  if (/\.[a-z0-9]+$/i.test(request.path)) {
    response.status(404).send('Resource not found')
    return
  }
  response.sendFile(join(root, 'dist', 'index.html'))
})

app.listen(port, () => {
  console.log(`Renaatus API running at http://localhost:${port}`)
})
