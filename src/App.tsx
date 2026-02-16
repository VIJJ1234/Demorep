import { useState } from 'react'
import './App.css'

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

  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="top-bar__project-name">KodNest Premium Build System</div>
        <div className="top-bar__progress">
          Step {step} / {totalSteps}
        </div>
        <div className={statusClass}>{status}</div>
      </header>

      <section className="context-header">
        <h1 className="context-header__title">Compose today&apos;s build session.</h1>
        <p className="context-header__subtitle">
          Use this workspace to structure what gets built, why it matters, and how success will be
          proven—without distraction or noise.
        </p>
      </section>

      <main className="layout">
        <section className="workspace" aria-label="Primary workspace">
          <article className="card">
            <h2 className="card__title">Primary workspace shell</h2>
            <div className="card__body">
              <p>
                This area hosts the main interaction for the product—forms, flows, and builders sit
                here. Layout, spacing, and components are intentionally calm, with no gradients or
                visual noise.
              </p>
              <div className="field-group">
                <label className="field-label" htmlFor="workspace-notes">
                  Workspace notes
                </label>
                <textarea
                  id="workspace-notes"
                  className="textarea"
                  placeholder="Capture what this build needs to achieve. Keep it factual and concise."
                />
              </div>
            </div>
          </article>
        </section>

        <aside className="secondary-panel" aria-label="Secondary guidance panel">
          <article className="card">
            <h2 className="card__title">Step explanation</h2>
            <div className="card__body">
              <p>
                Use this step to align on context before implementing anything. The prompt below is
                designed to be copied into your build environment as-is.
              </p>
              <div className="field-group">
                <span className="field-label">Prompt</span>
                <div className="prompt-box">
                  Define the scope, constraints, and proof of success for today&apos;s build. Keep
                  language calm, specific, and testable.
                </div>
              </div>
              <div className="button-row">
                <button className="btn btn-primary" type="button">
                  Copy
                </button>
                <button className="btn btn-secondary" type="button">
                  Build in Lovable
                </button>
                <button className="btn btn-secondary" type="button">
                  It Worked
                </button>
                <button className="btn btn-secondary" type="button">
                  Error
                </button>
                <button className="btn btn-secondary" type="button">
                  Add Screenshot
                </button>
              </div>
            </div>
          </article>
        </aside>
      </main>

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
