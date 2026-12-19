import LegalPage, {
  LegalList,
  LegalParagraph,
  LegalSection,
} from "@/components/LegalPage";
import {
  formatEnterpriseNumber,
  getCompanyAddress,
  getLegalIdentifiers,
  legalLastUpdated,
} from "@/lib/legal";
import { routes } from "@/lib/routes";
import { siteConfig } from "@/lib/site";
import Link from "@/components/LocaleLink";

export default function CgvContent() {
  const { companyName, mediation } = siteConfig.legal;
  const { email, phone } = siteConfig.contact;
  const { enterpriseNumber, vatNumber, legalForm } = getLegalIdentifiers("fr");

  return (
    <LegalPage
      title="Conditions générales de vente"
      locale="fr"
      lastUpdated={legalLastUpdated}
    >
      <LegalParagraph>
        Les présentes conditions générales de vente (ci-après « CGV »)
        régissent les ventes de produits effectuées par {companyName}, en
        boutique et à distance via le site{" "}
        <Link
          href={siteConfig.url}
          className="underline underline-offset-2 transition-opacity hover:opacity-60"
        >
          {siteConfig.url.replace(/^https?:\/\//, "")}
        </Link>
        . Elles s&apos;appliquent à toute commande passée par un consommateur
        au sens du Code de droit économique belge.
      </LegalParagraph>

      <LegalSection title="1. Vendeur">
        <LegalList
          items={[
            <span key="name">
              <strong>{companyName}</strong>
              {legalForm ? ` (${legalForm})` : null}
            </span>,
            <span key="address">{getCompanyAddress("fr")}</span>,
            enterpriseNumber ? (
              <span key="bce">
                Numéro d&apos;entreprise :{" "}
                {formatEnterpriseNumber(enterpriseNumber)}
              </span>
            ) : null,
            vatNumber ? (
              <span key="vat">Numéro de TVA : {vatNumber}</span>
            ) : null,
            <span key="email">
              E-mail :{" "}
              <a
                href={`mailto:${email}`}
                className="underline underline-offset-2 transition-opacity hover:opacity-60"
              >
                {email}
              </a>
            </span>,
            <span key="phone">
              Téléphone :{" "}
              <a
                href={`tel:${phone.replace(/\s/g, "")}`}
                className="underline underline-offset-2 transition-opacity hover:opacity-60"
              >
                {phone}
              </a>
            </span>,
          ].filter(Boolean)}
        />
        <LegalParagraph>
          Horaires de la boutique : du jeudi au samedi, de 10 h à 18 h 30.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="2. Produits">
        <LegalParagraph>
          {companyName} commercialise des vêtements, accessoires et articles en
          cachemire et matières associées. Les photographies et descriptions
          présentées sur le site sont aussi fidèles que possible mais ne
          sauraient engager la responsabilité du vendeur pour de légères
          différences de teinte, de texture ou de finition inhérentes aux
          matières naturelles.
        </LegalParagraph>
        <LegalParagraph>
          Les produits sont proposés dans la limite des stocks disponibles. En
          cas d&apos;indisponibilité après commande, le client en sera informé
          dans les meilleurs délais et pourra demander l&apos;annulation de sa
          commande avec remboursement des sommes versées.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="3. Prix">
        <LegalParagraph>
          Les prix sont indiqués en euros (€) et s&apos;entendent toutes taxes
          comprises (TTC) pour les consommateurs belges, sauf indication
          contraire. Les frais de livraison, le cas échéant, sont indiqués avant
          la validation définitive de la commande.
        </LegalParagraph>
        <LegalParagraph>
          {companyName} se réserve le droit de modifier ses prix à tout moment.
          Les produits sont facturés sur la base des tarifs en vigueur au moment
          de la validation de la commande.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="4. Commande et conclusion du contrat">
        <LegalParagraph>
          Pour passer commande en ligne, le client sélectionne les produits,
          les ajoute au panier, puis procède au paiement via la page sécurisée
          Shopify. La commande n&apos;est définitive qu&apos;après confirmation
          du paiement et réception de l&apos;e-mail de confirmation de commande.
        </LegalParagraph>
        <LegalParagraph>
          {companyName} se réserve le droit de refuser ou d&apos;annuler toute
          commande en cas de litige antérieur, de suspicion de fraude ou
          d&apos;informations manifestement erronées.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="5. Paiement">
        <LegalParagraph>
          Le paiement s&apos;effectue en ligne via les moyens de paiement
          proposés sur la page de paiement sécurisée (cartes bancaires et autres
          moyens disponibles selon les options Shopify). En boutique, le paiement
          peut être effectué selon les modalités acceptées en magasin.
        </LegalParagraph>
        <LegalParagraph>
          Les données de paiement sont traitées directement par le prestataire
          de paiement ; {companyName} ne conserve pas les coordonnées complètes
          de carte bancaire.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="6. Livraison et retrait">
        <LegalList
          items={[
            "Livraison en Europe : les délais et frais de livraison sont indiqués lors du passage de commande.",
            "Retrait en boutique : disponible à l'adresse indiquée ci-dessus, aux horaires d'ouverture, après confirmation de la disponibilité des articles commandés.",
          ]}
        />
        <LegalParagraph>
          Sauf autre délai indiqué lors de la commande, les produits sont livrés
          au plus tard dans les 30 jours suivant la conclusion du contrat. Si
          ce délai n&apos;est pas respecté, le client peut demander à{" "}
          {companyName} de livrer dans un délai supplémentaire adapté. À défaut
          de livraison dans ce délai supplémentaire, le client peut mettre fin
          au contrat et obtient le remboursement de toutes les sommes versées,
          sans délai.
        </LegalParagraph>
        <LegalParagraph>
          Le risque de perte ou d&apos;endommagement des produits est transféré
          au client lorsque celui-ci, ou une personne qu&apos;il a désignée et
          qui n&apos;est pas le transporteur, prend physiquement possession des
          produits. Jusqu&apos;à ce moment, les produits voyagent aux risques de{" "}
          {companyName}.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="7. Droit de rétractation">
        <LegalParagraph>
          Conformément au livre VI du Code de droit économique, le
          consommateur qui achète en ligne dispose de 14 jours calendrier pour
          se rétracter, sans avoir à se justifier. Ce délai court à partir du
          jour où le consommateur, ou une personne qu&apos;il a désignée,
          reçoit le produit. Si une commande est livrée en plusieurs colis, le
          délai court à partir de la réception du dernier colis. Ce droit ne
          concerne pas les achats faits en boutique.
        </LegalParagraph>
        <LegalParagraph>
          Le plus simple pour se rétracter est d&apos;utiliser la fonction en
          ligne{" "}
          <Link
            href={routes.withdrawal}
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            « Renoncer au contrat ici »
          </Link>
          , accessible en bas de chaque page pendant tout le délai de
          rétractation. Le client y remplit sa déclaration puis la confirme ;
          il reçoit aussitôt par e-mail un accusé de réception reprenant le
          contenu de sa déclaration ainsi que la date et l&apos;heure de son
          envoi.
        </LegalParagraph>
        <LegalParagraph>
          Le client peut aussi informer {companyName} de sa décision avant la
          fin du délai, par une déclaration claire envoyée par e-mail à{" "}
          <a
            href={`mailto:${email}`}
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            {email}
          </a>{" "}
          ou par courrier à l&apos;adresse indiquée à l&apos;article 1. Il peut
          utiliser le formulaire de rétractation ci-dessous, mais ce n&apos;est
          pas obligatoire. {companyName} accuse réception de la rétractation
          sans délai, par e-mail.
        </LegalParagraph>
        <LegalParagraph>
          Le client renvoie les produits au plus tard 14 jours après avoir
          communiqué sa décision. Les frais directs de renvoi sont à sa charge.
          Le client peut examiner le produit comme il le ferait en magasin. Sa
          responsabilité n&apos;est engagée que pour la dépréciation du produit
          résultant d&apos;autres manipulations (par exemple un article porté,
          lavé ou abîmé) ; dans ce cas, {companyName} peut déduire du
          remboursement un montant correspondant à cette dépréciation.
        </LegalParagraph>
        <LegalParagraph>
          {companyName} rembourse toutes les sommes versées, y compris les frais
          de livraison initiaux, au plus tard 14 jours après avoir été informée
          de la rétractation. Si le client a choisi un mode de livraison plus
          coûteux que la livraison standard proposée, le supplément n&apos;est
          pas remboursé. {companyName} peut attendre d&apos;avoir reçu les
          produits, ou la preuve de leur expédition, avant de rembourser. Le
          remboursement se fait par le même moyen de paiement que celui utilisé
          pour la commande, sauf accord exprès du client pour un autre moyen,
          et sans frais pour lui.
        </LegalParagraph>
        <LegalParagraph>
          <strong>Exception :</strong> le droit de rétractation ne
          s&apos;applique pas aux produits confectionnés selon les
          spécifications du client ou nettement personnalisés (par exemple une
          broderie à son nom).
        </LegalParagraph>
        <LegalParagraph>
          <strong>Formulaire de rétractation</strong> (à remplir et renvoyer
          uniquement si vous souhaitez vous rétracter) :
        </LegalParagraph>
        <div className="mt-4 border border-black/15 p-5 font-serif text-sm leading-relaxed text-black/80 md:text-base">
          <p>
            À l&apos;attention de {companyName}, {getCompanyAddress("fr")},{" "}
            {email} :
          </p>
          <p className="mt-3">
            Je/Nous (*) vous notifie/notifions (*) par la présente ma/notre (*)
            rétractation du contrat portant sur la vente du bien (*) ci-dessous :
          </p>
          <ul className="mt-3 space-y-1">
            <li>— Commandé le (*) / reçu le (*) :</li>
            <li>— Numéro de commande :</li>
            <li>— Nom du (des) consommateur(s) :</li>
            <li>— Adresse du (des) consommateur(s) :</li>
            <li>
              — Signature du (des) consommateur(s) (uniquement en cas de
              notification du présent formulaire sur papier) :
            </li>
            <li>— Date :</li>
          </ul>
          <p className="mt-3">(*) Rayez la mention inutile.</p>
        </div>
      </LegalSection>

      <LegalSection title="8. Garanties légales">
        <LegalParagraph>
          Tous les produits bénéficient de la garantie légale de conformité
          prévue par les articles 1649bis et suivants de l&apos;ancien Code
          civil. {companyName} répond de tout défaut de conformité qui existe
          lors de la livraison et qui apparaît dans un délai de 2 ans à compter
          de celle-ci. Pendant ces 2 ans, le défaut est présumé avoir existé au
          moment de la livraison, sauf preuve contraire.
        </LegalParagraph>
        <LegalParagraph>
          Le consommateur informe {companyName} du défaut dans les 2 mois de
          sa découverte. Il peut demander gratuitement la réparation ou le
          remplacement du produit. Si ceux-ci sont impossibles, disproportionnés
          ou ne sont pas réalisés dans un délai raisonnable, il peut obtenir une
          réduction du prix ou, si le défaut n&apos;est pas mineur, la résolution
          de la vente et le remboursement.
        </LegalParagraph>
        <LegalParagraph>
          Cette garantie s&apos;ajoute à la garantie contre les vices cachés
          prévue par les articles 1641 et suivants de l&apos;ancien Code civil.
          Elle ne couvre pas l&apos;usure normale ni les dommages dus à un
          entretien non conforme aux instructions de l&apos;étiquette.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="9. Réclamations et médiation">
        <LegalParagraph>
          Pour toute réclamation, contactez-nous à{" "}
          <a
            href={`mailto:${email}`}
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            {email}
          </a>{" "}
          ou au{" "}
          <a
            href={`tel:${phone.replace(/\s/g, "")}`}
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            {phone}
          </a>
          . Nous nous engageons à répondre dans les meilleurs délais.
        </LegalParagraph>
        <LegalParagraph>
          En cas de litige non résolu à l&apos;amiable, le consommateur peut
          recourir gratuitement au {mediation.name} :{" "}
          <a
            href={mediation.website}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            {mediation.website.replace(/^https?:\/\//, "")}
          </a>{" "}
          —{" "}
          <a
            href={`mailto:${mediation.email}`}
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            {mediation.email}
          </a>
          .
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="10. Données personnelles">
        <LegalParagraph>
          Les données collectées dans le cadre des commandes sont traitées
          conformément à notre{" "}
          <Link
            href={routes.privacy}
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            politique de confidentialité
          </Link>
          .
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="11. Droit applicable et juridiction compétente">
        <LegalParagraph>
          Les présentes CGV sont soumises au droit belge. En cas de litige, et
          à défaut de résolution amiable ou de médiation fructueuse, les
          tribunaux compétents seront déterminés conformément aux règles légales
          applicables, le consommateur pouvant également saisir le tribunal du
          lieu où il demeure ou du lieu de livraison effective.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="12. Acceptation">
        <LegalParagraph>
          La validation d&apos;une commande en ligne vaut acceptation pleine et
          entière des présentes CGV. {companyName} se réserve le droit de
          modifier les CGV à tout moment ; les conditions applicables sont celles
          en vigueur à la date de la commande.
        </LegalParagraph>
      </LegalSection>
    </LegalPage>
  );
}
