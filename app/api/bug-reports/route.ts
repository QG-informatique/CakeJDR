export const runtime = 'nodejs'

import { NextRequest, after } from 'next/server'
import { desc, inArray } from 'drizzle-orm'
import { db } from '@/lib/db'
import { bugReports } from '@/lib/db/schema'
import { currentUserId, getUserById } from '@/lib/db/users'
import { isAdminRequest } from '@/lib/adminAuth'
import { clientIp, rateLimit } from '@/lib/rateLimit'
import { fail, ok } from '@/lib/api-response'
import { notifyBugOnDiscord } from '@/lib/bugNotify'

/**
 * Bugs signalés depuis le bouton en bas de chaque page.
 *
 * POST est ouvert à tous, connecté ou non : c'est le but du bouton. Freins
 * contre les robots : un champ piège invisible, des longueurs maximales et
 * cinq envois par heure et par adresse. L'adresse IP sert au frein, elle
 * n'est pas enregistrée. GET et DELETE sont réservés à l'admin. Chaque
 * nouveau message est aussi signalé sur Discord si le webhook est réglé
 * (`lib/bugNotify.ts`).
 */

const MESSAGE_MIN = 5
const MESSAGE_MAX = 2000
const CONTACT_MAX = 200
const SHORT_MAX = 300
const MAX_LIST = 200

function text(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export async function POST(req: NextRequest) {
  const limit = rateLimit(`bug:${clientIp(req)}`, 5, 60 * 60 * 1000)
  if (!limit.allowed) return fail('rate_limited', 429)

  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>

  // Champ piège : invisible pour une personne, rempli par les robots. On
  // répond comme si tout allait bien pour ne pas leur apprendre la parade.
  if (text(body.website, 10)) return ok()

  const raw = typeof body.message === 'string' ? body.message.trim() : ''
  if (raw.length < MESSAGE_MIN) return fail('message_too_short', 400)
  if (raw.length > MESSAGE_MAX) return fail('message_too_long', 400)

  let pseudo = ''
  try {
    const id = await currentUserId()
    if (id) pseudo = (await getUserById(id))?.pseudo ?? ''
  } catch {
    // Signaler un bug doit marcher même si la connexion elle-même est en panne.
  }

  const report = {
    message: raw,
    contact: text(body.contact, CONTACT_MAX),
    pseudo,
    page: text(body.page, SHORT_MAX),
  }
  await db.insert(bugReports).values({
    id: crypto.randomUUID(),
    ...report,
    userAgent: (req.headers.get('user-agent') ?? '').slice(0, SHORT_MAX),
  })
  // Après la réponse : le visiteur n'attend pas Discord.
  after(() => notifyBugOnDiscord(report))
  return ok()
}

export async function GET() {
  if (!(await isAdminRequest())) return fail('forbidden', 403)
  const reports = await db
    .select()
    .from(bugReports)
    .orderBy(desc(bugReports.createdAt))
    .limit(MAX_LIST)
  return ok({
    reports: reports.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() })),
  })
}

export async function DELETE(req: NextRequest) {
  if (!(await isAdminRequest())) return fail('forbidden', 403)
  const body = (await req.json().catch(() => ({}))) as { ids?: unknown }
  const ids = Array.isArray(body.ids)
    ? body.ids.filter((v): v is string => typeof v === 'string' && v.length > 0)
    : []
  if (!ids.length) return fail('missing ids', 400)
  if (ids.length > MAX_LIST) return fail('too many ids', 400)
  await db.delete(bugReports).where(inArray(bugReports.id, ids))
  return ok({ deleted: ids.length })
}
