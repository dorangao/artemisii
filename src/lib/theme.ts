export const themePreferences = ["system", "dark", "light"] as const;

export type ThemePreference = (typeof themePreferences)[number];
export type ResolvedTheme = Exclude<ThemePreference, "system">;

export const DEFAULT_THEME: ThemePreference = "system";
export const THEME_STORAGE_KEY = "artemis-theme-preference";

export function isThemePreference(value: string | null | undefined): value is ThemePreference {
  return value != null && themePreferences.includes(value as ThemePreference);
}

export function resolveThemePreference(
  preference: ThemePreference,
  prefersDark: boolean,
): ResolvedTheme {
  if (preference === "system") {
    return prefersDark ? "dark" : "light";
  }

  return preference;
}

export function getStoredThemePreference(): ThemePreference {
  if (typeof window === "undefined") {
    return DEFAULT_THEME;
  }

  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isThemePreference(stored) ? stored : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

export function applyThemePreference(preference: ThemePreference): ResolvedTheme {
  const prefersDark =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  const resolved = resolveThemePreference(preference, prefersDark);

  if (typeof document !== "undefined") {
    const root = document.documentElement;
    root.dataset.theme = preference;
    root.dataset.resolvedTheme = resolved;
    root.style.colorScheme = resolved;
  }

  return resolved;
}
