export const runtime = 'nodejs'

import { sql } from 'drizzle-orm'
import { db } from '@/lib/db'
import { isAdminRequest } from '@/lib/adminAuth'
import { resolveConfig } from '@/lib/cloudinaryCleanup'
import { fail, ok } from '@/lib/api-response'

/**
 * Chiffres du site pour l'admin : fréquentation, et place prise chez Neon et
 * Cloudinary, pour voir venir les limites des offres gratuites.
 * Lecture seule : rien n'est modifié, rien n'est envoyé chez Cloudinary.
 */

/** Offre gratuite de Neon : 0,5 Go de données par projet. */
const NEON_FREE_BYTES = 512 * 1024 * 1024

type CloudinaryUsage = {
  credits?: { usage?: number; limit?: number; used_percent?: number }
  storage?: { usage?: number }
  bandwidth?: { usage?: number }
  resources?: number
}

async function cloudinaryUsage() {
  const { cloudName, apiKey, apiSecret } = resolveConfig()
  if (!cloudName || !apiKey || !apiSecret) return null
  try {
    const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/usage`, {
      headers: { Authorization: `Basic ${Buffer.from(`${apiKey}:${apiSecret}`).toString('base64')}` },
      signal: AbortSignal.timeout(5000),
      cache: 'no-store',
    })
    if (!res.ok) return null
    const data = (await res.json()) as CloudinaryUsage
    return {
      creditsUsed: data.credits?.usage ?? null,
      creditsLimit: data.credits?.limit ?? null,
      storageBytes: data.storage?.usage ?? null,
      bandwidthBytes: data.bandwidth?.usage ?? null,
      images: data.resources ?? null,
    }
  } catch (e) {
    console.error('cloudinary usage', e)
    return null
  }
}

export async function GET() {
  if (!(await isAdminRequest())) return fail('forbidden', 403)

  const [counts, cloudinary] = await Promise.all([
    db.execute<{
      users: number
      users_week: number
      blocked: number
      rooms: number
      rooms_week: number
      characters: number
      creations: number
      db_bytes: string
    }>(sql`select
      (select count(*)::int from users) as users,
      (select count(*)::int from users where created_at > now() - interval '7 days') as users_week,
      (select count(*)::int from users where blocked_at is not null) as blocked,
      (select count(*)::int from rooms where not is_demo) as rooms,
      (select count(*)::int from rooms where not is_demo and last_active_at > now() - interval '7 days') as rooms_week,
      (select count(*)::int from characters) as characters,
      (select count(*)::int from creations) as creations,
      pg_database_size(current_database())::text as db_bytes`),
    cloudinaryUsage(),
  ])
  const row = counts.rows[0]
  if (!row) return fail('stats unavailable', 500)

  return ok({
    users: row.users,
    usersWeek: row.users_week,
    blocked: row.blocked,
    rooms: row.rooms,
    roomsWeek: row.rooms_week,
    characters: row.characters,
    creations: row.creations,
    dbBytes: Number(row.db_bytes),
    dbLimitBytes: NEON_FREE_BYTES,
    cloudinary,
  })
}
