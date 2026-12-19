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

/** Official English page of the Belgian Consumer Mediation Service. */
const MEDIATION_WEBSITE = "https://www.consumerombudsman.be/en";

export default function CgvContent() {
  const { companyName, mediation } = siteConfig.legal;
  const { email, phone } = siteConfig.contact;
  const { enterpriseNumber, vatNumber, legalForm } = getLegalIdentifiers("en");

  return (
    <LegalPage
      title="Terms and conditions"
      locale="en"
      lastUpdated={legalLastUpdated}
    >
      <LegalParagraph>
        These Terms and Conditions of Sale (hereinafter the &ldquo;Terms&rdquo;)
        govern the sale of products by {companyName}, both in store and at a
        distance via the website{" "}
        <Link
          href={siteConfig.url}
          className="underline underline-offset-2 transition-opacity hover:opacity-60"
        >
          {siteConfig.url.replace(/^https?:\/\//, "")}
        </Link>
        . They apply to every order placed by a consumer within the meaning of
        the Belgian Code of Economic Law.
      </LegalParagraph>

      <LegalSection title="1. Seller">
        <LegalList
          items={[
            <span key="name">
              <strong>{companyName}</strong>
              {legalForm ? ` (${legalForm})` : null}
            </span>,
            <span key="address">{getCompanyAddress("en")}</span>,
            enterpriseNumber ? (
              <span key="bce">
                Enterprise number: {formatEnterpriseNumber(enterpriseNumber)}
              </span>
            ) : null,
            vatNumber ? (
              <span key="vat">VAT number: {vatNumber}</span>
            ) : null,
            <span key="email">
              Email:{" "}
              <a
                href={`mailto:${email}`}
                className="underline underline-offset-2 transition-opacity hover:opacity-60"
              >
                {email}
              </a>
            </span>,
            <span key="phone">
              Telephone:{" "}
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
          Shop opening hours: Thursday to Saturday, 10 a.m. to 6:30 p.m.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="2. Products">
        <LegalParagraph>
          {companyName} sells clothing, accessories and articles made of
          cashmere and related materials. The photographs and descriptions
          shown on the website are as faithful as possible, but the seller
          cannot be held liable for slight differences in shade, texture or
          finish that are inherent in natural materials.
        </LegalParagraph>
        <LegalParagraph>
          Products are offered while stocks last. Should a product prove
          unavailable after an order has been placed, the customer will be
          informed as soon as possible and may request the cancellation of the
          order and a refund of the sums paid.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="3. Prices">
        <LegalParagraph>
          Prices are stated in euros (€) and, unless otherwise indicated, are
          inclusive of all taxes (including VAT) for Belgian consumers. Any
          delivery charges are shown before the order is finally confirmed.
        </LegalParagraph>
        <LegalParagraph>
          {companyName} reserves the right to change its prices at any time.
          Products are invoiced at the prices in force at the time the order is
          confirmed.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="4. Ordering and conclusion of the contract">
        <LegalParagraph>
          To order online, the customer selects the products, adds them to the
          basket and then proceeds to payment via the secure Shopify checkout
          page. The order becomes final only once payment has been confirmed
          and the order confirmation email has been received.
        </LegalParagraph>
        <LegalParagraph>
          {companyName} reserves the right to refuse or cancel any order in the
          event of a prior dispute, suspected fraud or clearly incorrect
          information.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="5. Payment">
        <LegalParagraph>
          Online payment is made using the payment methods offered on the
          secure checkout page (bank cards and other methods available
          according to the Shopify options). In store, payment may be made by
          the methods accepted in the shop.
        </LegalParagraph>
        <LegalParagraph>
          Payment data are processed directly by the payment service provider;{" "}
          {companyName} does not store full bank card details.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="6. Delivery and collection">
        <LegalList
          items={[
            "Delivery within Europe: delivery times and charges are shown when the order is placed.",
            "Collection in store: available at the address given above, during opening hours, once the availability of the ordered items has been confirmed.",
          ]}
        />
        <LegalParagraph>
          Unless another time is stated when the order is placed, products are
          delivered no later than 30 days after the contract is concluded. If
          this time is not met, the customer may ask {companyName} to deliver
          within an additional period appropriate to the circumstances. If the
          products are not delivered within that additional period, the
          customer may terminate the contract and is refunded all sums paid,
          without delay.
        </LegalParagraph>
        <LegalParagraph>
          The risk of loss of or damage to the products passes to the customer
          when the customer, or a person designated by the customer other than
          the carrier, takes physical possession of the products. Until then,
          the products travel at the risk of {companyName}.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="7. Right of withdrawal">
        <LegalParagraph>
          In accordance with Book VI of the Code of Economic Law, a consumer
          who buys online has 14 calendar days to withdraw from the contract,
          without having to give any reason. This period runs from the day on
          which the consumer, or a person designated by the consumer, receives
          the product. If an order is delivered in several parcels, the period
          runs from receipt of the last parcel. This right does not apply to
          purchases made in the shop.
        </LegalParagraph>
        <LegalParagraph>
          The easiest way to withdraw is the online{" "}
          <Link
            href={routes.withdrawal}
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            &ldquo;Withdraw from contract here&rdquo;
          </Link>{" "}
          function, available at the bottom of every page throughout the
          withdrawal period. The customer fills in their statement there and
          confirms it, and immediately receives an acknowledgement by email
          giving the content of the statement and the date and time it was
          sent.
        </LegalParagraph>
        <LegalParagraph>
          The customer may also inform {companyName} of their decision before
          the period expires, by means of a clear statement sent by email
          to{" "}
          <a
            href={`mailto:${email}`}
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            {email}
          </a>{" "}
          or by post to the address given in Article 1. The customer may use
          the withdrawal form below, but this is not compulsory. {companyName}{" "}
          acknowledges receipt of the withdrawal without delay, by email.
        </LegalParagraph>
        <LegalParagraph>
          The customer sends the products back no later than 14 days after
          communicating their decision. The direct cost of returning them is
          borne by the customer. The customer may examine the product as they
          would in a shop. They are liable only for any diminished value of the
          product resulting from other handling (for example an item that has
          been worn, washed or damaged); in that case, {companyName} may deduct
          an amount corresponding to that diminished value from the refund.
        </LegalParagraph>
        <LegalParagraph>
          {companyName} refunds all sums paid, including the initial delivery
          charges, no later than 14 days after being informed of the
          withdrawal. If the customer chose a more expensive type of delivery
          than the standard delivery offered, the additional cost is not
          refunded. {companyName} may withhold the refund until it has received
          the products back, or proof that they have been sent. The refund is
          made using the same means of payment as was used for the order,
          unless the customer has expressly agreed to another means, and at no
          cost to the customer.
        </LegalParagraph>
        <LegalParagraph>
          <strong>Exception:</strong> the right of withdrawal does not apply to
          products made to the customer&apos;s specifications or clearly
          personalised (for example embroidery with their name).
        </LegalParagraph>
        <LegalParagraph>
          <strong>Withdrawal form</strong> (complete and return this form only
          if you wish to withdraw from the contract):
        </LegalParagraph>
        <div className="mt-4 border border-black/15 p-5 font-serif text-sm leading-relaxed text-black/80 md:text-base">
          <p>
            To {companyName}, {getCompanyAddress("en")}, {email}:
          </p>
          <p className="mt-3">
            I/We (*) hereby give notice that I/We (*) withdraw from my/our (*)
            contract of sale of the following goods (*):
          </p>
          <ul className="mt-3 space-y-1">
            <li>— Ordered on (*) / received on (*):</li>
            <li>— Order number:</li>
            <li>— Name of consumer(s):</li>
            <li>— Address of consumer(s):</li>
            <li>
              — Signature of consumer(s) (only if this form is notified on
              paper):
            </li>
            <li>— Date:</li>
          </ul>
          <p className="mt-3">(*) Delete as appropriate.</p>
        </div>
      </LegalSection>

      <LegalSection title="8. Legal guarantees">
        <LegalParagraph>
          All products are covered by the legal guarantee of conformity
          provided for in Articles 1649bis et seq. of the former Belgian Civil
          Code. {companyName} is liable for any lack of conformity that exists
          at the time of delivery and becomes apparent within 2 years of
          delivery. During those 2 years, the lack of conformity is presumed to
          have existed at the time of delivery, unless proven otherwise.
        </LegalParagraph>
        <LegalParagraph>
          The consumer informs {companyName} of the defect within 2 months of
          discovering it. The consumer may request that the product be repaired
          or replaced free of charge. If repair or replacement is impossible,
          disproportionate or not carried out within a reasonable time, the
          consumer may obtain a price reduction or, if the defect is not minor,
          the termination of the sale and a refund.
        </LegalParagraph>
        <LegalParagraph>
          This guarantee is in addition to the guarantee against latent defects
          provided for in Articles 1641 et seq. of the former Belgian Civil
          Code. It does not cover normal wear and tear or damage caused by care
          that does not follow the instructions on the label.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="9. Complaints and mediation">
        <LegalParagraph>
          For any complaint, please contact us at{" "}
          <a
            href={`mailto:${email}`}
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            {email}
          </a>{" "}
          or on{" "}
          <a
            href={`tel:${phone.replace(/\s/g, "")}`}
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            {phone}
          </a>
          . We undertake to reply as soon as possible.
        </LegalParagraph>
        <LegalParagraph>
          If a dispute cannot be resolved amicably, the consumer may refer it
          free of charge to the Consumer Mediation Service:{" "}
          <a
            href={MEDIATION_WEBSITE}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            {MEDIATION_WEBSITE.replace(/^https?:\/\//, "")}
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

      <LegalSection title="10. Personal data">
        <LegalParagraph>
          Data collected in connection with orders are processed in accordance
          with our{" "}
          <Link
            href={routes.privacy}
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            privacy policy
          </Link>
          .
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="11. Governing law and jurisdiction">
        <LegalParagraph>
          These Terms are governed by Belgian law. In the event of a dispute,
          and failing an amicable settlement or successful mediation, the
          competent courts will be determined in accordance with the applicable
          statutory rules; the consumer may also bring proceedings before the
          court of the place where they reside or of the place of actual
          delivery.
        </LegalParagraph>
      </LegalSection>

      <LegalSection title="12. Acceptance">
        <LegalParagraph>
          Confirming an online order constitutes full and unreserved acceptance
          of these Terms. {companyName} reserves the right to amend the Terms at
          any time; the applicable conditions are those in force on the date of
          the order.
        </LegalParagraph>
      </LegalSection>
    </LegalPage>
  );
}
