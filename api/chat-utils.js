const systemPrompt =
  'You are the official Renaatus virtual assistant. Known information: Renaatus works in EPC construction, infrastructure, building materials and residential development across India, Maldives and Mauritius. Renaatus Varam is in Kalapatti, Coimbatore, with 144 Vastu-compliant 2 and 3 BHK homes; RERA TN/11/BUILDING/0202/2025. Renacon makes AAC blocks and lists plants at Arcot, Tirunelveli, Perundurai and Naidupeta. Never invent prices, availability, specifications, project progress or claims. If a detail is unavailable, say so and direct the visitor to hello@renaatus.com or +91 95004 44222. Keep answers concise and useful.'

export function validateChatMessages(messages) {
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
    return 'Please send a valid conversation with messages under 800 characters.'
  }

  if (!messages.some((item) => item.role === 'user')) {
    return 'Please enter a question.'
  }

  return null
}

export async function answerChat(messages, {
  apiKey = process.env.SARVAM_API_KEY,
  model = process.env.SARVAM_MODEL,
  fetcher = fetch,
} = {}) {
  if (!apiKey?.trim()) {
    return {
      status: 503,
      body: { error: 'AI replies are not configured yet. Add SARVAM_API_KEY to the server environment.' },
    }
  }

  let upstream
  try {
    upstream = await fetcher('https://api.sarvam.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'api-subscription-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: model || 'sarvam-105b-conversations',
        temperature: 0.2,
        max_tokens: 550,
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages.map(({ role, content }) => ({ role, content: content.trim() })),
        ],
      }),
    })
  } catch {
    return {
      status: 502,
      body: { error: 'Unable to connect to the AI service. Please try again in a moment.' },
    }
  }

  const data = await upstream.json().catch(() => ({}))
  if (!upstream.ok) {
    return {
      status: [400, 402, 403, 422, 429].includes(upstream.status)
        ? upstream.status
        : 502,
      body: { error: data?.error?.message || 'The AI service is temporarily unavailable.' },
    }
  }

  const answer = data?.choices?.[0]?.message?.content
  if (typeof answer !== 'string' || !answer.trim()) {
    return { status: 502, body: { error: 'Sarvam AI returned an empty response. Please try again.' } }
  }

  return { status: 200, body: { answer: answer.trim(), source: 'sarvam' } }
}
