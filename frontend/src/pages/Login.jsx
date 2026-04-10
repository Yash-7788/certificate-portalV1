import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { api } from '../api/client.js'

var GOOGLE_COLORS = ['#4285F4', '#EA4335', '#FBBC04', '#34A853']

var styles = {
  root: {
    minHeight: '100vh',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    background: 'var(--bg)'
  },
  left: {
    background: '#0d1117',
    borderRight: '1px solid var(--border)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: '3rem',
    position: 'relative',
    overflow: 'hidden'
  },
  right: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '3rem',
    background: 'var(--bg)'
  },
  formWrap: {
    width: '100%',
    maxWidth: '360px'
  },
  logoRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  dotsRow: {
    display: 'flex',
    gap: '6px'
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: '50%'
  },
  orgLabel: {
    fontSize: '12px',
    color: '#888',
    letterSpacing: '0.12em',
    textTransform: 'uppercase'
  },
  heroText: {
    fontFamily: 'Fraunces, serif',
    fontWeight: 300,
    fontSize: '3.2rem',
    lineHeight: 1.1,
    color: '#f0f0f0',
    fontStyle: 'italic'
  },
  heroSub: {
    fontSize: '13px',
    color: '#666',
    marginTop: '1rem',
    lineHeight: 1.7,
    maxWidth: '340px'
  },
  statsRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr',
    gap: '1rem',
    marginTop: '2.5rem'
  },
  statBox: {
    background: '#141414',
    border: '1px solid #2a2a2a',
    borderRadius: '8px',
    padding: '1rem'
  },
  statNum: {
    fontFamily: 'Fraunces, serif',
    fontWeight: 300,
    fontSize: '1.8rem',
    color: '#f0f0f0'
  },
  statLabel: {
    fontSize: '10px',
    color: '#555',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    marginTop: '2px'
  },
  featureList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginTop: '2rem'
  },
  featureItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px'
  },
  featureDot: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    marginTop: '5px',
    flexShrink: 0
  },
  featureText: {
    fontSize: '13px',
    color: '#666',
    lineHeight: 1.5
  },
  bgCircle1: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: '50%',
    background: '#4285F408',
    top: -80,
    right: -80,
    pointerEvents: 'none'
  },
  bgCircle2: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: '50%',
    background: '#EA433508',
    bottom: 60,
    left: -60,
    pointerEvents: 'none'
  },
  bgCircle3: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: '50%',
    background: '#34A85308',
    bottom: -40,
    right: 80,
    pointerEvents: 'none'
  },
  tabRow: {
    display: 'flex',
    gap: 0,
    marginBottom: '2rem',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    overflow: 'hidden'
  },
  tabActive: {
    flex: 1,
    padding: '10px',
    background: 'var(--surface)',
    border: 'none',
    color: '#f0f0f0',
    fontFamily: 'DM Mono, monospace',
    fontSize: '12px',
    cursor: 'pointer',
    letterSpacing: '0.05em'
  },
  tabInactive: {
    flex: 1,
    padding: '10px',
    background: 'transparent',
    border: 'none',
    color: '#555',
    fontFamily: 'DM Mono, monospace',
    fontSize: '12px',
    cursor: 'pointer',
    letterSpacing: '0.05em'
  },
  formTitle: {
    fontFamily: 'Fraunces, serif',
    fontWeight: 300,
    fontSize: '1.6rem',
    fontStyle: 'italic',
    marginBottom: '0.3rem',
    color: '#f0f0f0'
  },
  formSub: {
    fontSize: '11px',
    color: '#555',
    marginBottom: '1.8rem'
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    marginBottom: '12px'
  },
  fieldLabel: {
    fontSize: '10px',
    color: '#666',
    letterSpacing: '0.1em',
    textTransform: 'uppercase'
  },
  input: {
    background: '#141414',
    border: '1px solid #2a2a2a',
    borderRadius: '6px',
    padding: '11px 14px',
    color: '#f0f0f0',
    fontFamily: 'DM Mono, monospace',
    fontSize: '13px',
    outline: 'none',
    width: '100%'
  },
  errorMsg: {
    fontSize: '11px',
    color: '#EA4335',
    marginBottom: '12px',
    padding: '8px 12px',
    background: '#EA433510',
    borderRadius: '6px',
    border: '1px solid #EA433530'
  },
  successMsg: {
    fontSize: '11px',
    color: '#34A853',
    marginBottom: '12px',
    padding: '8px 12px',
    background: '#34A85310',
    borderRadius: '6px',
    border: '1px solid #34A85330'
  },
  submitBtn: {
    width: '100%',
    padding: '12px',
    border: 'none',
    borderRadius: '6px',
    fontFamily: 'DM Mono, monospace',
    fontSize: '13px',
    cursor: 'pointer',
    marginTop: '4px',
    letterSpacing: '0.05em'
  },
  divider: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    margin: '1.2rem 0',
    color: '#333',
    fontSize: '11px'
  },
  dividerLine: {
    flex: 1,
    height: '1px',
    background: '#2a2a2a'
  },
  bottomNote: {
    marginTop: '1.5rem',
    fontSize: '11px',
    color: '#444',
    textAlign: 'center',
    lineHeight: 1.6
  },
  rightLogo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '2.5rem',
    alignSelf: 'flex-start'
  }
}

