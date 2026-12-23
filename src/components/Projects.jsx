import { useState, useEffect, useRef } from 'react'
import './Projects.scss'
import { FolderIcon, StarIcon, ChevronLeftIcon, ChevronRightIcon, CarouselIcon, GridIcon, TableIcon } from './Icons'
import ProjectModal from './ProjectModal'
import project1 from '../assets/projects/Project1.png'
import project2 from '../assets/projects/Project2.png'
import project3 from '../assets/projects/Project3.png'
import project4 from '../assets/projects/Project4.png'
import project5 from '../assets/projects/Project5.png'
import project6 from '../assets/projects/Project6.png'
import project7 from '../assets/projects/Project7.png'
import project8 from '../assets/projects/project8.png'
import project9 from '../assets/projects/project9.png'
import project10 from '../assets/projects/project10.png'
import project11 from '../assets/projects/project11.png'
import hrSystem from '../assets/projects/hr-system.jpg'
import loanSystem from '../assets/projects/loan-system.jpg'
import payrollSystem from '../assets/projects/payroll-system.jpg'
import inventorySystem from '../assets/projects/inventory-system.jpg'
import disabilityData from '../assets/projects/disability-data.jpg'
import siteCms from '../assets/projects/cms.jpg'


function Projects() {
  const [projectsCount, setProjectsCount] = useState(0)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [hoveredProject, setHoveredProject] = useState(null)
  const [viewMode, setViewMode] = useState('carousel') // 'carousel', 'grid', 'table'
  const [selectedProject, setSelectedProject] = useState(null)
  const scrollContainerRef = useRef(null)

  const projects = [
    {
      id: 1,
      title: 'Royal Global Food',
      description: 'Australia Sydney-based food importer, distributor, and wholesaler.',
      technologies: ['Shopify', 'Liquid'],
      image: project5,
      featured: true,
      color: '#ff0b44ff'
    },
    {
      id: 12,
      title: 'Enterprise HR System',
      description: 'Employee records, attendance, leave, overtime, and workforce analytics for a multi-site company.',
      technologies: ['Laravel', 'React', 'MySQL'],
      image: hrSystem,
      video: '/demos/hr-system.mp4',
      featured: true,
      color: '#2563eb'
    },
    {
      id: 13,
      title: 'Payroll System',
      description: 'Desktop payroll with cutoff runs, 13th month pay, bonuses, and government contributions.',
      technologies: ['Rust', 'egui', 'Axum', 'MySQL'],
      image: payrollSystem,
      video: '/demos/payroll-system.mp4',
      featured: true,
      color: '#0f766e'
    },
    {
      id: 14,
      title: 'Loan Management System',
      description: 'Employee loans, cash advances, approvals, and aging reports.',
      technologies: ['Laravel', 'React', 'MySQL'],
      image: loanSystem,
      video: '/demos/loan-system.mp4',
      featured: true,
      color: '#7c3aed'
    },
    {
      id: 15,
      title: 'Inventory System',
      description: 'Item stock, warehouses, and stock movement tracking.',
      technologies: ['Laravel', 'React', 'MySQL'],
      image: inventorySystem,
      video: '/demos/inventory-system.mp4',
      featured: true,
      color: '#ea580c'
    },
    {
      id: 16,
      title: 'Disability Data & Results Monitoring',
      description: 'Agency plans, building accessibility assessments, and citizen concerns in one platform.',
      technologies: ['Laravel', 'Next.js', 'TypeScript', 'MySQL'],
      image: disabilityData,
      video: '/demos/disability-data.mp4',
      featured: true,
      color: '#1e40af'
    },
    {
      id: 17,
      title: 'Government Website CMS',
      description: 'Content, page, and approval workflow management for public websites.',
      technologies: ['Laravel', 'Vue', 'TypeScript'],
      image: siteCms,
      video: '/demos/cms.mp4',
      featured: true,
      color: '#0284c7'
    },
    {
      id: 8,
      title: 'CDC – HRIS',
      description: 'Human Resource Information System for Clark Development Center.',
      technologies: ['Laravel', 'Blade', 'MySQL'],
      image: project9,
      video: '/demos/gov-hris.mp4',
      featured: true,
      color: '#8e44ad'
    },
    {
      id: 9,
      title: 'CDC-JOBSSEEKER',
      description: 'Job portal and recruitment application for Clark Development Corporation.',
      technologies: ['Laravel', 'Vue', 'MySQL'],
      image: project8,
      video: '/demos/jobs-portal.mp4',
      featured: true,
      color: '#2980b9'
    },
    {
      id: 10,
      title: 'NYC – PYDI',
      description: 'PYDI Management System for National Youth Commission Youth Development Indicator.',
      technologies: ['Laravel', 'Blade', 'MySQL'],
      image: project10,
      video: '/demos/youth-data.mp4',
      featured: true,
      color: '#c0392b'
    },
    {
      id: 11,
      title: 'NDC Mockup',
      description: 'Landing page platform for National Development Corporation.',
      technologies: ['Wordpress', 'GWT', 'Mapbox'],
      image: project11, // placeholder
      featured: true,
      color: '#27ae60'
    },
    {
      id: 3,
      title: 'PlayBright',
      description: 'Interactive learning platform for special learners.',
      technologies: ['React', 'SCSS', 'Express', 'Firebase'],
      image: project3,
      video: '/demos/playbright.mp4',
      featured: true,
      color: '#9B59B6'
    },
    {
      id: 5,
      title: 'Gzing App',
      description: 'Smart navigation app with real-time traffic, SOS, and route planning.',
      technologies: ['Kotlin', 'Laravel', 'Blade', 'Mapbox'],
      image: project1,
      video: '/demos/gzing.mp4',
      featured: false,
      color: '#F5F5DC'
    },
    {
      id: 2,
      title: 'TechnoMatch',
      description: 'Gamified programming quiz and coding challenge platform.',
      technologies: ['React', 'Monaco', 'Judge0', 'Socket.io'],
      image: project2,
      featured: false,
      color: '#d22b2bff'
    },
    {
      id: 7,
      title: 'Eye in the Sky',
      description: 'Web-based security and surveillance management system.',
      technologies: ['PHP', 'MySQL', 'JavaScript', 'HTML',],
      image: project7,
      featured: false,
      color: '#f65200ff'
    },
    {
      id: 6,
      title: 'Gracious Smile Dental Clinic',
      description: 'Clinic management system for dental services.',
      technologies: ['Laravel', 'MySQL', 'Blade', 'PWA'],
      image: project6,
      featured: false,
      color: '#0a89e3ff'
    },
    {
      id: 4,
      title: 'BakedbyC',
      description: 'Online ordering and tracking system for a bakery.',
      technologies: ['PHP', 'MySQL', 'JavaScript', 'HTML'],
      image: project4,
      featured: false,
      color: '#d99560ff'
    },
  ]


  useEffect(() => {
    const count = projects.length
    setProjectsCount(count)
    localStorage.setItem('portfolioProjects', count.toString())
    window.dispatchEvent(new CustomEvent('portfolioStatsUpdate'))
  }, [projects.length])

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 360
      const newScrollLeft = scrollContainerRef.current.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount)
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      })
    }
  }

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-header">
          <div className="header-top">
            <h2 className="section-title">
              <FolderIcon className="section-icon" />
              <span>Projects</span>
            </h2>
            <div className="header-accent" />
            <div className="view-toggles">
              <button
                className={`toggle-btn ${viewMode === 'carousel' ? 'active' : ''}`}
                onClick={() => setViewMode('carousel')}
                title="Carousel View"
              >
                <CarouselIcon />
              </button>
              <button
                className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
                title="Grid View"
              >
                <GridIcon />
              </button>
              <button
                className={`toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
                onClick={() => setViewMode('table')}
                title="Table View"
              >
                <TableIcon />
              </button>
            </div>
          </div>
          <p className="section-subtitle">Explore my recent projects and technical achievements</p>
        </div>

        <div className={`projects-wrapper view-${viewMode}`}>
          <div className="projects-scroll-container" ref={scrollContainerRef} onScroll={handleScroll}>
            <div className="projects-scroll">
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  className={`project-card ${hoveredProject === project.id ? 'hovered' : ''}`}
                  onMouseEnter={() => setHoveredProject(project.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                  onClick={() => setSelectedProject(project)}
                  style={{ '--project-color': project.color, '--animation-order': index }}
                >
                  {project.featured && (
                    <div className="featured-corner">
                      <StarIcon className="corner-star" />
                    </div>
                  )}

                  <div className="project-visual">
                    <div className="visual-frame">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="project-image"
                        onError={(e) => {
                          e.target.style.display = 'none'
                          e.target.nextSibling.style.display = 'flex'
                        }}
                      />
                      <div className="placeholder-image" style={{ display: 'none' }}>
                        <span className="image-text">{project.title}</span>
                      </div>
                      <div className="image-overlay" />
                    </div>
                  </div>

                  <div className="project-details">
                    <div className="details-header">
                      <h3 className="project-title">{project.title}</h3>
                    </div>

                    <p className="project-description">{project.description}</p>

                    <div className="project-tech">
                      {project.technologies.slice(0, 4).map((tech, techIndex) => (
                        <span key={techIndex} className="tech-badge">
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="tech-more">+{project.technologies.length - 4}</span>
                      )}
                    </div>

                    <button
                      className="project-demo-btn"
                      onClick={(e) => { e.stopPropagation(); setSelectedProject(project) }}
                      aria-label={`Open demo for ${project.title}`}
                    >
                      <span className="demo-btn-dot" />
                      {project.video ? 'Watch Demo' : 'View Demo'}
                    </button>
                  </div>

                  <div className="project-number">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {viewMode === 'carousel' && canScrollLeft && (
            <button
              className="nav-button nav-left"
              onClick={() => scroll('left')}
              aria-label="Scroll left"
            >
              <ChevronLeftIcon className="nav-icon" />
            </button>
          )}

          {viewMode === 'carousel' && canScrollRight && (
            <button
              className="nav-button nav-right"
              onClick={() => scroll('right')}
              aria-label="Scroll right"
            >
              <ChevronRightIcon className="nav-icon" />
            </button>
          )}
        </div>

        {/* <div className="projects-footer">
          <div className="footer-stat">

          </div>
          <a href="https://github.com/koise?tab=repositories" className="view-more">
            <span>View All Projects</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 10H16M12 6L16 10L12 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div> */}
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  )
}

export default Projects