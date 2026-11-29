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
