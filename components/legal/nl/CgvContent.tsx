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

/** The Dutch-language name and contact details of the Consumer Ombudsman. */
const mediation = {
  name: "Consumentenombudsdienst",
  website: "https://www.consumentenombudsdienst.be",
  email: "contact@consumentenombudsdienst.be",
};

export default function CgvContent() {
  const { companyName } = siteConfig.legal;
  const { email, phone } = siteConfig.contact;
  const { enterpriseNumber, vatNumber, legalForm } = getLegalIdentifiers("nl");

  return (
    <LegalPage
      title="Algemene verkoopvoorwaarden"
      locale="nl"
      lastUpdated={legalLastUpdated}
    >
      <LegalParagraph>
        Deze algemene verkoopvoorwaarden (hierna „AVV”) zijn van toepassing op
        de verkoop van producten door {companyName}, zowel in de winkel als op
        afstand via de website{" "}
        <Link
          href={siteConfig.url}
          className="underline underline-offset-2 transition-opacity hover:opacity-60"
        >
          {siteConfig.url.replace(/^https?:\/\//, "")}
        </Link>
        . Zij zijn van toepassing op elke bestelling die wordt geplaatst door
        een consument in de zin van het Belgische Wetboek van economisch recht
        (WER).
      </LegalParagraph>

      <LegalSection title="1. Verkoper">
        <LegalList
          items={[
            <span key="name">
              <strong>{companyName}</strong>
              {legalForm ? ` (${legalForm})` : null}
            </span>,
            <span key="address">{getCompanyAddress("nl")}</span>,
            enterpriseNumber ? (
              <span key="bce">
                Ondernemingsnummer:{" "}
                {formatEnterpriseNumber(enterpriseNumber)}
              </span>
            ) : null,
            vatNumber ? (
              <span key="vat">Btw-nummer: {vatNumber}</span>
            ) : null,
            <span key="email">
              E-mail:{" "}
              <a
                href={`mailto:${email}`}
                className="underline underline-offset-2 transition-opacity hover:opacity-60"
              >
                {email}
              </a>
            </span>,
            <span key="phone">
              Telefoon:{" "}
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
          Openingsuren van de winkel: van donderdag tot en met zaterdag, van 10 tot
          18.30 uur.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="2. Producten">
        <LegalParagraph>
          {companyName} verkoopt kleding, accessoires en artikelen in kasjmier
          en aanverwante materialen. De foto&apos;s en beschrijvingen op de
          website zijn zo getrouw mogelijk, maar de verkoper kan niet
          aansprakelijk worden gesteld voor lichte verschillen in kleur, textuur
          of afwerking die eigen zijn aan natuurlijke materialen.
        </LegalParagraph>
        <LegalParagraph>
          De producten worden aangeboden zolang de voorraad strekt. Indien een
          product na de bestelling niet beschikbaar blijkt, wordt de klant
          daarvan zo spoedig mogelijk op de hoogte gebracht en kan hij de
          annulering van zijn bestelling vragen, met terugbetaling van de
          betaalde bedragen.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="3. Prijzen">
        <LegalParagraph>
          De prijzen zijn vermeld in euro (€) en zijn, behoudens andersluidende
          vermelding, inclusief alle belastingen (incl. btw) voor Belgische
          consumenten. De eventuele leveringskosten worden vermeld vóór de
          definitieve bevestiging van de bestelling.
        </LegalParagraph>
        <LegalParagraph>
          {companyName} behoudt zich het recht voor zijn prijzen op elk ogenblik
          te wijzigen. De producten worden gefactureerd tegen de tarieven die
          gelden op het ogenblik van de bevestiging van de bestelling.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="4. Bestelling en totstandkoming van de overeenkomst">
        <LegalParagraph>
          Om online te bestellen, selecteert de klant de producten, voegt hij
          ze toe aan het winkelmandje en gaat hij over tot betaling via de
          beveiligde betaalpagina van Shopify. De bestelling is pas definitief
          na bevestiging van de betaling en ontvangst van de
          bestellingsbevestiging per e-mail.
        </LegalParagraph>
        <LegalParagraph>
          {companyName} behoudt zich het recht voor elke bestelling te weigeren
          of te annuleren in geval van een eerder geschil, een vermoeden van
          fraude of kennelijk onjuiste gegevens.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="5. Betaling">
        <LegalParagraph>
          De betaling gebeurt online via de betaalmiddelen die op de beveiligde
          betaalpagina worden aangeboden (bankkaarten en andere betaalmiddelen,
          afhankelijk van de opties van Shopify). In de winkel kan worden
          betaald volgens de in de winkel aanvaarde betaalwijzen.
        </LegalParagraph>
        <LegalParagraph>
          De betaalgegevens worden rechtstreeks verwerkt door de
          betaaldienstverlener; {companyName} bewaart geen volledige
          bankkaartgegevens.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="6. Levering en afhaling">
        <LegalList
          items={[
            "Levering in Europa: de leveringstermijnen en -kosten worden vermeld bij het plaatsen van de bestelling.",
            "Afhaling in de winkel: mogelijk op het hierboven vermelde adres, tijdens de openingsuren, na bevestiging dat de bestelde artikelen beschikbaar zijn.",
          ]}
        />
        <LegalParagraph>
          Tenzij bij de bestelling een andere termijn wordt vermeld, worden de
          producten uiterlijk binnen 30 dagen na de sluiting van de
          overeenkomst geleverd. Wordt deze termijn niet nageleefd, dan kan de
          klant {companyName} verzoeken binnen een passende aanvullende termijn
          te leveren. Gebeurt de levering niet binnen die aanvullende termijn,
          dan kan de klant de overeenkomst beëindigen en krijgt hij alle
          betaalde bedragen onverwijld terugbetaald.
        </LegalParagraph>
        <LegalParagraph>
          Het risico van verlies of beschadiging van de producten gaat over op
          de klant op het ogenblik dat hij, of een door hem aangewezen derde
          die niet de vervoerder is, de producten fysiek in bezit neemt. Tot
          dat ogenblik reizen de producten op risico van {companyName}.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="7. Herroepingsrecht">
        <LegalParagraph>
          Overeenkomstig boek VI van het Wetboek van economisch recht beschikt
          de consument die online koopt over 14 kalenderdagen om de
          overeenkomst te herroepen, zonder opgave van redenen. Deze termijn
          loopt vanaf de dag waarop de consument, of een door hem aangewezen
          derde, het product ontvangt. Wordt een bestelling in meerdere
          pakketten geleverd, dan loopt de termijn vanaf de ontvangst van het
          laatste pakket. Dit recht geldt niet voor aankopen in de winkel.
        </LegalParagraph>
        <LegalParagraph>
          De eenvoudigste manier om te herroepen is de onlinefunctie{" "}
          <Link
            href={routes.withdrawal}
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            &lsquo;Hier de overeenkomst herroepen&rsquo;
          </Link>
          , onderaan elke pagina beschikbaar gedurende de hele
          herroepingstermijn. De klant vult daar zijn verklaring in en
          bevestigt ze; hij ontvangt meteen per e-mail een ontvangstbevestiging
          met de inhoud van zijn verklaring en de datum en het uur van
          verzending.
        </LegalParagraph>
        <LegalParagraph>
          De klant kan {companyName} ook vóór het verstrijken van de termijn op
          de hoogte brengen van zijn beslissing, door middel van een
          ondubbelzinnige verklaring per e-mail aan{" "}
          <a
            href={`mailto:${email}`}
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            {email}
          </a>{" "}
          of per brief aan het adres vermeld in artikel 1. Hij kan daarvoor het
          onderstaande modelformulier voor herroeping gebruiken, maar dat is
          niet verplicht. {companyName} bevestigt de ontvangst van de
          herroeping onverwijld per e-mail.
        </LegalParagraph>
        <LegalParagraph>
          De klant zendt de producten uiterlijk 14 dagen na de mededeling van
          zijn beslissing terug. De rechtstreekse kosten van het terugzenden
          zijn voor zijn rekening. De klant mag het product hanteren zoals hij
          dat in een winkel zou doen. Hij is enkel aansprakelijk voor de
          waardevermindering van het product die het gevolg is van een andere
          behandeling (bijvoorbeeld een artikel dat gedragen, gewassen of
          beschadigd is); in dat geval kan {companyName} een bedrag dat met die
          waardevermindering overeenstemt, van de terugbetaling aftrekken.
        </LegalParagraph>
        <LegalParagraph>
          {companyName} betaalt alle ontvangen bedragen terug, met inbegrip van
          de oorspronkelijke leveringskosten, uiterlijk 14 dagen nadat zij van
          de herroeping op de hoogte werd gebracht. Heeft de klant gekozen voor
          een duurdere leveringswijze dan de aangeboden standaardlevering, dan
          wordt de meerprijs niet terugbetaald. {companyName} mag wachten met
          terugbetalen tot zij de producten heeft ontvangen, of tot de klant
          heeft aangetoond dat hij ze heeft teruggezonden. De terugbetaling
          gebeurt met hetzelfde betaalmiddel als dat van de bestelling, tenzij
          de klant uitdrukkelijk met een ander betaalmiddel instemt, en zonder
          kosten voor hem.
        </LegalParagraph>
        <LegalParagraph>
          <strong>Uitzondering:</strong> het herroepingsrecht geldt niet voor
          producten die volgens de specificaties van de klant zijn vervaardigd
          of duidelijk gepersonaliseerd zijn (bijvoorbeeld een borduursel met
          zijn naam).
        </LegalParagraph>
        <LegalParagraph>
          <strong>Modelformulier voor herroeping</strong> (dit formulier enkel
          invullen en terugzenden als u de overeenkomst wilt herroepen):
        </LegalParagraph>
        <div className="mt-4 border border-black/15 p-5 font-serif text-sm leading-relaxed text-black/80 md:text-base">
          <p>
            Aan {companyName}, {getCompanyAddress("nl")}, {email}:
          </p>
          <p className="mt-3">
            Ik/Wij (*) deel/delen (*) u hierbij mede dat ik/wij (*) onze
            overeenkomst betreffende de verkoop van de volgende goederen
            herroep/herroepen (*):
          </p>
          <ul className="mt-3 space-y-1">
            <li>— Besteld op (*) / Ontvangen op (*):</li>
            <li>— Bestelnummer:</li>
            <li>— Naam/Namen consument(en):</li>
            <li>— Adres consument(en):</li>
            <li>
              — Handtekening van consument(en) (alleen wanneer dit formulier op
              papier wordt ingediend):
            </li>
            <li>— Datum:</li>
          </ul>
          <p className="mt-3">(*) Doorhalen wat niet van toepassing is.</p>
        </div>
      </LegalSection>

      <LegalSection title="8. Wettelijke garanties">
        <LegalParagraph>
          Alle producten genieten de wettelijke conformiteitsgarantie bepaald
          in de artikelen 1649bis en volgende van het oud Burgerlijk Wetboek.{" "}
          {companyName} is aansprakelijk voor elk gebrek aan overeenstemming
          dat bestaat bij de levering en dat zich manifesteert binnen 2 jaar na
          die levering. Gedurende die 2 jaar wordt het gebrek vermoed te hebben
          bestaan op het ogenblik van de levering, tenzij het tegendeel wordt
          bewezen.
        </LegalParagraph>
        <LegalParagraph>
          De consument brengt {companyName} op de hoogte van het gebrek binnen
          2 maanden na de ontdekking ervan. Hij kan kosteloos het herstel of de
          vervanging van het product vragen. Zijn die onmogelijk of onevenredig,
          of worden ze niet binnen een redelijke termijn uitgevoerd, dan kan hij
          een prijsvermindering verkrijgen of, als het gebrek niet gering is,
          de ontbinding van de koop en de terugbetaling.
        </LegalParagraph>
        <LegalParagraph>
          Deze garantie komt bovenop de vrijwaring voor verborgen gebreken
          bepaald in de artikelen 1641 en volgende van het oud Burgerlijk
          Wetboek. Zij dekt geen normale slijtage, noch schade die te wijten is
          aan onderhoud dat niet overeenstemt met de instructies op het
          etiket.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="9. Klachten en bemiddeling">
        <LegalParagraph>
          Voor elke klacht kunt u contact met ons opnemen via{" "}
          <a
            href={`mailto:${email}`}
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            {email}
          </a>{" "}
          of op het nummer{" "}
          <a
            href={`tel:${phone.replace(/\s/g, "")}`}
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            {phone}
          </a>
          . Wij verbinden ons ertoe zo spoedig mogelijk te antwoorden.
        </LegalParagraph>
        <LegalParagraph>
          Indien een geschil niet in der minne wordt opgelost, kan de consument
          zich kosteloos wenden tot de {mediation.name}:{" "}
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

      <LegalSection title="10. Persoonsgegevens">
        <LegalParagraph>
          De gegevens die in het kader van bestellingen worden verzameld, worden
          verwerkt overeenkomstig ons{" "}
          <Link
            href={routes.privacy}
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            privacybeleid
          </Link>
          .
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="11. Toepasselijk recht en bevoegde rechtbank">
        <LegalParagraph>
          Op deze AVV is het Belgische recht van toepassing. In geval van een
          geschil, en bij gebrek aan een minnelijke oplossing of een geslaagde
          bemiddeling, worden de bevoegde rechtbanken bepaald overeenkomstig de
          toepasselijke wettelijke regels, waarbij de consument zich ook kan
          wenden tot de rechtbank van de plaats waar hij verblijft of van de
          plaats van de daadwerkelijke levering.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="12. Aanvaarding">
        <LegalParagraph>
          Het bevestigen van een online bestelling geldt als volledige en
          onvoorwaardelijke aanvaarding van deze AVV. {companyName} behoudt zich
          het recht voor de AVV op elk ogenblik te wijzigen; van toepassing
          zijn de voorwaarden die gelden op de datum van de bestelling.
        </LegalParagraph>
      </LegalSection>
    </LegalPage>
  );
}
