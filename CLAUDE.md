# CLAUDE.md

Read `.github/copilot-instructions.md` first. Its rules on Git, branches and deploys apply here too:
- `staging` deploys to https://ubcmarscolony-staging.netlify.app/ and `main` deploys to https://ubcmarscolony.com/.
- Neither branch is protected. Never delete `staging`, and never push to `main` unless the user asks.
- Don't commit, push or deploy unless asked. Keep any uncommitted changes the user already has.

## Tooling
- React 18 built with **Vite**. `npm start` runs the dev server, `npm run build` builds into `build/`, `npm test` runs Vitest, `npm run lint` runs Biome, and `npm run check` runs the tests and the build.
- Install with `npm ci`. Keep `package-lock.json` and `yarn.lock` in step when dependencies change.
- `build/` is generated output and tracked in Git. Never edit it by hand.

## Structure
- `content/` is everything the (non-technical) team edits: `text/*.yaml`, `images/` and `pdfs/`. Don't hard-code wording, links, people or media in `src/`; add a field to the YAML file instead.
- `src/content.js` finds the media and project files automatically. The home slideshow, competitions, sponsors and `projects/<name>/gallery` image folders are shown whole, in file name order.
- `content/text/projects/<name>.yaml` becomes the page `/<name>`, drawn by `src/pages/ProjectPage.jsx`.
- `vite-content-plugin.mjs` loads the YAML and fails the build with a readable message on typos or missing files.
- `src/pages/` has one file per page and `src/components/` has the shared pieces, each with its CSS alongside.
- `archive/` holds unused media kept for the future. It isn't part of the site. Move media there rather than deleting it.
- Name media in lowercase-with-dashes and describe what it shows.

## Styling conventions
- Global theme tokens are in `src/App.css` `:root`: `--night` (flat #040507, near pitch black, no gradient), `--ink`, `--muted`, `--line`, `--red-heading`, `--red-bold`, `--project-gold`, `--radius`, `--heading-weight` (600, for all section headings), `--starfield` (low-key CSS radial-gradient dots, not an image), `--display-font`.
- The dark starfield background is for the home page and the individual project pages. Small bands (like the home statistics) use plain colours.
- The `.light-theme` class turns a section light. It is used for pages that are mostly reading (about, projects, papers, sponsors) and the home "Our supporters" band. Use the theme tokens for text colours, and keep text contrast at 4.5:1 or better.
- Images and cards use `border-radius: var(--radius)` (4px). Keep corners subtle. Buttons, tabs and other controls use `var(--radius-control)` (2px), so they're nearly rectangular. Use the `site-button` classes for calls to action rather than underlined text links. Bootstrap's CSS loads after App.css, so overriding Bootstrap components needs a more specific selector.
- Every layout must work at phone width. Figures that only fill space, such as the figures on the Papers page, are hidden on narrow screens.
- The site font is **Barlow** (`--font-sans`): a free DIN-style face close to SpaceX's D-DIN, self-hosted in `src/fonts/barlow/` (SIL OFL). Don't hard-code other font stacks. Nav links and buttons are uppercase with wide letter-spacing, in the SpaceX style. Avoid novelty or cartoon-style fonts, since this is a research team. The one exception is the home hero title "UBC MARS COLONY", which keeps the "video-game" font and its red shadow.
