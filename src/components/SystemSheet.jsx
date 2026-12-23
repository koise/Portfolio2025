import { Fragment } from 'react'

const SIZE_LABELS = { tables: 'database tables', routes: 'API routes', tests: 'automated tests' }

export default function SystemSheet({ project, nested = false }) {
  const { title, description, tech, image, video, flow, reads, size, notes, live, code, category } = project
  const Title = nested ? 'h4' : 'h3'
  return (
    <article className="sheet">
      {!nested && <Title>{title}</Title>}
      <p className="sheet__lead">{description}</p>

      {video ? (
        <video src={video} poster={image} controls muted playsInline preload="none" aria-label={`${title} demo`} />
      ) : (
        <img src={image} alt={`${title} screenshot`} />
      )}
      {video && <p className="sheet__caption">Recorded on a local copy with made-up data.</p>}

      {flow && (
        <ol className="flow" aria-label="How data moves through the system">
          {flow.map(([name, detail], i) => (
            <Fragment key={name}>
              {i > 0 && <li className="flow__arrow" aria-hidden="true"><svg viewBox="0 0 40 10" width="40" height="10"><path d="M0 5h38M33 1l5 4-5 4" /></svg></li>}
              <li className="flow__node"><b>{name}</b><span>{detail}</span></li>
            </Fragment>
          ))}
        </ol>
      )}

      {notes && <ul className="sheet__notes">{notes.map((n) => <li key={n}>{n}</li>)}</ul>}

      <dl className="spec">
        <div><dt>Type</dt><dd>{category}</dd></div>
        <div><dt>Built with</dt><dd>{tech.join(', ')}</dd></div>
        {reads && <div><dt>Connects to</dt><dd>{reads}</dd></div>}
        {size && <div><dt>Size</dt><dd>{Object.entries(size).map(([k, n]) => `${n.toLocaleString('en')} ${SIZE_LABELS[k]}`).join(', ')}</dd></div>}
        <div>
          <dt>Source</dt>
          <dd className="spec__links">
            {live && <a href={live} target="_blank" rel="noopener noreferrer">Live site</a>}
            {code && <a href={code} target="_blank" rel="noopener noreferrer">GitHub</a>}
            {!live && !code && 'Private'}
          </dd>
        </div>
      </dl>
    </article>
  )
}
