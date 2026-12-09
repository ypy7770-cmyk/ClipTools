# Deployment

## Current production deployment

- **Frontend:** Cloudflare Pages — https://cliptools.pages.dev/
- **Type:** Static files only (HTML/CSS/JS). No backend is deployed.
- **Backend (FastAPI):** Not deployed. The code exists in `backend/` but is not running on any server.
- **API provider:** The frontend currently calls `https://ytdlp-pro.vercel.app` (external, third-party).

## How to deploy frontend
1. Push changes to the `main` branch on GitHub.
2. Cloudflare Pages automatically rebuilds and deploys (if connected to Git).
3. Alternatively, upload the static files manually via the Cloudflare dashboard.

## How to deploy backend on Render Free (recommended)

### Prerequisites
- GitHub account (already connected)
- Render account (free tier)

### Option A: Using render.yaml (Infrastructure as Code)
1. Go to https://dashboard.render.com and sign in with GitHub.
2. Click **"New +"** → **"Blueprint"** → Connect your GitHub repository `ypy7770-cmyk/ClipTools`.
3. Render will detect `render.yaml` and show the service `cliptools-api`.
4. Click **"Apply"** to create the service.
5. Wait for build & deploy (first deploy may take 5-10 minutes).

### Option B: Manual service creation
1. Go to https://dashboard.render.com → **"New +"** → **"Web Service"**
2. Connect GitHub → select `ypy7770-cmyk/ClipTools`
3. Configure:
   - **Name:** `cliptools-api`
   - **Region:** Frankfurt (EU) or closest to you
   - **Branch:** `main`
   - **Runtime:** Python 3
   - **Build Command:** `pip install -r backend/requirements.txt`
   - **Start Command:** `cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT`
4. Add Environment Variables:
   - `CLIP_API_BASE_URL` = `https://ytdlp-pro.vercel.app`
   - `CLIP_CORS_ORIGINS` = `https://cliptools.pages.dev,http://localhost:8080`
   - `CLIP_REQUEST_TIMEOUT` = `30`
   - `CLIP_RATE_LIMIT` = `60`
   - `PYTHON_VERSION` = `3.11.0`
5. Click **"Create Web Service"**

### After backend is live
1. Note the Render URL (e.g., `https://cliptools-api.onrender.com`)
2. Update frontend API base:
   - Option 1: Set `localStorage.setItem('cliptools-api-base', 'https://YOUR_RENDER_URL')` in browser console
   - Option 2: Edit `js/api-client.js` default and redeploy frontend
3. Test: `https://YOUR_RENDER_URL/api/health` should return `{"status":"ok","version":"1.0.0"}`

## Render Free Tier Limits
- **750 hours/month** (enough for 24/7 if only one service)
- **Spins down** after 15 minutes of inactivity (first request ~30s cold start)
- **512 MB RAM**, shared CPU
- **Custom domains** supported on free tier
- **Auto-deploy** on git push

## Notes
- The `robots.txt` and `sitemap.xml` reference the production domain `cliptools.pages.dev`.
- No `wrangler.toml` or `_redirects` file exists in the repository yet.
- GitHub Pages is not configured for this repository.
- Backend files: `backend/`, `render.yaml`, `render-start.sh`
