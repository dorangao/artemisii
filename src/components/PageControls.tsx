import LanguageSwitcher from "@/components/LanguageSwitcher";
import PageTabs from "@/components/PageTabs";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type PageControlsProps = {
  locale: Locale;
  dictionary: Dictionary;
  currentPage: "simulator" | "glossary";
};

export default function PageControls({
  locale,
  dictionary,
  currentPage,
}: PageControlsProps) {
  const path = currentPage === "glossary" ? "/glossary" : "/flight-sim";

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="grid gap-2">
        <div className="text-xs uppercase tracking-[0.14em] text-[var(--text-subtle)]">
          {dictionary.navigation.sectionLabel}
        </div>
        <PageTabs locale={locale} dictionary={dictionary} currentPage={currentPage} />
      </div>
      <div className="grid gap-2">
        <div className="text-xs uppercase tracking-[0.14em] text-[var(--text-subtle)]">
          {dictionary.page.languageLabel}
        </div>
        <LanguageSwitcher locale={locale} path={path} />
      </div>
      <div className="grid gap-2">
        <div className="text-xs uppercase tracking-[0.14em] text-[var(--text-subtle)]">
          {dictionary.page.themeLabel}
        </div>
        <ThemeSwitcher label={dictionary.page.themeLabel} options={dictionary.page.themes} />
      </div>
    </div>
  );
}
