import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from backend.services.video_service import normalize_info, normalize_formats, normalize_extract

def test_normalize_info():
    raw = {"title":"t","thumbnail":"th","uploader":"chan","duration":10}
    r = normalize_info(raw)
    assert r.title == "t" and r.channel == "chan" and r.duration == 10

def test_normalize_formats():
    raw = {"formats":[{"format_id":"1","ext":"mp4","vcodec":"h264","acodec":"aac","filesize":1000}]}
    r = normalize_formats(raw)
    assert len(r.formats) == 1
    assert r.formats[0].type == "combined"

def test_normalize_extract():
    r = normalize_extract({"url":"http://x","filename":"f.mp4"})
    assert r.download_url == "http://x" and r.filename == "f.mp4"

def test_video_size_calc():
    vb, ab, dur = 5000*1000, 128*1000, 60
    bytes_ = (vb+ab)*dur/8
    assert bytes_ > 0

def test_aspect_gcd():
    def gcd(a,b):
        a=abs(a);b=abs(b)
        while b: a,b=b,a%b
        return a or 1
    assert gcd(1920,1080)==120
