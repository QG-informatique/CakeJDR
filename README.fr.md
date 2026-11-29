<div align="center">

[🇬🇧 English](README.md) · 🇫🇷 **Français**

<img src="docs/images/logo.png" alt="Logo CakeJDR" width="120" />

# CakeJDR

**La table de jeu de rôle en ligne, gratuite, qui tourne dans le navigateur.**

Plateau partagé, dés 3D, fiches de personnage, musique synchronisée,
et un MJ automatique quand personne ne veut faire le MJ.

[**Jouer en ligne**](https://cakejdr.qg-informatique.fr) ·
[Essayer la démo](https://cakejdr.qg-informatique.fr) ·
[Signaler un problème](https://github.com/QG-informatique/CakeJDR/issues)

![Version](https://img.shields.io/badge/version-1.0-e07a5f?style=flat-square)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)
![Liveblocks](https://img.shields.io/badge/temps_r%C3%A9el-Liveblocks-ff4f4f?style=flat-square)
![Neon](https://img.shields.io/badge/base-Neon_PostgreSQL-00e599?style=flat-square&logo=postgresql&logoColor=white)
![Vercel](https://img.shields.io/badge/h%C3%A9berg%C3%A9_sur-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![100 % gratuit](https://img.shields.io/badge/100%20%25-gratuit_et_libre_de_droits-2a9d8f?style=flat-square)
[![Licence MIT](https://img.shields.io/badge/licence-MIT-3da639?style=flat-square)](LICENSE)

<br />

<img src="docs/images/table.webp" alt="Une table de CakeJDR : fiche de personnage à gauche, plateau partagé au centre, choix du héros du MJ automatique à droite" width="100%" />

</div>

---

## Sommaire

- [Pourquoi CakeJDR](#pourquoi-cakejdr)
- [Fonctionnalités](#fonctionnalités)
- [Aperçu](#aperçu)
- [Démarrage rapide](#démarrage-rapide)
- [Héberger sa propre version](#héberger-sa-propre-version)
- [Architecture](#architecture)
- [Commandes](#commandes)
- [Organisation du code](#organisation-du-code)
- [Contribuer](#contribuer)
- [Ressources et licences](#ressources-et-licences)

## Pourquoi CakeJDR

Jouer à distance demande souvent cinq outils à la fois : un salon vocal, un
site de dés, des fiches dans un tableur, une carte partagée, une playlist.
CakeJDR met tout cela **sur une seule page**, synchronisée en direct pour toute
la table.

- **Gratuit, sans publicité.** Le projet n'utilise que des offres gratuites et
  des ressources libres de droits.
- **Rien à installer.** Un navigateur suffit, sur ordinateur comme sur téléphone.
- **Pas de mot de passe.** Connexion avec Google ou Discord, ou visite en invité.
- **Libre et reproductible.** Le code est sous licence MIT : n'importe qui peut
  remonter le site à partir de ce dépôt, le modifier et héberger sa propre version.

## Fonctionnalités

<table>
<tr>
<td width="50%" valign="top">

### 🎲 À la table
- Plateau partagé : dessin, images, pions, image de scène montrée en grand à tous
- Bibliothèque d'images libres : cartes, monstres, PNJ
- Dés 3D avec une vraie physique, statistiques de chance de chaque joueur
- Jets demandés par le MJ, modificateurs calculés depuis la fiche, jets signés côté serveur
- Chat, récit de la partie, journal des joueurs, carnet du MJ
- Résumé de partie écrit à plusieurs en même temps
- Musique synchronisée, sons d'interface et de combat, volume réglable par salle

</td>
<td width="50%" valign="top">

### 🤖 MJ automatique
- Aventures toutes prêtes, jouables sans MJ humain :
  - **La fournée maudite** : trois chapitres, environ 30 minutes
  - **La Flamme sous la montagne** : campagne en trois actes et un final
- Scènes, votes du groupe, épreuves, combats au tour par tour, butin, montée de niveau
- Durée estimée affichée avant de commencer
- Héros tout prêts ou création guidée, dans les règles du système de la table
- Salon d'attente : la partie démarre quand tout le monde est prêt

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 📜 Systèmes de jeu et fiches
- **Narratif CakeJDR**
- **Fantasy 5E** (SRD 5.2, CC-BY-4.0)
- **Enquête d100** (BRP, ORC)
- Ou un système créé dans l'atelier
- Fiches qui suivent le système : caractéristiques, ressources, attaques, sac, XP, niveaux
- Fiches gardées sur le compte et réutilisables d'une table à l'autre, avec import et export
- Le MJ valide les fiches que les joueurs gardent après une partie

</td>
<td width="50%" valign="top">

### 🛠️ Atelier du MJ (`/atelier`)
- **Systèmes** : plusieurs dés, réserves, dés qui explosent, dé joker, avantage,
  paliers de réussite, compétences, états
- **Campagnes** : scènes, combats, épreuves, tirages au hasard, conditions
  « seulement si / sauf si », pions, butin, dégâts et soins
- Créations réutilisables d'une table à l'autre, ou partagées par un lien

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 👥 Tables et comptes
- Création d'une table en quelques clics ; son créateur en est le MJ
- Invitation par code, à copier depuis la liste des salles ou le panneau du MJ
- Pas d'annuaire public : sans le code, une table reste invisible
- Tables abandonnées supprimées après six mois, MJ prévenu un mois avant

</td>
<td width="50%" valign="top">

### 🎨 Interface
- Quatre thèmes : **Ardoise**, **Classique**, **Nocturne** et **Papier & Sauge** (clair)
- En français et en anglais
- Démo en invité : chaque visiteur a sa propre partie, effacée après une semaine sans visite
- Lien « Signaler un bug » en bas de chaque page, sans compte

</td>
</tr>
</table>

## Aperçu

<div align="center">
<img src="docs/images/accueil.webp" alt="Page d'accueil de CakeJDR avec le dé 3D" width="68%" />
&nbsp;
<img src="docs/images/accueil-mobile.webp" alt="Page d'accueil de CakeJDR sur téléphone" width="22%" />
</div>

## Démarrage rapide

### Prérequis

- [Node.js](https://nodejs.org) 20 ou plus récent
- Un compte gratuit sur [Neon](https://neon.tech), [Liveblocks](https://liveblocks.io)
  et [Cloudinary](https://cloudinary.com)
- Une application OAuth [Google](https://console.cloud.google.com) et/ou
  [Discord](https://discord.com/developers/applications) pour la connexion

### Installation

```bash
git clone https://github.com/QG-informatique/CakeJDR.git
cd CakeJDR
npm install
```

Copier `.env.example` en `.env.local`, puis remplir les valeurs. Chaque variable
y est expliquée : Cloudinary, `LIVEBLOCKS_SECRET_KEY`, `DATABASE_URL`,
`CRON_SECRET`, `AUTH_SECRET`, et les identifiants Google et Discord.

Sur une base Neon **neuve**, créer les tables à partir de `lib/db/schema.ts` :

```bash
npm run db:push
```

> [!WARNING]
> `db:push` peut modifier ou effacer des tables existantes. Sur une base qui
> contient déjà des données, utiliser plutôt les scripts de migration de
> `scripts/` (par exemple `create-creations-table.mjs`, `add-users-blocked-column.mjs`), qui n'effacent rien.

Lancer le site :

```bash
npm run dev
```

Il s'ouvre sur <http://localhost:3000>.

> [!TIP]
> En développement, le bouton **Connexion locale (admin)** permet d'entrer sans
> passer par Google ni Discord. Il se connecte au premier compte administrateur
> de la base : sur une base neuve, il faut donc d'abord en créer un (voir
> [étape 3](#3-devenir-administrateur) ci-dessous).

## Héberger sa propre version

Tout tient dans les offres gratuites des services ci-dessous. Compter une heure
pour la première mise en place.

### 1. Les clés à récupérer

| Variable | Où la trouver |
| --- | --- |
| `DATABASE_URL` | Neon → projet → *Connection string* |
| `LIVEBLOCKS_SECRET_KEY` | Liveblocks → projet → *API keys* → clé secrète (`sk_…`) |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `CLOUDINARY_URL` | Cloudinary → *Dashboard* |
| `CLOUDINARY_UPLOAD_PRESET` | Cloudinary → *Settings* → *Upload* → créer un preset **non signé** |
| `AUTH_SECRET` | à générer : `npx auth secret` |
| `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` | Google Cloud → *API et services* → *Identifiants* → ID client OAuth |
| `AUTH_DISCORD_ID`, `AUTH_DISCORD_SECRET` | Discord Developer Portal → application → *OAuth2* |
| `CRON_SECRET` | n'importe quelle longue chaîne au hasard ; Vercel l'envoie aux tâches de nuit |
| `DISCORD_BUG_WEBHOOK_URL` | facultatif : Discord → paramètres du salon → *Intégrations* → *Webhooks* ; chaque bug signalé est posté dans ce salon |
| `NEXT_PUBLIC_DEBUG` | facultatif : `1` affiche les journaux de débogage |

Une seule méthode de connexion suffit : Google **ou** Discord.

### 2. Les adresses de retour de la connexion

Dans Google Cloud et dans Discord, déclarer comme adresse de redirection :

```text
https://votre-domaine/api/auth/callback/google
https://votre-domaine/api/auth/callback/discord
```

Ajouter aussi `http://localhost:3000/api/auth/callback/…` pour travailler en local.

### 3. Devenir administrateur

Se connecter une première fois sur le site, puis, dans l'éditeur SQL de Neon :

```sql
UPDATE users SET is_admin = true WHERE pseudo = 'VotrePseudo';
```

L'administrateur accède à la page `/admin` (un bouton **Admin** apparaît dans le menu des salles) : chiffres du site et place prise dans les offres gratuites (Neon, Cloudinary), bugs signalés, comptes des joueurs avec un bouton **Bloquer** (un compte bloqué ne peut plus se connecter ; rien n'est supprimé), et toutes les salles.

### 4. Mettre en ligne sur Vercel

1. Importer le dépôt (ou sa copie) dans [Vercel](https://vercel.com/new).
2. Renseigner les variables de l'étape 1 dans *Settings* → *Environment Variables*.
3. Déployer. Les deux tâches de nuit de `vercel.json` sont créées toutes seules.
4. Facultatif : brancher son propre nom de domaine dans *Settings* → *Domains*,
   puis mettre à jour les adresses de retour de l'étape 2.

### 5. Préparer la démo (facultatif)

La démo en invité part d'une salle de référence, recopiée pour chaque visiteur.

1. Créer une salle normale et la préparer : plateau, images, fiche d'exemple.
2. La marquer comme démo, dans l'éditeur SQL de Neon :

   ```sql
   UPDATE rooms SET is_demo = true WHERE id = 'identifiant-de-la-salle';
   ```

3. Figer son état comme référence (à relancer après chaque modification) :

   ```bash
   DEMO_ROOM_ID=identifiant-de-la-salle node --env-file=.env.local scripts/capture-demo-snapshot.mjs
   ```

L'identifiant de la salle est la fin de son adresse : `/room/<identifiant>`.
Les scripts `install-demo-cake.mjs` et `seed-demo-character.mjs` installent la
démo « Cake » d'origine (images, pions, fiche) dans cette salle.

## Architecture

```mermaid
flowchart LR
    J["Joueurs<br/>(navigateur)"] -->|pages et API| N["Next.js 16<br/>sur Vercel"]
    J <-->|temps réel| L["Liveblocks<br/>une salle par table"]
    N -->|vérifie les droits<br/>avant chaque salle| L
    N <--> D[("Neon PostgreSQL<br/>via Drizzle")]
    N --> C["Cloudinary<br/>images du plateau"]
    N --- A["Auth.js<br/>Google · Discord"]
```

| Rôle | Outil |
| --- | --- |
| Site et serveur | Next.js 16, React 19, Tailwind CSS 4 |
| Temps réel (plateau, chat, dés, récit…) | Liveblocks |
| Comptes, tables, fiches, créations de l'atelier | Neon (PostgreSQL) avec Drizzle |
| Connexion | Auth.js, avec Google et Discord |
| Images envoyées par les joueurs | Cloudinary |
| Dés 3D | Dice Box (three.js) |
| Résumé co-édité | Lexical et Yjs |
| Hébergement et tâches de nuit | Vercel |

<details>
<summary><strong>Où vivent les données</strong></summary>

- **Neon** : tout ce qui doit durer (comptes, tables et membres, fiches,
  créations de l'atelier).
- **Liveblocks** : l'état en direct de chaque table (plateau, messages, dés,
  récit, progression de l'aventure).
- **Cloudinary** : les images envoyées sur le plateau.

</details>

<details>
<summary><strong>Sécurité et accès</strong></summary>

- Le serveur vérifie les droits de chaque salle avant de l'ouvrir dans
  Liveblocks (`lib/db/roomAccess.ts`).
- Les jets de dés sont tirés et signés côté serveur (`app/api/dice`).
- Le serveur relit le système de jeu de la table avant d'appliquer un test
  (`app/api/check`).

</details>

<details>
<summary><strong>Tâches de nuit</strong> (<code>vercel.json</code>)</summary>

| Heure (UTC) | Route | Effet |
| --- | --- | --- |
| 4 h 00 | `/api/demo/reset` | remet la démo de référence à zéro |
| 4 h 30 | `/api/cron/cleanup-rooms` | supprime les salles abandonnées et les copies de démo inactives, avec leurs images |

</details>

## Commandes

| Commande | Effet |
| --- | --- |
| `npm run dev` | serveur de développement (Turbopack) |
| `npm run build` | vérification des types puis build de production |
| `npm start` | lance le build de production |
| `npm test` | types, ESLint, et contrôle des aventures traduites en anglais |
| `npm run test:e2e` | tests Playwright (build puis navigateur) |
| `npm run db:studio` | explorer la base avec Drizzle Studio |

## Organisation du code

```text
app/                  pages (accueil, salles, room/[id], atelier, admin, pages légales, crédits)
└── api/              routes serveur : salles, fiches, dés, tests, démo, tâches de nuit…
components/           interface, rangée par zone : canvas, dice, character, chat, gm, atelier…
lib/
├── autoGm/           le MJ automatique et ses aventures (+ versions anglaises dans en/)
├── db/               schéma de la base et contrôle des accès
├── gameSystems.ts    les trois systèmes intégrés
├── customSystem.ts   les systèmes créés dans l'atelier
├── translations.ts   les textes de l'interface (français et anglais)
└── themes.ts         les thèmes (couleurs dans app/themes.css)
public/bibliotheque/  images libres de la bibliothèque
scripts/              scripts d'administration (base, démo, contrôle de l'anglais)
tests/                tests Playwright
```

Le suivi du projet est à la racine : [`JOURNAL.md`](JOURNAL.md) (ce qui a été
fait) et [`TODO.md`](TODO.md) (ce qui reste à faire).

## Contribuer

Les retours sont les bienvenus : un bug, une idée, une règle mal appliquée ?
Ouvrez une [issue](https://github.com/QG-informatique/CakeJDR/issues).

Avant de proposer une modification :

1. `npm test` doit passer sans erreur.
2. Suivre le parcours de test manuel de [`MANUAL_TEST_PLAN.md`](MANUAL_TEST_PLAN.md)
   pour tout ce qui touche à la table de jeu.
3. N'ajouter que des ressources libres de droits, avec leur licence sur la page
   `/credits`.

## Ressources et licences

**Le code** est sous [licence MIT](LICENSE) : chacun peut le reprendre, le
modifier, le partager et héberger sa propre version, même commerciale, à
condition de garder la mention de copyright et le texte de la licence.

**Les règles reprises, les images, les musiques et les sons** ne sont pas
couverts par la licence MIT. Ils sont tous libres de droits, chacun sous sa
propre licence, indiquée sur la page
[Crédits](https://cakejdr.qg-informatique.fr/credits) du site, et dans
`app/conditions/page.tsx` pour les systèmes de jeu (SRD 5.2 sous CC-BY-4.0,
BRP sous licence ORC). En les réutilisant, il faut respecter ces licences, par
exemple citer leurs auteurs.

---

<div align="center">

Fait avec 🎂 par [QG Informatique](https://www.qg-informatique.fr)

</div>
