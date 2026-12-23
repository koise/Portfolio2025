import { projects } from '../data/projects'
import { skills } from '../data/profile'

// Everything used in at least two systems, most used first.
const rows = [...new Set(projects.flatMap((p) => p.tech))]
  .map((tech) => ({ tech, count: projects.filter((p) => p.tech.includes(tech)).length }))
  .filter((r) => r.count > 1)
  .sort((a, b) => b.count - a.count || a.tech.localeCompare(b.tech))

export default function StackTable({ onPick }) {
  return (
    <section id="stack" className="stack">
      <h2>Stack</h2>
      <p className="lead">What each system is built with. Select a technology to filter the list above.</p>
      <table className="matrix">
        <thead>
          <tr>
            <th scope="col">Technology</th>
            <th scope="col" className="matrix__count">Systems</th>
            {projects.map((p) => <th key={p.slug} scope="col" className="matrix__system"><span>{p.short}</span></th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ tech, count }) => (
            <tr key={tech}>
              <th scope="row"><button type="button" onClick={() => onPick(tech)}>{tech}</button></th>
              <td className="matrix__count">{count}</td>
              {projects.map((p) => (
                <td key={p.slug} className="matrix__cell">{p.tech.includes(tech) && <span className="matrix__mark"><span className="visually-hidden">Yes</span></span>}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <h3>All skills</h3>
      <dl className="spec">
        {skills.map((g) => <div key={g.title}><dt>{g.title}</dt><dd>{g.items.join(', ')}</dd></div>)}
      </dl>
    </section>
  )
}
