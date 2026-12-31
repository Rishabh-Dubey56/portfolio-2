import { stack } from '../content'

export default function Stack() {
  return (
    <section className="stack" aria-label={stack.eyebrow}>
      <p className="tiny">{stack.eyebrow}</p>
      {stack.rows.map((row, r) => (
        <div className="belt" key={r}>
          <div style={{ animationDuration: `${46 + r * 7}s`, animationDirection: r % 2 ? 'reverse' : 'normal' }}>
            {[0, 1, 2, 3].map((n) => (
              <ul key={n} aria-hidden={n > 0 || undefined}>{row.map((s) => <li key={s}>{s}</li>)}</ul>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
