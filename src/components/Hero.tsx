import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { person } from '../content'
import { playOpening } from '../lib/opening'
import { portraitParticles } from '../lib/particles'
import portraitMap from '../portrait-map.webp'
import { reducedMotion } from './ui'

const TITLE = 'PORTFOLIO'
const shouldOpen = () => !reducedMotion() && scrollY < 10 && !location.hash

export default function Hero() {
  const [open] = useState(shouldOpen)
  const [word, setWord] = useState(open ? person.firstName.toUpperCase() : TITLE)
  const [ready, setReady] = useState(!open)
  const [flat, setFlat] = useState(false) // no WebGL: show the still picture
  const canvas = useRef<HTMLCanvasElement>(null)
  const title = useRef<HTMLDivElement>(null)
  const dot = useRef<HTMLElement>(null)
  const bar = useRef<HTMLElement>(null)
  const glow = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (!open) return
    document.documentElement.dataset.opening = ''
    const stop = playOpening({
      word: title.current!, dot: dot.current!, bar: bar.current!, glow: glow.current!,
      name: person.firstName, title: TITLE, setWord, onDone: () => setReady(true),
    })
    return () => { stop(); delete document.documentElement.dataset.opening }
  }, [open])

  useEffect(() => {
    if (!ready) return
    delete document.documentElement.dataset.opening
    let raf = 0, alive = true
    const still = reducedMotion()
    portraitParticles(canvas.current!, portraitMap).then((draw) => {
      if (!alive) return
      if (!draw) { setFlat(true); return }
      const t0 = performance.now()
      const frame = (now: number) => {
        const h = canvas.current!.clientHeight
        if (scrollY < h) {
          const t = (now - t0) / 1000
          draw(still ? 1 : Math.min(1, t / 2.6), still ? 0 : Math.min(1, scrollY / (h * 0.42)), still ? 0 : t)
        }
        raf = requestAnimationFrame(frame)
      }
      raf = requestAnimationFrame(frame)
    }).catch(() => setFlat(true))
    return () => { alive = false; cancelAnimationFrame(raf) }
  }, [ready])

  return (
    <section className={ready ? 'hero is-ready' : 'hero'} id="home">
      <canvas ref={canvas} role="img" aria-label={`Portrait of ${person.fullName}`} hidden={flat} />
      {flat && <img className="flat" src={portraitMap} alt={`Portrait of ${person.fullName}`} />}
      <h1 className="sr">{person.fullName}, {person.role.join(' ')}. Portfolio</h1>
      <div className="wordmark" ref={title} aria-hidden="true">{[...word].map((l, i) => <span key={i}>{l}</span>)}</div>
      <p className="tagline"><b>{person.role[0]}</b> <i>{person.role[1]}</i></p>
      <i className="o-glow" ref={glow} hidden /><i className="o-bar" ref={bar} hidden /><i className="o-dot" ref={dot} hidden />
    </section>
  )
}
