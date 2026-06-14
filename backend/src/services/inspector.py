"""
API Inspector Service.
Handles sending test requests and capturing response data.
"""
import time
from typing import Any, Optional
import httpx


class APIInspectorService:
    """Service for inspecting API endpoints."""
    
    async def send_request(
        self,
        url: str,
        method: str = "GET",
        headers: Optional[dict] = None,
        body: Optional[Any] = None,
        timeout: float = 30.0
    ) -> dict:
        """
        Send a test request to an API endpoint and capture metrics.
        
        Args:
            url: The API endpoint URL
            method: HTTP method (GET, POST, PUT, DELETE, etc.)
            headers: Optional request headers
            body: Optional request body
            timeout: Request timeout in seconds
            
        Returns:
            Dictionary containing response data and metrics
        """
        start_time = time.perf_counter()
        
        async with httpx.AsyncClient() as client:
            response = await client.request(
                method=method,
                url=url,
                headers=headers,
                json=body if body else None,
                timeout=timeout
            )
        
        latency_ms = (time.perf_counter() - start_time) * 1000
        
        return {
            "status_code": response.status_code,
            "headers": dict(response.headers),
            "body": response.text,
            "latency_ms": round(latency_ms, 2),
            "url": str(response.url),
            "method": method
        }


inspector_service = APIInspectorService()
