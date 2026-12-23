import portrait from '../assets/portrait.webp'
import resumePdf from '../assets/resume/EDADES-CV.pdf'
import { EMAIL, socials } from '../data/profile'

export default function Intro() {
  return (
    <section id="top" className="intro">
      <img src={portrait} alt="Bart Jason Edades" width="900" height="900" />
      <div>
        <h1>Bart Jason Edades</h1>
        <p>
          Full-stack Software Engineer and DevOps engineer building and running business and
          government systems with Laravel, React, Next.js, and Rust.
        </p>
      </div>
      <dl className="spec">
        <div><dt>Based in</dt><dd>Antipolo City, Philippines</dd></div>
        <div><dt>Status</dt><dd>Available for work</dd></div>
        <div><dt>Email</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
        <div><dt>Resume</dt><dd><a href={resumePdf} target="_blank" rel="noopener noreferrer">EDADES-CV.pdf</a></dd></div>
        <div>
          <dt>Profiles</dt>
          <dd className="spec__links">
            {socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>)}
          </dd>
        </div>
      </dl>
    </section>
  )
}
