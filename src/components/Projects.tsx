import { projects, type Project } from '../content'
import Laptop from './Laptop'
import { Arrow, external, Lines, Reveal } from './ui'

function Item({ project: p, index }: { project: Project; index: number }) {
  const name = `${p.title} ${p.accent ?? ''}`.trim()
  return (
    <article className={index % 2 ? 'project is-flipped' : 'project'}>
      <Reveal className="shot">
        {p.image ? <img src={p.image} alt={`${name} screenshot`} loading="lazy" /> : <Laptop project={p} />}
      </Reveal>
      <Reveal className="about" delay={120}>
        <p className="kicker"><b>/</b> {String(index + 1).padStart(2, '0')} <i /> {p.category}</p>
        <h3>{p.title}{p.accent && <>{p.accentInline ? ' ' : <br />}<em>{p.accent}</em></>}</h3>
        <p className="sub">{p.subtitle}</p>
        <p className="desc">{p.description}</p>
        <p className="tech">{p.stack.join(' · ')}</p>
        {(p.live || p.code) && (
          <p className="go">
            {p.live && <a href={p.live} {...external} aria-label={`${name}, live website`}>Live website <Arrow /></a>}
            {p.code && <a href={p.code} {...external} aria-label={`${name} on GitHub`}>GitHub <Arrow /></a>}
          </p>
        )}
      </Reveal>
    </article>
  )
}

export default function Projects() {
  return (
    <section className="wrap projects" id="projects">
      <p className="pixel"><i />{projects.eyebrow}</p>
      <Lines lines={projects.heading} />
      {projects.items.map((p, i) => <Item key={p.title} project={p} index={i} />)}
    </section>
  )
}
