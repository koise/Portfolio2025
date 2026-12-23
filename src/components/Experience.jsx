import { experience, skills } from '../data/profile'

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div>
        <h2>Experience</h2>
        <ol className="jobs">
          {experience.map((job) => (
            <li key={job.role + job.date}>
              <p className="jobs__date">{job.date}</p>
              <div>
                <h3>{job.role}{job.place && <span>, {job.place}</span>}</h3>
                <p>{job.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <h2>Skills</h2>
        <dl className="skills">
          {skills.map((group) => (
            <div key={group.title}>
              <dt>{group.title}</dt>
              <dd>{group.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
