import BugReportButton from '@/components/ui/BugReportButton'

/**
 * Crédit QG Informatique.
 *
 * Règle des sites (`C:\DEV\Sites web\CLAUDE.md`) : discret, mais
 * toujours visible et jamais masqué derrière une interaction. Rendu par
 * `ClientLayout`, il apparaît donc sur tous les écrans.
 *
 * Le conteneur laisse passer les clics (`pointer-events-none`) pour ne rien
 * intercepter au-dessus de l'interface de jeu ; seul le lien les capte.
 */
export default function CreditQG() {
  return (
    <p
      className="credit-qg pointer-events-none fixed bottom-1.5 left-2.5 z-50 m-0 text-[0.75rem] leading-none text-ink/60 transition-colors duration-200 hover:text-ink/95"
      style={{ textShadow: '0 1px 3px rgba(0,0,0,0.85)' }}
    >
      Application créée par{' '}
      <a
        href="https://www.qg-informatique.fr"
        target="_blank"
        rel="noopener"
        className="pointer-events-auto border-b border-current text-inherit no-underline"
      >
        QG Informatique
      </a>
      {/* Pages légales : déclarées à Google et Discord, donc visibles partout. */}
      <span aria-hidden="true"> · </span>
      <a href="/confidentialite" className="pointer-events-auto text-inherit no-underline hover:underline">
        Confidentialité
      </a>
      <span aria-hidden="true"> · </span>
      <a href="/conditions" className="pointer-events-auto text-inherit no-underline hover:underline">
        Conditions
      </a>
      <span aria-hidden="true"> · </span>
      <a href="/credits" className="pointer-events-auto text-inherit no-underline hover:underline">
        Crédits
      </a>
      <span aria-hidden="true"> · </span>
      <BugReportButton />
    </p>
  )
}
