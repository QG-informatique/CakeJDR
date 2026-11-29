'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { Ban, RefreshCw, ShieldCheck, Undo2, Users } from 'lucide-react'
import { fetchAdminUsers, setUserBlocked, type AdminUser } from '@/lib/adminApi'
import { useConfirm } from '@/lib/useConfirm'
import ConfirmDialog from '@/components/ui/ConfirmDialog'

/**
 * Comptes des joueurs dans `/admin`, avec « Bloquer » : un compte bloqué ne
 * peut plus se connecter, mais rien n'est supprimé et il se débloque d'un clic.
 */

const PROVIDERS: Record<string, string> = { google: 'Google', discord: 'Discord', dev: 'Local' }

function formatDate(iso: string | null) {
  return iso ? new Date(iso).toLocaleDateString() : '-'
}

export default function UsersPanel() {
  const [users, setUsers] = useState<AdminUser[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [filter, setFilter] = useState('')
  const { confirm, confirmState, handleConfirm, handleCancel } = useConfirm()

  // L'état n'est modifié qu'à l'arrivée de la réponse, jamais pendant l'effet lui-même.
  const fetchList = useCallback(
    () =>
      fetchAdminUsers()
        .then((data) => {
          setUsers(data.users)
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

  const visible = useMemo(() => {
    const needle = filter.trim().toLowerCase()
    return needle ? users.filter((u) => u.pseudo.toLowerCase().includes(needle)) : users
  }, [users, filter])

  const toggleBlocked = async (user: AdminUser) => {
    const block = !user.blockedAt
    const confirmed = await confirm(
      block
        ? `${user.pseudo} ne pourra plus se connecter. Ses tables et ses fiches restent en place, et tu pourras le débloquer à tout moment.`
        : `${user.pseudo} pourra de nouveau se connecter.`,
      {
        title: block ? `Bloquer ${user.pseudo} ?` : `Débloquer ${user.pseudo} ?`,
        danger: block,
        confirmLabel: block ? 'Bloquer' : 'Débloquer',
      },
    )
    if (!confirmed) return
    setBusyId(user.id)
    setError(null)
    try {
      const res = await setUserBlocked(user.id, block)
      setUsers((prev) => prev.map((u) => (u.id === user.id ? { ...u, blockedAt: res.blockedAt } : u)))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Action impossible')
    } finally {
      setBusyId(null)
    }
  }

  return (
    <section className="mb-8 rounded-xl border border-ink/10 bg-shade/25 p-4">
      <header className="mb-3 flex flex-wrap items-center gap-2">
        <Users size={18} className="text-accent" />
        <h2 className="text-base font-semibold">Comptes</h2>
        <span className="rounded-full bg-ink/10 px-2 py-0.5 text-xs tabular-nums text-ink/70">
          {users.length}
        </span>
        <input
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filtrer par pseudo..."
          aria-label="Filtrer les comptes"
          className="ml-auto min-w-[180px] rounded-lg border border-ink/10 bg-ink/5 px-2.5 py-1 text-xs placeholder:text-ink/30 focus:outline-none"
        />
        <button
          onClick={reload}
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-lg border border-ink/10 bg-ink/5 px-2.5 py-1 text-xs hover:bg-ink/10 disabled:opacity-50"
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

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="border-b border-ink/10 text-left text-xs uppercase tracking-wider text-ink/40">
            <tr>
              <th className="p-2">Pseudo</th>
              <th className="p-2">Connexion</th>
              <th className="p-2">Inscrit le</th>
              <th className="p-2" title="Tables créées (MJ) / rejointes (joueur)">Tables MJ / joueur</th>
              <th className="p-2">Fiches</th>
              <th className="p-2">Dernière partie</th>
              <th className="p-2 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((u) => (
              <tr key={u.id} className={`border-b border-ink/5 ${u.blockedAt ? 'bg-red-500/5' : ''}`}>
                <td className="max-w-[200px] truncate p-2 font-medium">
                  {u.pseudo}
                  {u.isAdmin && (
                    <ShieldCheck size={13} className="ml-1 inline text-emerald-400" aria-label="admin" />
                  )}
                  {u.blockedAt && (
                    <span
                      className="ml-1.5 rounded bg-red-500/15 px-1.5 py-0.5 text-xs text-red-300"
                      title={`Bloqué le ${formatDate(u.blockedAt)}`}
                    >
                      bloqué
                    </span>
                  )}
                </td>
                <td className="p-2 text-ink/60">{PROVIDERS[u.provider] ?? u.provider}</td>
                <td className="p-2 text-ink/60">{formatDate(u.createdAt)}</td>
                <td className="p-2 tabular-nums text-ink/60">
                  {u.ownedRooms} / {u.joinedRooms}
                </td>
                <td className="p-2 tabular-nums text-ink/60">{u.characters}</td>
                <td className="p-2 text-ink/60">{formatDate(u.lastActiveAt)}</td>
                <td className="p-2 text-right">
                  {!u.isAdmin && (
                    <button
                      onClick={() => void toggleBlocked(u)}
                      disabled={busyId === u.id}
                      className={
                        u.blockedAt
                          ? 'inline-flex items-center gap-1 rounded-lg border border-ink/10 bg-ink/5 px-2 py-1 text-xs hover:bg-ink/10 disabled:opacity-40'
                          : 'inline-flex items-center gap-1 rounded-lg border border-red-400/20 bg-red-500/10 px-2 py-1 text-xs text-red-300 hover:bg-red-500/20 disabled:opacity-40'
                      }
                    >
                      {u.blockedAt ? <Undo2 size={12} /> : <Ban size={12} />}
                      {u.blockedAt ? 'Débloquer' : 'Bloquer'}
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {!visible.length && (
              <tr>
                <td colSpan={7} className="p-4 text-center text-ink/40">
                  {loading ? 'Chargement...' : 'Aucun compte'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        open={!!confirmState}
        title={confirmState?.title}
        message={confirmState?.message ?? ''}
        danger={confirmState?.danger}
        confirmLabel={confirmState?.confirmLabel}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </section>
  )
}
