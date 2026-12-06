# Copilot instructions

## Project overview

- This repository is a Create React App single-page React site; it currently has no server-side API or database.
- Main routes are in `src/App.js`; page components are under `src/components/`.
- The app uses Netlify SPA routing via `public/_redirects`.
- Application submissions are intended to use a Google Form link supplied by the site owner. Do not build form storage or a backend unless asked.

## Local development

- Install dependencies with `npm ci --legacy-peer-deps`. `react-gradient-progress` declares a React 16 peer dependency while this app uses React 18.
- Start the dev server with `npm start`; create a production build with `npm run build`.
- Before starting another dev server, check whether a matching server is already responding and reuse it for browser checks. Reuse an existing project terminal/session when it is exposed to the available tools; otherwise, do not assume an unexposed VS Code terminal can be controlled.
- `package-lock.json` and `yarn.lock` are both present. Prefer npm for the documented workflow, and keep both lockfiles consistent when changing dependencies.
- `build/` is generated output and is tracked in Git. Make source changes rather than editing generated files directly.
- The app uses `react-scripts` 5.0.1 and Swiper 8.x. The active carousel imports its modules using the Swiper 8 API; upgrade Swiper only when updating and testing those imports too.

## Change and Git workflow

- Check `git status` before editing. Preserve existing user changes; do not reset, discard, or overwrite them.
- Keep changes focused, and run the relevant test or `npm run build` before reporting completion.
- Use a feature branch for requested GitHub work. Do not commit, push, open a pull request, or deploy unless the user asks; never push directly to the production/default branch.
- Use Netlify branch/deploy previews for review when available. Confirm the existing Netlify dashboard settings before changing deployment configuration; there is no `netlify.toml` in the repository.
- Never add credentials, tokens, or other secrets to source files or commits.

# MAKE SURE TO MAKE NO MISTAKES
## Notes from Alan:
* the branch "staging" corresponds to the staging website https://ubcmarscolony-staging.netlify.app/
* and the main branch is https://ubcmarscolony.com/
* note that there are no protections on these branches, so do not delete the staging branch and be careful about pushing to main