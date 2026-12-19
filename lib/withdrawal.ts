/**
 * The online withdrawal function required for distance sales since 19 June
 * 2026 (Directive (EU) 2023/2673, art. 11a of Directive 2011/83): a clearly
 * labelled "withdraw from the contract here" entry point, a statement form, a
 * separate "confirm withdrawal" step, then an acknowledgement on a durable
 * medium (the email) giving the statement's content and when it was sent.
 */

export type WithdrawalFields = {
  name: string;
  email: string;
  orderNumber: string;
  orderedOn: string;
  receivedOn: string;
  items: string;
  /** Honeypot: real visitors never see or fill it. */
  company: string;
};

export type WithdrawalError =
  | "generic"
  | "name"
  | "email"
  | "orderNumber"
  | "notConfigured"
  | "sendFailed";

export type WithdrawalFormState =
  | { status: "idle" }
  | { status: "error"; error: string }
  | {
      status: "sent";
      /** When the shop received it, written out in the visitor's language. */
      submittedAt: string;
      email: string;
      returnAddress: string;
    };

export const initialWithdrawalFormState: WithdrawalFormState = {
  status: "idle",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_LENGTH = 2000;

function field(formData: FormData, name: string) {
  return String(formData.get(name) ?? "")
    .trim()
    .slice(0, MAX_LENGTH);
}

export function parseWithdrawalFormData(formData: FormData): WithdrawalFields {
  return {
    name: field(formData, "name"),
    email: field(formData, "email"),
    orderNumber: field(formData, "orderNumber"),
    orderedOn: field(formData, "orderedOn"),
    receivedOn: field(formData, "receivedOn"),
    items: field(formData, "items"),
    company: field(formData, "company"),
  };
}

export function validateWithdrawal(
  fields: WithdrawalFields,
): WithdrawalError | null {
  if (fields.company) return "generic";
  if (fields.name.length < 2) return "name";
  if (!EMAIL_PATTERN.test(fields.email)) return "email";
  if (fields.orderNumber.length < 1) return "orderNumber";
  return null;
}
