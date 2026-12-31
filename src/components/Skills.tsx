import { useState } from 'react'
import { skills } from '../content'
import { Lines, useSeen } from './ui'

function Row({ title, items, open, onToggle, index }: { title: string; items: string[]; open: boolean; onToggle: () => void; index: number }) {
  const [ref, seen] = useSeen<HTMLLIElement>()
  return (
    <li ref={ref} className={`${seen ? 'is-seen' : ''} ${open ? 'is-open' : ''}`}>
      <h3>
        <button type="button" aria-expanded={open} aria-controls={`skill-${index}`} onClick={onToggle}>
          <span>{title}</span>
          <svg className="icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3 9 9M9 4v5H4" /></svg>
        </button>
      </h3>
      <div className="drawer" id={`skill-${index}`} inert={!open}>
        <ul>{items.map((s) => <li key={s}>{s}</li>)}</ul>
      </div>
    </li>
  )
}

export default function Skills() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section className="skills" id="skills">
      <Lines className="blue" lines={skills.heading} />
      <ul className="skill-rows">
        {skills.rows.map((r, i) => (
          <Row key={r.title} {...r} index={i} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
        ))}
      </ul>
    </section>
  )
}
