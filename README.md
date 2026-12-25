# Our Digital wURLds

Our Digital wURLds is a local-first web and app library. It runs as a standalone HTML application and stores library, list, theme, and OCR settings in browser storage.

## Run locally

```bash
npm install
npm run dev
```

Open <http://127.0.0.1:4173/Our%20Digital%20wURLds%20%E2%80%94%20Your%20Web%20%26%20App%20Library%20(2).html>.

## Test

```bash
npx playwright install chromium
npm test
```

The Playwright suite opens the app in Chromium and verifies loading, list creation, and saved-link persistence.

## Data

The app uses `localStorage` for persistence. Use the in-app backup controls to export or restore your library.
