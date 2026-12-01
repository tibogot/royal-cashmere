/**
 * Server-side Admin API access, through a Dev Dashboard app installed on the
 * store. Its client ID and secret are exchanged for a 24-hour token (client
 * credentials grant), which only works when the app and the store belong to
 * the same Shopify organization: create the app from the store owner's
 * organization, after the store transfer.
 *
 * Scopes needed: read_customers, write_customers (newsletter sign-up).
 */

const storeDomain = process.env.SHOPIFY_STORE_DOMAIN?.replace(/^https?:\/\//, "");
const clientId = process.env.SHOPIFY_ADMIN_CLIENT_ID;
const clientSecret = process.env.SHOPIFY_ADMIN_CLIENT_SECRET;
const apiVersion = process.env.SHOPIFY_API_VERSION ?? "2026-01";

export function isAdminApiConfigured() {
  return Boolean(storeDomain && clientId && clientSecret);
}

let cached: { token: string; expiresAt: number } | null = null;

async function getAccessToken() {
  if (cached && Date.now() < cached.expiresAt - 60_000) return cached.token;

  const response = await fetch(`https://${storeDomain}/admin/oauth/access_token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      client_id: clientId!,
      client_secret: clientSecret!,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Shopify token request failed (${response.status}).`);
  }

  const { access_token, expires_in } = (await response.json()) as {
    access_token: string;
    expires_in: number;
  };
  cached = { token: access_token, expiresAt: Date.now() + expires_in * 1000 };
  return access_token;
}

export async function adminGraphql<T>(
  query: string,
  variables: Record<string, unknown> = {},
): Promise<T> {
  if (!isAdminApiConfigured()) {
    throw new Error("Shopify Admin API is not configured.");
  }

  const response = await fetch(
    `https://${storeDomain}/admin/api/${apiVersion}/graphql.json`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Access-Token": await getAccessToken(),
      },
      body: JSON.stringify({ query, variables }),
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(`Shopify Admin API request failed (${response.status}).`);
  }

  const { data, errors } = (await response.json()) as {
    data: T;
    errors?: { message: string }[];
  };
  if (errors?.length) {
    throw new Error(`Shopify Admin API errors: ${errors.map((e) => e.message).join("; ")}`);
  }
  return data;
}