var FEATURES = [
  { color: '#4285F4', text: 'Upload participant CSV and certificate templates in seconds' },
  { color: '#EA4335', text: 'Auto-generate personalized certificates with name overlay' },
  { color: '#FBBC04', text: 'Store all certificates securely in AWS S3' },
  { color: '#34A853', text: 'Email certificates directly to each participant' }
]

function LeftPanel() {
  return (
    <div style={styles.left}>
      <div style={styles.bgCircle1} />
      <div style={styles.bgCircle2} />
      <div style={styles.bgCircle3} />

      <div style={styles.logoRow}>
        <div style={styles.dotsRow}>
          {GOOGLE_COLORS.map(function(c, i) {
            return <div key={i} style={Object.assign({}, styles.dot, { background: c })} />
          })}
        </div>
        <span style={styles.orgLabel}>GDG On Campus · SRM</span>
      </div>

      <div>
        <div style={styles.heroText}>
          Certificate<br />Portal
        </div>
        <p style={styles.heroSub}>
          The official tool for GDG leads to generate and distribute
          event certificates at scale — no manual work, no spreadsheet chaos.
        </p>

        <div style={styles.statsRow}>
          <div style={styles.statBox}>
            <div style={styles.statNum}>4</div>
            <div style={styles.statLabel}>Steps</div>
          </div>
          <div style={styles.statBox}>
            <div style={styles.statNum}>S3</div>
            <div style={styles.statLabel}>Storage</div>
          </div>
          <div style={styles.statBox}>
            <div style={styles.statNum}>100%</div>
            <div style={styles.statLabel}>Automated</div>
          </div>
        </div>

        <div style={styles.featureList}>
          {FEATURES.map(function(f, i) {
            return (
              <div key={i} style={styles.featureItem}>
                <div style={Object.assign({}, styles.featureDot, { background: f.color })} />
                <span style={styles.featureText}>{f.text}</span>
              </div>
            )
          })}
        </div>
      </div>

      <div style={{ fontSize: '11px', color: '#333', letterSpacing: '0.05em' }}>
        DevFest On Campus · Case Wars · Build with AI
      </div>
    </div>
  )
}

function SignInForm({ onSuccess }) {
  var emailState = useState('')
  var email = emailState[0]
  var setEmail = emailState[1]

  var passwordState = useState('')
  var password = passwordState[0]
  var setPassword = passwordState[1]

  var errorState = useState('')
  var error = errorState[0]
  var setError = errorState[1]

  var loadingState = useState(false)
  var loading = loadingState[0]
  var setLoading = loadingState[1]

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    api.post('/auth/login', { email: email, password: password })
      .then(function(data) { onSuccess(data.token, data.name) })
      .catch(function(err) { setError(err.message) })
      .finally(function() { setLoading(false) })
  }

  return (
    <form onSubmit={handleSubmit}>
      <div style={styles.field}>
        <label style={styles.fieldLabel}>Email</label>
        <input
          type="email"
          required
          placeholder="you@gdg.com"
          value={email}
          onChange={function(e) { setEmail(e.target.value) }}
          style={styles.input}
        />
      </div>
      <div style={styles.field}>
        <label style={styles.fieldLabel}>Password</label>
        <input
          type="password"
          required
          placeholder="your password"
          value={password}
          onChange={function(e) { setPassword(e.target.value) }}
          style={styles.input}
        />
      </div>
      {error && <div style={styles.errorMsg}>{error}</div>}
      <button
        type="submit"
        disabled={loading}
        style={Object.assign({}, styles.submitBtn, { background: '#4285F4', color: '#fff', opacity: loading ? 0.7 : 1 })}
      >
        {loading ? 'signing in...' : 'sign in'}
      </button>
    </form>
  )
}

