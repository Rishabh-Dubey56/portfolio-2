import { useState, type FormEvent } from 'react'
import { contact, person } from '../content'
import { Arrow, external, Lines, Reveal } from './ui'

type FormStatus = { kind: 'idle' | 'sending' | 'success' | 'error'; message: string }

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState<FormStatus>({ kind: 'idle', message: '' })
  const mailto = `mailto:${person.email}`
  const endpoint = contact.formEndpoint || (person.email ? `https://formsubmit.co/ajax/${person.email}` : '')

  const copy = async () => {
    try { await navigator.clipboard.writeText(person.email || person.emailPlaceholder); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { /* the address is on screen */ }
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!endpoint) {
      setStatus({ kind: 'error', message: 'No email endpoint is configured yet.' })
      return
    }
    const form = e.currentTarget
    const data = new FormData(form)
    if (String(data.get('_honey') || '').trim()) return

    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()
    if (!name || !email || !message) {
      setStatus({ kind: 'error', message: 'Please fill out your name, email, and message.' })
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ kind: 'error', message: 'Please enter a valid email address.' })
      return
    }

    setStatus({ kind: 'sending', message: '' })
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio inquiry from ${name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      })
      const body = await res.json().catch(() => null) as { success?: string | boolean; message?: string } | null
      const ok = res.ok && (!body || body.success === undefined || body.success === true || body.success === 'true')
      if (!ok) {
        const msg = body?.message || 'Could not send your message. Please try again or email directly.'
        setStatus({ kind: 'error', message: msg })
        return
      }
      form.reset()
      setStatus({ kind: 'success', message: 'Message sent! Thanks for reaching out — I will get back to you soon.' })
    } catch {
      setStatus({ kind: 'error', message: 'Network error while sending. Please try again or use the email button above.' })
    }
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
      <Reveal delay={100}>
        <form className="contact-form" onSubmit={onSubmit} noValidate>
          <div className="contact-form-head">
            <small>Direct message</small>
            <p>Send a message straight to my inbox without opening your mail app.</p>
          </div>
          <input type="text" name="_honey" className="sr" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <div className="contact-form-row">
            <label>
              <span>Name</span>
              <input type="text" name="name" placeholder="Your name" autoComplete="name" required />
            </label>
            <label>
              <span>Email</span>
              <input type="email" name="email" placeholder="you@example.com" autoComplete="email" required />
            </label>
          </div>
          <label>
            <span>Message</span>
            <textarea name="message" rows={4} placeholder="Tell me about your project, role, or idea…" required />
          </label>
          <div className="contact-form-foot">
            <button type="submit" className="send" disabled={status.kind === 'sending'}>
              {status.kind === 'sending' ? 'Sending…' : <>Send message <Arrow /></>}
            </button>
            {status.message && (
              <p className={`form-status is-${status.kind}`} role="status" aria-live="polite">
                {status.message}
              </p>
            )}
          </div>
        </form>
      </Reveal>
      <footer className="mono"><span>© {new Date().getFullYear()} {person.fullName}. All rights reserved.</span><a href="#home">Back to top ↑</a></footer>
    </section>
  )
}
