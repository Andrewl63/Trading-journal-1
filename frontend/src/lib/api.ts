import type { Side, Trade, TradeDraft } from './types'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api'

export function getToken() {
  return localStorage.getItem('token')
}

export function setToken(token: string) {
  localStorage.setItem('token', token)
}

export function clearToken() {
  localStorage.removeItem('token')
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken()
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  const body = await res.json().catch(() => null)

  if (!res.ok) {
    throw new Error(body?.error ?? `Request failed with status ${res.status}`)
  }

  return body as T
}

type AuthResponse = { token: string; user: { id: string; email: string } }

export function signup(email: string, password: string) {
  return request<AuthResponse>('/auth/signup', { method: 'POST', body: JSON.stringify({ email, password }) })
}

export function login(email: string, password: string) {
  return request<AuthResponse>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })
}

type ApiTrade = {
  id: string
  date: string
  time: string
  symbol: string
  contract: string
  side: Side
  qty: number
  entry: number
  exit: number
  pl: number
  r: number
  setup: string
  hold: number
  note: string
}

function fromApiTrade(t: ApiTrade): Trade {
  return {
    id: t.id,
    d: t.date,
    t: t.time,
    symbol: t.symbol,
    contract: t.contract,
    side: t.side,
    qty: t.qty,
    entry: t.entry,
    exit: t.exit,
    pl: t.pl,
    r: t.r,
    setup: t.setup,
    hold: t.hold,
    note: t.note,
  }
}

export async function fetchTrades(): Promise<Trade[]> {
  const trades = await request<ApiTrade[]>('/trades')
  return trades.map(fromApiTrade)
}

export async function createTrade(draft: TradeDraft): Promise<Trade> {
  const entry = parseFloat(draft.entry) || 0
  const exit = parseFloat(draft.exit) || 0
  const qty = parseFloat(draft.qty) || 0
  const pl = (draft.side === 'Long' ? exit - entry : entry - exit) * qty
  const now = new Date()

  const payload = {
    date: now.toISOString().slice(0, 10),
    time: '09:30',
    symbol: (draft.symbol || 'NEW').toUpperCase(),
    contract: '',
    side: draft.side,
    qty,
    entry,
    exit,
    pl,
    r: pl >= 0 ? 1.0 : -1.0,
    setup: draft.setup || 'Unlabelled',
    hold: 1,
    note: draft.note,
  }

  const created = await request<ApiTrade>('/trades', { method: 'POST', body: JSON.stringify(payload) })
  return fromApiTrade(created)
}

export async function updateTrade(id: string, draft: TradeDraft): Promise<Trade> {
  const entry = parseFloat(draft.entry) || 0
  const exit = parseFloat(draft.exit) || 0
  const qty = parseFloat(draft.qty) || 0
  const pl = (draft.side === 'Long' ? exit - entry : entry - exit) * qty

  const payload = {
    symbol: (draft.symbol || 'NEW').toUpperCase(),
    side: draft.side,
    qty,
    entry,
    exit,
    pl,
    r: pl >= 0 ? 1.0 : -1.0,
    setup: draft.setup || 'Unlabelled',
    note: draft.note,
  }

  const updated = await request<ApiTrade>(`/trades/${id}`, { method: 'PUT', body: JSON.stringify(payload) })
  return fromApiTrade(updated)
}

export async function deleteTrade(id: string): Promise<void> {
  await request<void>(`/trades/${id}`, { method: 'DELETE' })
}
