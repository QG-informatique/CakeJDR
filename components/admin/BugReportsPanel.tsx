'use client'

import { useCallback, useEffect, useState } from 'react'
import { Bug, Check, RefreshCw } from 'lucide-react'
import { deleteBugReports, fetchBugReports, type BugReport } from '@/lib/adminApi'

/**
 * Bugs signalés par le bouton du pied de page, dans `/admin`.
 * « Traité » supprime le message : la base ne garde que ce qui reste à voir.
 */
export default function BugReportsPanel() {
  const [reports, setReports] = useState<BugReport[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)

  // L'état n'est modifié qu'à l'arrivée de la réponse, jamais pendant l'effet lui-même.
  const fetchList = useCallback(
    () =>
      fetchBugReports()
        .then((data) => {
          setReports(data.reports)
          setError(null)
        })
        .catch((e: unknown) => setError(e instanceof Error ? e.message : 'Chargement impossible'))
        .finally(() => setLoading(false)),
    [],
  )

  useEffect(() => {
    void fetchList()
  }, [fetchList])

  const reload = () => {
    setLoading(true)
    void fetchList()
  }

  const markDone = async (id: string) => {
    setBusyId(id)
    try {
      await deleteBugReports([id])
      setReports((prev) => prev.filter((r) => r.id !== id))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Suppression impossible')
    } finally {
      setBusyId(null)
    }
  }

  return (
    <section className="mb-8 rounded-xl border border-ink/10 bg-shade/25 p-4">
      <header className="mb-3 flex items-center gap-2">
        <Bug size={18} className="text-accent" />
        <h2 className="text-base font-semibold">Bugs signalés</h2>
        <span className="rounded-full bg-ink/10 px-2 py-0.5 text-xs tabular-nums text-ink/70">
          {reports.length}
        </span>
        <button
          onClick={reload}
          disabled={loading}
          className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-ink/10 bg-ink/5 px-2.5 py-1 text-xs hover:bg-ink/10 disabled:opacity-50"
        >
          <RefreshCw size={12} className={loading ? 'animate-spin' : ''} />
          Rafraichir
        </button>
      </header>

      {error && (
        <p className="mb-3 rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
          {error}
        </p>
      )}

      {!reports.length ? (
        <p className="text-sm text-ink/40">{loading ? 'Chargement...' : 'Aucun bug signalé.'}</p>
      ) : (
        <ul className="m-0 list-none space-y-2 p-0">
          {reports.map((r) => (
            <li key={r.id} className="rounded-lg border border-ink/10 bg-ink/5 p-3">
              <div className="mb-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink/50">
                <span>{new Date(r.createdAt).toLocaleString()}</span>
                {r.page && <span className="font-mono">{r.page}</span>}
                <span>{r.pseudo ? `compte : ${r.pseudo}` : 'sans compte'}</span>
                {r.contact && <span className="text-ink/80">contact : {r.contact}</span>}
                <button
                  onClick={() => void markDone(r.id)}
                  disabled={busyId === r.id}
                  title="Supprime le message"
                  className="ml-auto inline-flex items-center gap-1 rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-2 py-1 text-emerald-300 hover:bg-emerald-500/20 disabled:opacity-40"
                >
                  <Check size={12} />
                  Traité
                </button>
              </div>
              <p className="m-0 whitespace-pre-wrap break-words text-sm">{r.message}</p>
              {r.userAgent && (
                <p className="m-0 mt-1.5 truncate text-[0.7rem] text-ink/30" title={r.userAgent}>
                  {r.userAgent}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
