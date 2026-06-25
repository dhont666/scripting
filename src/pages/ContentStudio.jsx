import { useState, useEffect } from 'react'
import { Send, Copy, RefreshCw, Hash, Sparkles, Check, AlertCircle } from 'lucide-react'
import GlassCard from '../components/GlassCard'

const platforms = ['Instagram', 'TikTok', 'Twitter/X', 'LinkedIn', 'YouTube', 'Facebook']
const tones = ['Casual & Fun', 'Professional', 'Inspirational', 'Controversial', 'Educational', 'Humorous']
const contentTypes = ['Caption', 'Thread', 'Hook', 'Story Script', 'Video Script', 'Ad Copy']

export default function ContentStudio() {
  const [prompt, setPrompt] = useState('')
  const [platform, setPlatform] = useState('Instagram')
  const [tone, setTone] = useState('Casual & Fun')
  const [contentType, setContentType] = useState('Caption')
  const [includeHashtags, setIncludeHashtags] = useState(true)
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [models, setModels] = useState([])
  const [selectedModel, setSelectedModel] = useState('llama3.2')

  useEffect(() => {
    fetch('/api/models')
      .then(r => r.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setModels(data)
          setSelectedModel(data[0].name)
        }
      })
      .catch(() => {})
  }, [])

  const generate = async () => {
    if (!prompt.trim()) return
    setLoading(true)
    setError('')
    setResult('')

    const fullPrompt = `Write a ${contentType.toLowerCase()} for ${platform}. ${prompt}`

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: fullPrompt,
          model: selectedModel,
          platform,
          tone,
          hashtags: includeHashtags,
        })
      })
      const data = await res.json()
      if (data.error) {
        setError(data.error)
      } else {
        setResult(data.content)
      }
    } catch {
      setError('Failed to connect to server. Make sure the backend is running on port 3001.')
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Content Studio</h2>
        <p className="text-surface-200/60 mt-1">Generate viral social media content with AI</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <GlassCard title="Configuration">
            <div className="space-y-4">
              <div>
                <label className="text-xs font-medium text-surface-200/70 uppercase tracking-wide">Platform</label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {platforms.map(p => (
                    <button
                      key={p}
                      onClick={() => setPlatform(p)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer border
                        ${platform === p
                          ? 'bg-brand-500/20 text-brand-400 border-brand-500/30'
                          : 'bg-surface-700/30 text-surface-200/60 border-surface-700/50 hover:bg-surface-700/50'
                        }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-surface-200/70 uppercase tracking-wide">Content Type</label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {contentTypes.map(t => (
                    <button
                      key={t}
                      onClick={() => setContentType(t)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer border
                        ${contentType === t
                          ? 'bg-purple-500/20 text-purple-400 border-purple-500/30'
                          : 'bg-surface-700/30 text-surface-200/60 border-surface-700/50 hover:bg-surface-700/50'
                        }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-surface-200/70 uppercase tracking-wide">Tone</label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {tones.map(t => (
                    <button
                      key={t}
                      onClick={() => setTone(t)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer border
                        ${tone === t
                          ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                          : 'bg-surface-700/30 text-surface-200/60 border-surface-700/50 hover:bg-surface-700/50'
                        }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeHashtags}
                    onChange={e => setIncludeHashtags(e.target.checked)}
                    className="w-4 h-4 rounded accent-brand-500"
                  />
                  <span className="text-sm text-surface-200/70 flex items-center gap-1">
                    <Hash size={14} /> Include hashtags
                  </span>
                </label>

                {models.length > 0 && (
                  <select
                    value={selectedModel}
                    onChange={e => setSelectedModel(e.target.value)}
                    className="bg-surface-700/50 border border-surface-700 rounded-lg px-3 py-1.5 text-xs text-surface-200/70 outline-none"
                  >
                    {models.map(m => (
                      <option key={m.name} value={m.name}>{m.name}</option>
                    ))}
                  </select>
                )}
              </div>
            </div>
          </GlassCard>

          <GlassCard title="Prompt">
            <div className="space-y-3">
              <textarea
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                placeholder="Describe what you want to post about... e.g. 'A motivational post about consistency in fitness'"
                className="w-full h-32 bg-surface-700/30 border border-surface-700 rounded-lg p-3 text-sm text-white placeholder:text-surface-200/30 outline-none focus:border-brand-500/50 resize-none"
                onKeyDown={e => {
                  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) generate()
                }}
              />
              <div className="flex items-center justify-between">
                <p className="text-xs text-surface-200/40">Ctrl+Enter to generate</p>
                <button
                  onClick={generate}
                  disabled={loading || !prompt.trim()}
                  className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer"
                >
                  {loading ? (
                    <RefreshCw size={16} className="animate-spin" />
                  ) : (
                    <Sparkles size={16} />
                  )}
                  {loading ? 'Generating...' : 'Generate'}
                </button>
              </div>
            </div>
          </GlassCard>
        </div>

        <GlassCard
          title="Generated Content"
          actions={
            result && (
              <div className="flex gap-2">
                <button
                  onClick={generate}
                  className="flex items-center gap-1 text-xs text-surface-200/60 hover:text-white transition-colors cursor-pointer"
                >
                  <RefreshCw size={12} /> Regenerate
                </button>
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-1 text-xs text-brand-400 hover:text-brand-300 transition-colors cursor-pointer"
                >
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
            )
          }
        >
          {error ? (
            <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/20 rounded-lg p-4">
              <AlertCircle size={18} className="text-red-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-red-400 font-medium">Error</p>
                <p className="text-xs text-red-400/70 mt-1">{error}</p>
              </div>
            </div>
          ) : result ? (
            <div className="prose prose-invert max-w-none">
              <div className="bg-surface-700/30 rounded-lg p-4 border border-surface-700/50">
                <pre className="whitespace-pre-wrap text-sm text-surface-200 font-sans leading-relaxed m-0">{result}</pre>
              </div>
              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-surface-700/50">
                <span className="text-xs bg-brand-500/15 text-brand-400 px-2 py-1 rounded">{platform}</span>
                <span className="text-xs bg-purple-500/15 text-purple-400 px-2 py-1 rounded">{contentType}</span>
                <span className="text-xs bg-emerald-500/15 text-emerald-400 px-2 py-1 rounded">{tone}</span>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-surface-200/30">
              <Send size={40} className="mb-3" />
              <p className="text-sm">Your generated content will appear here</p>
              <p className="text-xs mt-1">Configure your settings and hit Generate</p>
            </div>
          )}
        </GlassCard>
      </div>
    </div>
  )
}
