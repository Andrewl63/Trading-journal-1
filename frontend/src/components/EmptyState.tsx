import type { ReactNode } from 'react'

type Step = { number: string; title: string; description: string }

type EmptyStateProps = {
  icon: ReactNode
  heading: string
  body: string
  actions?: ReactNode
  steps?: Step[]
  compact?: boolean
}

export default function EmptyState({ icon, heading, body, actions, steps, compact }: EmptyStateProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: compact ? 12 : 16,
        padding: compact ? '36px 0 8px' : '64px 0 0',
        maxWidth: compact ? '38em' : '44em',
      }}
    >
      {icon}
      <h3 style={{ margin: 0 }}>{heading}</h3>
      <p style={{ margin: 0, fontSize: 15, color: 'color-mix(in srgb, var(--color-text) 62%, transparent)' }}>{body}</p>
      {actions && <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>{actions}</div>}
      {steps && steps.length > 0 && (
        <>
          <div className="hr" style={{ width: '100%', margin: '26px 0 0' }} />
          <div className="steps-grid" style={{ marginTop: 10 }}>
            {steps.map((step) => (
              <div key={step.number} style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <span style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-accent)' }}>
                  {step.number}
                </span>
                <span style={{ fontSize: 14, fontWeight: 500 }}>{step.title}</span>
                <span style={{ fontSize: 13, color: 'color-mix(in srgb, var(--color-text) 55%, transparent)' }}>
                  {step.description}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
