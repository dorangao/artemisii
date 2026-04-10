import Link from "next/link";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

type LanguageSwitcherProps = {
  locale: Locale;
  path?: string;
};

export default function LanguageSwitcher({ locale, path = "/flight-sim" }: LanguageSwitcherProps) {
  const dict = getDictionary(locale);

  return (
    <nav aria-label={dict.page.languageLabel} className="flex flex-wrap items-center gap-2">
      {locales.map((targetLocale) => {
        const isActive = targetLocale === locale;

        return (
          <Link
            key={targetLocale}
            href={`/${targetLocale}${path}`}
            className={`rounded-[8px] border px-3 py-2 text-sm font-medium transition ${
              isActive
                ? "border-[var(--accent-teal)] bg-[var(--accent-teal-surface)] text-[var(--text-primary)]"
                : "border-[var(--border-chip)] bg-[var(--background-panel)] text-[var(--text-secondary)] hover:border-[var(--border-chip-hover)] hover:bg-[var(--background-panel-hover)]"
            }`}
          >
            {dict.page.languages[targetLocale]}
          </Link>
        );
      })}
    </nav>
  );
}
