type StatsCardProps = {
  label: string
  value: string
  note: string
  color?: string
}

export default function StatsCard({ label, value, note, color = 'var(--color-text)' }: StatsCardProps) {
  return (
    <div className="card elev-sm" style={{ gap: 4, padding: '14px 16px' }}>
      <span
        style={{
          fontSize: 11,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'color-mix(in srgb, var(--color-text) 50%, transparent)',
        }}
      >
        {label}
      </span>
      <span style={{ fontSize: 26, fontWeight: 500, lineHeight: 1.15, color }}>{value}</span>
      <span style={{ fontSize: 12, color: 'color-mix(in srgb, var(--color-text) 50%, transparent)' }}>{note}</span>
    </div>
  )
}
