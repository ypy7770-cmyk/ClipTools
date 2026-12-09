# ClipTools

Free online video tools platform.

## Run frontend
python3 -m http.server 8080

## Run backend
cd backend && uvicorn main:app --reload

## Tests
python -m pytest tests/

## Change API provider
Set CLIP_API_BASE_URL env or edit backend/config.py.
