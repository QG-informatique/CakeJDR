import type { Metadata } from 'next'
import LegalPage from '@/components/legal/LegalPage'

export const metadata: Metadata = { title: 'Confidentialité – CakeJDR' }

const CONTACT = 'qg.informatique.pro@gmail.com'

export default function ConfidentialitePage() {
  return (
    <LegalPage title="Politique de confidentialité" updated="29 novembre 2026">
      <p>
        CakeJDR est une table de jeu de rôle en ligne, gratuite, éditée par QG Informatique
        (Quentin Gaillard). Cette page explique quelles données le site garde, pourquoi, et
        comment les faire supprimer.
      </p>

      <h2>Ce que nous gardons</h2>
      <ul>
        <li>
          L&apos;identifiant de ton compte Google ou Discord, et le nom affiché au moment de ta
          première connexion (il devient ton pseudo, modifiable). Ton adresse email n&apos;est pas
          conservée, et aucun mot de passe ne passe par CakeJDR.
        </li>
        <li>La couleur de ton profil, les tables que tu crées ou rejoins et ton rôle dans chacune.</li>
        <li>Les fiches de personnage enregistrées sur ton compte.</li>
        <li>
          Ce qui est partagé dans une table : messages, lancers de dés, dessins, images et notes.
          Les autres membres de la table le voient.
        </li>
        <li>
          Les bugs signalés avec le bouton « Signaler un bug » : ton message, le contact que tu
          choisis de laisser, ton pseudo si tu es connecté, l&apos;adresse de la page et le type
          de navigateur. Ton adresse IP n&apos;est pas conservée. Une copie (sans le navigateur)
          part sur le Discord privé de l&apos;éditeur pour qu&apos;il soit prévenu. Le message est
          supprimé une fois le problème traité.
        </li>
        <li>
          Si un compte sert à abuser du site (spam, contenus interdits, insultes), l&apos;éditeur
          peut le bloquer : il ne peut plus se connecter, et la date du blocage est gardée avec
          le compte. Rien d&apos;autre n&apos;est supprimé, et le compte peut être débloqué.
        </li>
      </ul>
      <p>
        Ces données servent uniquement à faire fonctionner ton compte et tes tables. Pas de
        publicité, pas de revente, pas de mesure d&apos;audience.
      </p>

      <h2>Cookies et stockage local</h2>
      <p>
        Un seul cookie, celui qui te garde connecté (30 jours, prolongés à chaque visite). Le
        navigateur garde aussi tes préférences : langue, thème, fond d&apos;écran, fiches non
        synchronisées. La musique d&apos;une table
        passe par le lecteur YouTube, soumis aux règles de Google.
      </p>

      <h2>Prestataires</h2>
      <ul>
        <li>Vercel : hébergement du site.</li>
        <li>Neon : base de données, hébergée à Francfort (Allemagne).</li>
        <li>Liveblocks : synchronisation en temps réel des tables.</li>
        <li>Cloudinary : stockage des images ajoutées aux tables.</li>
        <li>Google et Discord : connexion à ton compte. Discord sert aussi à prévenir l&apos;éditeur d&apos;un bug signalé.</li>
      </ul>
      <p>
        Certains sont établis aux États-Unis ; ces transferts sont encadrés par les clauses
        contractuelles types de la Commission européenne prévues par chacun d&apos;eux.
      </p>

      <h2>Durée de conservation</h2>
      <p>
        Tant que ton compte existe. Une table supprimée l&apos;est avec son contenu, images comprises. Une table où
        personne n&apos;est entré depuis six mois est supprimée automatiquement ; son MJ en est
        prévenu dans le menu un mois avant, et il suffit d&apos;y entrer pour la garder. La salle de
        démonstration est remise à zéro chaque jour.
      </p>

      <h2>Tes droits</h2>
      <p>
        Tu peux supprimer ton compte toi-même, depuis le lien « Supprimer mon compte » en bas du
        menu : tes fiches et les tables dont tu es le MJ partent avec lui. Tu peux aussi demander à
        consulter, corriger ou supprimer tes données en écrivant à <a href={`mailto:${CONTACT}`}>{CONTACT}</a>, y compris si ton
        compte a été bloqué. Réponse sous un mois. Tu peux
        aussi adresser une réclamation à la CNIL (cnil.fr).
      </p>
    </LegalPage>
  )
}
