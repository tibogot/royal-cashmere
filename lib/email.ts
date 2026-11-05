import { siteConfig } from "@/lib/site";

/** Both the contact and the withdrawal forms mail through Resend. */
export function isEmailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL);
}

/** The shop's inbox, where form submissions land. */
export function shopInbox() {
  const inbox = process.env.CONTACT_TO_EMAIL;
  if (!inbox) throw new Error("CONTACT_TO_EMAIL is not set.");
  return inbox;
}

export async function sendEmail({
  to,
  replyTo,
  subject,
  text,
}: {
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("RESEND_API_KEY is not set.");

  const from =
    process.env.CONTACT_FROM_EMAIL ??
    `${siteConfig.name} <onboarding@resend.dev>`;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      ...(replyTo ? { reply_to: replyTo } : {}),
      subject,
      text,
    }),
  });

  if (!response.ok) {
    throw new Error(`Resend refused the email (${response.status}).`);
  }
}
