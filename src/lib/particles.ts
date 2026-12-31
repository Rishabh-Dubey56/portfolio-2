/* ------------------------------------------------------------------
   The hero portrait: thousands of dots whose brightness follows the
   photo. They gather into the picture and blow apart on scroll.
   All movement happens on the graphics card.
------------------------------------------------------------------- */
const STAGE = { w: 1440, h: 900, cx: 629 } // the coordinates portrait-map.webp was drawn in
const STEP = 2.5

const VERT = `
attribute vec2 home; attribute vec4 seed; attribute float tone;
uniform vec2 res; uniform vec3 fit; uniform float gather, scatter, time, dpr;
varying float a;
float ease(float t){ t=clamp(t,0.,1.); return t*t*(3.-2.*t); }
void main(){
  vec2 to = vec2(fit.x + home.x*fit.z, fit.y + home.y*fit.z);
  vec2 drift = vec2(sin(time*.6+seed.z*40.), cos(time*.5+seed.w*40.))*14.;
  vec2 loose = seed.xy*res + drift;
  float g = ease(gather*1.7 - seed.z*.7);
  float s = ease(scatter*1.9 - seed.w*.7);
  vec2 p = mix(loose, to, g);
  p = mix(p, seed.wx*res + drift, s);
  a = tone * mix(.55, 1., g) * mix(1., .6, s) * ease(gather*6.);
  gl_Position = vec4(p/res*vec2(2.,-2.)+vec2(-1.,1.), 0., 1.);
  gl_PointSize = max(1.5, (tone>.5 ? 2.3 : 1.9)*max(fit.z,.75))*dpr;
}`
const FRAG = `precision mediump float; varying float a; void main(){ gl_FragColor = vec4(.97,.97,1.,1.)*a; }`

export async function portraitParticles(canvas: HTMLCanvasElement, src: string) {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false })
  if (!gl) return null

  const img = new Image()
  img.src = src
  await img.decode()
  const c = document.createElement('canvas')
  c.width = img.width; c.height = img.height
  const ctx = c.getContext('2d', { willReadFrequently: true })!
  ctx.drawImage(img, 0, 0)
  const px = ctx.getImageData(0, 0, c.width, c.height).data

  const data: number[] = []
  const step = innerWidth < 768 ? STEP * 1.3 : STEP
  for (let y = 0; y < STAGE.h; y += step) {
    for (let x = 0; x < STAGE.w; x += step) {
      const v = px[4 * (((y / STAGE.h) * c.height | 0) * c.width + ((x / STAGE.w) * c.width | 0))] / 255
      // Faint areas thin out instead of getting dimmer, so edges fade like dust.
      if (v < 0.22 && Math.random() > v / 0.22) continue
      const tone = Math.min(1, Math.max(v, 0.22) * (0.8 + Math.random() * 0.4))
      const jx = (Math.random() - 0.5) * 1.1, jy = (Math.random() - 0.5) * 1.1
      if (v > 0.015) data.push(x + jx, y + jy, Math.random(), Math.random(), Math.random(), Math.random(), tone)
    }
  }
  for (let i = 0; i < 260; i++) data.push(Math.random() * 1900 - 230, Math.random() * STAGE.h, Math.random(), Math.random(), Math.random(), Math.random(), 0.12 + Math.random() * 0.3)

  const shader = (type: number, code: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); return s }
  const prog = gl.createProgram()!
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT))
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG))
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
  gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW)
  ;([['home', 2, 0], ['seed', 4, 8], ['tone', 1, 24]] as const).forEach(([name, n, off]) => {
    const l = gl.getAttribLocation(prog, name)
    gl.enableVertexAttribArray(l)
    gl.vertexAttribPointer(l, n, gl.FLOAT, false, 28, off)
  })
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  const u = (n: string) => gl.getUniformLocation(prog, n)
  const U = { res: u('res'), fit: u('fit'), gather: u('gather'), scatter: u('scatter'), time: u('time'), dpr: u('dpr') }
  const count = data.length / 7

  return function draw(gather: number, scatter: number, time: number) {
    const w = canvas.clientWidth, h = canvas.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2)
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr)
    }
    gl.viewport(0, 0, canvas.width, canvas.height)
    const narrow = w < 900
    const scale = narrow ? Math.min((w * 1.02) / 640, h / STAGE.h) : h / STAGE.h
    const cx = narrow ? w / 2 : w * (STAGE.cx / STAGE.w)
    gl.uniform2f(U.res, w, h)
    gl.uniform3f(U.fit, cx - STAGE.cx * scale, narrow ? h * 0.02 : 0, scale)
    gl.uniform1f(U.gather, gather)
    gl.uniform1f(U.scatter, scatter)
    gl.uniform1f(U.time, time)
    gl.uniform1f(U.dpr, dpr)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.drawArrays(gl.POINTS, 0, count)
  }
}
