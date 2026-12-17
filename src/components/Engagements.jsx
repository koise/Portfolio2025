import './Engagements.scss'
import { BriefcaseIcon, CalendarIcon, MicrophoneIcon, MonitorIcon } from './Icons'

function Engagements() {
  const engagements = [
    {
      title: 'Software Engineer — MGM Blendwell Corporation',
      date: 'Current',
      type: 'work',
      icon: MonitorIcon,
      description: 'Administer the production servers on Microsoft Azure behind a Fortinet firewall, run the CI/CD pipeline, oversee the server architecture, and develop across five completed internal business systems.'
    },
    {
      title: 'Contractual Software Developer',
      date: 'Dec 2025 – Present',
      type: 'work',
      icon: BriefcaseIcon,
      description: 'Built a Rust payroll system for Gintong Ari-Arian Realty & Development, and government web systems for the National Council on Disability Affairs and Clark Development Center.'
    },
    {
      title: 'Code the Laravel Way: Guest Speaker',
      date: 'Nov 2025',
      type: 'event',
      icon: MicrophoneIcon,
      description: 'Sharing Laravel best practices'
    },
    {
      title: 'Shopify Admin Assistant — Royal Global Food',
      date: 'Sep – Dec 2025',
      type: 'work',
      icon: MonitorIcon,
      description: 'Improved the storefront UI/UX and automated order processing and AU Post logistics.'
    },
    {
      title: 'Freelance Development',
      date: 'Sep 2023',
      type: 'work',
      icon: BriefcaseIcon,
      description: 'Independent web development projects'
    },
    {
      title: 'Hello World!',
      date: 'Aug 2022',
      type: 'milestone',
      icon: CalendarIcon,
      description: 'Started development journey'
    }
  ]

  return (
    <section id="engagements" className="engagements">
      <div className="section-header">
        <div className="header-top">
          <h2 className="section-title">
            <BriefcaseIcon className="section-icon" />
            <span>Engagements</span>
          </h2>
          <div className="header-accent" />
        </div>
        <p className="section-subtitle">My professional journey, roles, and milestones</p>
      </div>
      <div className="timeline">
        {engagements.map((engagement, index) => {
          const IconComponent = engagement.icon
          const isCurrent = engagement.date === 'Current'
          const isLast = index === engagements.length - 1

          return (
            <div key={index} className={`timeline-item ${isCurrent ? 'active' : ''}`}>
              <div className="timeline-marker">
                <div className="marker-outer">
                  <IconComponent className="marker-icon" />
                </div>
                {!isLast && <div className="timeline-line" />}
              </div>

              <div className="timeline-content">
                <div className="content-card">
                  <div className="card-header">
                    <h3 className="engagement-title">{engagement.title}</h3>
                    <span className={`engagement-date ${isCurrent ? 'current' : ''}`}>
                      {engagement.date}
                    </span>
                  </div>
                  <p className="engagement-description">{engagement.description}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Engagements