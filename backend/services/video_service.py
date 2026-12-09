from backend.services.api_provider import ApiProvider
from backend.schemas.video import VideoInfo, FormatItem, FormatsResponse, ExtractResponse

def normalize_info(raw):
    # Best-effort normalization across possible provider shapes
    title = raw.get("title") or raw.get("name") or raw.get("video_title")
    thumbnail = raw.get("thumbnail") or raw.get("thumb") or raw.get("image")
    channel = raw.get("channel") or raw.get("uploader") or raw.get("author") or raw.get("channel_name")
    duration = raw.get("duration") or raw.get("length") or raw.get("duration_seconds")
    return VideoInfo(title=title, thumbnail=thumbnail, channel=channel, duration=duration, raw=raw)

def normalize_formats(raw):
    items = []
    # provider may return list under various keys
    candidates = []
    if isinstance(raw, list):
        candidates = raw
    elif isinstance(raw, dict):
        for key in ("formats", "data", "items", "results"):
            if isinstance(raw.get(key), list):
                candidates = raw.get(key)
                break
    for f in candidates:
        if not isinstance(f, dict):
            continue
        ext = f.get("ext") or f.get("extension") or f.get("format")
        vcodec = f.get("vcodec") or f.get("video_codec")
        acodec = f.get("acodec") or f.get("audio_codec")
        if vcodec and vcodec != "none" and acodec and acodec != "none":
            typ = "combined"
        elif vcodec and vcodec != "none":
            typ = "video"
        elif acodec and acodec != "none":
            typ = "audio"
        else:
            typ = f.get("type") or "unknown"
        items.append(FormatItem(
            format_id=f.get("format_id") or f.get("id") or f.get("format"),
            ext=ext,
            quality=f.get("quality") or f.get("resolution") or f.get("label"),
            filesize=f.get("filesize") or f.get("size") or f.get("file_size"),
            url=f.get("url") or f.get("download_url"),
            vcodec=vcodec,
            acodec=acodec,
            protocol=f.get("protocol"),
            type=typ,
        ))
    return FormatsResponse(formats=items, raw=raw)

def normalize_extract(raw):
    url = None
    filename = None
    if isinstance(raw, dict):
        url = raw.get("url") or raw.get("download_url") or raw.get("link")
        filename = raw.get("filename") or raw.get("title")
    return ExtractResponse(download_url=url, filename=filename, raw=raw)

class VideoService:
    def __init__(self, provider=None):
        self.provider = provider or ApiProvider()

    def info(self, url):
        return normalize_info(self.provider.info(url))

    def formats(self, url):
        return normalize_formats(self.provider.formats(url))

    def extract(self, url):
        return normalize_extract(self.provider.extract(url))
