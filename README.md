# COMP229 Assignment 2 — React Portfolio

A six-page personal portfolio for Zheng Yueqi, built with React, React Router and Vite.

## Run locally

Use Node.js 20.19+ or 22.12+ (or a newer supported release).

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Open the URL printed by Vite after running the development or preview server. The six pages use hash routes so their links can open directly on a static host. The portfolio avatar, public résumé and project images are in `public/`.

The Contact form demonstrates validation and saves the submitted fields in the current tab's session storage before returning to Home. No backend is required.
