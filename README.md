# Rishabh Dubey, portfolio (version 2)

React + TypeScript + Vite. No other runtime dependencies.

    npm install
    npm run dev       # work on it locally
    npm run build     # production files in dist/

## Editing

- **All text and links:** `src/content.ts`. Put your address in `email`; the contact card and both buttons pick it up.
- **Project screenshots:** put a picture in `public/` and set `image: './my-shot.png'` on the project. Without one, a drawn laptop shows the project title.
- **GAUVANTA link:** add `live` or `code` to that project.
- **Portrait:** `src/portrait-map.webp` is a 720 × 450 brightness map of your photo; bright areas become dots.
- **Colours, sizes, spacing:** `src/styles.css`.

## Structure

- `src/components/` one file per section, shared pieces in `ui.tsx`
- `src/lib/opening.ts` the opening animation (any click, key or scroll skips it)
- `src/lib/particles.ts` the dot portrait
- `src/lib/breakout.ts` the brick game

Hosting: upload `dist/` to Vercel, Netlify or GitHub Pages.
