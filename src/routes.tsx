import type { ReactElement } from 'react'

type RouteConfig = {
  path: string
  name: string
  element: ReactElement
}

const PageShell = ({ title }: { title: string }) => {
  return (
    <section className="layout">
      <section className="workspace" aria-label={`${title} primary workspace`}>
        <article className="card">
          <h1 className="card__title" style={{ fontSize: 32, marginBottom: 16 }}>
            {title}
          </h1>
          <p className="card__body" style={{ color: 'var(--color-text-muted)' }}>
            This section will be built in the next step.
          </p>
        </article>
      </section>
      <aside className="secondary-panel" aria-label="Placeholder secondary panel" />
    </section>
  )
}

export const routes: RouteConfig[] = [
  {
    path: '/',
    name: 'Dashboard',
    element: <PageShell title="Dashboard" />,
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    element: <PageShell title="Dashboard" />,
  },
  {
    path: '/saved',
    name: 'Saved',
    element: <PageShell title="Saved" />,
  },
  {
    path: '/digest',
    name: 'Digest',
    element: <PageShell title="Digest" />,
  },
  {
    path: '/settings',
    name: 'Settings',
    element: <PageShell title="Settings" />,
  },
  {
    path: '/proof',
    name: 'Proof',
    element: <PageShell title="Proof" />,
  },
]

