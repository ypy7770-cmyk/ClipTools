# ClipTools

Free online video tools platform.

**Production site:** https://cliptools.pages.dev/

## Run frontend locally
```bash
python3 -m http.server 8080
```
Then open http://localhost:8080 in your browser.

## Run backend locally
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```
Then the API will be available at http://localhost:8000.

## Tests
```bash
python -m pytest tests/
```
Note: Backend tests require `fastapi`, `pydantic`, and `httpx` to be installed. If these are not available in your environment, only the pure-logic calculator tests can run.

## Change API provider
Set the `CLIP_API_BASE_URL` environment variable or edit `backend/config.py`. The frontend reads the API base from `localStorage` (key: `cliptools-api-base`), defaulting to `https://ytdlp-pro.vercel.app`.
