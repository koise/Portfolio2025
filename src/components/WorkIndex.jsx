import { useMemo, useState } from 'react'
import { CATEGORIES, projects } from '../data/projects'
import { PlayIcon } from './Icons'

const ALL_TECH = [...new Set(projects.flatMap((p) => p.tech))].sort((a, b) => a.localeCompare(b))

export default function WorkIndex({ onOpen }) {
  const [category, setCategory] = useState('All')
  const [tech, setTech] = useState('')
  const [demosOnly, setDemosOnly] = useState(false)
  const [active, setActive] = useState(null)

  const matchesOthers = (p) => (!tech || p.tech.includes(tech)) && (!demosOnly || p.video)
  const pool = projects.filter(matchesOthers)
  const visible = useMemo(
    () => pool.filter((p) => category === 'All' || p.category === category),
    [category, tech, demosOnly], // eslint-disable-line react-hooks/exhaustive-deps
  )
  const preview = visible.find((p) => p.slug === active) || visible[0]
  const count = (c) => (c === 'All' ? pool.length : pool.filter((p) => p.category === c).length)

  const reset = () => { setCategory('All'); setTech(''); setDemosOnly(false) }

  return (
    <section id="work" className="work">
      <div className="work__bar">
        <h2>All work</h2>
        <div className="work__filters">
          <div className="tabs" role="group" aria-label="Filter by type">
            {['All', ...CATEGORIES].map((c) => (
              <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>
                {c} <span className="tabs__count">{count(c)}</span>
              </button>
            ))}
          </div>
          <label className="select">
            <span className="visually-hidden">Filter by technology</span>
            <select value={tech} onChange={(e) => setTech(e.target.value)}>
              <option value="">Any technology</option>
              {ALL_TECH.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <label className="check">
            <input type="checkbox" checked={demosOnly} onChange={(e) => setDemosOnly(e.target.checked)} />
            Has video
          </label>
        </div>
        <p className="visually-hidden" role="status">{visible.length} projects shown</p>
      </div>

      {visible.length === 0 ? (
        <div className="work__empty">
          <p>No projects match these filters.</p>
          <button type="button" className="button" onClick={reset}>Show all projects</button>
        </div>
      ) : (
        <div className="work__body">
          <ul className="rows">
            {visible.map((p) => (
              <li key={p.slug}>
                <button
                  type="button"
                  className={`row ${preview?.slug === p.slug ? 'is-active' : ''}`}
                  onClick={() => onOpen(p)}
                  onMouseEnter={() => setActive(p.slug)}
                  onFocus={() => setActive(p.slug)}
                >
                  <img className="row__thumb" src={p.image} alt="" loading="lazy" />
                  <span className="row__main">
                    <span className="row__title">{p.title}</span>
                    <span className="row__tech">{p.tech.join(', ')}</span>
                  </span>
                  <span className="row__action">{p.video ? <><PlayIcon /> Watch</> : 'View'}</span>
                </button>
              </li>
            ))}
          </ul>
          <aside className="preview" aria-hidden="true">
            <img key={preview.slug} src={preview.image} alt="" />
            <p>{preview.description}</p>
          </aside>
        </div>
      )}
    </section>
  )
}
