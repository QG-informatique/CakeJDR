/**
 * Crée la table `bug_reports` : les bugs signalés par le bouton en bas des
 * pages, lus depuis `/admin`.
 *
 * Écrit à la main plutôt que par `drizzle-kit push`, qui pourrait proposer de
 * supprimer des colonnes encore en place. Sans effet si la table existe déjà.
 *
 *   node --env-file=.env.local scripts/create-bug-reports-table.mjs
 */
import { neon } from '@neondatabase/serverless'

const sql = neon(process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL)

await sql`create table if not exists bug_reports (
  id text primary key,
  message text not null,
  contact text not null default '',
  pseudo text not null default '',
  page text not null default '',
  user_agent text not null default '',
  created_at timestamptz not null default now()
)`

const [{ count }] = await sql`select count(*)::int as count from bug_reports`
console.log(`Table bug_reports prête (${count} ligne(s)).`)
