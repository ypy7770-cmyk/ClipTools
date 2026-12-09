import requests
from backend.config import API_BASE_URL, REQUEST_TIMEOUT

class ApiProvider:
    def __init__(self, base_url=None):
        self.base_url = (base_url or API_BASE_URL).rstrip("/")

    def _get(self, path, params=None):
        url = f"{self.base_url}{path}"
        r = requests.get(url, params=params, timeout=REQUEST_TIMEOUT)
        r.raise_for_status()
        try:
            return r.json()
        except Exception:
            return {"_text": r.text}

    def info(self, url):
        return self._get("/api/info", {"url": url})

    def formats(self, url):
        return self._get("/api/formats", {"url": url})

    def extract(self, url):
        return self._get("/api/extract", {"url": url})
