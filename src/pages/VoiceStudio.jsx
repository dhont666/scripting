import { useState, useEffect, useRef } from 'react'
import { Play, Pause, Square, Download, Volume2, Settings2 } from 'lucide-react'
import GlassCard from '../components/GlassCard'

export default function VoiceStudio() {
  const [text, setText] = useState('')
  const [voices, setVoices] = useState([])
  const [selectedVoice, setSelectedVoice] = useState(null)
  const [rate, setRate] = useState(1)
  const [pitch, setPitch] = useState(1)
  const [playing, setPlaying] = useState(false)
  const [waveform, setWaveform] = useState([])
  const utteranceRef = useRef(null)
  const animFrameRef = useRef(null)

  useEffect(() => {
    const loadVoices = () => {
      const v = speechSynthesis.getVoices()
      setVoices(v)
      if (v.length > 0 && !selectedVoice) {
        setSelectedVoice(v.find(voice => voice.lang.startsWith('en')) || v[0])
      }
    }
    loadVoices()
    speechSynthesis.onvoiceschanged = loadVoices
    return () => { speechSynthesis.onvoiceschanged = null }
  }, [])

  useEffect(() => {
    // Generate fake waveform bars for visual
    const bars = Array.from({ length: 60 }, () => Math.random() * 0.3 + 0.1)
    setWaveform(bars)
  }, [text])

  const speak = () => {
    if (!text.trim()) return
    speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    if (selectedVoice) utterance.voice = selectedVoice
    utterance.rate = rate
    utterance.pitch = pitch

    utterance.onstart = () => {
      setPlaying(true)
      animateWaveform()
    }
    utterance.onend = () => {
      setPlaying(false)
      cancelAnimationFrame(animFrameRef.current)
    }

    utteranceRef.current = utterance
    speechSynthesis.speak(utterance)
  }

  const animateWaveform = () => {
    setWaveform(prev => prev.map(() => Math.random() * 0.8 + 0.2))
    animFrameRef.current = requestAnimationFrame(() => {
      setTimeout(animateWaveform, 100)
    })
  }

  const stop = () => {
    speechSynthesis.cancel()
    setPlaying(false)
    cancelAnimationFrame(animFrameRef.current)
  }

  const pause = () => {
    if (speechSynthesis.paused) {
      speechSynthesis.resume()
    } else {
      speechSynthesis.pause()
    }
  }

  const exportAudio = () => {
    alert('Audio export requires a server-side TTS engine (e.g., Coqui TTS, Piper). The Web Speech API doesn\'t support audio file export. Coming soon!')
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Voice Studio</h2>
        <p className="text-surface-200/60 mt-1">Convert your content to speech with natural voices</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <GlassCard title="Text Input">
            <textarea
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="Paste or type your content here to convert to speech..."
              className="w-full h-48 bg-surface-700/30 border border-surface-700 rounded-lg p-4 text-sm text-white placeholder:text-surface-200/30 outline-none focus:border-brand-500/50 resize-none"
            />
            <div className="flex items-center justify-between mt-3">
              <span className="text-xs text-surface-200/40">{text.length} characters</span>
              <div className="flex gap-2">
                <button
                  onClick={stop}
                  disabled={!playing}
                  className="p-2.5 rounded-lg bg-surface-700/50 text-surface-200/60 hover:text-white disabled:opacity-30 transition-colors cursor-pointer"
                >
                  <Square size={16} />
                </button>
                <button
                  onClick={pause}
                  disabled={!playing}
                  className="p-2.5 rounded-lg bg-surface-700/50 text-surface-200/60 hover:text-white disabled:opacity-30 transition-colors cursor-pointer"
                >
                  <Pause size={16} />
                </button>
                <button
                  onClick={speak}
                  disabled={!text.trim()}
                  className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer"
                >
                  <Play size={16} /> {playing ? 'Restart' : 'Play'}
                </button>
              </div>
            </div>
          </GlassCard>

          <GlassCard title="Waveform Preview">
            <div className="flex items-end justify-center h-24 gap-0.5">
              {waveform.map((h, i) => (
                <div
                  key={i}
                  className={`w-1.5 rounded-full transition-all duration-100 ${playing ? 'bg-brand-400' : 'bg-surface-700'}`}
                  style={{ height: `${h * 100}%` }}
                />
              ))}
            </div>
            <div className="flex justify-center mt-4">
              <button
                onClick={exportAudio}
                className="flex items-center gap-2 text-xs text-surface-200/50 hover:text-surface-200 transition-colors cursor-pointer"
              >
                <Download size={14} /> Export Audio (Coming Soon)
              </button>
            </div>
          </GlassCard>
        </div>

        <div className="space-y-4">
          <GlassCard title={<span className="flex items-center gap-2"><Settings2 size={16} /> Voice Settings</span>}>
            <div className="space-y-5">
              <div>
                <label className="text-xs font-medium text-surface-200/70 uppercase tracking-wide">Voice</label>
                <select
                  value={selectedVoice?.name || ''}
                  onChange={e => setSelectedVoice(voices.find(v => v.name === e.target.value))}
                  className="w-full mt-2 bg-surface-700/50 border border-surface-700 rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-brand-500/50"
                >
                  {voices.map(v => (
                    <option key={v.name} value={v.name}>
                      {v.name} ({v.lang})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-medium text-surface-200/70 uppercase tracking-wide">Speed</label>
                  <span className="text-xs text-brand-400">{rate}x</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="2"
                  step="0.1"
                  value={rate}
                  onChange={e => setRate(parseFloat(e.target.value))}
                  className="w-full accent-brand-500"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-medium text-surface-200/70 uppercase tracking-wide">Pitch</label>
                  <span className="text-xs text-brand-400">{pitch}</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="2"
                  step="0.1"
                  value={pitch}
                  onChange={e => setPitch(parseFloat(e.target.value))}
                  className="w-full accent-brand-500"
                />
              </div>
            </div>
          </GlassCard>

          <GlassCard title="Quick Presets">
            <div className="space-y-2">
              {[
                { name: 'Natural', rate: 1, pitch: 1 },
                { name: 'Energetic', rate: 1.3, pitch: 1.2 },
                { name: 'Slow & Deep', rate: 0.8, pitch: 0.7 },
                { name: 'Fast Narrator', rate: 1.5, pitch: 1 },
                { name: 'Whisper', rate: 0.7, pitch: 0.5 },
              ].map(preset => (
                <button
                  key={preset.name}
                  onClick={() => { setRate(preset.rate); setPitch(preset.pitch) }}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg bg-surface-700/30 hover:bg-surface-700/50 border border-surface-700/50 text-sm text-surface-200/70 hover:text-white transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Volume2 size={14} /> {preset.name}
                  </span>
                  <span className="text-xs text-surface-200/40">{preset.rate}x / {preset.pitch}p</span>
                </button>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
