# One screen

- The home page is a single screen (`Deck.tsx`, `Screen.tsx`). Each section is fixed in place; scrolling, swiping or the arrow keys send the current one off the top and bring the next one in.
- Each `Screen` has an `enter` name, and its arrival is styled in `globals.css` under "Arrivals". Everything leaves upward.
- To add a section, wrap it in `Screen` and add its id to the list in `src/app/page.tsx`.
- Content is scaled down slightly to fit short windows. If it still can't fit (a phone held sideways), the page goes back to normal scrolling so nothing is cut off.
- Case studies are ordinary scrolling pages.

---

# Peak design update

- **Address:** `site.url` is now https://apexdev20.vercel.app.
- **Major projects**, in order: Trendora, AEHub, Recova, Orbit, Eventic, Plugr. Everything else is one "Other projects" list. Both are set in `src/data/work.ts`; a project not listed there has no page.
- **AEHub** has its own world, a deck of quiz cards (`deck.ts`). PEDA keeps its field on its own page.
- **Eventic** has its own world (`src/world/scenes/curtain.ts`). Clicking cycles through colour pairs from Eventic's own theme engine.
- **Orbit** now describes the campus map in its repo, with a new world (`campus.ts`). The old building world (`floors.ts`) is the 404 page.
- **AskMirror** is the new name for Mirror Me.
- **Hansha** replaces the advice generator it grew out of; the old URL redirects.
- **Tab pill glide** (`Glide.tsx`): the nav and project dock share it.
- **Live type** (`LiveType.tsx`), **tilt** (`Tilt.tsx`), **magnetic buttons** (`Magnetism.tsx`), **title morphs** (`MorphLink.tsx`), row previews (`WorkIndex.tsx`).
- **World engine:** the camera flies through scene changes and leans against the scroll.
- Fonts are self-hosted in `src/fonts`, so builds don't need Google Fonts.
- All motion is off under reduced motion. No new runtime dependencies.

Links live in `src/data/portfolioData.ts` (`githubUrl`, `liveUrl`). A repo link shows only when it points at a repo rather than a profile.

---

# Redesign notes

These changes were first left uncommitted in the working tree. To put them on their own branch and keep `main` untouched:

```bash
git switch -c redesign
npm install          # package.json changed; this also fixes the stale lock file
npm run dev
```

`package-lock.json` was out of sync with `package.json` (the lock had React 18 and react-three-fiber 8). After `npm install`, commit the updated lock with the rest.

## What changed

**One WebGL world for the whole site** (`src/world/`)
- `engine.ts` creates a single renderer in the root layout, so it survives route changes. It crossfades between worlds, handles pointer input, and lowers the pixel ratio if frames run slow. If WebGL is unavailable it does nothing and the page still works.
- Each flagship project has its own scene, written as GLSL shaders (no react-three-fiber):
  - `network.ts` (Plugr): an artisan network. Cursor movement sends booking pulses and draws live routes to the nearest nodes. Click sends a big pulse.
  - `pulse.ts` (Recova): a membrane with a heartbeat and a scrolling trace. Fast movement raises the rate; stillness calms it.
  - `field.ts` (PEDA): about 9,000 instanced grass blades in wind. The cursor parts them.
  - `boxes.ts` (Trendora): product boxes with simple physics. Grab and throw with the mouse; tap on touch.
  - `floors.ts` (Orbit): an exploded four-floor building. A breadth-first route follows the cursor to a room on the top floor.
  - `terrain.ts`: home, quiet sections, and every non-flagship case study, tinted with the project's colour.
- `SceneZone` switches the world as each section crosses the middle of the screen. `SetScene` sets it on case study pages.
- Reduced motion: no ambient animation. The world still answers your own input.
- Low-end devices (touch phones, 4 GB RAM or less, 4 cores or fewer) get fewer particles and blades.

**Cursor** (`components/site/Cursor.tsx`)
- A precise dot plus a trailing ring. The ring grows over links and shows labels from `data-cursor` attributes or from the 3D scene ("Grab", "Throw").
- It is only active on fine pointers, and the trail is instant under reduced motion.

**Design**
- Type: Bricolage Grotesque (condensed widths for display) and Newsreader for reading text, loaded with `next/font`. The render-blocking Google Fonts `@import` is gone.
- Colour: lagoon-night base `#0D1719`, paper text `#ECE8DF`. Each project brings its own accent; there is no global accent.
- Dark only. The theme toggle and the theme flash are gone.
- Sentence case, no fake telemetry, no invented metrics.

**Pages**
- Home: hero, five flagship projects (each a full-screen world), an index of other client work, a Lab list for small builds, About, Contact.
- Case studies: `generateMetadata` per project, a real screenshot, the problem, what you built, the code snippet, and a next link.
- `opengraph-image.tsx` generates the social card.
- `not-found.tsx` rewritten.

**Config**
- `next.config.mjs`: removed the `hostname: '**'` remote image pattern; serves AVIF/WebP.
- `package.json`: removed unused `@react-three/fiber`, `@react-three/drei`, `motion` and `canvas-confetti`; moved `@types/three` to devDependencies.
- The preloader is gone from the home page.

## Please check

1. **Your name order** in `src/data/work.ts` (`site.fullName`). It is set very large in the hero.
2. **Copy** in `src/data/work.ts` (pitches, roles, hints) and in `components/site/Hero.tsx`, `About.tsx` and `Contact.tsx`. I wrote it from your existing project data; correct anything that isn't accurate.
3. **Screenshots.** Several projects point at logo SVGs as screenshots (algo-visualizer uses `orbit.svg`; dev-matrix-notes uses `recova-logo.svg`). The new site only shows real raster screenshots, so add proper PNG/WebP captures for those. A short screen recording of each flagship would be even better.
4. **`githubUrl`** is your profile on every project, so no "Source code" link appears. Put real repo URLs in `portfolioData.ts` where the code is public.
5. `site.repo` in `work.ts` assumes this repo is public at `Abdulganiyu-Abdulazeez/apexdev`.

## Old files you can delete

Nothing imports these any more. They are left in place so you can compare first.

```bash
git rm -r src/components/sections src/components/canvas src/components/layout \
  src/components/ui src/components/theme src/components/brand \
  src/app/preloader src/utils/soundEffects.ts src/types/three-jsx.d.ts
```

After that, `telemetryMetrics` and `capabilities` in `portfolioData.ts`, and the `arcade` colours in `tailwind.config.ts`, can go too.
