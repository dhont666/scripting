import { useState } from 'react'
import { Upload, Play, Video, User, Wand2, AlertCircle } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import { motion } from 'framer-motion'

const avatars = [
  { id: 1, name: 'Professional Male', emoji: '\uD83D\uDC68\u200D\uD83D\uDCBC', color: 'from-blue-500 to-cyan-500' },
  { id: 2, name: 'Professional Female', emoji: '\uD83D\uDC69\u200D\uD83D\uDCBC', color: 'from-pink-500 to-rose-500' },
  { id: 3, name: 'Casual Creator', emoji: '\uD83E\uDDD1\u200D\uD83C\uDFA8', color: 'from-purple-500 to-violet-500' },
  { id: 4, name: 'News Anchor', emoji: '\uD83D\uDCF0', color: 'from-amber-500 to-orange-500' },
  { id: 5, name: 'Cartoon Style', emoji: '\uD83C\uDFA8', color: 'from-emerald-500 to-teal-500' },
  { id: 6, name: 'Custom Upload', emoji: '\u2B06\uFE0F', color: 'from-gray-500 to-slate-500' },
]

export default function LipSync() {
  const [selectedAvatar, setSelectedAvatar] = useState(null)
  const [audioFile, setAudioFile] = useState(null)
  const [processing, setProcessing] = useState(false)
  const [progress, setProgress] = useState(0)

  const handleAudioUpload = (e) => {
    const file = e.target.files[0]
    if (file) setAudioFile(file)
  }

  const startProcessing = () => {
    if (!selectedAvatar || !audioFile) return
    setProcessing(true)
    setProgress(0)

    // Simulate processing
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setProcessing(false)
          return 100
        }
        return prev + 2
      })
    }, 100)
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Lip Sync Studio</h2>
        <p className="text-surface-200/60 mt-1">Create talking head videos synced to your audio</p>
      </div>

      <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-xl p-4 flex items-start gap-3">
        <AlertCircle size={18} className="text-amber-400 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm text-amber-400 font-medium">Lip Sync Engine</p>
          <p className="text-xs text-amber-400/70 mt-1">
            Full lip sync requires integration with Wav2Lip or SadTalker models. This panel provides the UI workflow -
            connect your preferred lip sync engine to enable video generation.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <GlassCard title="1. Choose Avatar">
            <div className="grid grid-cols-3 gap-3">
              {avatars.map(avatar => (
                <button
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar)}
                  className={`p-4 rounded-xl border text-center transition-all cursor-pointer
                    ${selectedAvatar?.id === avatar.id
                      ? 'border-brand-500/50 bg-brand-500/10 shadow-lg shadow-brand-500/10'
                      : 'border-surface-700/50 bg-surface-700/20 hover:bg-surface-700/40'
                    }`}
                >
                  <div className={`text-3xl mb-2`}>{avatar.emoji}</div>
                  <p className="text-xs text-surface-200/70">{avatar.name}</p>
                </button>
              ))}
            </div>
          </GlassCard>

          <GlassCard title="2. Upload Audio">
            <label className="flex flex-col items-center justify-center h-36 border-2 border-dashed border-surface-700 rounded-xl hover:border-brand-500/50 transition-colors cursor-pointer">
              <input
                type="file"
                accept="audio/*"
                onChange={handleAudioUpload}
                className="hidden"
              />
              {audioFile ? (
                <div className="text-center">
                  <Play size={24} className="text-brand-400 mx-auto mb-2" />
                  <p className="text-sm text-white font-medium">{audioFile.name}</p>
                  <p className="text-xs text-surface-200/50 mt-1">
                    {(audioFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              ) : (
                <div className="text-center">
                  <Upload size={24} className="text-surface-200/40 mx-auto mb-2" />
                  <p className="text-sm text-surface-200/60">Drop audio file or click to upload</p>
                  <p className="text-xs text-surface-200/30 mt-1">MP3, WAV, OGG supported</p>
                </div>
              )}
            </label>
          </GlassCard>

          <button
            onClick={startProcessing}
            disabled={!selectedAvatar || !audioFile || processing}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-brand-500 to-purple-600 hover:from-brand-600 hover:to-purple-700 disabled:opacity-40 disabled:cursor-not-allowed text-white py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer"
          >
            <Wand2 size={18} />
            {processing ? 'Processing...' : 'Generate Lip Sync Video'}
          </button>
        </div>

        <GlassCard title="Preview">
          <div className="flex flex-col items-center justify-center h-80">
            {processing ? (
              <div className="w-full max-w-xs space-y-4">
                <div className="relative w-32 h-32 mx-auto">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="w-full h-full rounded-full border-4 border-brand-500/20 border-t-brand-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-bold text-brand-400">{progress}%</span>
                  </div>
                </div>
                <div className="w-full bg-surface-700/50 rounded-full h-2">
                  <motion.div
                    className="h-full bg-gradient-to-r from-brand-500 to-purple-500 rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="text-center space-y-1">
                  <p className="text-sm text-white">
                    {progress < 30 ? 'Analyzing audio...' :
                     progress < 60 ? 'Generating facial keypoints...' :
                     progress < 90 ? 'Rendering lip sync...' :
                     'Finalizing video...'}
                  </p>
                  <p className="text-xs text-surface-200/40">This may take a few minutes</p>
                </div>
              </div>
            ) : progress === 100 ? (
              <div className="text-center space-y-4">
                <div className="w-48 h-48 bg-gradient-to-br from-brand-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center mx-auto border border-brand-500/20">
                  <Video size={48} className="text-brand-400" />
                </div>
                <p className="text-sm text-white font-medium">Video Ready!</p>
                <button className="flex items-center gap-2 mx-auto text-sm text-brand-400 hover:text-brand-300 cursor-pointer">
                  <Play size={16} /> Play Preview
                </button>
              </div>
            ) : (
              <div className="text-center text-surface-200/30">
                <User size={48} className="mx-auto mb-3" />
                <p className="text-sm">Select an avatar and upload audio</p>
                <p className="text-xs mt-1">to generate your lip sync video</p>
              </div>
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
