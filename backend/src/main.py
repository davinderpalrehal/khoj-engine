"""
Khoj Engine - Developer-First API Observability Sandbox
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from api.routes import router as api_router
from schemas.request import InspectRequest, InspectResponse
from services.inspector import inspector_service
from core.config import settings

app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description="A lightweight, developer-first API observability sandbox"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API router
app.include_router(api_router, prefix="/api")


@app.get("/")
def read_root():
    """Root endpoint."""
    return {
        "name": settings.app_name,
        "version": settings.app_version,
        "message": "Welcome to Khoj Engine!"
    }


@app.post("/api/inspect", response_model=InspectResponse)
async def inspect_api(request: InspectRequest):
    """
    Inspect an API endpoint.
    Send a test request and capture response data with metrics.
    """
    result = await inspector_service.send_request(
        url=str(request.url),
        method=request.method,
        headers=request.headers,
        body=request.body,
        timeout=request.timeout
    )
    return result