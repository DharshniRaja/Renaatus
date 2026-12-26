import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import rateLimit from 'express-rate-limit'
import { appendFile, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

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

app.use('/api', apiLimiter)

const faq = [
  {
    terms: ['about', 'renaatus', 'company', 'group'],
    answer:
      'Renaatus is a four-generation construction group from Erode. Its work spans EPC construction, public landmarks, roads and bridges, Renacon building materials and homes across India, Maldives and Mauritius.',
  },
  {
    terms: ['varam', 'configuration', 'bhk'],
    answer:
      'Renaatus Varam is a Vastu-compliant residential project in Kalapatti, Coimbatore, with 144 homes across two blocks. It offers 2 and 3 BHK homes from 1,139 to 1,407 sq ft. RERA: TN/11/BUILDING/0202/2025.',
  },
  {
    terms: ['amenity', 'amenities', 'clubhouse', 'gym'],
    answer:
      'Renaatus Varam includes a clubhouse, gym, yoga and meditation areas, rooftop gardens, sky lounge, games room, party area, barbecue counter, kids’ play area, coworking space and landscaped spaces.',
  },
  {
    terms: ['location', 'where', 'projects', 'country'],
    answer:
      'Renaatus projects are across India, Maldives and Mauritius. Key work includes Renaatus Varam in Coimbatore, public and infrastructure projects in Tamil Nadu, and residential and institutional projects in Maldives and Mauritius.',
  },
  {
    terms: ['renacon', 'aac', 'block', 'manufacturing'],
    answer:
      'Renacon is Renaatus’ building-materials house. It began AAC manufacturing in 2012 and operates plants in Arcot, Tirunelveli, Perundurai and Naidupeta. The Perundurai plant has a capacity of 1,500 m³/day.',
  },
  {
    terms: ['site visit', 'visit', 'schedule'],
    answer:
      'You can schedule a Renaatus Varam site visit through the enquiry form or call +91 95004 44222. The model house is in Kalapatti, Coimbatore.',
  },
  {
    terms: ['contact', 'phone', 'email', 'whatsapp'],
    answer:
      'You can call +91 95004 44222, email hello@renaatus.com, or use WhatsApp at https://wa.me/919500444222.',
  },
]

function faqAnswer(message) {
  const text = message.toLowerCase()
  const match = faq.find((item) => item.terms.some((term) => text.includes(term)))
  return (
    match?.answer ||
    'I can help with Renaatus, Renaatus Varam, Renacon, project locations and site visits. Please ask a specific question or use the enquiry form for a personal response.'
  )
}

function validMessage(value) {
  return typeof value === 'string' && value.trim().length >= 2 && value.trim().length <= 800
}

app.post('/api/chat', async (request, response) => {
  const messages = request.body?.messages
  if (
    !Array.isArray(messages) ||
    messages.length === 0 ||
    messages.length > 14 ||
    messages.some((item) =>
      !item ||
      !['user', 'assistant'].includes(item.role) ||
      typeof item.content !== 'string' ||
      item.content.trim().length < 1 ||
      item.content.length > 800
    )
  ) {
    response.status(400).json({ error: 'Please send a valid conversation with messages under 800 characters.' })
    return
  }

  const latestUserMessage = [...messages].reverse().find((item) => item.role === 'user')?.content
  if (!latestUserMessage) {
    response.status(400).json({ error: 'Please enter a question.' })
    return
  }

  if (!process.env.OPENAI_API_KEY) {
    response.json({ answer: faqAnswer(latestUserMessage), source: 'faq' })
    return
  }

  try {
    const llmResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
        temperature: 0.2,
        max_tokens: 550,
        messages: [
          {
            role: 'system',
            content:
              'You are the official Renaatus virtual assistant. Known information: Renaatus works in EPC construction, infrastructure, building materials and residential development across India, Maldives and Mauritius. Renaatus Varam is in Kalapatti, Coimbatore, with 144 Vastu-compliant 2 and 3 BHK homes; RERA TN/11/BUILDING/0202/2025. Renacon makes AAC blocks and lists plants at Arcot, Tirunelveli, Perundurai and Naidupeta. Never invent prices, availability, specifications, project progress or claims. If a detail is unavailable, say so and direct the visitor to hello@renaatus.com or +91 95004 44222. Keep answers concise and useful.',
          },
          ...messages.map(({ role, content }) => ({ role, content: content.trim() })),
        ],
      }),
    })

    const data = await llmResponse.json().catch(() => ({}))
    if (!llmResponse.ok) {
      const message = data?.error?.message || 'The AI service is temporarily unavailable.'
      response.status(llmResponse.status === 429 ? 429 : 502).json({ error: message })
      return
    }

    response.json({
      answer:
        data?.choices?.[0]?.message?.content ||
        'I could not answer that just now. Please use the enquiry form for a personal response.',
      source: 'openai',
    })
  } catch {
    response.status(502).json({ error: 'Unable to connect to the AI service. Please try again in a moment.' })
  }
})

app.post('/api/enquiry', async (request, response) => {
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
