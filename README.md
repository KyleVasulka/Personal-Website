# Kyle Vasulka’s portfolio

Next.js App Router, React, and TypeScript. The artwork, fonts, and manga pages are served locally. The landscape combines Canvas, CSS animations, and pointer events. The optional soundtrack and Harmonic Piano use Web Audio.

## Development

Use Node.js 24 and run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run lint` and `npm run build` to check the project. Use `npm start` to preview the production build.

## Content

- [Homepage](app/page.tsx) contains the introduction and bio. [Site header](components/site-header.tsx) and [footer](components/footer.tsx) contain navigation, email, and social links.
- [Project data](lib/projects.ts) drives the searchable archive and statically generated detail pages. Keep project names stable because they determine the URLs.
- [Featured projects](lib/featured.ts) defines the homepage order and summaries. Save a new illustration as `public/art/projects/<slug>.webp` at 16:10. The first three featured projects have explicit artwork paths. [Cover details](components/cover-details.tsx) adds motion on hover and keyboard focus.
- To add a motion preview, register the slug in the `loops` set in [Project cards](components/project-card.tsx). Place a silent H.264 MP4 and a matching first-frame WebP in [public/motion](public/motion) with the slug as the filename stem. Use a 16:10 aspect ratio for both files. Most previews are 704 × 440. Mobile Mouse uses 880 × 550. [ProjectLoop](components/project-loop.tsx) starts playback when at least a quarter of the cover is visible and pauses offscreen. The compact list always uses illustrations. Reduced-motion visitors see stills.
- [Background motion](components/history-particle-field.tsx) draws the original interactive starfield behind the site. The hero, gallery, and footer share one pause setting for previews and background animation. The manga reader hides the field while a chapter is open.
- [Artwork notes](docs/artwork.md) record the prompts and link to the finished assets. [Landscape](components/landscape.tsx) places the robot button and handles the pause control. [Valley animation](lib/valley-animation.ts) draws the typing and environmental loops at 12 fps using the 1838 × 856 coordinates shared by both panoramas. Visitors who prefer reduced motion see the still artwork.
- Place stories in `public/Manga/<story>/<chapter>/` with numbered page images. An optional `thumbnail.png` and `description.md` live at the story level. Starting development or building production regenerates [the manga manifest](app/manga/manga-library.json) with page dimensions for scroll restoration.
