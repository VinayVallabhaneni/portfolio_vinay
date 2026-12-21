# Vinay Vallabhaneni — Portfolio

React + Vite + Tailwind CSS v4 portfolio. Dark/light mode, typewriter hero, scroll reveals, responsive.

## Run locally
```bash
npm install
npm run dev
```

## Customize
All text lives in `src/data/content.js`. Update your LinkedIn and GitHub links there first.
Your resume PDF is in `public/` (the "Download CV" button uses it).

## Certificates
Edit the `certificates` list in `src/data/content.js`. Set `url` for each card (SQL Basic and Intermediate have none yet). Cards without a url are shown but not clickable.

## Push to Git
```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo>.git
git push -u origin main
```

## Free deploy (pick one)

### Option A — GitHub Pages (included workflow)
1. On GitHub: repo → **Settings → Pages → Source: GitHub Actions**.
2. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes.
3. Your site: `https://<your-username>.github.io/<repo>/`
   (name the repo `<your-username>.github.io` to get the root URL).

### Option B — Vercel or Netlify
Import the GitHub repo. Build command `npm run build`, output directory `dist`. Free tier, auto-deploys on push.
