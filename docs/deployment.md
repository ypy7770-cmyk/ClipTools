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

## How to deploy backend (when needed)
1. Choose a free Python hosting service (e.g., Render Free tier, Railway, Koyeb).
2. Deploy the `backend/` directory with `uvicorn main:app`.
3. Set environment variables: `CLIP_API_BASE_URL`, `CLIP_CORS_ORIGINS`.
4. Update the frontend API base to point to the new backend URL.

## Notes
- The `robots.txt` and `sitemap.xml` reference the production domain `cliptools.pages.dev`.
- No `wrangler.toml` or `_redirects` file exists in the repository yet.
- GitHub Pages is not configured for this repository.
