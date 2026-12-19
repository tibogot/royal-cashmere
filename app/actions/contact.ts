"use server";

import {
  type ContactFormState,
  parseContactFormData,
  validateContactForm,
} from "@/lib/contact";
import { isEmailConfigured, sendEmail, shopInbox } from "@/lib/email";
import { toLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

async function sendContactEmail(fields: {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}) {
  const subjectLine =
    fields.subject.trim().length > 0
      ? `[Contact] ${fields.subject}`
      : `[Contact] Message de ${fields.name}`;

  const text = [
    `Nom : ${fields.name}`,
    `E-mail : ${fields.email}`,
    fields.phone ? `Téléphone : ${fields.phone}` : null,
    fields.subject ? `Sujet : ${fields.subject}` : null,
    "",
    fields.message,
  ]
    .filter(Boolean)
    .join("\n");

  await sendEmail({
    to: shopInbox(),
    replyTo: fields.email,
    subject: subjectLine,
    text,
  });
}

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // The form sends the page's language along, so errors read in it.
  const locale = toLocale(String(formData.get("locale") ?? ""));
  const errors = (await getDictionary(locale)).contact.formErrors;

  if (!isEmailConfigured()) {
    return {
      ok: false,
      error: errors.notConfigured,
      success: false,
    };
  }

  const fields = parseContactFormData(formData);
  const validationError = validateContactForm(fields);

  if (validationError) {
    return {
      ok: false,
      error: errors[validationError],
      success: false,
    };
  }

  try {
    await sendContactEmail(fields);

    return {
      ok: true,
      error: null,
      success: true,
    };
  } catch {
    return {
      ok: false,
      error: errors.sendFailed,
      success: false,
    };
  }
}
