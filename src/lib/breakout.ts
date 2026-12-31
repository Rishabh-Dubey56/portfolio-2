/* Brick breaker whose bricks spell two lines of text in a 5×7 bitmap font. */

// One byte per column, lowest bit at the top.
const FONT: Record<string, string> = {
  A: '7c1211127c', B: '7f49494936', C: '3e41414122', D: '7f4141413e', E: '7f49494941', F: '7f09090901', G: '3e4149497a',
  H: '7f0808087f', I: '41417f4141', J: '2040413f01', K: '7f08142241', L: '7f40404040', M: '7f020c027f', N: '7f0408107f',
  O: '3e4141413e', P: '7f09090906', Q: '3e4151215e', R: '7f09192946', S: '4649494931', T: '01017f0101', U: '3f4040403f',
  V: '1f2040201f', W: '3f4038403f', X: '6314081463', Y: '0708700807', Z: '6151494543',
  0: '3e4141413e', 1: '00427f4000', 2: '4261514946', 3: '2141454b31', 4: '1814127f10', 5: '2745454539', 6: '3c4a494930',
  7: '0171090503', 8: '3649494936', 9: '064949291e',
  '+': '08083e0808', '-': '0808080808', '/': '2010080402', '.': '0060600000', '!': '00005f0000', '&': '3649552250', '#': '147f147f14', "'": '0005030000',
}
export const allowed = (s: string) => [...s.toUpperCase()].filter((c) => c === ' ' || c in FONT).join('').slice(0, 8)

export type GameState = { mode: 'demo' | 'play'; balls: number }
type Brick = { x: number; y: number; alive: boolean }
type Bit = { x: number; y: number; vx: number; vy: number; life: number }

const W = 1024, H = 577, UNIT = 18.45 // canvas size and brick pitch measured from the reference
const PADDLE = { w: 203, h: 17, y: 535 }, R = 10

export class Breakout {
  private ctx: CanvasRenderingContext2D
  private bricks: Brick[] = []
  private bits: Bit[] = []
  private cell = UNIT
  private x = W / 2
  private aim: number | null = null
  private keys = 0
  private ball = { x: 0, y: 0, vx: 0, vy: 0 }
  private raf = 0
  private last = 0
  private hold = 0
  state: GameState = { mode: 'demo', balls: 3 }

  constructor(private canvas: HTMLCanvasElement, private lines: string[], private onState: (s: GameState) => void) {
    this.ctx = canvas.getContext('2d')!
    this.build()
    this.serve()
    this.draw()
  }

  setLines(lines: string[]) { this.lines = lines; this.reset() }
  reset() { this.build(); this.serve(); this.set({ mode: this.state.mode, balls: 3 }); this.draw() }

