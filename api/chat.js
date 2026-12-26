const faq = [
  { terms: ['about', 'renaatus', 'company', 'group'], answer: 'Renaatus is a construction group with a history spanning four generations. Its work includes EPC construction, public infrastructure, Renacon building materials and residential developments across India, Maldives and Mauritius.' },
  { terms: ['varam', 'configuration', 'bhk'], answer: 'Renaatus Varam is a residential project in Kalapatti, Coimbatore, with 144 Vastu-compliant 2 and 3 BHK homes across two blocks. The listed super built-up area is 1,139–1,407 sq ft. RERA: TN/11/BUILDING/0202/2025.' },
  { terms: ['amenity', 'amenities', 'clubhouse', 'gym'], answer: 'Renaatus Varam lists a clubhouse, gym, rooftop gardens, sky lounge, indoor games room, kids’ play area, coworking space and landscaped garden among its amenities.' },
  { terms: ['renacon', 'aac', 'block', 'manufacturing'], answer: 'Renacon is Renaatus’ building-materials business. AAC manufacturing began in 2012. The listed plant locations are Arcot, Tirunelveli, Perundurai and Naidupeta. The Perundurai plant capacity is listed as 1,500 m³/day.' },
  { terms: ['site visit', 'visit', 'schedule'], answer: 'You can request a Renaatus Varam site visit through the enquiry form or call +91 95004 44222. The model house is in Kalapatti, Coimbatore.' },
  { terms: ['contact', 'phone', 'email', 'whatsapp'], answer: 'Call +91 95004 44222, email hello@renaatus.com, or message WhatsApp at https://wa.me/919500444222.' },
]
function fallbackAnswer(message) {
  const lower = message.toLowerCase()
  return faq.find((item) => item.terms.some((term) => lower.includes(term)))?.answer ||
    'I can help with Renaatus, Renaatus Varam, Renacon materials, project information and site visits. For details not listed here, contact hello@renaatus.com or +91 95004 44222.'
}
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', process.env.ALLOWED_ORIGIN || '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.status(204).end()
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' })

  const messages = req.body?.messages
  if (!Array.isArray(messages) || !messages.length || messages.length > 14 ||
      messages.some((item) => !item || !['user', 'assistant'].includes(item.role) ||
        typeof item.content !== 'string' || !item.content.trim() || item.content.length > 800)) {
    return res.status(400).json({ error: 'Please send a valid conversation. Each message must be under 800 characters.' })
  }
  const latest = [...messages].reverse().find((item) => item.role === 'user')?.content
  if (!latest) return res.status(400).json({ error: 'Please enter a question.' })
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: 'AI is not configured yet. Add OPENAI_API_KEY to the backend environment variables.' })

  try {
    const upstream = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
        temperature: 0.2,
        max_tokens: 550,
        messages: [
          { role: 'system', content: 'You are the official Renaatus website assistant. Answer clearly and warmly. Use only known facts: Renaatus works in EPC construction, infrastructure, building materials and residential development across India, Maldives and Mauritius. Renaatus Varam is in Kalapatti, Coimbatore and has 144 Vastu-compliant 2 and 3 BHK homes; RERA TN/11/BUILDING/0202/2025. Renacon makes AAC blocks and has plants listed at Arcot, Tirunelveli, Perundurai and Naidupeta. Never invent prices, availability, specifications, progress or claims. If information is unavailable, say so and direct the visitor to hello@renaatus.com or +91 95004 44222.' },
          ...messages.map(({ role, content }) => ({ role, content: content.trim() })),
        ],
      }),
    })
    const data = await upstream.json().catch(() => ({}))
    if (!upstream.ok) return res.status(upstream.status === 429 ? 429 : 502).json({ error: data?.error?.message || 'The AI service is temporarily unavailable.' })
    return res.status(200).json({ answer: data?.choices?.[0]?.message?.content || 'I could not answer that just now. Please try again.' })
  } catch {
    return res.status(502).json({ error: 'Unable to connect to the AI service. Please try again.' })
  }
}
