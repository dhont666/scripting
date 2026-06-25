import { useState } from 'react'
import { Search, Filter, Copy, Trash2, Clock, FileText, Mic, Video } from 'lucide-react'
import GlassCard from '../components/GlassCard'

const mockHistory = [
  { id: 1, type: 'content', title: '5 AI Tools You Need Right Now', platform: 'Instagram', date: '2026-06-25', content: 'Stop scrolling and start creating...' },
  { id: 2, type: 'content', title: 'The Future of Content Creation', platform: 'TikTok', date: '2026-06-25', content: 'POV: You just discovered AI content...' },
  { id: 3, type: 'voice', title: 'Product Launch Voiceover', platform: 'YouTube', date: '2026-06-24', content: 'Introducing the next generation...' },
  { id: 4, type: 'content', title: 'Newsletter Growth Hacks', platform: 'Twitter/X', date: '2026-06-24', content: 'Thread: 10 ways to grow your newsletter...' },
  { id: 5, type: 'lipsync', title: 'Demo Presentation', platform: 'LinkedIn', date: '2026-06-23', content: 'AI-generated lip sync presentation...' },
  { id: 6, type: 'content', title: 'Motivational Monday Post', platform: 'Instagram', date: '2026-06-23', content: 'Your only limit is your mind...' },
  { id: 7, type: 'voice', title: 'Podcast Intro', platform: 'YouTube', date: '2026-06-22', content: 'Welcome to another episode...' },
  { id: 8, type: 'content', title: 'Tech Review Script', platform: 'YouTube', date: '2026-06-22', content: 'This device changed everything...' },
]

const typeIcons = { content: FileText, voice: Mic, lipsync: Video }
const typeColors = {
  content: 'bg-brand-500/15 text-brand-400',
  voice: 'bg-emerald-500/15 text-emerald-400',
  lipsync: 'bg-purple-500/15 text-purple-400',
}

export default function History() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  const filtered = mockHistory.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = filter === 'all' || item.type === filter
    return matchesSearch && matchesFilter
  })

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">History</h2>
        <p className="text-surface-200/60 mt-1">All your generated content in one place</p>
      </div>

      <GlassCard>
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex-1 min-w-[200px] relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-200/40" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search history..."
              className="w-full bg-surface-700/30 border border-surface-700 rounded-lg pl-9 pr-3 py-2.5 text-sm text-white placeholder:text-surface-200/30 outline-none focus:border-brand-500/50"
            />
          </div>

          <div className="flex gap-2">
            {[
              { key: 'all', label: 'All' },
              { key: 'content', label: 'Content' },
              { key: 'voice', label: 'Voice' },
              { key: 'lipsync', label: 'Lip Sync' },
            ].map(f => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer border
                  ${filter === f.key
                    ? 'bg-brand-500/20 text-brand-400 border-brand-500/30'
                    : 'bg-surface-700/30 text-surface-200/60 border-surface-700/50 hover:bg-surface-700/50'
                  }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </GlassCard>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-surface-200/30">
            <Clock size={40} className="mx-auto mb-3" />
            <p className="text-sm">No items found</p>
          </div>
        ) : (
          filtered.map(item => {
            const Icon = typeIcons[item.type]
            return (
              <GlassCard key={item.id}>
                <div className="flex items-start gap-4">
                  <div className={`p-2.5 rounded-lg ${typeColors[item.type]}`}>
                    <Icon size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-semibold text-white truncate">{item.title}</h4>
                      <span className="text-xs bg-surface-700/50 text-surface-200/50 px-2 py-0.5 rounded shrink-0">
                        {item.platform}
                      </span>
                    </div>
                    <p className="text-xs text-surface-200/50 truncate">{item.content}</p>
                    <p className="text-xs text-surface-200/30 mt-2">{item.date}</p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button className="p-2 rounded-lg hover:bg-surface-700/50 text-surface-200/40 hover:text-white transition-colors cursor-pointer">
                      <Copy size={14} />
                    </button>
                    <button className="p-2 rounded-lg hover:bg-red-500/10 text-surface-200/40 hover:text-red-400 transition-colors cursor-pointer">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </GlassCard>
            )
          })
        )}
      </div>
    </div>
  )
}
