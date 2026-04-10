import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import StepIndicator from '../components/StepIndicator.jsx'
import StepUpload    from '../components/StepUpload.jsx'
import StepVerify    from '../components/StepVerify.jsx'
import StepGenerate  from '../components/StepGenerate.jsx'
import StepDone      from '../components/StepDone.jsx'

export default function Dashboard() {
  const [step, setStep]           = useState(1)
  const [eventId, setEventId]     = useState(null)
  const [eventName, setEventName] = useState('')
  const [count, setCount]         = useState(0)
  const { adminName, logout }     = useAuth()

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', padding: '2rem' }}>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        maxWidth: '720px',
        margin: '0 auto 3rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ display: 'flex', gap: '4px' }}>
            {['#4285F4','#EA4335','#FBBC04','#34A853'].map((c, i) => (
              <div key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: c }} />
            ))}
          </div>
          <span style={{ fontSize: '11px', color: 'var(--muted)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            Certificate Portal
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ fontSize: '11px', color: 'var(--muted)' }}>{adminName}</span>
          <button onClick={logout} style={{
            background: 'transparent',
            border: '1px solid var(--border)',
            borderRadius: '4px',
            padding: '5px 12px',
            color: 'var(--muted)',
            fontFamily: 'DM Mono, monospace',
            fontSize: '11px',
            cursor: 'pointer',
          }}>
            sign out
          </button>
        </div>
      </div>

      <div style={{ maxWidth: '720px', margin: '0 auto' }}>
        <StepIndicator current={step} />

        {step === 1 && (
          <StepUpload onComplete={({ eventId, eventName, count }) => {
            setEventId(eventId)
            setEventName(eventName)
            setCount(count)
            setStep(2)
          }} />
        )}
        {step === 2 && (
          <StepVerify
            eventId={eventId}
            onComplete={() => setStep(3)}
            onBack={() => setStep(1)}
          />
        )}
        {step === 3 && (
          <StepGenerate
            eventId={eventId}
            eventName={eventName}
            count={count}
            onComplete={() => setStep(4)}
            onBack={() => setStep(2)}
          />
        )}
        {step === 4 && (
          <StepDone eventId={eventId} />
        )}
      </div>
    </div>
  )
}