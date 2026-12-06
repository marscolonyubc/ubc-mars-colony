# UBC Mars Colony website

## Run locally

Use Node.js 22.12 or newer. From the project folder:

```sh
npm ci --legacy-peer-deps
npm start
```

The development server opens the site in your browser and refreshes it when you
save changes.

## Check and build

```sh
npm test
npm run lint
npm run build
```

To preview the production build locally, run `npm run preview`.

The production build is written to `build/`, matching the existing Netlify
publish directory. Netlify's SPA redirect remains in `public/_redirects`.