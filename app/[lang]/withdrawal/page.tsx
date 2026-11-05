import type { Metadata } from "next";
import LegalPage, { LegalParagraph } from "@/components/LegalPage";
import Link from "@/components/LocaleLink";
import WithdrawalForm from "@/components/WithdrawalForm";
import { toLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { routes } from "@/lib/routes";
import { createPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/withdrawal">): Promise<Metadata> {
  const { lang } = await params;
  const locale = toLocale(lang);
  const { metaTitle, metaDescription } = (await getDictionary(locale))
    .withdrawal;
  return createPageMetadata({
    locale,
    title: metaTitle,
    description: metaDescription,
    path: routes.withdrawal,
  });
}

export default async function WithdrawalPage({
  params,
}: PageProps<"/[lang]/withdrawal">) {
  const locale = toLocale((await params).lang);
  const copy = (await getDictionary(locale)).withdrawal;

  return (
    <LegalPage locale={locale} title={copy.title}>
      <div className="space-y-4">
        {copy.intro.map((paragraph) => (
          <LegalParagraph key={paragraph}>{paragraph}</LegalParagraph>
        ))}
        <LegalParagraph>
          {copy.termsBefore}{" "}
          <Link
            href={routes.terms}
            className="underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            {copy.termsLink}
          </Link>
          .
        </LegalParagraph>
      </div>
      <WithdrawalForm />
    </LegalPage>
  );
}
