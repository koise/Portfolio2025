import { useEffect, useRef } from 'react'
import { FEATURED } from '../data/projects'
import { PlayIcon } from './Icons'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function FeaturedCard({ project, lead, onOpen }) {
  const videoRef = useRef(null)

  // The lead demo plays while it is on screen; the others play on hover or focus.
  useEffect(() => {
    const video = videoRef.current
    if (!lead || !video || reducedMotion()) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? video.play().catch(() => {}) : video.pause()),
      { threshold: 0.4 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [lead])

  const play = () => !lead && !reducedMotion() && videoRef.current?.play().catch(() => {})
  const pause = () => !lead && videoRef.current?.pause()

  return (
    <button
      type="button"
      className={`feature ${lead ? 'feature--lead' : ''}`}
      onClick={() => onOpen(project)}
      onMouseEnter={play}
      onMouseLeave={pause}
      onFocus={play}
      onBlur={pause}
    >
      <span className="feature__media">
        <video ref={videoRef} src={project.video} poster={project.image} muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" />
      </span>
      <span className="feature__text">
        <span className="feature__title">{project.shortTitle || project.title}</span>
        <span className="feature__tech">{project.tech.join(', ')}</span>
      </span>
      <span className="feature__play"><PlayIcon /> Watch demo</span>
    </button>
  )
}

export default function Featured({ onOpen }) {
  return (
    <section className="featured" aria-label="Featured demos">
      {FEATURED.map((project, i) => (
        <FeaturedCard key={project.slug} project={project} lead={i === 0} onOpen={onOpen} />
      ))}
    </section>
  )
}
