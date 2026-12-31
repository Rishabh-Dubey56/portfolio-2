import { useEffect, useState } from 'react'
import { nav, person } from '../content'

export default function Nav() {
  const [active, setActive] = useState(nav[0].id)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      setProgress(max > 0 ? scrollY / max : 0)
      const passed = nav.filter((n) => (document.getElementById(n.id)?.getBoundingClientRect().top ?? 1e9) < innerHeight * 0.5)
      setActive(passed.at(-1)?.id ?? nav[0].id)
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => { removeEventListener('scroll', update); removeEventListener('resize', update) }
  }, [])

  return (
    <header className={progress > 0.002 ? 'nav is-scrolled' : 'nav'}>
      <a className="logo" href="#home">{person.fullName}</a>
      <nav aria-label="Main">
        {nav.map((n) => <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? 'true' : undefined}>{n.label}</a>)}
      </nav>
      <i style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </header>
  )
}
