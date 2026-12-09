from fastapi import APIRouter, HTTPException, Query
from backend.services.video_service import VideoService

router = APIRouter()
svc = VideoService()

@router.get("/extract")
def extract(url: str = Query(...)):
    try:
        return svc.extract(url).model_dump()
    except Exception as e:
        raise HTTPException(status_code=502, detail=str(e))
