import { lazy, Suspense, useCallback, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const DocsPanel = lazy(() => import('./components/DocsPanel'))

type LogoLink = {
  href: string
  alt: string
  src: string
  className?: string
}

const logoLinks: LogoLink[] = [
  { href: 'https://vite.dev', alt: 'Vite logo', src: viteLogo },
  { href: 'https://react.dev', alt: 'React logo', src: reactLogo, className: 'react' },
] as const

function App() {
  const [count, setCount] = useState(0)
  const [showDocs, setShowDocs] = useState(false)
  const docsPrefetchedRef = useRef(false)

  const increment = useCallback(() => {
    setCount((value) => value + 1)
  }, [])

  const toggleDocs = useCallback(() => {
    setShowDocs((value) => !value)
  }, [])

  const prefetchDocs = useCallback(() => {
    if (docsPrefetchedRef.current) return
    docsPrefetchedRef.current = true
    void import('./components/DocsPanel')
  }, [])

  return (
    <>
      <div className="hero" aria-label="Framework logos">
        {logoLinks.map((logo) => (
          <a
            key={logo.href}
            href={logo.href}
            target="_blank"
            rel="noreferrer"
            className="logo-link"
          >
            <img
              src={logo.src}
              className={`logo ${logo.className ?? ''}`.trim()}
              alt={logo.alt}
              loading="lazy"
              decoding="async"
              height={96}
              width={96}
            />
          </a>
        ))}
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <div className="actions">
          <button type="button" onClick={increment}>
            Count is {count}
          </button>
          <button
            type="button"
            className="ghost"
            onClick={toggleDocs}
            onMouseEnter={prefetchDocs}
            onFocus={prefetchDocs}
            aria-expanded={showDocs}
            aria-controls="docs-panel"
          >
            {showDocs ? 'Hide docs' : 'Load docs on demand'}
          </button>
        </div>
        <p>
          The documentation module loads lazily so the initial bundle stays lean. Prefetch
          the chunk by hovering the button above and load it only if you need it.
        </p>
      </div>
      <Suspense
        fallback={
          <p className="read-the-docs" role="status">
            Warming up docs bundle…
          </p>
        }
      >
        {showDocs ? (
          <DocsPanel />
        ) : (
          <p className="read-the-docs">Docs render on demand—no bundle cost upfront.</p>
        )}
      </Suspense>
    </>
  )
}

export default App
