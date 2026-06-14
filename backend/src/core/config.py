"""
Application configuration management.
"""
import os
from pydantic import BaseModel


class Settings(BaseModel):
    """Application settings."""
    
    app_name: str = "Khoj Engine"
    app_version: str = "0.1.0"
    debug: bool = os.getenv("DEBUG", "false").lower() == "true"
    
    # Database
    database_url: str = os.getenv("DATABASE_URL", "sqlite:///./khoj.db")
    
    # OpenTelemetry
    otel_enabled: bool = os.getenv("OTEL_ENABLED", "false").lower() == "true"
    otel_endpoint: str = os.getenv("OTEL_ENDPOINT", "http://localhost:4317")


settings = Settings()
