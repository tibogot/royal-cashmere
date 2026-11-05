import LegalPage, {
  LegalList,
  LegalParagraph,
  LegalSection,
} from "@/components/LegalPage";
import { legalLastUpdated } from "@/lib/legal";
import { routes } from "@/lib/routes";
import { siteConfig } from "@/lib/site";
import Link from "@/components/LocaleLink";

/** Official English site of the Belgian Data Protection Authority. */
const DPA_WEBSITE = "https://www.dataprotectionauthority.be";

const cellHead =
  "py-3 pr-4 font-serif uppercase tracking-wide text-xs text-black/50";
const cell = "py-3 pr-4 align-top";

const COOKIES = [
  {
    name: "shopify_cart_id",
    purpose: "Remembering your shopping bag",
    duration: "14 days",
  },
  {
    name: "shopify_customer_session",
    purpose: "Keeping you signed in to your customer account",
    duration: "30 days",
  },
  {
    name: "shopify_oauth_state, shopify_oauth_nonce, shopify_oauth_code_verifier, shopify_oauth_return_to",
    purpose: "Securing sign-in to your customer account",
    duration: "10 minutes",
  },
  {
    name: "royal-cashmere-locale",
    purpose: "Remembering the language you have chosen",
    duration: "1 year",
  },
];

const STORAGE = [
  {
    name: "royal-cashmere-wishlist",
    purpose: "Keeping the items you add to your favourites",
    duration: "Until you remove them",
  },
  {
    name: "rc-recently-viewed",
    purpose: "Showing the products you have viewed during your visit",
    duration: "Deleted when you close the tab",
  },
  {
    name: "royal-cashmere-cookie-consent",
    purpose: "Remembering that you have seen this information banner",
    duration: "Until you clear your browser data",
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
            <th className={cellHead}>Purpose</th>
            <th className={cellHead}>Duration</th>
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
    <LegalPage title="Cookies" locale="en" lastUpdated={legalLastUpdated}>
      <LegalParagraph>
        This policy explains which cookies and similar technologies{" "}
        {companyName} uses on the website{" "}
        <Link
          href={siteConfig.url}
          className="underline underline-offset-2 transition-opacity hover:opacity-60"
        >
          {siteConfig.url.replace(/^https?:\/\//, "")}
        </Link>
        , in accordance with Article 10/2 of the Belgian Act of 30 July 2018
        on the protection of natural persons with regard to the processing of
        personal data and Regulation (EU) 2016/679 (GDPR).
      </LegalParagraph>

      <LegalSection title="1. What is a cookie?">
        <LegalParagraph>
          A cookie is a small text file placed on your device (computer,
          tablet, smartphone) when you visit a website. A website can also
          store information directly in your browser (&ldquo;local
          storage&rdquo;). The law treats both techniques in the same way; in
          this policy we call them both &ldquo;cookies&rdquo;.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="2. What we do not use">
        <LegalParagraph>
          This website uses no advertising cookies, no audience measurement
          tools (such as Google Analytics), no embedded social media buttons
          and no third-party trackers. Your browsing data are neither sold nor
          shared for advertising purposes.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="3. Cookies placed by this website">
        <LegalParagraph>
          These cookies are needed to provide the service you request: your
          shopping bag, signing in to your account and your chosen language.
        </LegalParagraph>
        <StorageTable rows={COOKIES} firstColumn="Cookie" />
      </LegalSection>

      <LegalSection title="4. Information stored in your browser">
        <LegalParagraph>
          This information stays on your device: it is not sent to us.
        </LegalParagraph>
        <StorageTable rows={STORAGE} firstColumn="Name" />
      </LegalSection>

      <LegalSection title="5. Payment">
        <LegalParagraph>
          When you pay, you are redirected to Shopify&apos;s secure payment
          page. Shopify places its own cookies there, which are needed for the
          transaction and for fraud prevention. They are described in{" "}
          <a
            href="https://www.shopify.com/legal/cookies"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            Shopify&apos;s cookie policy
          </a>
          .
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="6. Legal basis and consent">
        <LegalParagraph>
          The law allows cookies that are strictly necessary to provide a
          service you have expressly requested to be placed without prior
          consent. We use only cookies of this kind: that is why the website
          does not ask you to accept or refuse cookies, and simply informs you
          by means of a banner.
        </LegalParagraph>
        <LegalParagraph>
          If we ever added audience measurement or advertising cookies, they
          would be placed only after your explicit consent, which you could
          refuse as easily as give and withdraw at any time. This page would be
          updated beforehand.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="7. Deleting or blocking cookies">
        <LegalParagraph>
          You can delete cookies and stored data, or block them, in your
          browser settings:
        </LegalParagraph>
        <LegalList
          items={[
            "Chrome: Settings → Privacy and security → Third-party cookies / Delete browsing data",
            "Firefox: Settings → Privacy & Security → Cookies and Site Data",
            "Safari: Settings → Privacy → Manage Website Data",
            "Edge: Settings → Cookies and site permissions",
          ]}
        />
        <LegalParagraph>
          If you block these cookies, some features will no longer work: your
          shopping bag, signing in to your account and your favourites.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="8. Your rights and contact">
        <LegalParagraph>
          For any question about cookies, please write to us at{" "}
          <a
            href={`mailto:${email}`}
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            {email}
          </a>
          . Your rights over your personal data are described in our{" "}
          <Link
            href={routes.privacy}
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            privacy policy
          </Link>
          . You may also lodge a complaint with the Data Protection Authority
          (DPA):{" "}
          <a
            href={DPA_WEBSITE}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            {DPA_WEBSITE.replace(/^https?:\/\//, "")}
          </a>
          .
        </LegalParagraph>
      </LegalSection>
    </LegalPage>
  );
}
