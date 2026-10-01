# NHS ProcureSmart (demo)

Evidence-led procurement prototype for NHS primary care. Demonstration data only.

## Run locally

```bash
npm install
npm run dev
```

The AI assistant uses DeepSeek. Open **AI settings** (status pill next to the
assistant title) and paste a DeepSeek API key; it is stored only in that browser.
For local development you can instead put `VITE_DEEPSEEK_API_KEY` in
`.env.local` (git-ignored, ignored by production builds).

## Publish to GitHub Pages

1. `npm run build` — writes the site to `docs/`.
2. Commit, including `docs/`, and push.
3. In the repository settings, Pages → Deploy from a branch → `main` / `/docs`.

Routes use the URL hash (`#/compare`), so deep links and refreshes work from
the `/procuresmart/` sub-path.
