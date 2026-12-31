import { useEffect, useRef } from 'react'
import { intro } from '../content'
import { reducedMotion, Reveal } from './ui'

const words = intro.text.split('*').flatMap((part, i) =>
  part.split(/(?<=\s)/).filter(Boolean).map((w) => ({ w, bold: i % 2 === 1 })))

export default function Intro() {
  const card = useRef<HTMLParagraphElement>(null)

  // Words light up one after the other as the card scrolls through the screen.
  useEffect(() => {
    if (reducedMotion()) return
    const spans = [...card.current!.children] as HTMLElement[]
    const update = () => {
      const r = card.current!.getBoundingClientRect()
      const p = (innerHeight * 0.92 - r.top) / (innerHeight * 0.55)
      spans.forEach((s, i) => { s.style.opacity = String(Math.max(0.08, Math.min(1, (p * (spans.length + 6) - i) / 6))) })
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => { removeEventListener('scroll', update); removeEventListener('resize', update) }
  }, [])

  return (
    <section className="intro" id="about">
      <div>
        <p className="tiny">{intro.eyebrow}</p>
        <Reveal as="h2" className="giant">{intro.heading}</Reveal>
      </div>
      <div className="glass">
        <p ref={card}>{words.map(({ w, bold }, i) => (bold ? <b key={i}>{w}</b> : <span key={i}>{w}</span>))}</p>
      </div>
    </section>
  )
}
