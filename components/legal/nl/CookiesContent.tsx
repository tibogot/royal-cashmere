import LegalPage, {
  LegalList,
  LegalParagraph,
  LegalSection,
} from "@/components/LegalPage";
import { legalLastUpdated } from "@/lib/legal";
import { routes } from "@/lib/routes";
import { siteConfig } from "@/lib/site";
import Link from "@/components/LocaleLink";

/** The Belgian data protection authority under its Dutch name. */
const dataProtectionAuthority = {
  name: "Gegevensbeschermingsautoriteit (GBA)",
  website: "https://www.gegevensbeschermingsautoriteit.be",
};

const cellHead =
  "py-3 pr-4 font-serif uppercase tracking-wide text-xs text-black/50";
const cell = "py-3 pr-4 align-top";

const COOKIES = [
  {
    name: "shopify_cart_id",
    purpose: "Uw winkelmandje onthouden",
    duration: "14 dagen",
  },
  {
    name: "shopify_customer_session",
    purpose: "U aangemeld houden bij uw klantenaccount",
    duration: "30 dagen",
  },
  {
    name: "shopify_oauth_state, shopify_oauth_nonce, shopify_oauth_code_verifier, shopify_oauth_return_to",
    purpose: "Het aanmelden bij uw klantenaccount beveiligen",
    duration: "10 minuten",
  },
  {
    name: "royal-cashmere-locale",
    purpose: "De door u gekozen taal onthouden",
    duration: "1 jaar",
  },
];

const STORAGE = [
  {
    name: "royal-cashmere-wishlist",
    purpose: "De artikelen bewaren die u aan uw favorieten toevoegt",
    duration: "Tot u ze verwijdert",
  },
  {
    name: "rc-recently-viewed",
    purpose: "De laatste producten tonen die u tijdens uw bezoek hebt bekeken",
    duration: "Gewist zodra u het tabblad sluit",
  },
  {
    name: "royal-cashmere-cookie-consent",
    purpose: "Onthouden dat u deze informatiebanner hebt gezien",
    duration: "Tot u de browsergegevens wist",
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
            <th className={cellHead}>Doel</th>
            <th className={cellHead}>Duur</th>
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
  const { companyName } = siteConfig.legal;
  const { email } = siteConfig.contact;

  return (
    <LegalPage title="Cookies" locale="nl" lastUpdated={legalLastUpdated}>
      <LegalParagraph>
        Dit beleid legt uit welke cookies en soortgelijke technologieën{" "}
        {companyName} gebruikt op de website{" "}
        <Link
          href={siteConfig.url}
          className="underline underline-offset-2 transition-opacity hover:opacity-60"
        >
          {siteConfig.url.replace(/^https?:\/\//, "")}
        </Link>
        , overeenkomstig artikel 10/2 van de Belgische wet van 30 juli 2018
        betreffende de bescherming van natuurlijke personen met betrekking tot
        de verwerking van persoonsgegevens en Verordening (EU) 2016/679 (AVG).
      </LegalParagraph>

      <LegalSection title="1. Wat is een cookie?">
        <LegalParagraph>
          Een cookie is een klein tekstbestand dat op uw toestel (computer,
          tablet, smartphone) wordt geplaatst wanneer u een website bezoekt. De
          website kan ook informatie rechtstreeks in uw browser opslaan
          („lokale opslag”). De wet behandelt beide technieken op dezelfde
          manier; wij noemen ze hier allebei „cookies”.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="2. Wat wij niet gebruiken">
        <LegalParagraph>
          Deze website gebruikt geen advertentiecookies, geen tools voor
          bezoekersmeting (zoals Google Analytics), geen ingebouwde knoppen van
          sociale netwerken en geen trackers van derden. Uw surfgegevens worden
          niet verkocht en niet gedeeld voor advertentiedoeleinden.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="3. Cookies die deze website plaatst">
        <LegalParagraph>
          Deze cookies zijn nodig om de dienst te leveren die u vraagt:
          winkelmandje, aanmelding bij uw account, gekozen taal.
        </LegalParagraph>
        <StorageTable rows={COOKIES} firstColumn="Cookie" />
      </LegalSection>

      <LegalSection title="4. Informatie die in uw browser wordt opgeslagen">
        <LegalParagraph>
          Deze informatie blijft op uw toestel: ze wordt niet naar ons
          doorgestuurd.
        </LegalParagraph>
        <StorageTable rows={STORAGE} firstColumn="Naam" />
      </LegalSection>

      <LegalSection title="5. Betaling">
        <LegalParagraph>
          Wanneer u betaalt, wordt u doorgestuurd naar de beveiligde
          betaalpagina van Shopify. Shopify plaatst daar eigen cookies, die
          nodig zijn voor de transactie en voor fraudepreventie. Ze worden
          beschreven in het{" "}
          <a
            href="https://www.shopify.com/legal/cookies"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            cookiebeleid van Shopify
          </a>
          .
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="6. Rechtsgrond en toestemming">
        <LegalParagraph>
          De wet staat cookies zonder voorafgaande toestemming toe wanneer ze
          strikt noodzakelijk zijn om een dienst te leveren waar u uitdrukkelijk
          om hebt gevraagd. Wij gebruiken uitsluitend dat soort cookies: daarom
          vraagt de website u niet om cookies te aanvaarden of te weigeren, maar
          informeert hij u enkel met een banner.
        </LegalParagraph>
        <LegalParagraph>
          Mochten wij ooit cookies voor bezoekersmeting of advertenties
          toevoegen, dan zouden die pas na uw uitdrukkelijke toestemming worden
          geplaatst. U zou die toestemming even gemakkelijk kunnen weigeren als
          geven, en ze op elk moment kunnen intrekken. Deze pagina zou vooraf
          worden bijgewerkt.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="7. Cookies verwijderen of blokkeren">
        <LegalParagraph>
          U kunt cookies en opgeslagen gegevens verwijderen of blokkeren in de
          instellingen van uw browser:
        </LegalParagraph>
        <LegalList
          items={[
            "Chrome: Instellingen → Privacy en beveiliging → Cookies van derden / Browsegegevens verwijderen",
            "Firefox: Instellingen → Privacy & Beveiliging → Cookies en websitegegevens",
            "Safari: Instellingen → Privacy → Beheer websitegegevens",
            "Edge: Instellingen → Cookies en sitemachtigingen",
          ]}
        />
        <LegalParagraph>
          Als u deze cookies blokkeert, werken sommige functies niet meer: het
          winkelmandje, de aanmelding bij uw account, de favorieten.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="8. Uw rechten en contact">
        <LegalParagraph>
          Voor vragen over cookies kunt u ons schrijven op{" "}
          <a
            href={`mailto:${email}`}
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            {email}
          </a>
          . Uw rechten met betrekking tot uw persoonsgegevens worden beschreven
          in ons{" "}
          <Link
            href={routes.privacy}
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            privacybeleid
          </Link>
          . U kunt ook een klacht indienen bij de{" "}
          {dataProtectionAuthority.name}:{" "}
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
