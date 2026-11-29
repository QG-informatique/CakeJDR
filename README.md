<div align="center">

🇬🇧 **English** · [🇫🇷 Français](README.fr.md)

<img src="docs/images/logo.png" alt="CakeJDR logo" width="120" />

# CakeJDR

**A free online tabletop role-playing table that runs in the browser.**

Shared board, 3D dice, character sheets, synced music,
and an automatic game master for when nobody wants to run the game.

[**Play online**](https://cakejdr.qg-informatique.fr) ·
[Try the demo](https://cakejdr.qg-informatique.fr) ·
[Report a problem](https://github.com/QG-informatique/CakeJDR/issues)

![Version](https://img.shields.io/badge/version-1.0-e07a5f?style=flat-square)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)
![Liveblocks](https://img.shields.io/badge/realtime-Liveblocks-ff4f4f?style=flat-square)
![Neon](https://img.shields.io/badge/database-Neon_PostgreSQL-00e599?style=flat-square&logo=postgresql&logoColor=white)
![Vercel](https://img.shields.io/badge/hosted_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![100% free](https://img.shields.io/badge/100%25-free_and_royalty--free-2a9d8f?style=flat-square)
[![MIT License](https://img.shields.io/badge/license-MIT-3da639?style=flat-square)](LICENSE)

<br />

<img src="docs/images/table.webp" alt="A CakeJDR table: character sheet on the left, shared board in the middle, the automatic game master's hero choice on the right" width="100%" />

<sub>The interface is available in English and French; screenshots show the French version.</sub>

</div>

---

## Contents

- [Why CakeJDR](#why-cakejdr)
- [Features](#features)
- [Screenshots](#screenshots)
- [Quick start](#quick-start)
- [Host your own version](#host-your-own-version)
- [Architecture](#architecture)
- [Commands](#commands)
- [Code layout](#code-layout)
- [Contributing](#contributing)
- [Assets and licenses](#assets-and-licenses)

## Why CakeJDR

Playing remotely often takes five tools at once: a voice channel, a dice site,
sheets in a spreadsheet, a shared map, a playlist. CakeJDR puts all of that
**on a single page**, synced live for the whole table.

- **Free, no ads.** The project only uses free plans and royalty-free assets.
- **Nothing to install.** A browser is enough, on desktop or phone.
- **No password.** Sign in with Google or Discord, or visit as a guest.
- **Open and reproducible.** The code is under the MIT license: anyone can
  rebuild the site from this repository, change it and host their own version.

## Features

<table>
<tr>
<td width="50%" valign="top">

### 🎲 At the table
- Shared board: drawing, images, tokens, a scene image shown full size to everyone
- Library of free images: maps, monsters, NPCs
- 3D dice with real physics, luck statistics for each player
- Rolls requested by the GM, modifiers taken from the sheet, rolls signed on the server
- Chat, story log, players' journal, GM notebook
- Session summary written together in real time
- Synced music, interface and combat sounds, volume set per room

</td>
<td width="50%" valign="top">

### 🤖 Automatic game master
- Ready-made adventures, playable without a human GM:
  - **The Cursed Batch**: three chapters, about 30 minutes
  - **The Flame Beneath the Mountain**: a campaign in three acts and a finale
- Scenes, group votes, challenges, turn-based combat, loot, levelling up
- Estimated length shown before starting
- Ready-made heroes or guided creation, following the table's game system
- Waiting room: the game starts when everyone is ready

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 📜 Game systems and sheets
- **Narratif CakeJDR**: the house system, simple and story-driven
- **Fantasy 5E** (SRD 5.2, CC-BY-4.0)
- **Enquête d100**: investigation and horror (BRP, ORC)
- Or a system built in the workshop
- Sheets that follow the system: abilities, resources, attacks, bag, XP, levels
- Sheets saved on the account and reusable from one table to the next, with import and export
- The GM approves the sheets players keep after a game

</td>
<td width="50%" valign="top">

### 🛠️ GM workshop (`/atelier`)
- **Systems**: several dice, dice pools, exploding dice, wild die, advantage,
  success tiers, skills, conditions
- **Campaigns**: scenes, combats, challenges, random tables, "only if / unless"
  conditions, tokens, loot, damage and healing
- Creations reusable from one table to the next, or shared with a link

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 👥 Tables and accounts
- Create a table in a few clicks; its creator is the GM
- Invite by code, copied from the room list or the GM panel
- No public directory: without the code, a table stays invisible
- Abandoned tables deleted after six months, with a warning to the GM one month before

</td>
<td width="50%" valign="top">

### 🎨 Interface
- Four themes: **Ardoise**, **Classique**, **Nocturne** and **Papier & Sauge** (light)
- In English and French
- Guest demo: each visitor gets their own game, erased after a week without a visit
- A "Report a bug" link at the bottom of every page, no account needed

</td>
</tr>
</table>

## Screenshots

<div align="center">
<img src="docs/images/accueil.webp" alt="CakeJDR home page with the 3D die" width="68%" />
&nbsp;
<img src="docs/images/accueil-mobile.webp" alt="CakeJDR home page on a phone" width="22%" />
</div>

## Quick start

### Requirements

- [Node.js](https://nodejs.org) 20 or newer
- A free account on [Neon](https://neon.tech), [Liveblocks](https://liveblocks.io)
  and [Cloudinary](https://cloudinary.com)
- A [Google](https://console.cloud.google.com) and/or
  [Discord](https://discord.com/developers/applications) OAuth app for sign-in

### Installation

```bash
git clone https://github.com/QG-informatique/CakeJDR.git
cd CakeJDR
npm install
```

Copy `.env.example` to `.env.local`, then fill in the values. Each variable is
explained there: Cloudinary, `LIVEBLOCKS_SECRET_KEY`, `DATABASE_URL`,
`CRON_SECRET`, `AUTH_SECRET`, and the Google and Discord credentials.

On a **new** Neon database, create the tables from `lib/db/schema.ts`:

```bash
npm run db:push
```

> [!WARNING]
> `db:push` can change or drop existing tables. On a database that already
> holds data, use the migration scripts in `scripts/` instead (for example
> `create-creations-table.mjs`, `add-users-blocked-column.mjs`), which never delete anything.

Start the site:

```bash
npm run dev
```

It opens on <http://localhost:3000>.

> [!TIP]
> In development, the **Connexion locale (admin)** button lets you in without
> Google or Discord. It signs in as the first admin account in the database:
> on a new database, create one first (see [step 3](#3-become-an-administrator)
> below).

## Host your own version

Everything fits in the free plans of the services below. Allow about an hour
for the first setup.

### 1. The keys to collect

| Variable | Where to find it |
| --- | --- |
| `DATABASE_URL` | Neon → project → *Connection string* |
| `LIVEBLOCKS_SECRET_KEY` | Liveblocks → project → *API keys* → secret key (`sk_…`) |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `CLOUDINARY_URL` | Cloudinary → *Dashboard* |
| `CLOUDINARY_UPLOAD_PRESET` | Cloudinary → *Settings* → *Upload* → create an **unsigned** preset |
| `AUTH_SECRET` | generate it: `npx auth secret` |
| `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` | Google Cloud → *APIs & Services* → *Credentials* → OAuth client ID |
| `AUTH_DISCORD_ID`, `AUTH_DISCORD_SECRET` | Discord Developer Portal → application → *OAuth2* |
| `CRON_SECRET` | any long random string; Vercel sends it to the nightly jobs |
| `DISCORD_BUG_WEBHOOK_URL` | optional: Discord → channel settings → *Integrations* → *Webhooks*; posts each bug report in that channel |
| `NEXT_PUBLIC_DEBUG` | optional: `1` shows debug logs |

One sign-in method is enough: Google **or** Discord.

### 2. Sign-in redirect URLs

In Google Cloud and in Discord, add these redirect URLs:

```text
https://your-domain/api/auth/callback/google
https://your-domain/api/auth/callback/discord
```

Also add `http://localhost:3000/api/auth/callback/…` to work locally.

### 3. Become an administrator

Sign in once on the site, then run this in Neon's SQL editor:

```sql
UPDATE users SET is_admin = true WHERE pseudo = 'YourNickname';
```

The administrator can open the `/admin` page (an **Admin** button appears in the room menu): site figures and free-tier usage (Neon, Cloudinary), bug reports, player accounts with a **Block** button (a blocked account can no longer sign in; nothing is deleted), and every room.

### 4. Deploy on Vercel

1. Import the repository (or your fork) into [Vercel](https://vercel.com/new).
2. Add the variables from step 1 in *Settings* → *Environment Variables*.
3. Deploy. The two nightly jobs from `vercel.json` are created automatically.
4. Optional: connect your own domain in *Settings* → *Domains*, then update the
   redirect URLs from step 2.

### 5. Set up the demo (optional)

The guest demo starts from a reference room, copied for each visitor.

1. Create a normal room and prepare it: board, images, a sample sheet.
2. Mark it as the demo, in Neon's SQL editor:

   ```sql
   UPDATE rooms SET is_demo = true WHERE id = 'room-id';
   ```

3. Freeze its state as the reference (run it again after each change):

   ```bash
   DEMO_ROOM_ID=room-id node --env-file=.env.local scripts/capture-demo-snapshot.mjs
   ```

The room id is the end of its address: `/room/<id>`. The scripts
`install-demo-cake.mjs` and `seed-demo-character.mjs` install the original
"Cake" demo (images, tokens, sheet) in that room.

## Architecture

```mermaid
flowchart LR
    J["Players<br/>(browser)"] -->|pages and API| N["Next.js 16<br/>on Vercel"]
    J <-->|realtime| L["Liveblocks<br/>one room per table"]
    N -->|checks access<br/>before each room| L
    N <--> D[("Neon PostgreSQL<br/>via Drizzle")]
    N --> C["Cloudinary<br/>board images"]
    N --- A["Auth.js<br/>Google · Discord"]
```

| Role | Tool |
| --- | --- |
| Site and server | Next.js 16, React 19, Tailwind CSS 4 |
| Realtime (board, chat, dice, story…) | Liveblocks |
| Accounts, tables, sheets, workshop creations | Neon (PostgreSQL) with Drizzle |
| Sign-in | Auth.js, with Google and Discord |
| Images uploaded by players | Cloudinary |
| 3D dice | Dice Box (three.js) |
| Co-edited summary | Lexical and Yjs |
| Hosting and nightly jobs | Vercel |

<details>
<summary><strong>Where the data lives</strong></summary>

- **Neon**: everything that must last (accounts, tables and members, sheets,
  workshop creations).
- **Liveblocks**: the live state of each table (board, messages, dice, story,
  adventure progress).
- **Cloudinary**: images uploaded to the board.

</details>

<details>
<summary><strong>Security and access</strong></summary>

- The server checks access to each room before opening it in Liveblocks
  (`lib/db/roomAccess.ts`).
- Dice rolls are made and signed on the server (`app/api/dice`).
- The server reloads the table's game system before applying a check
  (`app/api/check`).

</details>

<details>
<summary><strong>Nightly jobs</strong> (<code>vercel.json</code>)</summary>

| Time (UTC) | Route | Effect |
| --- | --- | --- |
| 4:00 | `/api/demo/reset` | resets the reference demo |
| 4:30 | `/api/cron/cleanup-rooms` | deletes abandoned rooms and inactive demo copies, with their images |

</details>

## Commands

| Command | Effect |
| --- | --- |
| `npm run dev` | development server (Turbopack) |
| `npm run build` | type check, then production build |
| `npm start` | runs the production build |
| `npm test` | types, ESLint, and a check of the English adventure translations |
| `npm run test:e2e` | Playwright tests (build, then browser) |
| `npm run db:studio` | browse the database with Drizzle Studio |

## Code layout

```text
app/                  pages (home, rooms, room/[id], workshop, admin, legal pages, credits)
└── api/              server routes: rooms, sheets, dice, checks, demo, nightly jobs…
components/           interface, grouped by area: canvas, dice, character, chat, gm, atelier…
lib/
├── autoGm/           the automatic GM and its adventures (+ English versions in en/)
├── db/               database schema and access control
├── gameSystems.ts    the three built-in systems
├── customSystem.ts   systems built in the workshop
├── translations.ts   interface texts (English and French)
└── themes.ts         themes (colors in app/themes.css)
public/bibliotheque/  free images of the library
scripts/              admin scripts (database, demo, English check)
tests/                Playwright tests
```

Project tracking lives at the root, in French: [`JOURNAL.md`](JOURNAL.md) (what
has been done) and [`TODO.md`](TODO.md) (what is left). Code comments are in
French too.

## Contributing

Feedback is welcome: a bug, an idea, a rule applied wrong? Open an
[issue](https://github.com/QG-informatique/CakeJDR/issues), in English or French.

Before proposing a change:

1. `npm test` must pass without errors.
2. Follow the manual test run in [`MANUAL_TEST_PLAN.md`](MANUAL_TEST_PLAN.md)
   for anything that touches the game table.
3. Only add royalty-free assets, with their license on the `/credits` page.

## Assets and licenses

**The code** is under the [MIT license](LICENSE): anyone can reuse, change and
share it, and host their own version, even commercially, as long as they keep
the copyright notice and the license text.

**The game rules, images, music and sounds** are not covered by the MIT
license. They are all royalty-free, each under its own license, listed on the
site's [Credits](https://cakejdr.qg-informatique.fr/credits) page and in
`app/conditions/page.tsx` for the game systems (SRD 5.2 under CC-BY-4.0, BRP
under the ORC License). Reusing them means following those licenses, for
example crediting their authors.

---

<div align="center">

Made with 🎂 by [QG Informatique](https://www.qg-informatique.fr)

</div>
