# Khoj Engine Architecture

## Overview

Khoj Engine follows a clean, modular architecture with clear separation between the frontend, backend, and infrastructure layers.

```
┌─────────────────────────────────────────────────────────────┐
│                      Frontend (React)                        │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────────────┐ │
│  │ Pages   │  │Components│ │ Hooks   │  │ Utils           │ │
│  └────┬────┘  └────┬────┘  └────┬────┘  └────────┬────────┘ │
└───────┼────────────┼───────────┼─────────────────┼──────────┘
        │            │           │                 │
        └────────────┴───────────┴─────────────────┘
                           │
                    ┌──────▼──────┐
                    │   HTTP/API  │
                    └──────┬──────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                     Backend (FastAPI)                        │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────────────┐ │
│  │   API   │  │  Core   │  │Services │  │   Telemetry     │ │
│  │ Routes  │  │ Config  │  │ Logic   │  │  (OpenTelemetry)│ │
│  └────┬────┘  └────┬────┘  └────┬────┘  └────────┬────────┘ │
│       │            │           │                 │          │
│       └────────────┴───────────┴─────────────────┘          │
│                           │                                  │
│                    ┌──────▼──────┐                          │
│                    │   SQLite    │                          │
│                    └─────────────┘                          │
└─────────────────────────────────────────────────────────────┘
```

## Backend Modules

### `/api`
HTTP route definitions, request handlers, and API endpoints.

### `/core`
Application configuration, database connections, and shared utilities.

### `/services`
Business logic implementations:
- **Inspector Service**: Send test requests, capture metrics
- **Schema Service**: Infer response schemas, generate OpenAPI
- **Mock Service**: Generate mock endpoints
- **Snippet Service**: Generate SDK code snippets

### `/schemas`
Pydantic models for request/response validation.

### `/telemetry`
OpenTelemetry integration for tracing and observability.

## Frontend Modules

### `/pages`
Top-level page components with routing.

### `/components`
Reusable UI components.

### `/hooks`
Custom React hooks for data fetching and state management.

### `/utils`
Helper functions and utilities.

### `/styles`
Global CSS and Tailwind configuration.

## Data Flow

1. User enters API endpoint in the frontend
2. Frontend sends request to backend `/api/inspect`
3. Backend Inspector Service sends request to target API
4. Response data is captured along with metrics
5. Schema inference runs on response body
6. Results are returned to frontend for display

## Key Design Decisions

- **SQLite**: Lightweight, file-based database for simplicity
- **OpenTelemetry**: Standard observability framework
- **Vite + React**: Fast development experience
- **Tailwind CSS**: Utility-first styling
- **Docker**: Consistent deployment environment
