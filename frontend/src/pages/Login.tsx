import { ArrowRight, ChartLine, ListDashes, Notebook, PenNib } from '@phosphor-icons/react'
import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { login, setToken, signup } from '../lib/api'

const INFO_CARDS = [
  {
    kicker: 'Log the trade',
    body: 'Ticker, side, entry and exit — fifteen seconds, by hand or from a CSV.',
    meta: 'Trade log',
    icon: ListDashes,
    offset: 0,
  },
  {
    kicker: 'Write the note',
    body: "Why you took it, how it felt, what you'd do differently. That's the whole habit.",
    meta: 'Journal',
    icon: PenNib,
    offset: 36,
  },
  {
    kicker: 'Read it back',
    body: 'Your tags collect the patterns. The stats only confirm what the notes already said.',
    meta: 'Dashboard',
    icon: ChartLine,
    offset: 72,
  },
]

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const isSignup = location.pathname === '/signup'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const fillDemoCredentials = () => {
    setEmail('demo@example.com')
    setPassword('demo1234')
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const auth = isSignup ? await signup(email, password) : await login(email, password)
      setToken(auth.token)
      navigate('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="grid min-h-screen grid-cols-[1.1fr_1fr]">
      <div style={{ padding: '80px 72px', maxWidth: 640 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 56 }}>
          <Notebook weight="fill" size={22} color="var(--color-accent)" />
          <span style={{ fontSize: 17, fontWeight: 500 }}>Trading Journal</span>
        </div>

        <h1 style={{ maxWidth: '12em', textWrap: 'pretty', marginBottom: 14 }}>
          Write down why you took the trade.
        </h1>
        <p
          style={{
            fontSize: 16,
            maxWidth: '34em',
            color: 'color-mix(in srgb, var(--color-text) 62%, transparent)',
            marginBottom: 40,
          }}
        >
          The numbers come free. The part that makes you better is the note you write at the close — so
          that's what this app is built around.
        </p>

        {!isSignup && (
          <button
            type="button"
            onClick={fillDemoCredentials}
            className="card elev-sm"
            style={{
              display: 'block',
              width: '100%',
              maxWidth: 340,
              textAlign: 'left',
              marginBottom: 20,
              cursor: 'pointer',
              border: 'none',
              font: 'inherit',
              color: 'inherit',
            }}
          >
            <span className="card-kicker">Just want to look around?</span>
            <p className="card-body" style={{ fontSize: 13, opacity: 1, margin: '4px 0 0' }}>
              Click here to fill in a demo account — <strong>demo@example.com</strong> /{' '}
              <strong>demo1234</strong> — then hit Sign in.
            </p>
          </button>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 340 }}>
          <div className="field">
            <label>Email</label>
            <input
              className="input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>
          <div className="field">
            <label>Password</label>
            <input
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          {error && (
            <div style={{ fontSize: 13, color: 'var(--color-danger, #e5484d)' }}>{error}</div>
          )}
          <button className="btn btn-primary btn-block" type="submit" disabled={submitting}>
            <ArrowRight size={16} />
            {submitting ? 'Please wait…' : isSignup ? 'Create account' : 'Sign in'}
          </button>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: 13,
              color: 'color-mix(in srgb, var(--color-text) 55%, transparent)',
            }}
          >
            <span>
              {isSignup ? (
                <>
                  Already have an account? <Link to="/login">Sign in</Link>
                </>
              ) : (
                <>
                  New here? <Link to="/signup">Create an account</Link>
                </>
              )}
            </span>
            <a href="#" onClick={(e) => e.preventDefault()}>
              Forgot password
            </a>
          </div>
        </form>
      </div>

      <div
        style={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(160deg, var(--color-surface), var(--color-bg) 70%)',
        }}
      >
        <div style={{ width: 'min(420px, 80%)', display: 'flex', flexDirection: 'column', gap: 14 }}>
          {INFO_CARDS.map(({ kicker, body, meta, icon: Icon, offset }) => (
            <div key={kicker} className="card elev-sm" style={{ gap: 6, marginLeft: offset }}>
              <span className="card-kicker">{kicker}</span>
              <p className="card-body" style={{ fontSize: 14, opacity: 1 }}>
                {body}
              </p>
              <div className="card-meta">
                <Icon />
                {meta}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
