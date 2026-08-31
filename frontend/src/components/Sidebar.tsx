import { ChartLine, ListDashes, Notebook, SignOut, SlidersHorizontal } from '@phosphor-icons/react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAppData } from '../context/AppDataContext'
import { clearToken } from '../lib/api'

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: ChartLine },
  { to: '/trades', label: 'Trade log', icon: ListDashes },
  { to: '/journal', label: 'Journal', icon: Notebook },
  { to: '/settings', label: 'Settings', icon: SlidersHorizontal },
]

export default function Sidebar() {
  const navigate = useNavigate()
  const { populated, toggleSampleTrades } = useAppData()

  const handleSignOut = () => {
    clearToken()
    navigate('/login')
  }

  return (
    <aside className="app-sidebar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '0 8px' }}>
        <Notebook weight="fill" size={19} color="var(--color-accent)" />
        <span style={{ fontSize: 15, fontWeight: 500, whiteSpace: 'nowrap' }}>Trading Journal</span>
      </div>

      <nav className="app-nav">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className="app-nav-link">
            <Icon size={17} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="app-sidebar-sub">
        <div className="hr" style={{ margin: 0 }} />
        <div
          style={{
            fontSize: 11,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'color-mix(in srgb, var(--color-text) 45%, transparent)',
          }}
        >
          Data
        </div>
        <label className="radio" style={{ fontSize: 13 }}>
          <input type="checkbox" checked={populated} onChange={toggleSampleTrades} />
          <span className="dot" />
          Sample trades
        </label>
      </div>

      <div className="app-sidebar-foot">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault()
            handleSignOut()
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 13,
            color: 'color-mix(in srgb, var(--color-text) 55%, transparent)',
          }}
        >
          <SignOut size={16} />
          Sign out
        </a>
      </div>
    </aside>
  )
}
