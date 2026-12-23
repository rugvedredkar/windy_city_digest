# Windy City Digest — website skeleton

A bare React + Vite skeleton with dummy content: Home, Articles, Events, Subscribe
pages, a header/nav, and placeholder buttons (Log in, Subscribe, Redeem discount,
Choose plan) that just show an alert — no backend wired up yet.

## 1. Run it locally in VS Code

1. Unzip this project and open the folder in VS Code.
2. Open a terminal in VS Code (`` Ctrl+` ``) and install dependencies:
   ```
   npm install
   ```
3. Start the dev server:
   ```
   npm run dev
   ```
4. Open the URL it prints (usually `http://localhost:5173`). Edit any file in
   `src/` and the page hot-reloads.

Project layout:
```
src/
  components/   Header, Hero, ArticleList, EventsSection, SubscribeCTA, Footer
  pages/        ArticlesPage, EventsPage, SubscribePage
  data/         dummyData.js — all the placeholder articles/events live here
  App.jsx       routes
  main.jsx      entry point
```

## 2. Push to GitHub (recommended before Vercel)

```
git init
git add .
git commit -m "Windy City Digest skeleton"
```
Create a new repo on GitHub and push to it, or skip this and deploy straight
from your machine with the Vercel CLI (next step).

## 3. Deploy to Vercel

**Option A — CLI (fastest for a first deploy):**
```
npm install -g vercel
vercel
```
Follow the prompts (link or create a project); accept the defaults — Vercel
auto-detects Vite. Running `vercel` again later redeploys; `vercel --prod`
pushes to your production URL.

**Option B — Vercel dashboard:**
Push the repo to GitHub, then on vercel.com choose "Add New Project," import
the repo, and accept the detected Vite settings. Every push to `main`
auto-deploys.

## Where AEP / MarTech comes in later

Nothing here talks to Adobe Experience Platform yet — that's intentionally
left for your training. A few concrete places it will plug in once you get
there, so the skeleton is ready to extend rather than rebuilt:

- **Web SDK / data collection**: add the AEP Web SDK tag (via Adobe Launch/Data
  Collection) in `index.html` or as a small `useEffect` in `App.jsx`, so page
  views and button clicks (the `onClick` placeholders in `Header.jsx`,
  `ArticleList.jsx`, `EventsSection.jsx`, `SubscribePage.jsx`) send real
  experience events instead of `alert()`.
- **Identity resolution**: the subscriber ID concept from your capstone docs
  (one account across web/app) maps to AEP's Identity Service — this is where
  a real login would set the ECID/known identifier.
- **Personalization**: the neighborhood tags already in `dummyData.js` are a
  natural segmentation/audience input for Adobe Target or AJO later.
- **Entitlement/paywall logic**: the `premium` flag on articles is a stand-in
  for the real billing/entitlement check your capstone's "paid-but-locked-out"
  use case describes — that's where a real subscription system would sit
  behind this UI.

None of that needs to be built now — the comments above just mark where it
will attach.
