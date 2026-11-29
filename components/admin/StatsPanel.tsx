'use client'

import { useCallback, useEffect, useState } from 'react'
import { BarChart3, RefreshCw } from 'lucide-react'
import { fetchAdminStats, type AdminStats } from '@/lib/adminApi'

/**
 * Chiffres du site dans `/admin` : joueurs, tables, et place prise chez Neon
 * et Cloudinary par rapport à leurs offres gratuites.
 */

function formatBytes(bytes: number) {
  if (bytes >= 1024 ** 3) return `${(bytes / 1024 ** 3).toFixed(2)} Go`
  if (bytes >= 1024 ** 2) return `${(bytes / 1024 ** 2).toFixed(1)} Mo`
  return `${Math.round(bytes / 1024)} Ko`
}

function Tile({ label, value, hint }: { label: string; value: string | number; hint?: string }) {
  return (
    <div className="rounded-lg border border-ink/10 bg-ink/5 p-3">
      <p className="m-0 text-xs text-ink/50">{label}</p>
      <p className="m-0 mt-1 text-2xl font-semibold tabular-nums">{value}</p>
      {hint && <p className="m-0 mt-0.5 text-xs text-ink/50">{hint}</p>}
    </div>
  )
}

/** Jauge d'une limite gratuite : verte, puis orange à 70 %, rouge à 90 %. */
function Gauge({ label, used, limit, detail }: { label: string; used: number; limit: number; detail: string }) {
  const pct = limit > 0 ? Math.min(100, (used / limit) * 100) : 0
  const color = pct >= 90 ? 'bg-red-500' : pct >= 70 ? 'bg-amber-400' : 'bg-emerald-500'
  return (
    <div className="rounded-lg border border-ink/10 bg-ink/5 p-3">
      <div className="flex items-baseline justify-between gap-2">
        <p className="m-0 text-xs text-ink/50">{label}</p>
        <p className="m-0 text-sm font-semibold tabular-nums">{pct.toFixed(pct < 10 ? 1 : 0)} %</p>
      </div>
      <div
        className="mt-2 h-2 overflow-hidden rounded-full bg-ink/10"
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pct)}
      >
        <div className={`h-full rounded-full ${color}`} style={{ width: `${Math.max(pct, 1)}%` }} />
      </div>
      <p className="m-0 mt-1.5 text-xs text-ink/50">{detail}</p>
    </div>
  )
}

export default function StatsPanel() {
  const [stats, setStats] = useState<AdminStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // L'état n'est modifié qu'à l'arrivée de la réponse, jamais pendant l'effet lui-même.
  const fetchStats = useCallback(
    () =>
      fetchAdminStats()
        .then((data) => {
          setStats(data)
          setError(null)
        })
        .catch((e: unknown) => setError(e instanceof Error ? e.message : 'Chargement impossible'))
        .finally(() => setLoading(false)),
    [],
  )

  useEffect(() => {
    void fetchStats()
  }, [fetchStats])

  const reload = () => {
    setLoading(true)
    void fetchStats()
  }

  const cl = stats?.cloudinary

  return (
    <section className="mb-8 rounded-xl border border-ink/10 bg-shade/25 p-4">
      <header className="mb-3 flex items-center gap-2">
        <BarChart3 size={18} className="text-accent" />
        <h2 className="text-base font-semibold">Chiffres du site</h2>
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

      {!stats ? (
        <p className="text-sm text-ink/40">{loading ? 'Chargement...' : 'Aucun chiffre.'}</p>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Tile
              label="Joueurs inscrits"
              value={stats.users}
              hint={`+${stats.usersWeek} cette semaine${stats.blocked ? ` · ${stats.blocked} bloqué(s)` : ''}`}
            />
            <Tile label="Tables" value={stats.rooms} hint={`${stats.roomsWeek} jouée(s) cette semaine`} />
            <Tile label="Fiches de personnage" value={stats.characters} />
            <Tile label="Créations de MJ" value={stats.creations} hint="systèmes, campagnes, modèles" />
          </div>

          <h3 className="mb-2 mt-4 text-xs font-semibold uppercase tracking-wider text-ink/40">
            Limites gratuites
          </h3>
          <div className="grid gap-2 sm:grid-cols-2">
            <Gauge
              label="Base de données (Neon)"
              used={stats.dbBytes}
              limit={stats.dbLimitBytes}
              detail={`${formatBytes(stats.dbBytes)} sur ${formatBytes(stats.dbLimitBytes)}`}
            />
            {cl && cl.creditsUsed !== null && cl.creditsLimit ? (
              <Gauge
                label="Images (Cloudinary), ce mois-ci"
                used={cl.creditsUsed}
                limit={cl.creditsLimit}
                detail={[
                  `${cl.creditsUsed.toFixed(2)} crédit(s) sur ${cl.creditsLimit}`,
                  cl.images !== null ? `${cl.images} image(s)` : null,
                  cl.storageBytes !== null ? `${formatBytes(cl.storageBytes)} stockés` : null,
                ]
                  .filter(Boolean)
                  .join(' · ')}
              />
            ) : (
              <div className="rounded-lg border border-ink/10 bg-ink/5 p-3 text-xs text-ink/50">
                Images (Cloudinary) : chiffres indisponibles pour le moment.
              </div>
            )}
          </div>
        </>
      )}
    </section>
  )
}
