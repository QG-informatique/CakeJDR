'use client'

import { useEffect, useRef, useState } from 'react'
import { Bug, CheckCircle2, Loader2, X } from 'lucide-react'
import Portal from '@/components/Portal'
import { useT } from '@/lib/useT'

/**
 * Petit lien « Signaler un bug » du pied de page, et sa fenêtre.
 *
 * Aucune connexion demandée : le message part vers `/api/bug-reports` et se
 * lit dans `/admin`. Le champ `website` est un piège à robots, caché aux
 * personnes et aux lecteurs d'écran.
 */
export default function BugReportButton() {
  const t = useT()
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="pointer-events-auto inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 align-baseline text-inherit hover:underline"
      >
        <Bug size={11} aria-hidden="true" className="relative top-px" />
        {t('reportBug')}
      </button>
      {open && <BugDialog onClose={() => setOpen(false)} />}
    </>
  )
}

type Status = 'idle' | 'sending' | 'sent'

function BugDialog({ onClose }: { onClose: () => void }) {
  const t = useT()
  const [message, setMessage] = useState('')
  const [contact, setContact] = useState('')
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    textareaRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (message.trim().length < 5) {
      setError(t('bugErrorShort'))
      return
    }
    setStatus('sending')
    setError(null)
    try {
      const res = await fetch('/api/bug-reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          contact,
          website,
          page: window.location.pathname,
        }),
      })
      if (res.status === 429) throw new Error(t('bugErrorRate'))
      if (!res.ok) throw new Error(t('bugErrorGeneric'))
      setStatus('sent')
    } catch (err) {
      setStatus('idle')
      setError(err instanceof Error ? err.message : t('bugErrorGeneric'))
    }
  }

  return (
    <Portal>
      <div
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-shade/60 backdrop-blur-sm"
        onPointerDown={(e) => {
          if (e.target === e.currentTarget) onClose()
        }}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="bug-report-title"
          className="relative mx-4 w-full max-w-md rounded-2xl border border-ink/12 bg-shade/70 p-6 text-ink shadow-2xl backdrop-blur-[16px] animate-fadeInScale"
          style={{ boxShadow: '0 8px 40px -8px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.08)' }}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={t('cancel')}
            className="absolute right-3 top-3 rounded-lg p-1.5 text-ink/50 hover:bg-ink/10 hover:text-ink"
          >
            <X size={16} />
          </button>
          <h2 id="bug-report-title" className="mb-2 flex items-center gap-2 text-lg font-semibold">
            <Bug size={18} className="text-accent" aria-hidden="true" />
            {t('reportBug')}
          </h2>

          {status === 'sent' ? (
            <div className="py-4 text-center">
              <CheckCircle2 size={32} className="mx-auto mb-3 text-emerald-400" aria-hidden="true" />
              <p className="mb-5 text-sm text-ink/80" role="status">
                {t('bugThanks')}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-accent/80 px-5 py-2 text-sm font-semibold text-on-accent hover:bg-accent-hover/90"
              >
                OK
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <p className="mb-4 text-sm text-ink/70">{t('bugIntro')}</p>

              <label htmlFor="bug-message" className="mb-1 block text-xs font-medium text-ink/70">
                {t('bugMessageLabel')}
              </label>
              <textarea
                id="bug-message"
                ref={textareaRef}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={2000}
                rows={5}
                placeholder={t('bugMessagePlaceholder')}
                className="mb-3 w-full resize-y rounded-lg border border-ink/10 bg-ink/5 px-3 py-2 text-sm placeholder:text-ink/30 focus:border-accent/60 focus:outline-none"
              />

              <label htmlFor="bug-contact" className="mb-1 block text-xs font-medium text-ink/70">
                {t('bugContactLabel')}
              </label>
              <input
                id="bug-contact"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                maxLength={200}
                autoComplete="email"
                className="mb-3 w-full rounded-lg border border-ink/10 bg-ink/5 px-3 py-2 text-sm focus:border-accent/60 focus:outline-none"
              />

              {/* Piège à robots : hors écran, ignoré au clavier et par les lecteurs d'écran. */}
              <input
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] h-px w-px opacity-0"
              />

              <p className="mb-4 text-xs text-ink/45">{t('bugPrivacy')}</p>

              {error && (
                <p className="mb-3 rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-300" role="alert">
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-ink/10 bg-ink/5 px-4 py-2 text-sm hover:bg-ink/10"
                >
                  {t('cancel')}
                </button>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-accent/80 px-4 py-2 text-sm font-semibold text-on-accent hover:bg-accent-hover/90 disabled:opacity-60"
                >
                  {status === 'sending' && <Loader2 size={14} className="animate-spin" />}
                  {status === 'sending' ? t('bugSending') : t('bugSend')}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </Portal>
  )
}
