"use client";

import { useEffect, useState } from "react";
import {
  applyThemePreference,
  getStoredThemePreference,
  THEME_STORAGE_KEY,
  themePreferences,
  type ThemePreference,
} from "@/lib/theme";

type ThemeSwitcherProps = {
  label: string;
  options: Record<ThemePreference, string>;
};

export default function ThemeSwitcher({ label, options }: ThemeSwitcherProps) {
  const [mounted, setMounted] = useState(false);
  const [preference, setPreference] = useState<ThemePreference>("system");

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const syncTheme = () => {
      const nextPreference = getStoredThemePreference();
      applyThemePreference(nextPreference);
      setPreference(nextPreference);
      setMounted(true);
    };

    syncTheme();

    if (typeof media.addEventListener === "function") {
      media.addEventListener("change", syncTheme);
    } else {
      media.addListener(syncTheme);
    }

    window.addEventListener("storage", syncTheme);

    return () => {
      if (typeof media.removeEventListener === "function") {
        media.removeEventListener("change", syncTheme);
      } else {
        media.removeListener(syncTheme);
      }

      window.removeEventListener("storage", syncTheme);
    };
  }, []);

  const handleThemeChange = (nextPreference: ThemePreference) => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextPreference);
    } catch {}

    applyThemePreference(nextPreference);
    setPreference(nextPreference);
    setMounted(true);
  };

  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
      {themePreferences.map((option) => {
        const isActive = mounted ? preference === option : option === "system";

        return (
          <button
            key={option}
            type="button"
            aria-pressed={isActive}
            onClick={() => handleThemeChange(option)}
            className={`rounded-[8px] border px-3 py-2 text-sm font-medium transition ${
              isActive
                ? "border-[var(--accent-teal)] bg-[var(--accent-teal-surface)] text-[var(--text-primary)]"
                : "border-[var(--border-chip)] bg-[var(--background-panel)] text-[var(--text-secondary)] hover:border-[var(--border-chip-hover)] hover:bg-[var(--background-panel-hover)]"
            }`}
          >
            {options[option]}
          </button>
        );
      })}
    </div>
  );
}
