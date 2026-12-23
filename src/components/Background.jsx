import { useState } from 'react'
import { certificates, experience, EMAIL } from '../data/profile'
import Dialog from './Dialog'

export default function Background() {
  const [open, setOpen] = useState(null)
  return (
    <>
      <section id="experience" className="experience">
        <h2>Experience</h2>
        <dl className="spec">
          {experience.map((job) => (
            <div key={job.role + job.date}>
              <dt>{job.date}</dt>
              <dd><b>{job.role}</b>{job.place && `, ${job.place}`}<p>{job.text}</p></dd>
            </div>
          ))}
        </dl>
      </section>
      <section id="certificates" className="certificates">
        <h2>Certificates</h2>
        <ul>
          {certificates.map((cert) => (
            <li key={cert.title}>
              <button type="button" onClick={() => setOpen(cert)}>
                <img src={cert.image} alt="" loading="lazy" />
                <span>{cert.title}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="certificates__contact">Need a system built or maintained? <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
      </section>
      {open && (
        <Dialog title={open.title} onClose={() => setOpen(null)}>
          <img src={open.image} alt={`Certificate: ${open.title}`} />
        </Dialog>
      )}
    </>
  )
}
