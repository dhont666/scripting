import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import ContentStudio from './pages/ContentStudio'
import VoiceStudio from './pages/VoiceStudio'
import LipSync from './pages/LipSync'
import History from './pages/History'
import './App.css'

const pages = {
  dashboard: Dashboard,
  content: ContentStudio,
  voice: VoiceStudio,
  lipsync: LipSync,
  history: History,
}

export default function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const Page = pages[activePage]

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <main className="flex-1 overflow-y-auto bg-surface-900 p-6">
        <Page onNavigate={setActivePage} />
      </main>
    </div>
  )
}
