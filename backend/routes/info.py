from fastapi import APIRouter, HTTPException, Query
from backend.services.video_service import VideoService
from backend.services.api_provider import ProviderError

router = APIRouter()
svc = VideoService()

# Map error types to HTTP status codes
ERROR_STATUS_MAP = {
    "login_required": 400,
    "platform_unsupported": 400,
    "video_unavailable": 404,
    "invalid_url": 400,
    "extraction_failed": 422,
    "auth_required": 401,
    "access_denied": 403,
    "not_found": 404,
    "provider_internal_error": 502,
    "provider_timeout": 504,
    "provider_unavailable": 503,
    "provider_response_invalid": 502,
    "internal_error": 500,
}

@router.get("/info")
def info(url: str = Query(...)):
    try:
        return svc.info(url).model_dump()
    except ProviderError as e:
        status = ERROR_STATUS_MAP.get(e.error_type, 502)
        raise HTTPException(status_code=status, detail=e.message)
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Service error: {str(e)}")
