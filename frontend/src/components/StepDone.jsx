import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { api } from '../api/client.js'

var s = {
  page: { fontFamily: 'DM Mono, monospace' },
  headingRow: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.4rem' },
  heading: { fontSize: '1.8rem', fontStyle: 'italic', fontFamily: 'Fraunces, serif', fontWeight: 300 },
  badge: { fontSize: '10px', background: '#34A85320', color: '#34A853', padding: '3px 10px', borderRadius: '99px' },
  subtitle: { color: 'var(--muted)', fontSize: '12px', marginBottom: '2rem' },
  table: { border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden', marginBottom: '2rem' },
  thead: { display: 'grid', gridTemplateColumns: '1fr 1fr 100px 80px', gap: '12px', padding: '10px 16px', background: 'var(--surface)', fontSize: '10px', color: 'var(--muted)', textTransform: 'uppercase' },
  trowEven: { display: 'grid', gridTemplateColumns: '1fr 1fr 100px 80px', gap: '12px', padding: '12px 16px', fontSize: '12px', borderTop: '1px solid var(--border)', background: 'transparent', alignItems: 'center' },
  trowOdd: { display: 'grid', gridTemplateColumns: '1fr 1fr 100px 80px', gap: '12px', padding: '12px 16px', fontSize: '12px', borderTop: '1px solid var(--border)', background: '#ffffff04', alignItems: 'center' },
  muted: { color: 'var(--muted)', fontSize: '12px' },
  dlBtn: { background: 'transparent', border: '1px solid #4285F4', borderRadius: '4px', padding: '4px 10px', color: '#4285F4', fontFamily: 'DM Mono, monospace', fontSize: '11px', cursor: 'pointer' },
  sendDefault: { background: 'transparent', border: '1px solid var(--border)', borderRadius: '4px', padding: '4px 10px', color: 'var(--muted)', fontFamily: 'DM Mono, monospace', fontSize: '11px', cursor: 'pointer' },
  sendSent: { background: '#34A85320', border: '1px solid #34A853', borderRadius: '4px', padding: '4px 10px', color: '#34A853', fontFamily: 'DM Mono, monospace', fontSize: '11px', cursor: 'default' },
  sendLoading: { background: 'transparent', border: '1px solid var(--border)', borderRadius: '4px', padding: '4px 10px', color: 'var(--muted)', fontFamily: 'DM Mono, monospace', fontSize: '11px', cursor: 'not-allowed' },
  signout: { background: 'transparent', border: '1px solid var(--border)', borderRadius: '6px', padding: '10px 20px', color: 'var(--muted)', fontFamily: 'DM Mono, monospace', fontSize: '12px', cursor: 'pointer' },
  loading: { color: 'var(--muted)', fontSize: '12px', padding: '2rem 0' },
  error: { color: '#EA4335', fontSize: '12px', padding: '2rem 0' }
}

export default function StepDone({ eventId }) {
  var auth = useAuth()
  var logout = auth.logout

  var linksState = useState([])
  var links = linksState[0]
  var setLinks = linksState[1]

  var loadingState = useState(true)
  var loading = loadingState[0]
  var setLoading = loadingState[1]

  var errorState = useState('')
  var error = errorState[0]
  var setError = errorState[1]

  var sendingState = useState({})
  var sending = sendingState[0]
  var setSending = sendingState[1]

  var sentState = useState({})
  var sent = sentState[0]
  var setSent = sentState[1]

  useEffect(function() {
    api.get('/certificates/' + eventId + '/links')
      .then(function(data) { setLinks(data) })
      .catch(function(err) { setError(err.message) })
      .finally(function() { setLoading(false) })
  }, [eventId])

  function openDownload(url) {
    window.open(url, '_blank')
  }

  function handleSend(participant) {
    var email = participant.email
    var next1 = Object.assign({}, sending)
    next1[email] = true
    setSending(next1)
    api.post('/certificates/send-email', { eventId: eventId, email: email })
      .then(function() {
        var next2 = Object.assign({}, sent)
        next2[email] = true
        setSent(next2)
      })
      .catch(function(err) { alert(err.message) })
      .finally(function() {
        var next3 = Object.assign({}, sending)
        next3[email] = false
        setSending(next3)
      })
  }

  function getSendStyle(email) {
    if (sent[email]) return s.sendSent
    if (sending[email]) return s.sendLoading
    return s.sendDefault
  }

  function getSendLabel(email) {
    if (sent[email]) return 'sent'
    if (sending[email]) return '...'
    return 'send'
  }

  if (loading) {
    return (
      <div style={s.loading}>fetching download links...</div>
    )
  }

  if (error) {
    return (
      <div style={s.error}>{error}</div>
    )
  }

  return (
    <div className="fade-up" style={s.page}>

      <div style={s.headingRow}>
        <h2 style={s.heading}>Certificates ready</h2>
        <span style={s.badge}>{links.length} generated</span>
      </div>

      <p style={s.subtitle}>
        All certificates are stored. Download or email individually.
      </p>

      <div style={s.table}>

        <div style={s.thead}>
          <span>Name</span>
          <span>Email</span>
          <span>Download</span>
          <span>Email</span>
        </div>

        {links.map(function(p, i) {
          var rowStyle = i % 2 === 0 ? s.trowEven : s.trowOdd
          return (
            <div key={i} style={rowStyle}>
              <span>{p.name}</span>
              <span style={s.muted}>{p.email}</span>
              <button
                style={s.dlBtn}
                onClick={function() { openDownload(p.downloadUrl) }}
              >
                download
              </button>
              <button
                style={getSendStyle(p.email)}
                disabled={sent[p.email] || sending[p.email]}
                onClick={function() { handleSend(p) }}
              >
                {getSendLabel(p.email)}
              </button>
            </div>
          )
        })}

      </div>

      <button style={s.signout} onClick={logout}>
        sign out
      </button>

    </div>
  )
}