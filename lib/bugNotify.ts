import 'server-only'

/**
 * Prévient l'admin sur Discord à l'arrivée d'un bug signalé.
 *
 * Passe par un webhook Discord (gratuit, sans bot ni compte en plus) dont
 * l'adresse est dans `DISCORD_BUG_WEBHOOK_URL`. Sans cette variable, rien
 * n'est envoyé : le message reste lisible dans `/admin` comme avant.
 *
 * Le texte vient d'inconnus : `allowed_mentions` vide empêche un
 * « @everyone » glissé dans le message de faire sonner tout le serveur.
 */

type BugNotice = {
  message: string
  contact: string
  pseudo: string
  page: string
}

const SITE_URL = 'https://cakejdr.qg-informatique.fr'

export async function notifyBugOnDiscord(report: BugNotice) {
  const url = process.env.DISCORD_BUG_WEBHOOK_URL
  if (!url) return

  const fields = [
    { name: 'Page', value: report.page || '—', inline: true },
    { name: 'Compte', value: report.pseudo || 'sans compte', inline: true },
    { name: 'Contact', value: report.contact || '—', inline: true },
  ]

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'CakeJDR',
        allowed_mentions: { parse: [] },
        embeds: [
          {
            title: '🐞 Nouveau bug signalé',
            url: `${SITE_URL}/admin`,
            description: report.message.slice(0, 4000),
            color: 0xe07a5f,
            fields: fields.map((f) => ({ ...f, value: f.value.slice(0, 1000) })),
            timestamp: new Date().toISOString(),
          },
        ],
      }),
      signal: AbortSignal.timeout(5000),
    })
    if (!res.ok) console.error('notifyBugOnDiscord', res.status)
  } catch (e) {
    // Discord en panne ne doit pas faire échouer le signalement lui-même.
    console.error('notifyBugOnDiscord', e)
  }
}
