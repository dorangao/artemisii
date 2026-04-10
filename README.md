# Artemis II Free-Return Replay

An interactive Next.js replay of a simplified Artemis II free-return mission. The app visualizes the outbound translunar leg, the far-side lunar flyby, the gravity-driven return arc, moving Moon geometry, and a small mission glossary in English, Chinese, and Spanish.

## What is in the app

- A canvas-based mission replay at `/{locale}/flight-sim`
- Play, pause, reverse, reset, and scrub timeline controls
- A moving Moon, mission moments, telemetry cards, and a NASA reference image modal
- A glossary page at `/{locale}/glossary`
- Language switching for `en`, `zh`, and `es`
- Theme switching for `system`, `dark`, and `light`

## Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4 utilities
- Canvas 2D for the simulator rendering

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000/en/flight-sim](http://localhost:3000/en/flight-sim).

If port `3000` is already in use, Next.js may choose another local port.

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Route map

- `/` -> locale-aware redirect handled by `src/proxy.ts`
- `/{locale}` -> redirects to `/{locale}/flight-sim`
- `/{locale}/flight-sim` -> simulator
- `/{locale}/glossary` -> mission terms and basic explanations

Supported locales live in `src/i18n/config.ts`.

## Project structure

```text
src/
  app/
    [locale]/
      layout.tsx
      page.tsx
      flight-sim/page.tsx
      glossary/page.tsx
    globals.css
  components/
    FlightSimulator.tsx
    LanguageSwitcher.tsx
    PageControls.tsx
    PageTabs.tsx
    ReferencePreview.tsx
    ThemeSwitcher.tsx
  i18n/
    config.ts
    dictionaries.ts
  lib/
    artemisTrajectory.ts
    missionMoments.ts
    theme.ts
  proxy.ts
public/
  artemis-ii-trajectory.jpg
  theme-preference-init.js
```

## Where to change things

- Mission path, Moon motion, derived telemetry, and vehicle state:
  `src/lib/artemisTrajectory.ts`
- Timeline markers and keyed mission beats:
  `src/lib/missionMoments.ts`
- Canvas UI and playback behavior:
  `src/components/FlightSimulator.tsx`
- Theme preference logic:
  `src/lib/theme.ts`
- Pre-hydration theme sync:
  `public/theme-preference-init.js`
- All localized copy:
  `src/i18n/dictionaries.ts`

## Localization notes

This repo uses dictionary-driven copy rather than file-per-locale routing logic. If you add UI text, add it for all locales in `src/i18n/dictionaries.ts`:

- `en`
- `zh`
- `es`

## Theme notes

Theme state is split across three places:

1. `src/lib/theme.ts` for runtime preference handling
2. `public/theme-preference-init.js` for pre-hydration theme application
3. `src/app/globals.css` for actual theme variables

If a theme change flashes or fails before hydration, check the init script first.

## Agent-friendly notes

This repo includes a project-specific [`AGENTS.md`](./AGENTS.md). If you are using an LLM or coding agent, start there before changing code.

The most important repo-specific rule is simple: this project uses a newer Next.js version than many models remember. Read the relevant docs in `node_modules/next/dist/docs/` before making framework-level edits.

## Verification

For code changes, the normal baseline is:

```bash
npm run lint
npm run build
```

For simulator or UI changes, also verify the localized route you touched in the browser.

## License

[MIT](./LICENSE) Copyright (c) 2026 Doran Gao
