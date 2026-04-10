import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageControls from "@/components/PageControls";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

type GlossaryPageProps = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: GlossaryPageProps): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale: Locale = isLocale(locale) ? locale : "en";
  const dict = getDictionary(safeLocale);

  return {
    title: dict.glossary.metadata.title,
    description: dict.glossary.metadata.description,
  };
}

export default async function GlossaryPage({ params }: GlossaryPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);

  return (
    <main className="min-h-screen text-[var(--text-primary)]">
      <div className="mx-auto grid w-full max-w-[1500px] gap-10 px-4 py-5 sm:px-6 lg:px-8">
        <section className="grid gap-6 border-b border-[var(--border-faint)] pb-8">
          <div className="grid gap-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-subtle)]">
              {dict.glossary.eyebrow}
            </p>
            <div className="grid gap-3">
              <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-[var(--text-strong)] sm:text-5xl">
                {dict.glossary.title}
              </h1>
              <p className="max-w-3xl text-base leading-7 text-[var(--text-secondary)] sm:text-lg">
                {dict.glossary.description}
              </p>
            </div>
          </div>

          <PageControls locale={locale} dictionary={dict} currentPage="glossary" />

          <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div className="grid gap-2">
              <p className="text-xs uppercase tracking-[0.14em] text-[var(--text-subtle)]">
                {dict.glossary.explainerLabel}
              </p>
              <p className="max-w-3xl text-sm leading-7 text-[var(--text-tertiary)]">
                {dict.glossary.explainerText}
              </p>
            </div>
            <Link
              href={`/${locale}/flight-sim`}
              className="inline-flex items-center justify-center rounded-[8px] border border-[var(--accent-teal)] bg-[var(--accent-teal-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-teal)] hover:brightness-[1.03]"
            >
              {dict.glossary.backToSimulator}
            </Link>
          </div>
        </section>

        <div className="grid gap-10 pb-10">
          {dict.glossary.sections.map((section) => (
            <section key={section.title} className="grid gap-5">
              <div className="grid gap-2">
                <h2 className="text-2xl font-semibold text-[var(--text-strong)]">{section.title}</h2>
                <p className="max-w-3xl text-base leading-7 text-[var(--text-secondary)]">
                  {section.description}
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {section.entries.map((entry) => (
                  <article
                    key={entry.term}
                    className="grid gap-3 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--background-panel)] px-4 py-4"
                  >
                    <div className="grid gap-2">
                      <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                        {entry.term}
                      </h3>
                      <p className="text-sm leading-7 text-[var(--text-secondary)]">
                        {entry.summary}
                      </p>
                    </div>
                    <div className="grid gap-2">
                      <p className="text-xs uppercase tracking-[0.14em] text-[var(--text-subtle)]">
                        {dict.glossary.whyItMattersLabel}
                      </p>
                      <p className="text-sm leading-7 text-[var(--text-tertiary)]">
                        {entry.whyItMatters}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
