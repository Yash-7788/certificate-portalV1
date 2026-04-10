import { useState, useEffect, useRef } from 'react'
import { api } from '../api/client'

export default function StepGenerate({ eventId, eventName, count, onComplete, onBack }) {
  const [generating, setGenerating] = useState(false)
  const [done, setDone]             = useState(false)
  const [progress, setProgress]     = useState(0)
  const [error, setError]           = useState('')

  const startGeneration = async () => {
    setGenerating(true)
    setError('')
    const interval = setInterval(() => {
      setProgress(p => Math.min(p + Math.random() * 8, 90))
    }, 400)
    try {
      await api.post('/certificates/generate', {
        eventId,
        options: { fontSize: 72, fontColor: '#FFFFFF', fontFamily: 'serif' }
      })
      clearInterval(interval)
      setProgress(100)
      setTimeout(() => setDone(true), 600)
    } catch (err) {
      clearInterval(interval)
      setError(err.message)
      setGenerating(false)
    }
  }

  return (
    <div className="fade-up">
      <h2 style={{ fontSize: '1.8rem', marginBottom: '0.4rem', fontStyle: 'italic' }}>Generate certificates</h2>
      <p style={{ color: 'var(--muted)', fontSize: '12px', marginBottom: '2rem' }}>
        {count} certificates will be generated and stored in S3.
      </p>

      <div style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '2rem', marginBottom: '2rem', textAlign: 'center' }}>
        {!generating && !done && (
          <>
            <div style={{ fontSize: '3rem', fontFamily: 'Fraunces, serif', fontWeight: 300, color: '#EA4335', marginBottom: '0.5rem' }}>{count}</div>
            <p style={{ color: 'var(--muted)', fontSize: '12px', marginBottom: '1.5rem' }}>
              certificates ready to generate
            </p>
            <p style={{ fontSize: '11px', color: 'var(--border)', fontStyle: 'italic', marginBottom: '1.5rem' }}>
              Naming: cert_{eventName.replace(/\s+/g,'_')}_Firstname_Lastname.png
            </p>
          </>
        )}

        {generating && (
          <>
            <p style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '1rem' }}>
              {done ? 'complete' : 'generating...'}
            </p>
            <div style={{ background: 'var(--border)', borderRadius: '99px', height: '3px', overflow: 'hidden', marginBottom: '1rem' }}>
              <div style={{ height: '100%', width: `${progress}%`, background: '#EA4335', borderRadius: '99px', transition: 'width 0.4s ease' }} />
            </div>
            <p style={{ fontSize: '2rem', fontFamily: 'Fraunces, serif', fontWeight: 300, color: '#EA4335' }}>
              {Math.round(progress)}%
            </p>
          </>
        )}
      </div>

      {error && <p style={{ color: 'var(--g-red)', fontSize: '12px', marginBottom: '1rem' }}>{error}</p>}

      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={onBack} disabled={generating} style={{ ...ghostBtn, flex: '0 0 auto' }}>← back</button>
        {!done ? (
          <button onClick={startGeneration} disabled={generating} style={{ background: '#EA4335', border: 'none', borderRadius: '6px', padding: '13px 20px', color: '#fff', fontFamily: 'DM Mono, monospace', fontSize: '13px', cursor: generating ? 'not-allowed' : 'pointer', flex: 1, opacity: generating ? 0.6 : 1, letterSpacing: '0.05em' }}>
            {generating ? 'generating...' : 'start generation →'}
          </button>
        ) : (
          <button onClick={onComplete} style={{ background: '#34A853', border: 'none', borderRadius: '6px', padding: '13px 20px', color: '#fff', fontFamily: 'DM Mono, monospace', fontSize: '13px', cursor: 'pointer', flex: 1, letterSpacing: '0.05em' }}>
            view download links →
          </button>
        )}
      </div>
    </div>
  )
}

const ghostBtn = { background: 'transparent', border: '1px solid var(--border)', borderRadius: '6px', padding: '13px 20px', color: 'var(--muted)', fontFamily: 'DM Mono, monospace', fontSize: '13px', cursor: 'pointer' }