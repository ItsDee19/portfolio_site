import { useState } from 'react'
import { projects, projectFilters } from '../data/resume.js'

const glyphs = { runtime: '25', vendor: '⇉', avlys: 'Av.', container: '▤', filter: '≣' }
const ordered = [...projects].sort((a, b) => a.order - b.order)

function Project({ project }) {
  return (
    <li>
      <details className="project">
        <summary>
          <span aria-hidden="true" className={'print print-' + project.edition}><b>{glyphs[project.edition]}</b></span>
          <span className="project-title">
            <span className="small-meta">{project.category}</span>
            <strong>{project.name}</strong>
          </span>
          <span className="project-outcome">{project.outcome}</span>
          <span className="expand-mark" aria-hidden="true" />
        </summary>
        <div className="project-body">
          <p className="small-meta">{project.role}</p>
          <p className="project-intro">{project.blurb}</p>
          <ul className="notes">{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
          <p className="stack-line">{project.stack.join(' · ')}</p>
          {project.link && <a className="text-link" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} ↗</a>}
        </div>
      </details>
    </li>
  )
}

export default function Projects() {
  const [active, setActive] = useState('All')
  const visible = active === 'All' ? ordered : ordered.filter(project => project.tags.includes(active))
  return (
    <section className="work" id="projects" aria-labelledby="work-title">
      <div className="wrap">
        <header className="work-heading">
          <h2 id="work-title">Selected work<span className="period">.</span></h2>
          <p className="kicker" aria-live="polite">{visible.length} {visible.length === 1 ? 'project' : 'projects'}</p>
        </header>
        <div className="work-filters" role="group" aria-label="Filter projects">
          {projectFilters.map(filter => <button type="button" key={filter} onClick={() => setActive(filter)} aria-pressed={active === filter}>{filter}</button>)}
        </div>
        <ul className="project-list">{visible.map(project => <Project key={project.name} project={project} />)}</ul>
      </div>
    </section>
  )
}
