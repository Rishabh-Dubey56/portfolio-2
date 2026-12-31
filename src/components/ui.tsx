import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react'

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** True once the element has scrolled into view. */
export function useSeen<T extends Element>(margin = '0px 0px -12% 0px') {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting || e.boundingClientRect.bottom < 0) { setSeen(true); io.disconnect() } },
      { rootMargin: margin },
    )
    io.observe(ref.current!)
    return () => io.disconnect()
  }, [margin])
  return [ref, seen] as const
}

/** Fades a block up as it enters the screen. */
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children }: { as?: ElementType; className?: string; delay?: number; children: ReactNode }) {
  const [ref, seen] = useSeen<HTMLElement>()
  return (
    <Tag ref={ref} className={`reveal ${seen ? 'is-seen' : ''} ${className}`} style={{ '--delay': `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  )
}

/** Display heading whose lines slide up out of a mask, one after the other. */
export function Lines({ lines, className = '' }: { lines: ReactNode[]; className?: string }) {
  const [ref, seen] = useSeen<HTMLHeadingElement>()
  return (
    <h2 ref={ref} className={`lines ${seen ? 'is-seen' : ''} ${className}`}>
      {lines.map((line, i) => <span key={i} style={{ '--i': i } as CSSProperties}><span>{line}</span> </span>)}
    </h2>
  )
}

export const Arrow = () => <svg className="icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5" /></svg>

/** Props for links that leave the site. */
export const external = { target: '_blank', rel: 'noreferrer' }
