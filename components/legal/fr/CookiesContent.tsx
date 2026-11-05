import LegalPage, {
  LegalList,
  LegalParagraph,
  LegalSection,
} from "@/components/LegalPage";
import { legalLastUpdated } from "@/lib/legal";
import { routes } from "@/lib/routes";
import { siteConfig } from "@/lib/site";
import Link from "@/components/LocaleLink";

const cellHead =
  "py-3 pr-4 font-serif uppercase tracking-wide text-xs text-black/50";
const cell = "py-3 pr-4 align-top";

const COOKIES = [
  {
    name: "shopify_cart_id",
    purpose: "Mémoriser votre panier d'achat",
    duration: "14 jours",
  },
  {
    name: "shopify_customer_session",
    purpose: "Vous garder connecté à votre compte client",
    duration: "30 jours",
  },
  {
    name: "shopify_oauth_state, shopify_oauth_nonce, shopify_oauth_code_verifier, shopify_oauth_return_to",
    purpose: "Sécuriser la connexion à votre compte client",
    duration: "10 minutes",
  },
  {
    name: "royal-cashmere-locale",
    purpose: "Retenir la langue que vous avez choisie",
    duration: "1 an",
  },
];

const STORAGE = [
  {
    name: "royal-cashmere-wishlist",
    purpose: "Conserver les articles que vous ajoutez à vos favoris",
    duration: "Jusqu'à ce que vous les retiriez",
  },
  {
    name: "rc-recently-viewed",
    purpose: "Afficher les derniers produits que vous avez consultés pendant votre visite",
    duration: "Effacé à la fermeture de l'onglet",
  },
  {
    name: "royal-cashmere-cookie-consent",
    purpose: "Retenir que vous avez vu ce bandeau d'information",
    duration: "Jusqu'à ce que vous vidiez les données du navigateur",
  },
];

function StorageTable({
  rows,
  firstColumn,
}: {
  rows: { name: string; purpose: string; duration: string }[];
  firstColumn: string;
}) {
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full min-w-lg border-collapse text-left font-serif text-sm text-black/80 md:text-base">
        <thead>
          <tr className="border-b border-black/20">
            <th className={cellHead}>{firstColumn}</th>
            <th className={cellHead}>Finalité</th>
            <th className={cellHead}>Durée</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} className="border-b border-black/10">
              <td className={`${cell} break-all`}>{row.name}</td>
              <td className={cell}>{row.purpose}</td>
              <td className={cell}>{row.duration}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function CookiesContent() {
  const { companyName, dataProtectionAuthority } = siteConfig.legal;
  const { email } = siteConfig.contact;

  return (
    <LegalPage
      title="Politique relative aux cookies"
      locale="fr"
      lastUpdated={legalLastUpdated}
    >
      <LegalParagraph>
        La présente politique explique quels cookies et technologies similaires{" "}
        {companyName} utilise sur le site{" "}
        <Link
          href={siteConfig.url}
          className="underline underline-offset-2 transition-opacity hover:opacity-60"
        >
          {siteConfig.url.replace(/^https?:\/\//, "")}
        </Link>
        , conformément à l&apos;article 10/2 de la loi belge du 30 juillet 2018
        relative à la protection des personnes physiques à l&apos;égard des
        traitements de données à caractère personnel et au Règlement (UE)
        2016/679 (RGPD).
      </LegalParagraph>

      <LegalSection title="1. Qu'est-ce qu'un cookie ?">
        <LegalParagraph>
          Un cookie est un petit fichier texte déposé sur votre appareil
          (ordinateur, tablette, smartphone) lorsque vous consultez un site. Le
          site peut aussi enregistrer des informations directement dans votre
          navigateur (« stockage local »). La loi traite ces deux techniques de
          la même façon ; nous les appelons ici « cookies ».
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="2. Ce que nous n'utilisons pas">
        <LegalParagraph>
          Ce site n&apos;utilise aucun cookie publicitaire, aucun outil de
          mesure d&apos;audience (comme Google Analytics), aucun bouton de
          réseau social intégré et aucun traceur d&apos;un tiers. Vos données
          de navigation ne sont ni vendues ni partagées à des fins
          publicitaires.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="3. Cookies déposés par ce site">
        <LegalParagraph>
          Ces cookies sont nécessaires pour fournir le service que vous
          demandez : panier, connexion à votre compte, langue choisie.
        </LegalParagraph>
        <StorageTable rows={COOKIES} firstColumn="Cookie" />
      </LegalSection>

      <LegalSection title="4. Informations enregistrées dans votre navigateur">
        <LegalParagraph>
          Ces informations restent sur votre appareil : elles ne nous sont pas
          transmises.
        </LegalParagraph>
        <StorageTable rows={STORAGE} firstColumn="Nom" />
      </LegalSection>

      <LegalSection title="5. Paiement">
        <LegalParagraph>
          Au moment de payer, vous êtes redirigé vers la page de paiement
          sécurisée de Shopify. Shopify y dépose ses propres cookies, nécessaires
          à la transaction et à la prévention de la fraude. Ils sont décrits dans
          la{" "}
          <a
            href="https://www.shopify.com/legal/cookies"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            politique cookies de Shopify
          </a>
          .
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="6. Base légale et consentement">
        <LegalParagraph>
          La loi autorise sans consentement préalable les cookies strictement
          nécessaires pour fournir un service que vous avez expressément
          demandé. Nous n&apos;utilisons que ce type de cookies : c&apos;est
          pourquoi le site ne vous demande pas d&apos;accepter ou de refuser des
          cookies, et vous informe simplement par un bandeau.
        </LegalParagraph>
        <LegalParagraph>
          Si nous ajoutions un jour des cookies de mesure d&apos;audience ou de
          publicité, ils ne seraient déposés qu&apos;après votre accord
          explicite, que vous pourriez refuser aussi facilement qu&apos;accepter
          et retirer à tout moment. Cette page serait mise à jour avant.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="7. Supprimer ou bloquer les cookies">
        <LegalParagraph>
          Vous pouvez supprimer les cookies et les données enregistrées, ou les
          bloquer, dans les réglages de votre navigateur :
        </LegalParagraph>
        <LegalList
          items={[
            "Chrome : Paramètres → Confidentialité et sécurité → Cookies tiers / Supprimer les données de navigation",
            "Firefox : Paramètres → Vie privée et sécurité → Cookies et données de sites",
            "Safari : Réglages → Confidentialité → Gérer les données de sites web",
            "Edge : Paramètres → Cookies et autorisations de site",
          ]}
        />
        <LegalParagraph>
          Si vous bloquez ces cookies, certaines fonctions ne marcheront plus :
          le panier, la connexion à votre compte, les favoris.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="8. Vos droits et contact">
        <LegalParagraph>
          Pour toute question sur les cookies, écrivez-nous à{" "}
          <a
            href={`mailto:${email}`}
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            {email}
          </a>
          . Vos droits sur vos données personnelles sont décrits dans notre{" "}
          <Link
            href={routes.privacy}
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            politique de confidentialité
          </Link>
          . Vous pouvez aussi introduire une plainte auprès de l&apos;
          {dataProtectionAuthority.name} :{" "}
          <a
            href={dataProtectionAuthority.website}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            {dataProtectionAuthority.website.replace(/^https?:\/\//, "")}
          </a>
          .
        </LegalParagraph>
      </LegalSection>
    </LegalPage>
  );
}
