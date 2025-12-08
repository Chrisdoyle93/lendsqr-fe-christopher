import { memo } from 'react'

const docsResources = [
  {
    title: 'React Docs',
    description:
      'Modern docs with interactive examples that cover hooks, concurrency, and patterns.',
    url: 'https://react.dev/learn',
  },
  {
    title: 'Vite Guide',
    description:
      'Deep dive into Vite features, performance defaults, and advanced build configuration.',
    url: 'https://vite.dev/guide/',
  },
  {
    title: 'Performance Checklist',
    description:
      'A pragmatic list of bundle, network, and runtime checks to keep shipping fast UIs.',
    url: 'https://web.dev/fast/',
  },
  {
    title: 'Code Splitting Strategies',
    description:
      'Learn how to split along route, component, or data boundaries to minimize initial JS.',
    url: 'https://developer.mozilla.org/docs/Web/Performance/JavaScript_code_splitting',
  },
  {
    title: 'Image Optimization 101',
    description:
      'Ship lighter imagery with lazy loading, modern formats, and responsive sizes.',
    url: 'https://web.dev/image-optimization/',
  },
] as const

function DocsPanel() {
  return (
    <section id="docs-panel" className="docs-panel" aria-label="Documentation resources">
      {docsResources.map((resource) => (
        <article key={resource.url} className="docs-card">
          <div>
            <h2>{resource.title}</h2>
            <p>{resource.description}</p>
          </div>
          <a href={resource.url} target="_blank" rel="noreferrer" className="docs-link">
            Read more →
          </a>
        </article>
      ))}
    </section>
  )
}

export default memo(DocsPanel)
