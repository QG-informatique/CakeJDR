/**
 * Ajoute la colonne `users.blocked_at` : date à laquelle l'admin a bloqué un
 * compte depuis `/admin`. Vide pour un compte normal.
 *
 * Écrit à la main plutôt que par `drizzle-kit push`, qui pourrait proposer de
 * supprimer des colonnes encore en place. Sans effet si la colonne existe déjà.
 *
 *   node --env-file=.env.local scripts/add-users-blocked-column.mjs
 */
import { neon } from '@neondatabase/serverless'

const sql = neon(process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL)

await sql`alter table users add column if not exists blocked_at timestamptz`

const [{ count }] = await sql`select count(*)::int as count from users where blocked_at is not null`
console.log(`Colonne users.blocked_at prête (${count} compte(s) bloqué(s)).`)
