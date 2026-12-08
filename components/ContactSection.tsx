'use client'

import { useState, type FormEvent } from 'react'
import { CheckCircle2, Loader2, Mail, TriangleAlert } from 'lucide-react'
import Reveal from './Reveal'
import { GithubIcon, LinkedinIcon } from './icons'
import { site } from '@/data/site'

type Fields = { name: string; email: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>
type Status = 'idle' | 'sending' | 'success' | 'error'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!EMAIL_RE.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  if (f.message.trim().length < 10) e.message = 'Message should be at least 10 characters.'
  return e
}

const inputCls =
  'w-full rounded-lg border bg-surface px-3.5 py-2.5 text-sm text-fg outline-none transition-colors placeholder:text-mute focus:border-mute'

export default function ContactSection() {
  const [fields, setFields] = useState<Fields>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [k]: e.target.value }))
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }))
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    if (data.get('company')) return // honeypot: bots fill hidden fields

    const errs = validate(fields)
    setErrors(errs)
    if (Object.keys(errs).length) return

    if (!site.formEndpoint) {
      // No backend: hand the message to the visitor's mail app.
      const subject = encodeURIComponent(`wedev message from ${fields.name.trim()}`)
      const body = encodeURIComponent(`${fields.message.trim()}\n\n— ${fields.name.trim()} (${fields.email.trim()})`)
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
      setStatus('success')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(fields),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('success')
      setFields({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="border-t border-line bg-surface py-28">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-mute">05 — Contact</p>
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Let&apos;s Build
              <br />
              Something.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-sub">
              Want to contribute a project, or have an idea for the community? We&apos;d love to hear about it.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-fg px-5 py-3 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4" /> Email us
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-3 text-sm text-fg transition-colors hover:border-mute hover:bg-hover"
              >
                <GithubIcon className="h-4 w-4" /> GitHub
              </a>
              {site.linkedin && (
                <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-3 text-sm text-fg transition-colors hover:border-mute hover:bg-hover"
              >
                <LinkedinIcon className="h-4 w-4" /> LinkedIn
              </a>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={onSubmit}
              noValidate
              className="space-y-5 rounded-xl border border-line bg-card p-6 sm:p-8"
            >
              <div>
                <label htmlFor="c-name" className="mb-1.5 block text-sm text-sub">
                  Name
                </label>
                <input
                  id="c-name"
                  name="name"
                  autoComplete="name"
                  value={fields.name}
                  onChange={set('name')}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'c-name-err' : undefined}
                  className={`${inputCls} ${errors.name ? 'border-fg' : 'border-line'}`}
                />
                {errors.name && (
                  <p id="c-name-err" className="mt-1.5 text-xs text-fg">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="c-email" className="mb-1.5 block text-sm text-sub">
                  Email
                </label>
                <input
                  id="c-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={fields.email}
                  onChange={set('email')}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'c-email-err' : undefined}
                  className={`${inputCls} ${errors.email ? 'border-fg' : 'border-line'}`}
                />
                {errors.email && (
                  <p id="c-email-err" className="mt-1.5 text-xs text-fg">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="c-message" className="mb-1.5 block text-sm text-sub">
                  Message
                </label>
                <textarea
                  id="c-message"
                  name="message"
                  rows={5}
                  value={fields.message}
                  onChange={set('message')}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'c-message-err' : undefined}
                  className={`${inputCls} resize-y ${errors.message ? 'border-fg' : 'border-line'}`}
                />
                {errors.message && (
                  <p id="c-message-err" className="mt-1.5 text-xs text-fg">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Honeypot: hidden from people, tempting to bots. */}
              <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-fg px-5 py-3 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {status === 'sending' && <Loader2 className="h-4 w-4 animate-spin" />}
                Send Message
              </button>

              <div aria-live="polite" className="min-h-5 text-sm">
                {status === 'success' && (
                  <p className="flex items-start gap-2 text-fg">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    {site.formEndpoint
                      ? 'Thanks — your message was sent. We will get back to you soon.'
                      : 'Your email app should open with the message ready to send.'}
                  </p>
                )}
                {status === 'error' && (
                  <p className="flex items-start gap-2 text-sub">
                    <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                    Something went wrong. Please try again, or email me directly.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
