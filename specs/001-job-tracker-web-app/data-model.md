# Data Model: Job Application Tracker

## Job Application Entity

**Purpose**: Represents a single job application entry in the system.

**Fields**:
- `id`: UUID (primary key, auto-generated)
- `company_name`: String (required, max 100 chars)
- `job_title`: String (required, max 100 chars)
- `application_date`: Date (required)
- `job_url`: String (required, valid URL format)
- `salary_range`: String (optional, max 50 chars, e.g., "$50k-$70k")
- `location`: String (required, max 100 chars)
- `work_type`: Enum (required) - values: "Remote", "Hybrid", "On-site"
- `notes`: Text (optional, max 1000 chars)
- `status`: Enum (required) - values: "Applied", "Interviewing", "Offer", "Rejected", "Ghosted"
- `reminder_date`: Date (optional)
- `created_at`: Timestamp (auto-generated)
- `updated_at`: Timestamp (auto-generated on update)

**Relationships**:
- None (single entity system)

**Validation Rules**:
- `company_name`: Not empty, trimmed
- `job_title`: Not empty, trimmed
- `application_date`: Not in future
- `job_url`: Valid URL format
- `location`: Not empty, trimmed
- `work_type`: Must be one of enum values
- `status`: Must be one of enum values
- `reminder_date`: If provided, must be in future
- `notes`: Trimmed, max length enforced

**State Transitions** (Status)**:
- Applied → Interviewing | Rejected | Ghosted
- Interviewing → Offer | Rejected | Ghosted
- Offer → (terminal state)
- Rejected → (terminal state)
- Ghosted → (terminal state)

**Business Rules**:
- Status can only move forward in pipeline (no backward transitions)
- Applications can be edited regardless of status
- Deleted applications are permanently removed