function SignUpForm({ onSuccess, onSwitchToLogin }) {
  var nameState = useState('')
  var name = nameState[0]
  var setName = nameState[1]

  var emailState = useState('')
  var email = emailState[0]
  var setEmail = emailState[1]

  var passwordState = useState('')
  var password = passwordState[0]
  var setPassword = passwordState[1]

  var confirmState = useState('')
  var confirm = confirmState[0]
  var setConfirm = confirmState[1]

  var errorState = useState('')
  var error = errorState[0]
  var setError = errorState[1]

  var successState = useState('')
  var success = successState[0]
  var setSuccess = successState[1]

  var loadingState = useState(false)
  var loading = loadingState[0]
  var setLoading = loadingState[1]

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccess('')
    if (password !== confirm) {
      setError('Passwords do not match')
      return
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }
    setLoading(true)
    api.post('/auth/signup', { name: name, email: email, password: password })
      .then(function(data) {
        setSuccess('Account created! Signing you in...')
        setTimeout(function() { onSuccess(data.token, data.name) }, 1000)
      })
      .catch(function(err) { setError(err.message) })
      .finally(function() { setLoading(false) })
  }

  return (
    <form onSubmit={handleSubmit}>
      <div style={styles.field}>
        <label style={styles.fieldLabel}>Full name</label>
        <input
          type="text"
          required
          placeholder="Adarsh Abhilash"
          value={name}
          onChange={function(e) { setName(e.target.value) }}
          style={styles.input}
        />
      </div>
      <div style={styles.field}>
        <label style={styles.fieldLabel}>Email</label>
        <input
          type="email"
          required
          placeholder="you@gdg.com"
          value={email}
          onChange={function(e) { setEmail(e.target.value) }}
          style={styles.input}
        />
      </div>
      <div style={styles.field}>
        <label style={styles.fieldLabel}>Password</label>
        <input
          type="password"
          required
          placeholder="min 8 characters"
          value={password}
          onChange={function(e) { setPassword(e.target.value) }}
          style={styles.input}
        />
      </div>
      <div style={styles.field}>
        <label style={styles.fieldLabel}>Confirm password</label>
        <input
          type="password"
          required
          placeholder="repeat password"
          value={confirm}
          onChange={function(e) { setConfirm(e.target.value) }}
          style={styles.input}
        />
      </div>
      {error && <div style={styles.errorMsg}>{error}</div>}
      {success && <div style={styles.successMsg}>{success}</div>}
      <button
        type="submit"
        disabled={loading}
        style={Object.assign({}, styles.submitBtn, { background: '#34A853', color: '#fff', opacity: loading ? 0.7 : 1 })}
      >
        {loading ? 'creating account...' : 'create account'}
      </button>
      <div style={styles.bottomNote}>
        Already have an account?{' '}
        <span
          onClick={onSwitchToLogin}
          style={{ color: '#4285F4', cursor: 'pointer' }}
        >
          sign in
        </span>
      </div>
    </form>
  )
}

export default function Login() {
  var tabState = useState('signin')
  var tab = tabState[0]
  var setTab = tabState[1]

  var auth = useAuth()
  var login = auth.login

  function handleSuccess(token, name) {
    login(token, name)
  }

  return (
    <div style={styles.root}>
      <LeftPanel />

      <div style={styles.right}>
        <div style={styles.formWrap}>

          <div style={styles.rightLogo}>
            <div style={styles.dotsRow}>
              {GOOGLE_COLORS.map(function(c, i) {
                return <div key={i} style={Object.assign({}, styles.dot, { width: 7, height: 7, background: c })} />
              })}
            </div>
            <span style={{ fontSize: '11px', color: '#555', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Admin Portal
            </span>
          </div>

          <div style={styles.tabRow}>
            <button
              style={tab === 'signin' ? styles.tabActive : styles.tabInactive}
              onClick={function() { setTab('signin') }}
              type="button"
            >
              sign in
            </button>
            <button
              style={tab === 'signup' ? styles.tabActive : styles.tabInactive}
              onClick={function() { setTab('signup') }}
              type="button"
            >
              create account
            </button>
          </div>

          {tab === 'signin' && (
            <div>
              <div style={styles.formTitle}>Welcome back</div>
              <div style={styles.formSub}>Sign in to access the certificate portal.</div>
              <SignInForm onSuccess={handleSuccess} />
              <div style={styles.bottomNote}>
                No account yet?{' '}
                <span
                  onClick={function() { setTab('signup') }}
                  style={{ color: '#34A853', cursor: 'pointer' }}
                >
                  create one
                </span>
              </div>
            </div>
          )}

          {tab === 'signup' && (
            <div>
              <div style={styles.formTitle}>Create account</div>
              <div style={styles.formSub}>GDG leads only. Use your official email.</div>
              <SignUpForm
                onSuccess={handleSuccess}
                onSwitchToLogin={function() { setTab('signin') }}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  )
}