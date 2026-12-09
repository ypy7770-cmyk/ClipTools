from fastapi import APIRouter, HTTPException, Query
from backend.services.video_service import VideoService

router = APIRouter()
svc = VideoService()

@router.get("/info")
def info(url: str = Query(...)):
    try:
        return svc.info(url).model_dump()
    except Exception as e:
        raise HTTPException(status_code=502, detail=str(e))
