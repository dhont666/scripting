import { LayoutDashboard, PenTool, Mic, Video, Clock, Sparkles } from 'lucide-react'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'content', label: 'Content Studio', icon: PenTool },
  { id: 'voice', label: 'Voice Studio', icon: Mic },
  { id: 'lipsync', label: 'Lip Sync', icon: Video },
  { id: 'history', label: 'History', icon: Clock },
]

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="w-64 bg-surface-850 border-r border-surface-700 flex flex-col shrink-0">
      <div className="p-5 border-b border-surface-700">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center">
            <Sparkles size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-white leading-tight">Scripting</h1>
            <p className="text-xs text-surface-200/60">AI Social Studio</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {navItems.map(item => {
          const Icon = item.icon
          const active = activePage === item.id
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer
                ${active
                  ? 'bg-brand-500/15 text-brand-400 shadow-sm shadow-brand-500/10'
                  : 'text-surface-200/70 hover:bg-surface-700/50 hover:text-surface-200'
                }`}
            >
              <Icon size={18} />
              {item.label}
            </button>
          )
        })}
      </nav>

      <div className="p-4 border-t border-surface-700">
        <div className="bg-gradient-to-r from-brand-600/20 to-purple-600/20 rounded-lg p-3 border border-brand-500/20">
          <p className="text-xs text-brand-400 font-medium">Powered by Ollama</p>
          <p className="text-xs text-surface-200/50 mt-1">Local AI - Your data stays private</p>
        </div>
      </div>
    </aside>
  )
}
