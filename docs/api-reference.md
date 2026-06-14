# Khoj Engine API Reference

## Base URL

```
http://localhost:8000/api
```

## Endpoints

### Health Check

```http
GET /api/health
```

Returns the health status of the service.

**Response**

```json
{
  "status": "healthy",
  "service": "khoj-engine"
}
```

---

### Inspect API Endpoint

```http
POST /api/inspect
```

Send a test request to an API endpoint and capture response data.

**Request Body**

| Field   | Type   | Required | Description                    |
|---------|--------|----------|--------------------------------|
| url     | string | Yes      | The API endpoint URL           |
| method  | string | No       | HTTP method (default: GET)     |
| headers | object | No       | Custom request headers         |
| body    | any    | No       | Request body for POST/PUT      |
| timeout | number | No       | Timeout in seconds (default: 30) |

**Example Request**

```json
{
  "url": "https://api.example.com/users",
  "method": "GET",
  "headers": {
    "Authorization": "Bearer token123"
  }
}
```

**Response**

```json
{
  "status_code": 200,
  "headers": {
    "content-type": "application/json",
    "x-request-id": "abc123"
  },
  "body": "{\"users\": [...]}",
  "latency_ms": 142.5,
  "url": "https://api.example.com/users",
  "method": "GET"
}
```

---

### Infer Schema (Coming Soon)

```http
POST /api/schema/infer
```

Infer the JSON schema from a response body.

---

### Generate Mock (Coming Soon)

```http
POST /api/mock/generate
```

Generate a mock endpoint from captured response data.

---

### Generate Snippet (Coming Soon)

```http
POST /api/snippet/generate
```

Generate SDK code snippets for the request.

**Supported Languages**
- Node.js (JavaScript/TypeScript)
- Python
- cURL
- Go (optional)

## Error Responses

All errors follow this format:

```json
{
  "detail": "Error message describing what went wrong"
}
```

### HTTP Status Codes

| Code | Description |
|------|-------------|
| 200  | Success |
| 400  | Bad Request - Invalid input |
| 422  | Validation Error |
| 500  | Internal Server Error |
| 504  | Gateway Timeout - Target API timed out |
