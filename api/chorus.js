export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'API key not configured. Check ANTHROPIC_API_KEY in Vercel environment variables.' });

  let body = req.body;

  // Vercel sometimes delivers body as string — parse if needed
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { return res.status(400).json({ error: 'Invalid JSON body' }); }
  }

  const { system, message, messages, multi } = body || {};

  // Build clean messages array
  let apiMessages;

  if (multi === true && Array.isArray(messages) && messages.length > 0) {
    apiMessages = messages
      .map(m => ({ role: String(m.role || ''), content: String(m.content || '').trim() }))
      .filter(m => m.content.length > 0 && (m.role === 'user' || m.role === 'assistant'));
  } else {
    const msgContent = message ? String(message).trim() : '';
    if (msgContent.length === 0) {
      return res.status(400).json({ error: 'Missing message content' });
    }
    apiMessages = [{ role: 'user', content: msgContent }];
  }

  if (!system || String(system).trim().length === 0) {
    return res.status(400).json({ error: 'Missing system prompt' });
  }

  if (apiMessages.length === 0) {
    return res.status(400).json({ error: 'No valid messages after filtering' });
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1200,
        system: String(system).trim(),
        messages: apiMessages
      })
    });

    const data = await response.json();

    if (!response.ok) {
      const errMsg = data?.error?.message || JSON.stringify(data?.error) || `Anthropic API error ${response.status}`;
      return res.status(response.status).json({ error: errMsg });
    }

    return res.status(200).json(data);

  } catch (err) {
    return res.status(500).json({ error: `Server error: ${err.message}` });
  }
}
