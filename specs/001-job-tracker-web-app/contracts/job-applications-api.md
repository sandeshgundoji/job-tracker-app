# API Contracts: Job Applications

## Overview

The Job Application Tracker exposes a RESTful API for managing job applications. All endpoints require authentication via Supabase JWT tokens.

**Base URL**: `https://[supabase-project].supabase.co/rest/v1/`
**Authentication**: Bearer token in Authorization header
**Content-Type**: `application/json`

## Endpoints

### GET /applications

Retrieve all job applications for the authenticated user.

**Query Parameters**:
- `status` (optional): Filter by status (Applied, Interviewing, Offer, Rejected, Ghosted)
- `work_type` (optional): Filter by work type (Remote, Hybrid, On-site)
- `location` (optional): Filter by location (partial match)
- `start_date` (optional): Filter applications from this date (ISO 8601)
- `end_date` (optional): Filter applications to this date (ISO 8601)
- `search` (optional): Search in company name or job title (partial match)
- `limit` (optional): Maximum number of results (default 50, max 100)
- `offset` (optional): Pagination offset (default 0)

**Response**: 200 OK
```json
{
  "data": [
    {
      "id": "uuid",
      "company_name": "string",
      "job_title": "string",
      "application_date": "2023-01-01",
      "job_url": "https://example.com/job",
      "salary_range": "string or null",
      "location": "string",
      "work_type": "Remote|Hybrid|On-site",
      "notes": "string or null",
      "status": "Applied|Interviewing|Offer|Rejected|Ghosted",
      "reminder_date": "2023-01-01 or null",
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-01T00:00:00Z"
    }
  ],
  "count": 25
}
```

### POST /applications

Create a new job application.

**Request Body**:
```json
{
  "company_name": "string",
  "job_title": "string",
  "application_date": "2023-01-01",
  "job_url": "https://example.com/job",
  "salary_range": "string or null",
  "location": "string",
  "work_type": "Remote|Hybrid|On-site",
  "notes": "string or null",
  "status": "Applied",
  "reminder_date": "2023-01-01 or null"
}
```

**Response**: 201 Created
```json
{
  "id": "uuid",
  "company_name": "string",
  "job_title": "string",
  "application_date": "2023-01-01",
  "job_url": "https://example.com/job",
  "salary_range": "string or null",
  "location": "string",
  "work_type": "Remote|Hybrid|On-site",
  "notes": "string or null",
  "status": "Applied",
  "reminder_date": "2023-01-01 or null",
  "created_at": "2023-01-01T00:00:00Z",
  "updated_at": "2023-01-01T00:00:00Z"
}
```

### GET /applications/{id}

Retrieve a specific job application.

**Response**: 200 OK (same as single item in GET /applications)

### PATCH /applications/{id}

Update an existing job application.

**Request Body**: Partial object with fields to update (same schema as POST, except id not allowed)

**Response**: 200 OK (updated object)

### DELETE /applications/{id}

Delete a job application.

**Response**: 204 No Content

### GET /dashboard/stats

Retrieve dashboard statistics.

**Response**: 200 OK
```json
{
  "total_applications": 25,
  "response_rate": 0.4,
  "interviews": 5,
  "offers": 2
}
```

### GET /applications/export

Export all applications as CSV.

**Response**: 200 OK with Content-Type: text/csv
```
id,company_name,job_title,application_date,job_url,salary_range,location,work_type,notes,status,reminder_date,created_at,updated_at
uuid,Company Inc,Software Engineer,2023-01-01,https://example.com/job,"$50k-$70k",New York,Remote,"Great opportunity",Applied,2023-01-15,2023-01-01T00:00:00Z,2023-01-01T00:00:00Z
```

## Error Responses

All endpoints may return:
- 400 Bad Request: Invalid request data
- 401 Unauthorized: Missing or invalid authentication
- 404 Not Found: Resource not found
- 422 Unprocessable Entity: Validation errors
- 500 Internal Server Error: Server error

Error format:
```json
{
  "error": {
    "message": "Validation failed",
    "details": ["company_name is required"]
  }
}
```

## Rate Limiting

- 100 requests per minute per user
- 1000 requests per hour per user