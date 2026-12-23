import portrait from '../assets/portrait.webp'
import portraitAlt from '../assets/portrait-alt.webp'
import resumePdf from '../assets/resume/EDADES-CV.pdf'
import { projects } from '../data/projects'
import { EMAIL } from '../data/profile'

const demoCount = projects.filter((p) => p.video).length

export default function Hero() {
  return (
    <section id="top" className="hero">
      <h1 className="hero__name">
        <span><span>Bart </span></span>
        <span><span>Jason Edades</span></span>
      </h1>
      <div className="hero__portrait">
        <img src={portrait} alt="Bart Jason Edades" width="900" height="900" />
        <img src={portraitAlt} alt="" width="864" height="1184" />
      </div>
      <div className="hero__intro">
        <p className="hero__bio">
          Full-stack Software Engineer and DevOps engineer building and running business and
          government systems with Laravel, React, Next.js, and Rust.
        </p>
        <p className="hero__facts">
          Antipolo City, Philippines. Available for work. {projects.length} projects below,{' '}
          {demoCount} with a video demo.
        </p>
        <div className="hero__actions">
          <a className="button button--solid" href={`mailto:${EMAIL}`}>Email me</a>
          <a className="button" href={resumePdf} target="_blank" rel="noopener noreferrer">Open resume (PDF)</a>
        </div>
      </div>
    </section>
  )
}
