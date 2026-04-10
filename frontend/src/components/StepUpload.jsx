import { useState, useRef } from 'react'
import { api } from '../api/client'

export default function StepUpload({ onComplete }) {
  const [eventName, setEventName]     = useState('')
  const [csvFile, setCsvFile]         = useState(null)
  const [templateFile, setTemplate]   = useState(null)
  const [loading, setLoading]         = useState(false)
  const [error, setError]             = useState('')
  const csvRef  = useRef()
  const imgRef  = useRef()

  const handleSubmit = async () => {
    if (!eventName || !csvFile || !templateFile) {
      setError('All three fields are required.'); return
    }
    setError(''); setLoading(true)
    try {
      const form = new FormData()
      form.append('event_name', eventName)
      form.append('csv', csvFile)
      form.append('template', templateFile)
      const data = await api.postForm('/events/upload', form)
      onComplete({ eventId: data.eventId, eventName: data.eventName, count: data.participants })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fade-up">
      <h2 style={{ fontSize: '1.8rem', marginBottom: '0.4rem', fontStyle: 'italic' }}>Event details</h2>
      <p style={{ color: 'var(--muted)', fontSize: '12px', marginBottom: '2rem' }}>
        Upload your participant list and certificate template to get started.
      </p>

      <label style={labelStyle}>Event name</label>
      <input
        value={eventName}
        onChange={e => setEventName(e.target.value)}
        placeholder="e.g. Case Wars 2026"
        style={{ ...inputStyle, marginBottom: '1.5rem' }}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '1.5rem' }}>
        <DropZone
          label="Participants CSV"
          accept=".csv"
          file={csvFile}
          ref={csvRef}
          color="#4285F4"
          hint="first_name, last_name, email"
          onChange={setCsvFile}
        />
        <DropZone
          label="Certificate template"
          accept="image/png,image/jpeg"
          file={templateFile}
          ref={imgRef}
          color="#FBBC04"
          hint=".png or .jpg"
          onChange={setTemplate}
        />
      </div>

      {error && <p style={{ color: 'var(--g-red)', fontSize: '12px', marginBottom: '1rem' }}>{error}</p>}

      <button onClick={handleSubmit} disabled={loading} style={btnStyle('#4285F4')}>
        {loading ? 'uploading...' : 'continue to verification →'}
      </button>
    </div>
  )
}

function DropZone({ label, accept, file, color, hint, onChange }) {
  const ref = useRef()
  return (
    <div
      onClick={() => ref.current.click()}
      onDragOver={e => e.preventDefault()}
      onDrop={e => { e.preventDefault(); onChange(e.dataTransfer.files[0]) }}
      style={{
        border: `1.5px dashed ${file ? color : 'var(--border)'}`,
        borderRadius: '8px',
        padding: '1.5rem 1rem',
        textAlign: 'center',
        cursor: 'pointer',
        transition: 'border-color 0.2s',
        background: file ? `${color}08` : 'transparent',
      }}
    >
      <input ref={ref} type="file" accept={accept} style={{ display: 'none' }}
        onChange={e => onChange(e.target.files[0])} />
      <div style={{ fontSize: '20px', marginBottom: '8px', color: file ? color : 'var(--muted)' }}>
        {file ? '✓' : '+'}
      </div>
      <p style={{ fontSize: '11px', fontWeight: '500', color: file ? color : 'var(--text)', marginBottom: '4px' }}>
        {file ? file.name : label}
      </p>
      <p style={{ fontSize: '10px', color: 'var(--muted)' }}>{hint}</p>
    </div>
  )
}

const labelStyle = { fontSize: '11px', color: 'var(--muted)', letterSpacing: '0.1em', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }
const inputStyle = { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '6px', padding: '12px 14px', color: 'var(--text)', fontFamily: 'DM Mono, monospace', fontSize: '13px', outline: 'none', width: '100%' }
const btnStyle = (color) => ({ background: color, border: 'none', borderRadius: '6px', padding: '13px 20px', color: '#fff', fontFamily: 'DM Mono, monospace', fontSize: '13px', cursor: 'pointer', letterSpacing: '0.05em' })