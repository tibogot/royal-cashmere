"use server";

import { isEmailConfigured, sendEmail, shopInbox } from "@/lib/email";
import { INTL_LOCALE, toLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary, interpolate } from "@/lib/i18n/dictionaries";
import { formatLongDate } from "@/lib/i18n/format";
import { getCompanyAddress } from "@/lib/legal";
import { siteConfig } from "@/lib/site";
import {
  parseWithdrawalFormData,
  validateWithdrawal,
  type WithdrawalFields,
  type WithdrawalFormState,
} from "@/lib/withdrawal";

/** "5 novembre 2026 à 14:32", in the shop's time zone. */
function formatTimestamp(locale: Locale, date: Date) {
  return new Intl.DateTimeFormat(INTL_LOCALE[locale], {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Europe/Brussels",
  }).format(date);
}

/** The withdrawal statement as both emails quote it, in `locale`. */
async function statementLines(locale: Locale, fields: WithdrawalFields) {
  const labels = (await getDictionary(locale)).withdrawalForm;
  const date = (value: string) =>
    value ? formatLongDate(locale, value) || value : labels.notGiven;
  // French puts a space before the colon; Dutch and English do not.
  const sep = locale === "fr" ? " : " : ": ";

  return [
    labels.statement,
    "",
    `${labels.nameLabel}${sep}${fields.name}`,
    `${labels.emailLabel}${sep}${fields.email}`,
    `${labels.orderNumberLabel}${sep}${fields.orderNumber}`,
    `${labels.orderedOnLabel}${sep}${date(fields.orderedOn)}`,
    `${labels.receivedOnLabel}${sep}${date(fields.receivedOn)}`,
    `${labels.itemsLabel}${sep}${fields.items || labels.wholeOrder}`,
  ];
}

export async function submitWithdrawal(
  _prev: WithdrawalFormState,
  formData: FormData,
): Promise<WithdrawalFormState> {
  const locale = toLocale(String(formData.get("locale") ?? ""));
  const copy = (await getDictionary(locale)).withdrawal;
  const shopEmail = siteConfig.contact.email;
  const fail = (key: keyof typeof copy.errors): WithdrawalFormState => ({
    status: "error",
    error: interpolate(copy.errors[key], { email: shopEmail }),
  });

  if (!isEmailConfigured()) return fail("notConfigured");

  const fields = parseWithdrawalFormData(formData);
  const invalid = validateWithdrawal(fields);
  if (invalid) return fail(invalid === "generic" ? "generic" : invalid);

  const now = new Date();
  const returnAddress = `${siteConfig.legal.companyName}, ${getCompanyAddress(locale)}`;

  try {
    // The shop's copy is always in French, whatever language the customer used.
    await sendEmail({
      to: shopInbox(),
      replyTo: fields.email,
      subject: `[Rétractation] Commande ${fields.orderNumber} – ${fields.name}`,
      text: [
        `Rétractation reçue en ligne le ${formatTimestamp("fr", now)} (langue du client : ${locale.toUpperCase()}).`,
        "Délai de remboursement : 14 jours à compter de cette date.",
        "",
        ...(await statementLines("fr", fields)),
      ].join("\n"),
    });

    const ack = copy.ackEmail;
    const submittedAt = formatTimestamp(locale, now);
    await sendEmail({
      to: fields.email,
      replyTo: shopEmail,
      subject: interpolate(ack.subject, { orderNumber: fields.orderNumber }),
      text: [
        interpolate(ack.greeting, { name: fields.name }),
        "",
        interpolate(ack.received, { submittedAt }),
        "",
        ...(await statementLines(locale, fields)).map((line) =>
          line ? `  ${line}` : line,
        ),
        "",
        interpolate(ack.returnGoods, { address: returnAddress }),
        "",
        ack.refund,
        "",
        ack.keep,
        "",
        ack.signature,
        `${shopEmail} · ${siteConfig.contact.phone}`,
      ].join("\n"),
    });

    return {
      status: "sent",
      submittedAt,
      email: fields.email,
      returnAddress,
    };
  } catch {
    return fail("sendFailed");
  }
}
