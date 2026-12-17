import { useState } from 'react'
import './Skills.scss'
import { CodeIcon, SettingsIcon, DatabaseIcon, ToolIcon, ServerIcon, getTechIcon } from './Icons'

function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState(null)

  const techStack = [
    {
      title: 'Languages',
      icon: CodeIcon,
      skills: ['PHP', 'JS', 'TypeScript', 'Rust', 'Python', 'HTML', 'CSS', 'C', 'C++', 'C#', 'Asp.Net', 'Java', 'Kotlin', 'Dart']
    },
    {
      title: 'Frameworks',
      icon: SettingsIcon,
      skills: ['Laravel', 'React', 'Next.js', 'Vue.js', 'Tailwind CSS', 'Livewire', 'Alpine.js', 'Node', 'React native', 'Flutter', 'Liquid (Shopify)', 'Wordpress']
    },
    {
      title: 'Servers & DevOps',
      icon: ServerIcon,
      skills: ['Ubuntu Linux', 'Nginx', 'Docker', 'GitHub Actions', 'Microsoft Azure', 'Fortinet Firewall', 'Cloudflare']
    },
    {
      title: 'Database',
      icon: DatabaseIcon,
      skills: ['Mysql', 'Postgres', 'SQLite', 'Firebase', 'Supabase']
    },
    {
      title: 'Tools',
      icon: ToolIcon,
      skills: ['Git', 'Github', 'VsCode', 'Visual Studio 2019', 'Postman', 'Composer', 'Mapbox', 'Android Studio', 'Oracle Virtual Box', 'Pycharm', 'Ms Teams', 'Discord']
    }
  ]

  return (
    <section id="skills" className="skills">
      <div className="section-header">
        <div className="header-top">
          <h2 className="section-title">
            <CodeIcon className="section-icon" />
            <span>Tech Stack</span>
          </h2>
          <div className="header-accent" />
        </div>
        <p className="section-subtitle">A collection of my technical skills and tools</p>
      </div>
      <div className="tech-stack">
        {techStack.map((category, index) => {
          const IconComponent = category.icon
          return (
            <div key={index} className="tech-category">
              <h3 className="tech-category-title">
                <IconComponent className="category-icon" />
                <span>{category.title}</span>
              </h3>
              <div className="tech-tags">
                {category.skills.map((skill, skillIndex) => {
                  const TechIconComponent = getTechIcon(skill)
                  const skillKey = `${index}-${skillIndex}`
                  const isHovered = hoveredSkill === skillKey
                  return (
                    <span
                      key={skillIndex}
                      className="tech-tag"
                      data-tooltip={skill}
                      onMouseEnter={() => setHoveredSkill(skillKey)}
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      <TechIconComponent className="tech-icon" />
                      <span className="tech-name">{skill}</span>
                      {isHovered && <span className="tooltip">{skill}</span>}
                    </span>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Skills
