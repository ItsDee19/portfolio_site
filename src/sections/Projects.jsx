import { useState } from 'react'
import SectionHeading from '../components/SectionHeading.jsx'
import { projects, projectFilters } from '../data/resume.js'

/**
 * Projects — filterable card grid.
 * Filters map to the tags on each project (side project vs. professional
 * work). Hovering or focusing a card slides open the detail list; cards
 * re-enter with a small cascade whenever the filter changes.
 */
export default function Projects() {
  const [active, setActive] = useState('All')

  const visible =
    active === 'All' ? projects : projects.filter((p) => p.tags.includes(active))

  return (
    <section className="section proj" id="projects">
      <div className="wrap">
        <SectionHeading
          route="projects"
          title="Selected work"
          lede="A side project with a public repo, plus the production systems I've built at Blue Yonder."
        />

        <div className="proj__filters" data-reveal role="group" aria-label="Filter projects">
          {projectFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`proj__filter ${active === filter ? 'proj__filter--on' : ''}`}
              aria-pressed={active === filter}
              onClick={() => setActive(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <ul className="proj__grid" key={active}>
          {visible.map((project, i) => (
            <li
              className="proj-card"
              key={project.name}
              style={{ '--d': `${i * 70}ms` }}
              tabIndex={0}
              data-tilt
            >
              <div className="proj-card__top">
                <h3 className="proj-card__name">{project.name}</h3>
                <p className="proj-card__role">{project.role}</p>
              </div>

              <p className="proj-card__blurb">{project.blurb}</p>

              {/* slides open on hover / keyboard focus */}
              <div className="proj-card__more">
                <ul className="proj-card__details">
                  {project.details.map((detail) => (
                    <li key={detail.slice(0, 40)}>{detail}</li>
                  ))}
                </ul>
              </div>

              <footer className="proj-card__foot">
                <ul className="proj-card__stack">
                  {project.stack.map((tech) => (
                    <li className="proj-card__tech" key={tech}>
                      {tech}
                    </li>
                  ))}
                </ul>

                {project.link ? (
                  <a
                    className="proj-card__link"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {project.linkLabel} ↗
                  </a>
                ) : (
                  <span className="proj-card__private">internal · {'\u00A0'}Blue Yonder</span>
                )}
              </footer>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
