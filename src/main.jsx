import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { registerSW } from 'virtual:pwa-register'

// New versions install themselves: the app checks for an update every minute and when you come back to it,
// then reloads once onto the new version.
registerSW({
  immediate: true,
  onRegisteredSW(_url, reg) {
    if (!reg) return
    setInterval(() => reg.update().catch(() => {}), 60 * 1000)
    document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}) })
  },
})

// A crashing page shows the error and a Reload button instead of a white screen.
class Boundary extends React.Component {
  state = { err: null }
  static getDerivedStateFromError(err) { return { err } }
  render() {
    if (!this.state.err) return this.props.children
    return (
      <div style={{ maxWidth: 560, margin: '40px auto', padding: 16, fontFamily: 'system-ui' }}>
        <h1 style={{ fontSize: 20, fontWeight: 600 }}>Something went wrong</h1>
        <p style={{ marginTop: 8 }}>Your counts are safe. Press Reload to continue. If this keeps happening, send the message below to the admin.</p>
        <p style={{ marginTop: 8, color: '#b91c1c', fontSize: 13, wordBreak: 'break-word' }}>{String(this.state.err?.message || this.state.err)}</p>
        <button style={{ marginTop: 12, padding: '8px 16px', borderRadius: 8, background: '#0f172a', color: '#fff' }} onClick={() => window.location.reload()}>Reload</button>
      </div>
    )
  }
}

const root = createRoot(document.getElementById('root'))
const need = ['VITE_FB_API_KEY', 'VITE_FB_AUTH_DOMAIN', 'VITE_FB_PROJECT_ID', 'VITE_FB_STORAGE_BUCKET', 'VITE_FB_MESSAGING_SENDER_ID', 'VITE_FB_APP_ID']
const missing = need.filter((k) => !import.meta.env[k])

function Problem({ children }) {
  return (
    <div style={{ maxWidth: 560, margin: '40px auto', padding: 16, fontFamily: 'system-ui' }}>
      <h1 style={{ fontSize: 20, fontWeight: 600 }}>Stock Taking: setup needed</h1>
      {children}
    </div>
  )
}

if (missing.length) {
  root.render(
    <Problem>
      <p>The Firebase settings are missing, so the app cannot start.</p>
      <ol style={{ marginTop: 8, paddingLeft: 20 }}>
        <li>Copy <code>.env.example</code> to a new file named <code>.env</code> in the project folder.</li>
        <li>Fill in the values from Firebase console &gt; Project settings &gt; Your apps &gt; Web app.</li>
        <li>Stop the server (Ctrl+C) and run <code>npm run dev</code> again.</li>
      </ol>
      <p style={{ marginTop: 8, color: '#b91c1c' }}>Missing: {missing.join(', ')}</p>
    </Problem>,
  )
} else {
  import('./App.jsx')
    .then(({ default: App }) => root.render(<Boundary><App /></Boundary>))
    .catch((e) => root.render(<Problem><p style={{ color: '#b91c1c' }}>{String(e.message || e)}</p></Problem>))
}
