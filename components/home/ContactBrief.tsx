'use client'

import { useMemo, useState } from 'react'
import { Check, Copy, Linkedin, Mail } from 'lucide-react'
import type { Dictionary } from '@/lib/i18n'

type Props = {
  t: Dictionary['contact']
  email: string
  linkedin: string
}

/**
 * Builds a short message from three answers. There is no backend on purpose:
 * the visitor sends it from their own e-mail app, or copies it to LinkedIn,
 * so nothing here can pretend to have been delivered.
 */
export default function ContactBrief({ t, email, linkedin }: Props) {
  const [decision, setDecision] = useState(0)
  const [erp, setErp] = useState(0)
  const [notes, setNotes] = useState('')
  const [copied, setCopied] = useState(false)

  const message = useMemo(() => {
    const lines = [
      t.msgIntro,
      '',
      `${t.msgDecision} ${t.decisions[decision]}`,
      `${t.msgErp} ${t.erp[erp]}`,
    ]
    if (notes.trim()) lines.push(`${t.msgNotes} ${notes.trim()}`)
    lines.push('', t.msgOutro)
    return lines.join('\n')
  }, [t, decision, erp, notes])

  const mailto = email
    ? `mailto:${email}?subject=${encodeURIComponent(`${t.emailSubject} ${t.decisions[decision]}`)}&body=${encodeURIComponent(message)}`
    : ''

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const chip = (on: boolean) =>
    `rounded-md border px-3 py-2 text-sm font-semibold transition-colors ${
      on ? 'border-blue bg-blue text-white' : 'border-line bg-white text-ink hover:border-ink'
    }`

  return (
    <div className="rounded-2xl border border-line bg-panel p-5 text-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)] sm:p-7">
      <fieldset>
        <legend className="mb-2.5 text-sm font-bold">
          <span className="mr-2 font-mono text-xs text-muted">1</span>
          {t.step1}
        </legend>
        <div className="flex flex-wrap gap-2">
          {t.decisions.map((d, i) => (
            <button key={d} type="button" aria-pressed={decision === i} onClick={() => setDecision(i)} className={chip(decision === i)}>
              {d}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className="mb-2.5 text-sm font-bold">
          <span className="mr-2 font-mono text-xs text-muted">2</span>
          {t.step2}
        </legend>
        <div className="flex flex-wrap gap-2">
          {t.erp.map((e, i) => (
            <button key={e} type="button" aria-pressed={erp === i} onClick={() => setErp(i)} className={chip(erp === i)}>
              {e}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-6">
        <label htmlFor="brief-notes" className="mb-2.5 block text-sm font-bold">
          <span className="mr-2 font-mono text-xs text-muted">3</span>
          {t.step3}
        </label>
        <textarea
          id="brief-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={t.placeholder}
          className="w-full resize-y rounded-md border border-line bg-white px-3 py-2.5 text-sm leading-relaxed placeholder:text-muted/70 focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/25"
        />
      </div>

      <div className="mt-5 rounded-lg border border-line bg-paper p-4">
        <p className="mb-2 font-mono text-[0.64rem] font-medium uppercase tracking-[0.16em] text-muted">{t.preview}</p>
        <p className="whitespace-pre-wrap text-sm leading-relaxed" aria-live="polite">
          {message}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2.5">
        {mailto && (
          <a
            href={mailto}
            className="inline-flex items-center gap-2 rounded-md bg-blue px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blue-2"
          >
            <Mail size={16} aria-hidden />
            {t.send}
          </a>
        )}
        <button
          type="button"
          onClick={copy}
          className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-bold transition-colors ${
            mailto ? 'border border-line bg-white text-ink hover:border-ink' : 'bg-blue text-white hover:bg-blue-2'
          }`}
        >
          {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
          {copied ? t.copied : t.copy}
        </button>
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-4 py-2.5 text-sm font-bold text-ink transition-colors hover:border-ink"
        >
          <Linkedin size={16} aria-hidden />
          {t.linkedin}
        </a>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted">{mailto ? t.sendHint : t.linkedinHint}</p>
    </div>
  )
}
