<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project overview

This repository is a localized Artemis II free-return replay built with Next.js App Router, React, TypeScript, Tailwind utilities, and a custom Canvas 2D simulator.

Primary user-facing routes:

- `/{locale}/flight-sim`
- `/{locale}/glossary`

Supported locales:

- `en`
- `zh`
- `es`

Locale redirects are handled in `src/proxy.ts`.

# Before editing

1. Read the relevant local Next.js docs in `node_modules/next/dist/docs/` if the change touches routing, layouts, metadata, redirects, middleware/proxy behavior, server/client boundaries, or scripts.
2. Check the real file layout. Do not assume starter-app paths like `app/page.tsx`; this app is routed under `src/app/[locale]/`.
3. Prefer small, direct edits that match the existing style.

# Local workflow

Install and run:

```bash
npm install
npm run dev
```

Default local entry:

- `http://localhost:3000/en/flight-sim`

Baseline verification for code changes:

```bash
npm run lint
npm run build
```

For simulator or UI changes, also verify the affected route in a browser.

# Architecture map

## Routing and layouts

- `src/proxy.ts`
  - Redirects non-localized requests to the preferred locale
- `src/app/[locale]/layout.tsx`
  - Loads global CSS, fonts, and the pre-hydration theme script
- `src/app/[locale]/page.tsx`
  - Redirects locale roots to `/{locale}/flight-sim`

## Simulator and UI

- `src/components/FlightSimulator.tsx`
  - Client component
  - Owns playback state, canvas drawing, telemetry cards, and mission timeline UI
- `src/components/ReferencePreview.tsx`
  - Client component for the NASA reference thumbnail and modal viewer
- `src/components/LanguageSwitcher.tsx`
  - Locale control
- `src/components/ThemeSwitcher.tsx`
  - Theme control
- `src/components/PageControls.tsx` and `src/components/PageTabs.tsx`
  - Shared top-of-page controls

## Mission model

- `src/lib/artemisTrajectory.ts`
  - Source of truth for mission path samples, Moon motion, canvas transforms, gravity shares, and derived mission state
- `src/lib/missionMoments.ts`
  - Timeline beat definitions used by the simulator narrative panels

## Copy and configuration

- `src/i18n/config.ts`
  - Locale definitions
- `src/i18n/dictionaries.ts`
  - All localized strings for simulator and glossary
- `src/lib/theme.ts`
  - Theme preference storage and runtime application
- `public/theme-preference-init.js`
  - Applies the stored theme before hydration to avoid mismatch and flicker

# Repo-specific edit guidance

## Localization

If you add or rename user-facing text, update every locale in `src/i18n/dictionaries.ts`.

Do not hardcode new UI copy in components unless there is a strong reason.

## Theme changes

Theme behavior spans:

1. `src/app/globals.css`
2. `src/lib/theme.ts`
3. `public/theme-preference-init.js`

If `system` behavior is wrong, inspect all three.

## Simulator changes

The simulator is timeline-driven, not frame-step-driven. Keep progress-based state as the control surface whenever possible.

When adjusting mission behavior, prefer changing the mission model in `src/lib/artemisTrajectory.ts` rather than scattering math into the component tree.

## NASA reference view

The reference image is intentionally separated into:

- a small preview card
- a larger modal viewer

Keep labels and captions outside the image viewport so they do not obscure the reference itself.

# Safe assumptions

- This is a static content-heavy app with one main interactive client component.
- There is no backend or database.
- The simulator uses illustrative, simplified physics rather than a precise orbital solver.

# Good pull-request hygiene for agents

When making a meaningful code change:

- mention which route or component changed
- mention whether `lint` and `build` passed
- note any browser verification you ran
