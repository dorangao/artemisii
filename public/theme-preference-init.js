(function () {
  var storageKey = "artemis-theme-preference";
  var validThemes = { system: true, dark: true, light: true };
  var preference = "system";

  try {
    var stored = window.localStorage.getItem(storageKey);
    if (stored && validThemes[stored]) {
      preference = stored;
    }
  } catch {}

  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  var resolved = preference === "system" ? (prefersDark ? "dark" : "light") : preference;
  var root = document.documentElement;

  root.dataset.theme = preference;
  root.dataset.resolvedTheme = resolved;
  root.style.colorScheme = resolved;
})();
