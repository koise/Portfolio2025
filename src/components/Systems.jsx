import { useEffect, useRef, useState } from 'react'
import { CATEGORIES, projects } from '../data/projects'
import useMediaQuery from '../hooks/useMediaQuery'
import SystemSheet from './SystemSheet'

const PREFIX = '#project-'
const fromHash = () =>
  projects.find((p) => window.location.hash === PREFIX + p.slug) || null

const matches = (p, query) => {
  const q = query.trim().toLowerCase()
  // An exact technology name matches only that technology, so "React" skips "Reactive…".
  if (projects.some((x) => x.tech.some((t) => t.toLowerCase() === q))) {
    return p.tech.some((t) => t.toLowerCase() === q)
  }
  return [p.title, p.category, ...p.tech].join(' ').toLowerCase().includes(q)
}

export default function Systems({ query, setQuery }) {
  const wide = useMediaQuery('(min-width: 1000px)')
  const [picked, setPicked] = useState(fromHash)
  const sheetRef = useRef(null)
  const listRef = useRef(null)

  const visible = projects.filter((p) => matches(p, query))
  // Beside the list there is always one open; in a single column rows open and close.
  const current = visible.includes(picked) ? picked : wide ? visible[0] : null

  useEffect(() => {
    const sync = () => { const p = fromHash(); if (p) { setQuery(''); setPicked(p) } }
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [setQuery])

  // The browser can't scroll to #project-… by itself: no element has that id.
  useEffect(() => {
    if (fromHash()) (document.querySelector('.index [aria-current], .index [aria-expanded="true"]') || listRef.current).scrollIntoView({ block: 'center' })
  }, [])

  const pick = (p) => {
    const closing = !wide && current === p
    setPicked(closing ? null : p)
    window.history.replaceState(null, '', closing ? window.location.pathname : PREFIX + p.slug)
    if (wide && sheetRef.current?.getBoundingClientRect().top < 0) sheetRef.current.scrollIntoView()
  }

  const moveFocus = (e) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
    if (!step) return
    const rows = [...listRef.current.querySelectorAll('.index__row')]
    const next = rows[rows.indexOf(document.activeElement) + step]
    if (next) { e.preventDefault(); next.focus() }
  }

  return (
    <section id="systems" className="systems">
      <div className="index" ref={listRef}>
        <div className="index__head">
          <h2>Systems</h2>
          <p role="status">{visible.length} of {projects.length}</p>
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Name, type, or technology"
          aria-label="Filter systems by name, type, or technology"
        />
        {visible.length === 0 && (
          <p className="index__empty">Nothing matches “{query}”. <button type="button" onClick={() => setQuery('')}>Clear filter</button></p>
        )}
        {CATEGORIES.map((category) => {
          const group = visible.filter((p) => p.category === category)
          if (!group.length) return null
          return (
            <div key={category} className="index__group">
              <h3>{category}</h3>
              <ul onKeyDown={moveFocus}>
                {group.map((p) => (
                  <li key={p.slug}>
                    <button
                      type="button"
                      className="index__row"
                      {...(wide ? { 'aria-current': current === p || undefined } : { 'aria-expanded': current === p })}
                      onClick={() => pick(p)}
                    >
                      <span>{p.shortTitle || p.title}</span>
                      <span className="index__tech">{p.tech[0]}</span>
                      <span className="index__video">{p.video ? 'video' : ''}</span>
                    </button>
                    {!wide && current === p && <SystemSheet project={p} nested />}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
      {wide && current && <div ref={sheetRef} className="systems__sheet"><SystemSheet key={current.slug} project={current} /></div>}
    </section>
  )
}
