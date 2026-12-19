"use client";

import { submitWithdrawal } from "@/app/actions/withdrawal";
import { useDictionary, useLocale } from "@/components/LocaleProvider";
import { interpolate } from "@/lib/i18n/dictionaries";
import { formatLongDate } from "@/lib/i18n/format";
import { ctaLinkClassName } from "@/lib/ui";
import { initialWithdrawalFormState } from "@/lib/withdrawal";
import { type FormEvent, useActionState, useState } from "react";

const fieldClassName =
  "w-full border-0 border-b border-black/15 bg-transparent py-2 font-sans text-sm text-black outline-none placeholder:text-black/50 placeholder:uppercase focus:border-black/40";

const smallLabelClassName = "block text-xs uppercase tracking-wide text-black/50";

const buttonClassName = `${ctaLinkClassName} font-sans transition-opacity hover:opacity-60 disabled:cursor-not-allowed disabled:opacity-40`;

const EMPTY = {
  name: "",
  email: "",
  orderNumber: "",
  orderedOn: "",
  receivedOn: "",
  items: "",
};

type Values = typeof EMPTY;

/**
 * Two steps, as the law requires: the statement, then a separate
 * "confirm withdrawal" button. Nothing reaches the shop before the second.
 */
export default function WithdrawalForm() {
  const copy = useDictionary().withdrawalForm;
  const locale = useLocale();
  const [values, setValues] = useState<Values>(EMPTY);
  const [step, setStep] = useState<"edit" | "review">("edit");
  const [state, formAction, isPending] = useActionState(
    submitWithdrawal,
    initialWithdrawalFormState,
  );

  const set =
    (key: keyof Values) =>
    (event: { target: { value: string } }) =>
      setValues((current) => ({ ...current, [key]: event.target.value }));

  if (state.status === "sent") {
    return (
      <div className="space-y-4 border border-black/15 p-6" role="status">
        <p className="font-serif text-xl uppercase tracking-wide">
          {copy.sentTitle}
        </p>
        <p className="font-serif text-sm leading-relaxed text-black/80 md:text-base">
          {interpolate(copy.sent, {
            submittedAt: state.submittedAt,
            email: state.email,
          })}
        </p>
        <p className="font-serif text-sm leading-relaxed text-black/80 md:text-base">
          {interpolate(copy.sentReturn, { address: state.returnAddress })}
        </p>
      </div>
    );
  }

  if (step === "review") {
    const date = (value: string) =>
      value ? formatLongDate(locale, value) : copy.notGiven;
    const rows: [string, string][] = [
      [copy.nameLabel, values.name],
      [copy.emailLabel, values.email],
      [copy.orderNumberLabel, values.orderNumber],
      [copy.orderedOnLabel, date(values.orderedOn)],
      [copy.receivedOnLabel, date(values.receivedOn)],
      [copy.itemsLabel, values.items || copy.wholeOrder],
    ];

    return (
      <form action={formAction} className="space-y-6">
        <input type="hidden" name="locale" value={locale} />
        {Object.entries(values).map(([name, value]) => (
          <input key={name} type="hidden" name={name} value={value} />
        ))}

        <div>
          <p className="font-serif text-xl uppercase tracking-wide">
            {copy.reviewTitle}
          </p>
          <p className="mt-2 font-serif text-sm text-black/60">
            {copy.reviewIntro}
          </p>
        </div>

        <div className="border border-black/15 p-5 font-serif text-sm leading-relaxed text-black/80 md:text-base">
          <p>{copy.statement}</p>
          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
            {rows.map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="text-black/50">{label}</dt>
                <dd className="wrap-break-word whitespace-pre-line">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {state.status === "error" ? (
          <p className="font-sans text-sm text-red-700" role="alert">
            {state.error}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center gap-8">
          <button type="submit" disabled={isPending} className={buttonClassName}>
            {isPending ? copy.sending : copy.confirm}
          </button>
          <button
            type="button"
            disabled={isPending}
            onClick={() => setStep("edit")}
            className={`${buttonClassName} text-black/60`}
          >
            {copy.edit}
          </button>
        </div>
      </form>
    );
  }

  function handleContinue(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStep("review");
  }

  return (
    <form onSubmit={handleContinue} className="space-y-5">
      <p className="font-serif text-sm leading-relaxed text-black/80 md:text-base">
        {copy.statement}
      </p>

      <div>
        <label htmlFor="withdrawal-name" className="sr-only">
          {copy.nameLabel}
        </label>
        <input
          id="withdrawal-name"
          type="text"
          required
          minLength={2}
          autoComplete="name"
          placeholder={copy.namePlaceholder}
          value={values.name}
          onChange={set("name")}
          className={fieldClassName}
        />
      </div>

      <div>
        <label htmlFor="withdrawal-email" className="sr-only">
          {copy.emailLabel}
        </label>
        <input
          id="withdrawal-email"
          type="email"
          required
          autoComplete="email"
          placeholder={copy.emailPlaceholder}
          value={values.email}
          onChange={set("email")}
          className={fieldClassName}
        />
      </div>

      <div>
        <label htmlFor="withdrawal-order" className="sr-only">
          {copy.orderNumberLabel}
        </label>
        <input
          id="withdrawal-order"
          type="text"
          required
          placeholder={copy.orderNumberPlaceholder}
          value={values.orderNumber}
          onChange={set("orderNumber")}
          className={fieldClassName}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="withdrawal-ordered-on" className={smallLabelClassName}>
            {copy.orderedOnLabel}
          </label>
          <input
            id="withdrawal-ordered-on"
            type="date"
            value={values.orderedOn}
            onChange={set("orderedOn")}
            className={fieldClassName}
          />
        </div>
        <div>
          <label htmlFor="withdrawal-received-on" className={smallLabelClassName}>
            {copy.receivedOnLabel}
          </label>
          <input
            id="withdrawal-received-on"
            type="date"
            value={values.receivedOn}
            onChange={set("receivedOn")}
            className={fieldClassName}
          />
        </div>
      </div>

      <div>
        <label htmlFor="withdrawal-items" className="sr-only">
          {copy.itemsLabel}
        </label>
        <textarea
          id="withdrawal-items"
          rows={3}
          placeholder={copy.itemsPlaceholder}
          value={values.items}
          onChange={set("items")}
          className={`${fieldClassName} resize-y`}
        />
      </div>

      <button type="submit" className={`${buttonClassName} mt-2`}>
        {copy.continue}
      </button>
    </form>
  );
}
