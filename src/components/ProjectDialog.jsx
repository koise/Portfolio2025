import { projects } from '../data/projects'
import Dialog from './Dialog'

export default function ProjectDialog({ project, onOpen, onClose }) {
  const i = projects.indexOf(project)
  const previous = projects[(i - 1 + projects.length) % projects.length]
  const next = projects[(i + 1) % projects.length]

  return (
    <Dialog title={project.title} onClose={onClose}>
      <div className="dialog__media">
        {project.video ? (
          <video key={project.slug} src={project.video} poster={project.image} controls autoPlay muted loop playsInline aria-label={`${project.title} demo`} />
        ) : (
          <img key={project.slug} src={project.image} alt={`${project.title} screenshot`} />
        )}
      </div>
      <div className="dialog__info">
        <div>
          <p className="dialog__desc">{project.description}</p>
          <p className="dialog__tech">{project.tech.join(', ')}</p>
          {project.video && <p className="dialog__note">Demo recorded with made-up sample data.</p>}
        </div>
        <div className="dialog__links">
          {project.live && <a className="button button--solid" href={project.live} target="_blank" rel="noopener noreferrer">Visit live site</a>}
          {project.code && <a className="button" href={project.code} target="_blank" rel="noopener noreferrer">GitHub</a>}
          {!project.live && !project.code && <p className="dialog__note">Private project, code not public.</p>}
        </div>
      </div>
      <nav className="dialog__nav" aria-label="Other projects">
        <button type="button" onClick={() => onOpen(previous)}><span>Previous</span>{previous.shortTitle || previous.title}</button>
        <button type="button" onClick={() => onOpen(next)}><span>Next</span>{next.shortTitle || next.title}</button>
      </nav>
    </Dialog>
  )
}
