import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FlightSimulator from "@/components/FlightSimulator";
import PageControls from "@/components/PageControls";
import ReferencePreview from "@/components/ReferencePreview";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale, locales, type Locale } from "@/i18n/config";

type FlightSimPageProps = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: FlightSimPageProps): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale: Locale = isLocale(locale) ? locale : "en";
  const dict = getDictionary(safeLocale);

  return {
    title: dict.metadata.title,
    description: dict.metadata.description,
  };
}

export default async function FlightSimPage({ params }: FlightSimPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);

  return (
    <main className="min-h-screen text-[var(--text-primary)]">
      <div className="mx-auto grid w-full max-w-[1500px] gap-8 px-4 py-5 sm:px-6 lg:px-8">
        <section className="grid gap-5 border-b border-[var(--border-faint)] pb-6 lg:grid-cols-[minmax(0,1.42fr)_23rem] lg:items-end">
          <div className="grid gap-5">
            <div className="grid gap-3">
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-subtle)]">{dict.page.eyebrow}</p>
              <div className="grid gap-3">
                <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-[var(--text-strong)] sm:text-5xl">
                  {dict.page.title}
                </h1>
                <p className="max-w-2xl text-base leading-7 text-[var(--text-secondary)] sm:text-lg">
                  {dict.page.description}
                </p>
              </div>
            </div>

            <PageControls locale={locale} dictionary={dict} currentPage="simulator" />
          </div>

          <ReferencePreview
            src="/artemis-ii-trajectory.jpg"
            alt={dict.page.referenceAlt}
            caption={dict.page.referenceCaption}
            title={dict.page.referenceDialogTitle}
            openLabel={dict.page.referenceOpenLabel}
            closeLabel={dict.page.referenceCloseLabel}
          />
        </section>

        <FlightSimulator locale={locale} dictionary={dict} />
      </div>
    </main>
  );
}
