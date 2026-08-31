import { DownloadSimple, Plus } from '@phosphor-icons/react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAppData } from '../context/AppDataContext'
import { AppDataProvider } from '../context/AppDataProvider'
import LogTradeDialog from './LogTradeDialog'
import Sidebar from './Sidebar'

const STATIC_TITLES: Record<string, [string, string]> = {
  '/trades': ['Trade log', 'Filter, sort, and click a row to read the note'],
  '/journal': ['Journal', 'The part that compounds'],
  '/settings': ['Settings', 'Accounts, brokers and tags'],
}

function AppShellContent() {
  const location = useLocation()
  const navigate = useNavigate()
  const { trades, populated, openDialog } = useAppData()

  const isDashboard = location.pathname === '/dashboard'
  const [title, staticSub] = isDashboard
    ? ['Dashboard', '']
    : (STATIC_TITLES[location.pathname] ?? STATIC_TITLES['/trades'])
  const subtitle = isDashboard
    ? populated
      ? `${trades.length} trades logged · last 7 sessions`
      : 'No trades yet'
    : staticSub

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="app-main">
        <header style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ fontSize: 28, margin: '0 0 3px' }}>{title}</h2>
            <p style={{ margin: 0, fontSize: 13, color: 'color-mix(in srgb, var(--color-text) 55%, transparent)' }}>
              {subtitle}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-secondary" type="button">
              <DownloadSimple size={16} />
              Import CSV
            </button>
            <button className="btn btn-primary" type="button" onClick={openDialog}>
              <Plus size={16} />
              Log a trade
            </button>
          </div>
        </header>
        <Outlet />
      </main>
      <LogTradeDialog onSaved={() => navigate('/trades')} />
    </div>
  )
}

export default function AppShell() {
  return (
    <AppDataProvider>
      <AppShellContent />
    </AppDataProvider>
  )
}
