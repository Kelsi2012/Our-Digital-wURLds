# Our Digital wURLds

Our Digital wURLds is a local-first web and app library. It uses Vite for development and production builds, and stores library, list, theme, and OCR settings in browser storage.

## Run locally

```bash
npm install
npm run dev
```

Open <http://127.0.0.1:4173/>.

## Production build

```bash
npm run build
npm run preview
```

The production-ready files are written to `dist/`.

## Test

```bash
npx playwright install chromium
npm test
```

The Playwright suite opens the app in Chromium and verifies loading, list creation, and saved-link persistence.

## Data

The app uses `localStorage` for persistence. Use the in-app backup controls to export or restore your library.
