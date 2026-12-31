/* ------------------------------------------------------------------
   The opening: a dot drops in, grows into an "!", knocks the letters of
   the name into place and becomes its "I". The name then turns, letter
   by letter, into PORTFOLIO, which slides down to its hero position.
   Any click, key, wheel or touch skips it.
------------------------------------------------------------------- */
export type OpeningOptions = {
  word: HTMLElement
  dot: HTMLElement
  bar: HTMLElement
  glow: HTMLElement
  name: string
  title: string
  setWord: (w: string) => void
  onDone: () => void
}

const bounce = 'cubic-bezier(.34,1.56,.64,1)'
const drop = 'cubic-bezier(.55,0,.9,.5)'
const rise = 'cubic-bezier(.1,.6,.4,1)'

export function playOpening(o: OpeningOptions) {
  let cancelled = false
  const running = new Set<Animation>()
  const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
  const animate = (el: Element, frames: Keyframe[], opts: KeyframeAnimationOptions) => {
    const a = el.animate(frames, { fill: 'both', ...opts })
    running.add(a)
    return a.finished.catch(() => undefined)
  }

  const finish = () => {
    if (cancelled) return
    cancelled = true
    running.forEach((a) => a.cancel())
    events.forEach((e) => removeEventListener(e, finish))
    o.dot.hidden = o.bar.hidden = o.glow.hidden = true
    o.setWord(o.title)
    o.onDone()
  }
  const events = ['pointerdown', 'keydown', 'wheel', 'touchmove'] as const
  events.forEach((e) => addEventListener(e, finish, { passive: true }))

  const run = async () => {
    await document.fonts.ready
    if (cancelled) return
    const letters = [...o.word.children] as HTMLElement[]
    const box = o.word.getBoundingClientRect()
    const lift = innerHeight / 2 - (box.top + box.height / 2)
    const shift = `translateY(${lift}px)`
    running.add(o.word.animate([{ transform: shift }, { transform: shift }], { duration: 1, fill: 'both' }))
    letters.forEach((l) => running.add(l.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 1, fill: 'both' })))

    // Geometry of the "I" the exclamation mark turns into.
    const at = Math.max(0, o.name.toUpperCase().indexOf('I'))
    const size = parseFloat(getComputedStyle(o.word).fontSize)
    const cap = size * 0.7
    const r = letters[at].getBoundingClientRect()
    const x = r.left + r.width / 2
    const floor = r.top + r.height / 2 + cap / 2
    const d = size * 0.19
    const stem = size * 0.155
    for (const el of [o.dot, o.bar, o.glow]) { el.hidden = false; el.style.left = `${x}px`; el.style.top = `${floor}px` }
    o.dot.style.width = o.dot.style.height = `${d}px`
    o.bar.style.width = `${stem}px`
    o.bar.style.height = `${cap}px`
    o.glow.style.width = o.glow.style.height = `${size * 2.2}px`
    const flash = () => animate(o.glow, [{ opacity: 0 }, { opacity: 1, offset: 0.25 }, { opacity: 0.12 }], { duration: 620 })
    const dotAt = (y: number, sx = 1, sy = 1) => `translate(-50%,-100%) translateY(${y}px) scale(${sx},${sy})`
    const barAt = (deg: number, len: number, gap = d * 1.25) => `translate(-50%,-100%) translateY(${-gap}px) rotate(${deg}deg) scaleY(${len})`
    o.bar.style.transformOrigin = `50% calc(100% + ${d * 0.75}px)`

    animate(o.bar, [{ opacity: 0 }, { opacity: 0 }], { duration: 1 })
    await animate(o.dot, [{ transform: dotAt(-floor - d, 0.9, 1.15), easing: drop }, { transform: dotAt(0) }], { duration: 420 })
    if (cancelled) return
    flash()
    await animate(o.dot, [
      { transform: dotAt(0, 1.5, 0.5), easing: rise },
      { transform: dotAt(-cap * 0.8), easing: drop },
      { transform: dotAt(0, 1.25, 0.75), easing: 'ease-out' },
      { transform: dotAt(0) },
    ], { duration: 820 })
    if (cancelled) return
    flash()
    await animate(o.bar, [{ opacity: 1, transform: barAt(0, 0) }, { opacity: 1, transform: barAt(0, 0.62) }], { duration: 420, easing: bounce })
    await wait(160)
    if (cancelled) return

    // Swing left, then right, knocking the letters in on each side.
    const enter = (l: HTMLElement, i: number, side: number) =>
      animate(l, [
        { opacity: 0, transform: `translate(${side * size * 1.1}px,${-size * 0.75}px) rotate(${side * 150}deg)` },
        { opacity: 1, offset: 0.25 },
        { opacity: 1, transform: 'none' },
      ], { duration: 620, delay: i * 95, easing: 'cubic-bezier(.3,1.3,.5,1)' })
    const swing = (from: number, to: number) =>
      animate(o.bar, [{ opacity: 1, transform: barAt(from, 0.62) }, { opacity: 1, transform: barAt(to, 0.62) }], { duration: 330, easing: 'cubic-bezier(.5,0,.3,1.3)' })
    await swing(0, -62)
    if (cancelled) return
    flash()
    const left = letters.slice(0, at).reverse().map((l, i) => enter(l, i, -1))
    await wait(260)
    await swing(-62, 62)
    if (cancelled) return
    flash()
    const right = letters.slice(at + 1).map((l, i) => enter(l, i, 1))
    await wait(420)
    await swing(62, 0)
    await Promise.all([
      ...left, ...right,
      animate(o.bar, [{ opacity: 1, transform: barAt(0, 0.62) }, { opacity: 1, transform: barAt(0, 1, 0) }], { duration: 260, easing: 'ease-in-out' }),
      animate(o.dot, [{ transform: dotAt(0) }, { transform: dotAt(0, 0.6, 0.6) }], { duration: 260 }),
    ])
    if (cancelled) return
    animate(letters[at], [{ opacity: 1 }, { opacity: 1 }], { duration: 1 })
    o.bar.hidden = o.dot.hidden = true
    await wait(650)

    // RISHABH becomes PORTFOLIO one letter at a time.
    for (let i = 1; i <= o.title.length; i++) {
      if (cancelled) return
      o.setWord(o.title.slice(0, i) + o.name.toUpperCase().slice(i))
      await wait(95)
    }
    await wait(320)
    if (cancelled) return
    await animate(o.word, [{ transform: shift }, { transform: 'none' }], { duration: 760, easing: 'cubic-bezier(.65,0,.2,1)' })
    finish()
  }
  run()
  return () => { cancelled = true; running.forEach((a) => a.cancel()); events.forEach((e) => removeEventListener(e, finish)) }
}
