import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from unittest.mock import patch, MagicMock
from backend.services.api_provider import ApiProvider
from backend.services.video_service import VideoService

def test_api_provider_mock():
    with patch('backend.services.api_provider.requests.get') as m:
        m.return_value = MagicMock(ok=True, json=lambda: {"title":"hi"}, status_code=200)
        m.return_value.raise_for_status = lambda: None
        p = ApiProvider("http://example.com")
        assert p.info("http://v")["title"] == "hi"

def test_health_endpoint():
    from fastapi.testclient import TestClient
    from backend.main import app
    c = TestClient(app)
    r = c.get("/api/health")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"

def test_version_endpoint():
    from fastapi.testclient import TestClient
    from backend.main import app
    c = TestClient(app)
    r = c.get("/api/version")
    assert r.status_code == 200
