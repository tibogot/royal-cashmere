"use client";

import { subscribeToNewsletter, type NewsletterState } from "@/app/actions/newsletter";
import Link from "@/components/LocaleLink";
import { useDictionary, useLocale } from "@/components/LocaleProvider";
import { routes } from "@/lib/routes";
import { useActionState } from "react";

const initialState: NewsletterState = { status: "idle" };

export default function NewsletterSignup() {
  const copy = useDictionary().newsletter;
  const locale = useLocale();
  const [state, formAction, isPending] = useActionState(
    subscribeToNewsletter,
    initialState,
  );

  return (
    <section aria-labelledby="newsletter-title" className="max-w-md">
      <p id="newsletter-title" className="text-xs uppercase tracking-wide">
        {copy.title}
      </p>
      <p className="mt-2 font-serif text-sm text-black/70">{copy.text}</p>

      {state.status === "subscribed" ? (
        <p className="mt-4 font-serif text-sm" role="status">
          {copy.success}
        </p>
      ) : (
        <form action={formAction} className="mt-4">
          <input type="hidden" name="locale" value={locale} />
          <div className="hidden" aria-hidden="true">
            <input name="company" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="flex items-end gap-4 border-b border-black/15 focus-within:border-black/40">
            <label htmlFor="newsletter-email" className="sr-only">
              {copy.emailLabel}
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder={copy.emailPlaceholder}
              className="min-w-0 flex-1 bg-transparent py-2 font-sans text-sm text-black outline-none placeholder:text-black/50 placeholder:uppercase"
            />
            <button
              type="submit"
              disabled={isPending}
              className="shrink-0 py-2 text-xs uppercase tracking-wide transition-opacity hover:opacity-60 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isPending ? copy.sending : copy.submit}
            </button>
          </div>

          {state.status === "error" ? (
            <p className="mt-2 font-sans text-xs text-red-700" role="alert">
              {state.error}
            </p>
          ) : null}

          <p className="mt-3 font-serif text-xs leading-relaxed text-black/60">
            {copy.consentBefore}{" "}
            <Link
              href={routes.privacy}
              className="underline underline-offset-2 transition-opacity hover:opacity-60"
            >
              {copy.privacyLink}
            </Link>
            .
          </p>
        </form>
      )}
    </section>
  );
}