  start() {
    if (this.raf) return
    this.last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min((now - this.last) / 1000, 0.033)
      this.last = now
      for (let i = 0; i < 3; i++) this.step(dt / 3)
      this.draw()
      this.raf = requestAnimationFrame(tick)
    }
    this.raf = requestAnimationFrame(tick)
  }
  stop() { cancelAnimationFrame(this.raf); this.raf = 0 }

  /** Pointer position as a fraction of the canvas width. */
  point(f: number) { this.takeOver(); this.aim = f * W }
  steer(dir: number) { if (dir) this.takeOver(); this.keys = dir; if (dir) this.aim = null }

  private takeOver() { if (this.state.mode === 'demo') this.set({ mode: 'play', balls: 3 }) }
  private set(s: GameState) { this.state = s; this.onState(s) }

  private build() {
    const lines = this.lines.filter((l) => l.trim())
    const cols = Math.max(1, ...lines.map((l) => l.length * 6 - 1))
    this.cell = Math.min(UNIT, (W * 0.92) / cols)
    this.bricks = lines.flatMap((line, row) => {
      const left = (W - (line.length * 6 - 1) * this.cell) / 2
      const top = 53 + row * this.cell * 10
      return [...line.toUpperCase()].flatMap((ch, i) => {
        const hex = FONT[ch] ?? '0000000000'
        const out: Brick[] = []
        for (let c = 0; c < 5; c++) {
          const byte = parseInt(hex.slice(c * 2, c * 2 + 2), 16)
          for (let r = 0; r < 7; r++) if (byte & (1 << r)) out.push({ x: left + (i * 6 + c) * this.cell, y: top + r * this.cell, alive: true })
        }
        return out
      })
    })
  }

  private serve() {
    const a = (Math.random() - 0.5) * 0.9
    this.ball = { x: this.x, y: PADDLE.y - R - 1, vx: Math.sin(a) * 430, vy: -Math.cos(a) * 430 }
    this.hold = 0.5
  }

  private step(dt: number) {
    const b = this.ball
    const half = PADDLE.w / 2
    let target = this.x
    if (this.state.mode === 'demo') target = b.x + Math.sin(b.y / 60) * 50
    else if (this.keys) target = this.x + this.keys * 900 * dt * 6
    else if (this.aim !== null) target = this.aim
    this.x += (target - this.x) * Math.min(1, dt * (this.state.mode === 'demo' ? 9 : 22))
    this.x = Math.max(half + 6, Math.min(W - half - 6, this.x))

    this.bits = this.bits.filter((p) => (p.life -= dt) > 0)
    this.bits.forEach((p) => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 600 * dt })

    if (this.hold > 0) { this.hold -= dt; b.x = this.x; return }
    b.x += b.vx * dt
    b.y += b.vy * dt
    if (b.x < R || b.x > W - R) { b.vx = Math.abs(b.vx) * (b.x < R ? 1 : -1); b.x = Math.max(R, Math.min(W - R, b.x)) }
    if (b.y < R) { b.vy = Math.abs(b.vy); b.y = R }
    if (b.vy > 0 && b.y + R > PADDLE.y && b.y < PADDLE.y + PADDLE.h && Math.abs(b.x - this.x) < half + R) {
      const a = ((b.x - this.x) / half) * 1.05
      b.vx = Math.sin(a) * 460; b.vy = -Math.cos(a) * 460; b.y = PADDLE.y - R
    }
    const s = this.cell - 2
    for (const k of this.bricks) {
      if (!k.alive) continue
      const nx = Math.max(k.x, Math.min(b.x, k.x + s)), ny = Math.max(k.y, Math.min(b.y, k.y + s))
      const dx = b.x - nx, dy = b.y - ny
      if (dx * dx + dy * dy > R * R) continue
      k.alive = false
      if (Math.abs(dx) > Math.abs(dy)) b.vx = Math.abs(b.vx) * Math.sign(dx || 1)
      else b.vy = Math.abs(b.vy) * Math.sign(dy || 1)
      for (let i = 0; i < 4; i++) this.bits.push({ x: k.x + s / 2, y: k.y + s / 2, vx: (Math.random() - 0.5) * 260, vy: -Math.random() * 160, life: 0.45 })
      break
    }
    if (this.bricks.length && this.bricks.every((k) => !k.alive)) { this.build(); this.serve() }
    if (b.y > H + 30) {
      if (this.state.mode === 'demo') this.serve()
      else if (this.state.balls > 1) { this.set({ mode: 'play', balls: this.state.balls - 1 }); this.serve() }
      else { this.build(); this.serve(); this.set({ mode: 'play', balls: 3 }) }
    }
  }

  draw() {
    const { ctx, canvas } = this
    const k = (canvas.clientWidth * Math.min(devicePixelRatio || 1, 2)) / W
    if (!k) return
    const w = Math.round(W * k), h = Math.round(H * k)
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
    ctx.setTransform(k, 0, 0, k, 0, 0)
    ctx.clearRect(0, 0, W, H)
    ctx.fillStyle = '#fbfbff'
    const s = this.cell - 2
    ctx.beginPath()
    for (const b of this.bricks) if (b.alive) ctx.rect(b.x, b.y, s, s)
    ctx.fill()
    ctx.fillStyle = '#ff8a5f'
    for (const p of this.bits) { ctx.globalAlpha = p.life / 0.45; ctx.fillRect(p.x - 2, p.y - 2, 4, 4) }
    ctx.globalAlpha = 1
    ctx.beginPath(); ctx.roundRect(this.x - PADDLE.w / 2, PADDLE.y, PADDLE.w, PADDLE.h, PADDLE.h / 2); ctx.fill()
    ctx.fillStyle = '#ff7a63'
    ctx.beginPath(); ctx.arc(this.ball.x, this.ball.y, R, 0, 7); ctx.fill()
  }
}
