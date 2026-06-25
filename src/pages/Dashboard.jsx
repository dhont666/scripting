import { FileText, Mic, Video, TrendingUp, Zap, ArrowRight } from 'lucide-react'
import StatCard from '../components/StatCard'
import GlassCard from '../components/GlassCard'

const trendingTopics = [
  { tag: '#AIContent', posts: '2.4M', growth: '+180%' },
  { tag: '#ViralHooks', posts: '1.8M', growth: '+95%' },
  { tag: '#ContentCreator', posts: '5.1M', growth: '+42%' },
  { tag: '#SocialMedia2026', posts: '890K', growth: '+210%' },
  { tag: '#ShortFormVideo', posts: '3.2M', growth: '+67%' },
]

const recentContent = [
  { title: '5 AI Tools You Need Right Now', platform: 'Instagram', status: 'Published', time: '2h ago' },
  { title: 'The Future of Content Creation', platform: 'TikTok', status: 'Draft', time: '4h ago' },
  { title: 'Why You Should Start a Newsletter', platform: 'Twitter/X', status: 'Scheduled', time: '6h ago' },
]

const statusColors = {
  Published: 'bg-emerald-500/20 text-emerald-400',
  Draft: 'bg-amber-500/20 text-amber-400',
  Scheduled: 'bg-brand-500/20 text-brand-400',
}

export default function Dashboard({ onNavigate }) {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Dashboard</h2>
          <p className="text-surface-200/60 mt-1">Your content creation command center</p>
        </div>
        <button
          onClick={() => onNavigate('content')}
          className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer"
        >
          <Zap size={16} /> New Content
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={FileText} label="Posts Generated" value="147" trend={23} color="brand" />
        <StatCard icon={Mic} label="Voice Overs" value="38" trend={12} color="success" />
        <StatCard icon={Video} label="Lip Syncs" value="24" trend={45} color="purple" />
        <StatCard icon={TrendingUp} label="Trending Used" value="89" trend={8} color="warning" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard title="Trending Now" className="lg:col-span-1">
          <div className="space-y-3">
            {trendingTopics.map((topic, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-surface-700/50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-white">{topic.tag}</p>
                  <p className="text-xs text-surface-200/50">{topic.posts} posts</p>
                </div>
                <span className="text-xs font-medium text-emerald-400">{topic.growth}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard
          title="Recent Content"
          className="lg:col-span-2"
          actions={
            <button
              onClick={() => onNavigate('history')}
              className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1 cursor-pointer"
            >
              View all <ArrowRight size={12} />
            </button>
          }
        >
          <div className="space-y-3">
            {recentContent.map((item, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-surface-700/50 last:border-0">
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">{item.title}</p>
                  <p className="text-xs text-surface-200/50 mt-1">{item.platform} - {item.time}</p>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[item.status]}`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: 'Content Studio', desc: 'Generate viral posts with AI', icon: FileText, page: 'content', gradient: 'from-brand-600 to-indigo-600' },
          { title: 'Voice Studio', desc: 'Text-to-speech & voice cloning', icon: Mic, page: 'voice', gradient: 'from-emerald-600 to-teal-600' },
          { title: 'Lip Sync', desc: 'Sync audio to video avatars', icon: Video, page: 'lipsync', gradient: 'from-purple-600 to-pink-600' },
        ].map((card, i) => (
          <button
            key={i}
            onClick={() => onNavigate(card.page)}
            className={`bg-gradient-to-br ${card.gradient} p-5 rounded-xl text-left group hover:scale-[1.02] transition-transform cursor-pointer border-0`}
          >
            <card.icon size={24} className="text-white/80 mb-3" />
            <h3 className="text-white font-semibold">{card.title}</h3>
            <p className="text-white/60 text-sm mt-1">{card.desc}</p>
            <div className="flex items-center gap-1 text-white/70 text-xs mt-3 group-hover:text-white transition-colors">
              Open <ArrowRight size={12} />
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
