import { useEffect, useRef, useState, type FormEvent } from 'react'
import { play } from '../content'
import { allowed, Breakout, type GameState } from '../lib/breakout'
import { reducedMotion, Reveal } from './ui'

export default function Play() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const game = useRef<Breakout | null>(null)
  const [state, setState] = useState<GameState>({ mode: 'demo', balls: 3 })
  const [lines, setLines] = useState(play.bricks)

  useEffect(() => {
    const g = (game.current = new Breakout(canvas.current!, play.bricks, setState))
    let visible = false
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !(reducedMotion() && g.state.mode === 'demo')) g.start()
      else g.stop()
      g.draw()
    }, { threshold: 0.25 })
    io.observe(canvas.current!)
    const keys = (e: KeyboardEvent) => {
      const dir = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0
      if (!dir || !visible || (e.target as Element).matches('input')) return
      if (e.type === 'keydown') { g.start(); g.steer(dir); e.preventDefault() } else g.steer(0)
    }
    const resize = () => g.draw()
    addEventListener('keydown', keys)
    addEventListener('keyup', keys)
    addEventListener('resize', resize)
    return () => {
      g.stop(); io.disconnect()
      removeEventListener('keydown', keys); removeEventListener('keyup', keys); removeEventListener('resize', resize)
    }
  }, [])

  const aim = (e: React.PointerEvent) => {
    const r = canvas.current!.getBoundingClientRect()
    game.current!.start()
    game.current!.point((e.clientX - r.left) / r.width)
  }
  const submit = (e: FormEvent) => { e.preventDefault(); game.current!.setLines(lines) }
  const reset = () => { setLines(play.bricks); game.current!.setLines(play.bricks) }

  return (
    <section className="play" id="play">
      <p className="pixel chip"><svg viewBox="0 0 14 10" aria-hidden="true"><rect width="14" height="10" rx="3" /><path d="M4.500 3v4M2.500 5h4" /><circle cx="10" cy="5" r="1.2" /></svg>{play.badge}</p>
      <Reveal as="h2">{play.heading}</Reveal>
      <p className="how">{play.text}</p>

      <div className="arena">
        <div className="arena-top">
          <b>{play.label}</b>
          <span className="mono" aria-label={`${state.balls} balls left`}>Balls {[0, 1, 2].map((i) => <i key={i} className={i < state.balls ? 'on' : ''} />)}</span>
        </div>
        <div className="field">
          <canvas ref={canvas} role="img" aria-label={`Brick breaker game. The bricks spell ${play.bricks.join(' ')}.`} onPointerMove={aim} onPointerDown={aim} />
          {state.mode === 'demo' && <><span className="mono demo">Auto-play demo</span><span className="cue">Click or move to play</span></>}
        </div>
        <form onSubmit={submit}>
          {lines.map((l, i) => (
            <input key={i} value={l} maxLength={8} aria-label={`Brick text, line ${i + 1}`} onChange={(e) => setLines(lines.map((v, j) => (j === i ? allowed(e.target.value) : v)))} />
          ))}
          <button type="submit">Materialize custom text</button>
          <button type="button" className="again" aria-label="Reset the game" onClick={reset}><svg className="icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.500 4.5A4 4 0 1 1 2 7M2.200 1.8v2.900h2.900" /></svg></button>
        </form>
      </div>

      <Reveal className="record">
        <dl>{play.record.map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}</dl>
        <ul>{play.experience.map((x) => <li key={x.title}><small>{x.place}</small><h3>{x.title}</h3><p>{x.text}</p></li>)}</ul>
      </Reveal>
    </section>
  )
}
