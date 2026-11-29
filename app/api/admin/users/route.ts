export const runtime = 'nodejs'

import { NextRequest } from 'next/server'
import { desc, eq, sql } from 'drizzle-orm'
import { db } from '@/lib/db'
import { users } from '@/lib/db/schema'
import { isAdminRequest } from '@/lib/adminAuth'
import { fail, ok } from '@/lib/api-response'

/**
 * Comptes des joueurs, pour l'admin : liste, blocage et déblocage.
 *
 * Bloquer ne supprime rien : le compte, ses fiches et ses tables restent en
 * place, il ne peut simplement plus se connecter. Le compte admin ne se
 * bloque pas (ce serait perdre l'accès à ce panneau).
 */

export async function GET() {
  if (!(await isAdminRequest())) return fail('forbidden', 403)

  const rows = await db
    .select({
      id: users.id,
      pseudo: users.pseudo,
      isAdmin: users.isAdmin,
      blockedAt: users.blockedAt,
      createdAt: users.createdAt,
      // `users.id` écrit en toutes lettres : Drizzle écrirait `"id"`, que les
      // sous-requêtes prendraient pour l'id de leur propre table.
      ownedRooms: sql<number>`(select count(*)::int from rooms r where r.owner_id = users.id and not r.is_demo)`,
      joinedRooms: sql<number>`(select count(*)::int from room_members m where m.user_id = users.id and m.role <> 'gm')`,
      characters: sql<number>`(select count(*)::int from characters c where c.owner_id = users.id)`,
      lastActiveAt: sql<string | null>`(select max(r.last_active_at) from rooms r join room_members m on m.room_id = r.id where m.user_id = users.id)`,
    })
    .from(users)
    .orderBy(desc(users.createdAt))

  return ok({
    users: rows.map((u) => ({
      id: u.id,
      // Seul le service sert à l'affichage : l'identifiant chez lui reste ici.
      provider: u.id.split(':')[0] ?? '',
      pseudo: u.pseudo,
      isAdmin: u.isAdmin,
      blockedAt: u.blockedAt?.toISOString() ?? null,
      createdAt: u.createdAt.toISOString(),
      ownedRooms: u.ownedRooms,
      joinedRooms: u.joinedRooms,
      characters: u.characters,
      lastActiveAt: u.lastActiveAt ? new Date(u.lastActiveAt).toISOString() : null,
    })),
  })
}

export async function POST(req: NextRequest) {
  if (!(await isAdminRequest())) return fail('forbidden', 403)

  const body = (await req.json().catch(() => ({}))) as { action?: unknown; id?: unknown }
  const action = body.action === 'block' || body.action === 'unblock' ? body.action : null
  const id = typeof body.id === 'string' ? body.id : ''
  if (!action) return fail('unknown action', 400)
  if (!id) return fail('missing id', 400)

  const [target] = await db
    .select({ isAdmin: users.isAdmin })
    .from(users)
    .where(eq(users.id, id))
    .limit(1)
  if (!target) return fail('user not found', 404)
  if (target.isAdmin) return fail('admin account cannot be blocked', 403)

  const blockedAt = action === 'block' ? new Date() : null
  await db.update(users).set({ blockedAt }).where(eq(users.id, id))
  return ok({ id, blockedAt: blockedAt?.toISOString() ?? null })
}
