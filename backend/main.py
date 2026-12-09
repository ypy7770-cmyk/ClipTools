from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.config import APP_VERSION, CORS_ORIGINS
from backend.routes import info, formats, extract

app = FastAPI(title="ClipTools API", version=APP_VERSION)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(info.router, prefix="/api")
app.include_router(formats.router, prefix="/api")
app.include_router(extract.router, prefix="/api")

@app.get("/api/health")
def health():
    return {"status": "ok", "version": APP_VERSION}

@app.get("/api/version")
def version():
    return {"version": APP_VERSION, "name": "ClipTools"}
