import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

const OLLAMA_BASE = process.env.OLLAMA_URL || 'http://localhost:11434'

// Generate content with Ollama
app.post('/api/generate', async (req, res) => {
  const { prompt, model = 'llama3.2', platform, tone, hashtags } = req.body

  const systemPrompt = `You are a viral social media content creator. Write engaging, trending content for ${platform || 'Instagram'}.
Tone: ${tone || 'casual and engaging'}.
${hashtags ? 'Include relevant trending hashtags.' : 'Do not include hashtags.'}
Keep it concise and scroll-stopping. Use line breaks for readability.`

  try {
    const response = await fetch(`${OLLAMA_BASE}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        prompt: `${systemPrompt}\n\nUser request: ${prompt}`,
        stream: false
      })
    })

    if (!response.ok) {
      const text = await response.text()
      return res.status(response.status).json({ error: text })
    }

    const data = await response.json()
    res.json({ content: data.response, model: data.model })
  } catch (err) {
    res.status(500).json({ error: `Cannot connect to Ollama at ${OLLAMA_BASE}. Make sure Ollama is running.` })
  }
})

// List available models
app.get('/api/models', async (_req, res) => {
  try {
    const response = await fetch(`${OLLAMA_BASE}/api/tags`)
    if (!response.ok) throw new Error('Failed to fetch models')
    const data = await response.json()
    res.json(data.models || [])
  } catch {
    res.status(500).json({ error: 'Cannot connect to Ollama' })
  }
})

// TTS endpoint using Web Speech API (handled client-side, this is for future server-side TTS)
app.post('/api/tts', async (req, res) => {
  res.json({ message: 'TTS is handled client-side via Web Speech API' })
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Scripting API server running on http://localhost:${PORT}`)
})
