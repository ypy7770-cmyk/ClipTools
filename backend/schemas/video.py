from pydantic import BaseModel, HttpUrl
from typing import Optional, List, Any

class VideoInfo(BaseModel):
    title: Optional[str] = None
    thumbnail: Optional[str] = None
    channel: Optional[str] = None
    duration: Optional[float] = None
    url: Optional[str] = None
    raw: Optional[Any] = None

class FormatItem(BaseModel):
    format_id: Optional[str] = None
    ext: Optional[str] = None
    quality: Optional[str] = None
    filesize: Optional[int] = None
    url: Optional[str] = None
    vcodec: Optional[str] = None
    acodec: Optional[str] = None
    protocol: Optional[str] = None
    type: Optional[str] = None  # video/audio/combined

class FormatsResponse(BaseModel):
    formats: List[FormatItem] = []
    raw: Optional[Any] = None

class ExtractResponse(BaseModel):
    download_url: Optional[str] = None
    filename: Optional[str] = None
    raw: Optional[Any] = None

class UrlRequest(BaseModel):
    url: str
