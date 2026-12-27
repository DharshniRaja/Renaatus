import { answerChat, validateChatMessages } from './chat-utils.js'

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', process.env.ALLOWED_ORIGIN || '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.status(204).end()
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' })

  const messages = req.body?.messages
  const validationError = validateChatMessages(messages)
  if (validationError) return res.status(400).json({ error: validationError })

  const result = await answerChat(messages)
  return res.status(result.status).json(result.body)
}
