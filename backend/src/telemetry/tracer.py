"""
OpenTelemetry tracer configuration.
"""
from opentelemetry import trace
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.resources import Resource


def setup_telemetry(service_name: str = "khoj-engine") -> None:
    """
    Initialize OpenTelemetry tracing.
    
    Args:
        service_name: Name of the service for tracing
    """
    resource = Resource.create({"service.name": service_name})
    provider = TracerProvider(resource=resource)
    trace.set_tracer_provider(provider)


def get_tracer(name: str = "khoj-engine"):
    """Get a tracer instance."""
    return trace.get_tracer(name)
