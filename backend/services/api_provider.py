import requests
import logging
from backend.config import API_BASE_URL, REQUEST_TIMEOUT

logger = logging.getLogger(__name__)

class ProviderError(Exception):
    """Base exception for provider errors with structured details."""
    def __init__(self, message: str, error_type: str, status_code: int = None, original_error: str = None):
        super().__init__(message)
        self.error_type = error_type
        self.status_code = status_code
        self.original_error = original_error


class ApiProvider:
    def __init__(self, base_url=None):
        self.base_url = (base_url or API_BASE_URL).rstrip("/")

    def _get(self, path, params=None):
        url = f"{self.base_url}{path}"
        try:
            r = requests.get(url, params=params, timeout=REQUEST_TIMEOUT)
            
            # Handle HTTP errors with detailed extraction
            if not r.ok:
                error_detail = self._extract_error_detail(r)
                logger.warning(
                    "Provider error: path=%s status=%d error_type=%s detail=%s",
                    path, r.status_code, error_detail["error_type"], error_detail["message"]
                )
                raise ProviderError(
                    message=error_detail["message"],
                    error_type=error_detail["error_type"],
                    status_code=r.status_code,
                    original_error=error_detail["original_error"]
                )
            
            try:
                return r.json()
            except Exception as e:
                logger.error("Failed to parse JSON response from provider: %s", e)
                raise ProviderError(
                    message="Invalid response from provider",
                    error_type="provider_response_invalid",
                    original_error=str(e)
                )
                
        except requests.exceptions.Timeout:
            logger.error("Provider request timeout: %s", path)
            raise ProviderError(
                message="Provider request timed out",
                error_type="provider_timeout",
                status_code=504
            )
        except requests.exceptions.ConnectionError as e:
            logger.error("Provider connection error: %s", e)
            raise ProviderError(
                message="Could not connect to provider",
                error_type="provider_unavailable",
                status_code=503,
                original_error=str(e)
            )
        except ProviderError:
            raise
        except Exception as e:
            logger.exception("Unexpected error calling provider: %s", e)
            raise ProviderError(
                message="Internal error calling provider",
                error_type="internal_error",
                original_error=str(e)
            )

    def _extract_error_detail(self, response: requests.Response) -> dict:
        """Extract structured error details from provider response."""
        error_type = "provider_error"
        message = "Provider returned an error"
        original_error = None
        
        try:
            # Try to parse JSON error response
            error_data = response.json()
            if isinstance(error_data, dict):
                # Common error response patterns
                original_error = str(error_data)
                # Extract message from various possible fields
                msg = (
                    error_data.get("error") 
                    or error_data.get("message") 
                    or error_data.get("detail")
                    or error_data.get("msg")
                    or str(error_data)
                )
                message = str(msg)
                
                # Classify error type based on status code and message content
                if response.status_code == 400:
                    error_type = self._classify_400_error(message)
                elif response.status_code == 401:
                    error_type = "auth_required"
                    message = "Authentication required to access this video"
                elif response.status_code == 403:
                    error_type = "access_denied"
                    message = "Access denied to this video"
                elif response.status_code == 404:
                    error_type = "not_found"
                    message = "Video not found or unavailable"
                elif response.status_code >= 500:
                    error_type = "provider_internal_error"
                    message = "Provider internal error"
                    
        except Exception:
            # Fallback: use response text
            original_error = response.text
            message = f"Provider error (HTTP {response.status_code})"
            if response.status_code == 400:
                error_type = self._classify_400_error(response.text)
            elif response.status_code >= 500:
                error_type = "provider_internal_error"
        
        return {
            "error_type": error_type,
            "message": message,
            "original_error": original_error
        }

    def _classify_400_error(self, error_text: str) -> str:
        """Classify 400 errors based on error message content."""
        text = error_text.lower()
        if any(keyword in text for keyword in ["login", "sign in", "cookie", "authentication", "credentials"]):
            return "login_required"
        elif any(keyword in text for keyword in ["unsupported", "not supported", "unknown url", "no video", "extractor"]):
            return "platform_unsupported"
        elif any(keyword in text for keyword in ["private", "deleted", "removed", "unavailable", "age restrict"]):
            return "video_unavailable"
        elif any(keyword in text for keyword in ["invalid url", "malformed", "bad request"]):
            return "invalid_url"
        else:
            return "extraction_failed"

    def info(self, url):
        return self._get("/api/info", {"url": url})

    def formats(self, url):
        return self._get("/api/formats", {"url": url})

    def extract(self, url):
        return self._get("/api/extract", {"url": url})
