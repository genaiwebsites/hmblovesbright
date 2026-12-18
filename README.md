# HMB loves Bright

A pitch microsite by Bright Advertising for HMB Group, for hmblovesbright.com. One page, one argument: HMB is strong, Bright
makes strong things famous, so give Bright the newspaper, billboard and TV work.

## The story, top to bottom

| Section | File | What it does |
| --- | --- | --- |
| Intro | `Preloader.tsx`, `Hero.tsx`, `Billboard.tsx`, `Crowd.tsx` | HMB lands, Bright rises. The billboard opens with a letter to HMB, then runs the ads. |
| Red dot | `RedMark.tsx`, `lib/shape.ts` | Bright's full stop morphs into the red accent in each HMB logo. |
| The idea | `Manifesto.tsx` | Why advertise to families, not only fabricators. |
| Front page | `FrontPage.tsx` | Four newspaper ads, thrown on a pile. Click the top one for the flat artwork. |
| Road | `Road.tsx` | Kolkata to Burdwan by cab, past four HMB hoardings, from day to night. |
| Film | `Film.tsx`, `FilmScenes.tsx` | A 25-second TV spot as an animated storyboard. |
| Match | `Match.tsx`, `Clients.tsx` | Two biodatas, side by side. |
| Haan | `Haan.tsx` | The question. |

All copy that is likely to change is in `src/content.ts`. HMB's logos are vectors in `src/components/hmb-marks.ts`.
Artwork is in `public/hmb/`: `page-*` are newspaper mock-ups, `ad-*` the flat ads, `board-*` the 16:9 hoarding versions.

## Work on it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm test         # tests the build, so build first
```

Any static host can serve `dist/`. There are no environment variables and no backend.

## Before it goes live

- `src/components/DemoProtection.astro` adds the horizonwebcorp.com watermark, blocks right-click and hides the page when
  printed. Remove `<DemoProtection />` from `src/layouts/Base.astro` when the preview stage is over.
- The page asks search engines not to index it (`robots` in `src/layouts/Base.astro`).

## Credits

Crowd: Open Peeps by Pablo Stanley (CC0), prepared with the tools in `scripts/`. Type: Cabinet Grotesk and Switzer, from Fontshare.
