import { useState, useEffect } from 'react'
import { api } from '../api/client'

export default function StepVerify({ eventId, onComplete, onBack }) {
  const [data, setData]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')

  useEffect(() => {
    api.post('/participants/verify', { eventId })
      .then(setData)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [eventId])

  if (loading) return <Spinner />
  if (error)   return <p style={{ color: 'var(--g-red)' }}>{error}</p>

  return (
    <div className="fade-up">
      <h2 style={{ fontSize: '1.8rem', marginBottom: '0.4rem', fontStyle: 'italic' }}>Verify participants</h2>
      <p style={{ color: 'var(--muted)', fontSize: '12px', marginBottom: '2rem' }}>
        Confirm the list looks correct before generating certificates.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '2rem' }}>
        <StatCard label="Total" value={data.total} color="var(--text)" />
        <StatCard label="Verified" value={data.verified} color="#34A853" />
        <StatCard label="Errors" value={data.notFound} color="#EA4335" />
      </div>

      <div style={{ border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden', marginBottom: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', padding: '10px 16px', background: 'var(--surface)', fontSize: '10px', color: 'var(--muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          <span>Name</span><span>Email</span><span>Status</span>
        </div>
        {data.participants.map((p, i) => (
          <div key={p._id} style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr auto',
            padding: '12px 16px', fontSize: '12px',
            borderTop: '1px solid var(--border)',
            background: i % 2 === 0 ? 'transparent' : '#ffffff04',
          }}>
            <span>{p.first_name} {p.last_name}</span>
            <span style={{ color: 'var(--muted)' }}>{p.email}</span>
            <span style={{
              fontSize: '10px', padding: '2px 8px', borderRadius: '99px',
              background: p.status === 'pending' ? '#FBBC0420' : '#34A85320',
              color: p.status === 'pending' ? '#FBBC04' : '#34A853',
            }}>{p.status}</span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={onBack} style={{ ...ghostBtn, flex: '0 0 auto' }}>← back</button>
        <button onClick={onComplete} style={{ background: '#FBBC04', border: 'none', borderRadius: '6px', padding: '13px 20px', color: '#000', fontFamily: 'DM Mono, monospace', fontSize: '13px', cursor: 'pointer', flex: 1, letterSpacing: '0.05em' }}>
          continue to generation →
        </button>
      </div>
    </div>
  )
}

function StatCard({ label, value, color }) {
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px', padding: '1.2rem', textAlign: 'center' }}>
      <div style={{ fontSize: '2rem', fontFamily: 'Fraunces, serif', fontWeight: 300, color }}>{value}</div>
      <div style={{ fontSize: '10px', color: 'var(--muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: '4px' }}>{label}</div>
    </div>
  )
}

function Spinner() {
  return <div style={{ color: 'var(--muted)', fontSize: '12px', padding: '2rem 0' }}>loading participants...</div>
}

const ghostBtn = { background: 'transparent', border: '1px solid var(--border)', borderRadius: '6px', padding: '13px 20px', color: 'var(--muted)', fontFamily: 'DM Mono, monospace', fontSize: '13px', cursor: 'pointer' }