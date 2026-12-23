import { EMAIL, socials } from '../data/profile'

export default function Contact() {
  return (
    <footer id="contact" className="contact">
      <h2>Have a system to build?</h2>
      <a className="contact__email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <ul>
        {socials.map((s) => (
          <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
        ))}
      </ul>
    </footer>
  )
}
