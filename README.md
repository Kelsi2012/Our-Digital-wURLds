# Our Digital wURLds

Our Digital wURLds is a local-first web and app library. It uses Vite for development and production builds, and stores library, list, theme, and OCR settings in browser storage.

## Run locally

```bash
npm install
npm run dev
```

Open <http://127.0.0.1:4173/Our-Digital-wURLds/>.

## Production build

```bash
npm run build
npm run preview
```

The production-ready files are written to `dist/`.

## GitHub Pages

The `Deploy to GitHub Pages` workflow publishes the app to <https://kelsi2012.github.io/Our-Digital-wURLds/> after changes are pushed to `main`. It can also be started manually from the repository's **Actions** tab.

## Test

```bash
npx playwright install chromium
npm test
```

The Playwright suite opens the app in Chromium and verifies loading, list creation, and saved-link persistence.

## Data

The app uses `localStorage` for persistence. Your saved links stay in the current browser on your device; they are not uploaded or synced. Use the in-app backup controls to export or restore your library.
