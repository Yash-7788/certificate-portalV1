const STEPS = ['Upload', 'Verify', 'Generate', 'Done']
const COLORS = ['#4285F4', '#FBBC04', '#EA4335', '#34A853']

export default function StepIndicator({ current }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 0, marginBottom: '3rem' }}>
      {STEPS.map((label, i) => {
        const idx   = i + 1
        const done  = idx < current
        const active = idx === current
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
              <div style={{
                width: 32, height: 32,
                borderRadius: '50%',
                border: `1.5px solid ${active || done ? COLORS[i] : 'var(--border)'}`,
                background: done ? COLORS[i] : active ? 'transparent' : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '11px',
                color: done ? '#000' : active ? COLORS[i] : 'var(--muted)',
                fontWeight: done ? '500' : '400',
                transition: 'all 0.3s',
              }}>
                {done ? '✓' : idx}
              </div>
              <span style={{
                fontSize: '10px',
                color: active ? COLORS[i] : done ? 'var(--muted)' : 'var(--border)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                transition: 'color 0.3s',
              }}>
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div style={{
                width: 64, height: 1,
                background: idx < current ? COLORS[i] : 'var(--border)',
                margin: '0 8px', marginBottom: '24px',
                transition: 'background 0.3s',
              }} />
            )}
          </div>
        )
      })}
    </div>
  )
}