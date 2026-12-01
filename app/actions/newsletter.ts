"use server";

import { toLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { adminGraphql, isAdminApiConfigured } from "@/lib/shopify/admin";

export type NewsletterState =
  | { status: "idle" }
  | { status: "subscribed" }
  | { status: "error"; error: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Explicit consent given on the site's form, recorded as such in Shopify. */
function consent() {
  return {
    marketingState: "SUBSCRIBED",
    marketingOptInLevel: "SINGLE_OPT_IN",
    consentUpdatedAt: new Date().toISOString(),
  };
}

type UserError = { field: string[] | null; message: string };

async function findCustomerId(email: string) {
  const data = await adminGraphql<{ customerByIdentifier: { id: string } | null }>(
    `query FindCustomer($email: String!) {
      customerByIdentifier(identifier: { emailAddress: $email }) { id }
    }`,
    { email },
  );
  return data.customerByIdentifier?.id ?? null;
}

async function subscribeExisting(customerId: string) {
  const data = await adminGraphql<{
    customerEmailMarketingConsentUpdate: { userErrors: UserError[] };
  }>(
    `mutation Subscribe($input: CustomerEmailMarketingConsentUpdateInput!) {
      customerEmailMarketingConsentUpdate(input: $input) {
        userErrors { field message }
      }
    }`,
    { input: { customerId, emailMarketingConsent: consent() } },
  );
  const errors = data.customerEmailMarketingConsentUpdate.userErrors;
  if (errors.length) throw new Error(errors.map((e) => e.message).join("; "));
}

async function createSubscriber(email: string, locale: string) {
  const data = await adminGraphql<{
    customerCreate: { userErrors: UserError[] };
  }>(
    `mutation CreateSubscriber($input: CustomerInput!) {
      customerCreate(input: $input) {
        userErrors { field message }
      }
    }`,
    {
      input: {
        email,
        locale,
        tags: ["newsletter-site"],
        emailMarketingConsent: consent(),
      },
    },
  );
  const errors = data.customerCreate.userErrors;
  if (errors.length) throw new Error(errors.map((e) => e.message).join("; "));
}

export async function subscribeToNewsletter(
  _prev: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  const locale = toLocale(String(formData.get("locale") ?? ""));
  const errors = (await getDictionary(locale)).newsletter.errors;

  // Honeypot: bots fill every field.
  if (String(formData.get("company") ?? "")) return { status: "subscribed" };

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return { status: "error", error: errors.email };
  }

  if (!isAdminApiConfigured()) {
    return { status: "error", error: errors.failed };
  }

  try {
    const existing = await findCustomerId(email);
    if (existing) {
      await subscribeExisting(existing);
    } else {
      await createSubscriber(email, locale);
    }
    return { status: "subscribed" };
  } catch (error) {
    console.error("Newsletter sign-up failed:", error);
    return { status: "error", error: errors.failed };
  }
}
