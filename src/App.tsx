import { useState } from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'
import './App.css'

import { routes } from './routes'

type Status = 'Not Started' | 'In Progress' | 'Shipped'

type ProofKey = 'ui' | 'logic' | 'test' | 'deploy'

const proofOrder: { key: ProofKey; label: string }[] = [
  { key: 'ui', label: 'UI Built' },
  { key: 'logic', label: 'Logic Working' },
  { key: 'test', label: 'Test Passed' },
  { key: 'deploy', label: 'Deployed' },
]

function App() {
  const [status] = useState<Status>('Not Started')
  const [step] = useState<number>(1)
  const [totalSteps] = useState<number>(4)
  const [proof, setProof] = useState<Record<ProofKey, { checked: boolean; note?: string }>>({
    ui: { checked: false },
    logic: { checked: false },
    test: { checked: false },
    deploy: { checked: false },
  })

  const toggleProof = (key: ProofKey) => {
    setProof((prev) => ({
      ...prev,
      [key]: { ...prev[key], checked: !prev[key].checked },
    }))
  }

  const handleAddNote = (key: ProofKey) => {
    const existing = proof[key]?.note ?? ''
    const value = window.prompt('Add or update proof note:', existing)
    if (value === null) return
    setProof((prev) => ({
      ...prev,
      [key]: { ...prev[key], note: value.trim() || undefined },
    }))
  }

  const statusClass =
    status === 'In Progress'
      ? 'top-bar__status top-bar__status--in-progress'
      : status === 'Shipped'
      ? 'top-bar__status top-bar__status--shipped'
      : 'top-bar__status'

  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="top-bar__project-name">KodNest Premium Build System</div>
        <div className="top-bar__center">
          <div className="top-bar__progress-row">
            Step {step} / {totalSteps} · Job Notification Tracker
          </div>
          <nav className="top-nav" aria-label="Primary">
            {['/dashboard', '/saved', '/digest', '/settings', '/proof'].map((path) => {
              const route = routes.find((r) => r.path === path)!
              return (
                <NavLink
                  key={path}
                  to={path}
                  className={({ isActive }) =>
                    isActive ? 'top-nav__link top-nav__link--active' : 'top-nav__link'
                  }
                  end={path === '/dashboard'}
                >
                  {route.name}
                </NavLink>
              )
            })}
          </nav>
        </div>
        <div className={statusClass}>{status}</div>
        <button
          type="button"
          className="top-nav__menu-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMobileNavOpen((open) => !open)}
        >
          <span className="top-nav__menu-toggle-icon">☰</span>
        </button>
      </header>

      {mobileNavOpen && (
        <nav className="top-nav__mobile" aria-label="Primary mobile">
          <div className="top-nav__mobile-list">
            {['/dashboard', '/saved', '/digest', '/settings', '/proof'].map((path) => {
              const route = routes.find((r) => r.path === path)!
              return (
                <NavLink
                  key={path}
                  to={path}
                  className={({ isActive }) =>
                    isActive ? 'top-nav__link top-nav__link--active' : 'top-nav__link'
                  }
                  end={path === '/dashboard'}
                  onClick={() => setMobileNavOpen(false)}
                >
                  {route.name}
                </NavLink>
              )
            })}
          </div>
        </nav>
      )}

      <section className="context-header">
        <h1 className="context-header__title">Job Notification Tracker</h1>
        <p className="context-header__subtitle">
          Each section below is a calm placeholder. The detailed experiences will be composed in the
          next step.
        </p>
      </section>

      <Routes>
        {routes.map((route) => (
          <Route key={route.path} path={route.path} element={route.element} />
        ))}
      </Routes>

      <footer className="proof-footer">
        <div className="proof-footer__checklist" aria-label="Proof of completion checklist">
          {proofOrder.map((item) => (
            <div key={item.key} className="proof-item">
              <button
                type="button"
                className={
                  proof[item.key].checked
                    ? 'proof-item__checkbox proof-item__checkbox--checked'
                    : 'proof-item__checkbox'
                }
                aria-pressed={proof[item.key].checked}
                onClick={() => toggleProof(item.key)}
              >
                {proof[item.key].checked && (
                  <span className="proof-item__checkbox-icon">✓</span>
                )}
              </button>
              <span>{item.label}</span>
              <button
                type="button"
                className="btn btn-secondary"
                style={{ padding: '4px 8px', fontSize: 12 }}
                onClick={() => handleAddNote(item.key)}
              >
                {proof[item.key].note ? 'Edit proof' : 'Add proof'}
              </button>
            </div>
          ))}
        </div>
        <div className="proof-footer__actions">
          <span>Each checked item should have traceable proof.</span>
        </div>
      </footer>
    </div>
  )
}

export default App
