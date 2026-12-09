import os

API_BASE_URL = os.getenv("CLIP_API_BASE_URL", "https://ytdlp-pro.vercel.app")
REQUEST_TIMEOUT = int(os.getenv("CLIP_REQUEST_TIMEOUT", "30"))
RATE_LIMIT_PER_MINUTE = int(os.getenv("CLIP_RATE_LIMIT", "60"))
CORS_ORIGINS = os.getenv("CLIP_CORS_ORIGINS", "*").split(",")
APP_VERSION = "1.0.0"
