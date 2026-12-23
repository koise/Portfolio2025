import { useState } from 'react'
import { certificates } from '../data/profile'
import Dialog from './Dialog'

export default function Certificates() {
  const [open, setOpen] = useState(null)
  return (
    <section id="certificates" className="certificates">
      <h2>Certificates</h2>
      <ul>
        {certificates.map((cert) => (
          <li key={cert.title}>
            <button type="button" onClick={() => setOpen(cert)}>
              <span className="certificates__image"><img src={cert.image} alt="" loading="lazy" /></span>
              <span>{cert.title}</span>
            </button>
          </li>
        ))}
      </ul>
      {open && (
        <Dialog title={open.title} onClose={() => setOpen(null)}>
          <div className="dialog__media dialog__media--fit"><img src={open.image} alt={`Certificate: ${open.title}`} /></div>
        </Dialog>
      )}
    </section>
  )
}
