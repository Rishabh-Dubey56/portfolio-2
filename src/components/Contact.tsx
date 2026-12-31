import { useState } from 'react'
import { contact, person } from '../content'
import { Arrow, external, Lines, Reveal } from './ui'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const mailto = `mailto:${person.email}`
  const copy = async () => {
    try { await navigator.clipboard.writeText(person.email || person.emailPlaceholder); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { /* the address is on screen */ }
  }
  const [a, b, c] = contact.heading
  return (
    <section className="wrap contact" id="contact">
      <div className="contact-grid">
        <div>
          <p className="status"><i />{contact.badge}</p>
          <Lines className="blue" lines={[a, <em>{b}</em>, c]} />
          <Reveal>
            <p className="say">{contact.text}</p>
            <p className="actions">
              <a className="send" href={mailto}>Send an email <Arrow /></a>
              <button type="button" onClick={copy}>
                <svg className="icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M4.500 4.5h6v6h-6zM2.500 7.5h-1v-6h6v1" /></svg>
                <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
              </button>
            </p>
          </Reveal>
        </div>
        <Reveal as="address" delay={150}>
          {person.email
            ? <a href={mailto}><small>Email</small><b>{person.email}</b><Arrow /></a>
            : <div><small>Email</small><b>{person.emailPlaceholder}</b></div>}
          <div><small>Based in</small><b>{person.location}</b></div>
          <div><small>Focus</small><b>{person.focus}</b></div>
          <div>
            <small>Elsewhere</small>
            <p>
              <a href={person.github} {...external} aria-label="GitHub"><svg viewBox="0 0 16 16"><path d="M8 .8a7.200 7.2 0 0 0-2.3 14c.4.1.5-.2.5-.4v-1.3c-2 .4-2.4-.9-2.4-.9-.3-.8-.8-1-.8-1-.7-.5 0-.5 0-.5.7.1 1.1 .8 1.1 .8.6 1.1 1.7 .8 2.1 .6.1-.5.3-.8.5-1-1.6-.2-3.3-.8-3.3-3.6 0-.8.3-1.4 .7-1.9 0-.2-.3-.9.1-1.9 0 0 .6-.2 2 .7a6.800 6.8 0 0 1 3.6 0c1.400-.9 2-.7 2-.7.4 1 .1 1.7 .1 1.9 .5.5.7 1.1 .7 1.9 0 2.8-1.7 3.4-3.3 3.6 .3.2 .5.7.5 1.3v2c0 .2 .100.5 .500.4A7.200 7.2 0 0 0 8 .8z" /></svg></a>
              <a href={person.linkedin} {...external} aria-label="LinkedIn"><svg viewBox="0 0 16 16"><path d="M2 6h2.700v8H2zM3.350 1.9a1.550 1.55 0 1 1 0 3.1 1.55 1.55 0 0 1 0-3.1zM6.500 6h2.600v1.100C9.500 6.4 10.4 5.8 11.5 5.8c2.300 0 2.9 1.5 2.9 3.6V14h-2.7V9.900c0-1 0-2-1.3-2s-1.3 .9-1.3 2V14H6.500z" /></svg></a>
            </p>
          </div>
        </Reveal>
      </div>
      <footer className="mono"><span>© {new Date().getFullYear()} {person.fullName}. All rights reserved.</span><a href="#home">Back to top ↑</a></footer>
    </section>
  )
}
