import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

type PageTabsProps = {
  locale: Locale;
  dictionary: Dictionary;
  currentPage: "simulator" | "glossary";
};

const pageLinks = {
  simulator: "/flight-sim",
  glossary: "/glossary",
} as const;

export default function PageTabs({ locale, dictionary, currentPage }: PageTabsProps) {
  const tabs = [
    { id: "simulator" as const, label: dictionary.navigation.simulator },
    { id: "glossary" as const, label: dictionary.navigation.glossary },
  ];

  return (
    <nav
      aria-label={dictionary.navigation.sectionLabel}
      className="flex flex-wrap items-center gap-2"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === currentPage;

        return (
          <Link
            key={tab.id}
            href={`/${locale}${pageLinks[tab.id]}`}
            className={`rounded-[8px] border px-3 py-2 text-sm font-medium transition ${
              isActive
                ? "border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[#1a1308]"
                : "border-[var(--border-chip)] bg-[var(--background-panel)] text-[var(--text-secondary)] hover:border-[var(--border-chip-hover)] hover:bg-[var(--background-panel-hover)]"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
