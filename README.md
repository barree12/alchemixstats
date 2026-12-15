# Alchemix Stats

A statistics dashboard for the Alchemix protocol, built with React and [Vite](https://vite.dev).

## Requirements

A current Node.js release (20.19 or newer; developed on Node 22) and npm.

## Scripts

Install the dependencies first:

```bash
npm ci
```

### `npm run dev` (or `npm start`)

Starts the development server with hot reload at [http://localhost:3000](http://localhost:3000).

### `npm run build`

Builds the app for production into the `build` folder. The files are minified and their names include content hashes.

### `npm run preview`

Serves the contents of `build` locally, to check a production build before deploying it.

## Deployment

The app uses client-side routing (`/` and `/earn`), so the host has to serve `index.html` for paths it does not find.

## Layout

- `index.html` is the entry page. It loads `src/index.jsx`.
- `src/` holds the app. Files with JSX use the `.jsx` extension.
- `public/` holds files that are served as they are, such as the favicon and fonts.
- `src/old/` holds retired sections that nothing imports. They are not part of the build.
