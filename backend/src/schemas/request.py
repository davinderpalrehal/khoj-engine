"""
Request and response schemas for the API.
"""
from typing import Any, Optional
from pydantic import BaseModel, HttpUrl


class InspectRequest(BaseModel):
    """Request model for API inspection."""
    
    url: HttpUrl
    method: str = "GET"
    headers: Optional[dict[str, str]] = None
    body: Optional[Any] = None
    timeout: float = 30.0


class InspectResponse(BaseModel):
    """Response model for API inspection results."""
    
    status_code: int
    headers: dict[str, str]
    body: str
    latency_ms: float
    url: str
    method: str
