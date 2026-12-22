# CLAUDE.md

Read `.github/copilot-instructions.md` first. Its rules on Git, branches and deploys apply here too:
- `staging` deploys to https://ubcmarscolony-staging.netlify.app/ and `main` deploys to https://ubcmarscolony.com/.
- Neither branch is protected. Never delete `staging`, and never push to `main` unless the user asks.
- Don't commit, push or deploy unless asked. Keep any uncommitted changes the user already has.

## Tooling (the copilot file is out of date here)
- The app is React 18 built with **Vite**, not Create React App. `npm start` runs `vite`, `npm run build` runs `vite build` into `build/`, `npm test` runs `vitest run`, and `npm run lint` runs Biome.
- Install with `npm ci --legacy-peer-deps`.
- `build/` is generated output and tracked in Git. Edit `src/`, never `build/`.

## Styling conventions
- Global theme tokens are in `src/App.css` `:root`: `--night` (flat #040507, near pitch black, no gradient), `--ink`, `--muted`, `--line`, `--red-heading`, `--red-bold`, `--project-gold`, `--radius`, `--heading-weight` (600, for all section headings), `--starfield` (low-key CSS radial-gradient dots, not an image), `--display-font`.
- The dark starfield background is only for large sections with a lot of text, such as the project details pages. Small bands (like the home statistics) use plain colours.
- The `.light-theme` class turns a section light. It is used on the home "Our supporters" band and on the About, Projects, Papers and Sponsors pages.
- Images and cards use `border-radius: var(--radius)` (4px). Keep corners subtle. Buttons, tabs and other controls use `var(--radius-control)` (2px), so they're nearly rectangular. Use the `site-button` classes for calls to action rather than underlined text links. Bootstrap's CSS loads after App.css, so overriding Bootstrap components needs a more specific selector.
- Every layout must work at phone width. Figures that only fill space, such as the figures on the Papers page, are hidden on narrow screens.
- The site font is **Barlow** (`--font-sans`): a free DIN-style face close to SpaceX's D-DIN, self-hosted in `src/Assets/fonts/barlow/` (SIL OFL). Don't hard-code other font stacks. Nav links and buttons are uppercase with wide letter-spacing, in the SpaceX style. Avoid novelty or cartoon-style fonts, since this is a research team. The one exception is the home hero title "UBC MARS COLONY", which keeps the "video-game" font and its red shadow.
