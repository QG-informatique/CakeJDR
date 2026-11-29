'use client'

import type { ApiSuccess } from '@/types/api'

async function requireOk<T extends { ok?: boolean; error?: string }>(
  res: Response,
): Promise<T> {
  const data = (await res.json().catch(() => ({}))) as T
  if (!res.ok || data.ok === false) {
    throw new Error(data.error || 'Request failed')
  }
  return data
}

/** État admin du compte connecté (affichage uniquement). */
export async function fetchAdminStatus() {
  const res = await fetch('/api/admin/me', { cache: 'no-store' })
  return requireOk<ApiSuccess<{ isAdmin: boolean }>>(res)
}

export async function adminDeleteRooms(ids: string[]) {
  const res = await fetch('/api/admin/rooms', {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ids }),
  })
  return requireOk<
    ApiSuccess<{ deleted: string[]; failed: Array<{ id: string; error: string }> }>
  >(res)
}

export async function adminRenameRoom(id: string, name: string) {
  const res = await fetch('/api/admin/rooms', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'rename', id, name }),
  })
  return requireOk<ApiSuccess<{ id: string; name: string }>>(res)
}

export type BugReport = {
  id: string
  message: string
  contact: string
  pseudo: string
  page: string
  userAgent: string
  createdAt: string
}

/** Bugs signalés par le bouton du pied de page, les plus récents d'abord. */
export async function fetchBugReports() {
  const res = await fetch('/api/bug-reports', { cache: 'no-store' })
  return requireOk<ApiSuccess<{ reports: BugReport[] }>>(res)
}

export async function deleteBugReports(ids: string[]) {
  const res = await fetch('/api/bug-reports', {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ids }),
  })
  return requireOk<ApiSuccess<{ deleted: number }>>(res)
}

export type AdminUser = {
  id: string
  /** `google` ou `discord`. */
  provider: string
  pseudo: string
  isAdmin: boolean
  blockedAt: string | null
  createdAt: string
  ownedRooms: number
  joinedRooms: number
  characters: number
  /** Dernière activité dans une de ses tables, `null` s'il n'en a aucune. */
  lastActiveAt: string | null
}

/** Comptes des joueurs, les plus récents d'abord. */
export async function fetchAdminUsers() {
  const res = await fetch('/api/admin/users', { cache: 'no-store' })
  return requireOk<ApiSuccess<{ users: AdminUser[] }>>(res)
}

export async function setUserBlocked(id: string, blocked: boolean) {
  const res = await fetch('/api/admin/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: blocked ? 'block' : 'unblock', id }),
  })
  return requireOk<ApiSuccess<{ id: string; blockedAt: string | null }>>(res)
}

export type AdminStats = {
  users: number
  usersWeek: number
  blocked: number
  rooms: number
  roomsWeek: number
  characters: number
  creations: number
  dbBytes: number
  dbLimitBytes: number
  /** `null` si Cloudinary n'est pas configuré ou n'a pas répondu. */
  cloudinary: {
    creditsUsed: number | null
    creditsLimit: number | null
    storageBytes: number | null
    bandwidthBytes: number | null
    images: number | null
  } | null
}

export async function fetchAdminStats() {
  const res = await fetch('/api/admin/stats', { cache: 'no-store' })
  return requireOk<ApiSuccess<AdminStats>>(res)
}
