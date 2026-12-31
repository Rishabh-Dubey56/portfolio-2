import type { Project } from '../content'

/** Stand-in picture for a project without a screenshot: a laptop on a dark desk showing its title. */
export default function Laptop({ project }: { project: Project }) {
  return (
    <div className="scene" aria-hidden="true">
      <div className="laptop">
        <div className="screen">
          <div className="side">{[...Array(8)].map((_, i) => <i key={i} />)}</div>
          <div className="page">
            <small>{project.category}</small>
            <strong>{project.title} {project.accent}</strong>
            <p>{project.subtitle}</p>
            <div>{project.stack.slice(0, 6).map((s) => <span key={s}>{s}</span>)}</div>
          </div>
        </div>
        <div className="deck" />
      </div>
    </div>
  )
}
