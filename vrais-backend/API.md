# VRAIS Backend API Documentation

> Version 1.0 | Base URL: `http://localhost:8080/api/v1`

---

## 🔐 Authentication

All protected endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer <jwt_token>
```

### Public Endpoints

#### `POST /auth/login`

Authenticate user and receive JWT token.

**Request Body:**

```json
{
  "email": "artist@example.com",
  "password": "securepassword"
}
```

**Response (200):**

```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "artist@example.com",
    "username": "artist123",
    "role": "artist"
  }
}
```

**Error Responses:**

- `400`: Invalid request body
- `401`: Invalid credentials

---

#### `POST /auth/register`

Create new user account.

**Request Body:**

```json
{
  "email": "newartist@example.com",
  "password": "securepassword",
  "username": "newartist",
  "full_name": "New Artist"
}
```

**Response (201):**

```json
{
  "message": "User registered successfully",
  "user": {
    "id": "uuid",
    "email": "newartist@example.com",
    "username": "newartist"
  }
}
```

**Error Responses:**

- `400`: Missing required fields
- `409`: User already exists

---

#### `POST /auth/refresh`

Refresh an expired access token using a valid refresh token.

**Request Body:**

```json
{
  "refresh_token": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Response (200):**

```json
{
  "access_token": "new_token...",
  "user": { ... }
}
```

---

#### `POST /auth/logout` (Protected)

Invalidate current session (client should discard token).

**Response (200):**

```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

#### `POST /auth/change-password` (Protected)

Change password for authenticated user.

**Request Body:**

```json
{
  "current_password": "oldpassword",
  "new_password": "newpassword123"
}
```

**Response (200):**

```json
{
  "success": true,
  "message": "Password changed successfully"
}
```

**Error Responses:**

- `400`: Current password incorrect
- `400`: New password too weak (< 6 chars)

---

## 🛡️ Verification Endpoints (Protected)

### Method A: WIP Hashing

#### `POST /verify/wip`

Verify artwork using 3-stage Work-in-Progress hashing.

**Headers:**

```
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Form Fields:**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| sketch | file | ✅ | Initial sketch/lineart |
| flat_color | file | ✅ | Flat color stage |
| final | file | ✅ | Final artwork |
| title | string | ❌ | Artwork title (default: "Untitled Artwork") |

**Response (200):**

```json
{
  "success": true,
  "data": {
    "certificate_id": "uuid",
    "authenticity_score": 92,
    "verification_method": "wip_hashing",
    "badge_type": "silver",
    "status": "verified",
    "certificate_url": "https://vrais.app/verify/abc123",
    "details": {
      "stages_verified": 3,
      "hashes": [
        { "stage": "sketch", "hash": "sha256...", "filename": "sketch.png" },
        { "stage": "flat_color", "hash": "sha256...", "filename": "flat.png" },
        { "stage": "final", "hash": "sha256...", "filename": "final.png" }
      ]
    }
  }
}
```

---

### Method B: Layer Parsing

#### `POST /verify/layer`

Verify artwork by analyzing PSD/Procreate file structure.

**Form Fields:**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| file | file | ✅ | .psd, .procreate, or .clip file |
| title | string | ❌ | Artwork title |

**Supported Formats:**

- Adobe Photoshop (.psd)
- Procreate (.procreate)
- Clip Studio Paint (.clip)

**Response (200):**

```json
{
  "success": true,
  "data": {
    "certificate_id": "uuid",
    "authenticity_score": 85,
    "verification_method": "layer_parsing",
    "badge_type": "bronze",
    "status": "verified",
    "certificate_url": "https://vrais.app/verify/xyz789",
    "details": {
      "width": 4000,
      "height": 3000,
      "layer_count": 15,
      "has_adjustment_layers": true,
      "has_masks": true,
      "suspicious_patterns": []
    }
  }
}
```

**AI Detection Patterns:**
The system checks for:

- Single-layer files (common in AI output)
- Generic layer names ("Layer 1", "Generated_01")
- Missing adjustment layers or masks
- Unrealistic file size vs resolution ratio

---

### Method C: C2PA Standard

#### `POST /verify/c2pa`

Verify artwork using Content Credentials (C2PA) standard.

**Form Fields:**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| file | file | ✅ | File with C2PA metadata |
| title | string | ❌ | Artwork title |

**Response (200):**

```json
{
  "success": true,
  "data": {
    "certificate_id": "uuid",
    "authenticity_score": 95,
    "verification_method": "c2pa",
    "badge_type": "gold",
    "status": "verified",
    "certificate_url": "https://vrais.app/verify/premium",
    "details": {
      "has_manifest": true,
      "software": "Adobe Photoshop 2024",
      "creator": "Verified Artist",
      "ai_tools_detected": false,
      "signature_valid": true
    }
  }
}
```

---

## 📜 Certificate Endpoints (Protected)

#### `GET /certificates`

Get all certificates for authenticated user.

**Response (200):**

```json
{
  "certificates": [
    {
      "id": "uuid",
      "artwork_title": "My Artwork",
      "verification_method": "layer",
      "authenticity_score": 85,
      "badge_type": "bronze",
      "certificate_url": "https://vrais.app/verify/abc123",
      "created_at": "2024-01-01T10:00:00Z"
    }
  ]
}
```

#### `GET /certificates/:id`

Get specific certificate details.

---

#### `PUT /certificates/:id`

Update certificate details (title, description, visibility).

**Request Body:**

```json
{
  "artwork_title": "New Title",
  "artwork_description": "Updated description",
  "is_public": true
}
```

**Response (200):**

```json
{
  "success": true,
  "message": "Certificate updated successfully"
}
```

---

#### `DELETE /certificates/:id`

Soft delete a certificate.

**Response (200):**

```json
{
  "success": true,
  "message": "Certificate deleted successfully"
}
```

---

#### `PUT /certificates/:id/visibility`

Toggle certificate public/private visibility.

**Response (200):**

```json
{
  "success": true,
  "is_public": false,
  "message": "Certificate visibility updated"
}
```

---

## 📊 Dashboard Endpoints (Protected)

#### `GET /dashboard/stats`

Get dashboard statistics for authenticated user.

**Response (200):**

```json
{
  "success": true,
  "data": {
    "total_certificates": 15,
    "verified_works": 12,
    "pending_works": 3,
    "average_score": 87.5,
    "badge_distribution": {
      "gold": 2,
      "silver": 5,
      "bronze": 5
    },
    "methods_used": {
      "layer": 8,
      "wip": 4,
      "c2pa": 3
    },
    "total_views": 1250,
    "reputation_score": 92
  }
}
```

---

#### `GET /dashboard/activity`

Get recent verification activity.

**Query Parameters:**
| Param | Type | Default | Description |
|-------|------|---------|-------------|
| limit | int | 10 | Max items (1-50) |

**Response (200):**

```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "title": "My Artwork",
      "method": "layer",
      "score": 85,
      "badge": "bronze",
      "status": "verified",
      "created_at": "2024-01-15T10:30:00Z",
      "thumbnail": "https://..."
    }
  ]
}
```

---

## 👤 Profile Endpoints (Protected)

#### `GET /profile`

Get current user profile.

**Response (200):**

```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "artist@example.com",
    "username": "artist123",
    "full_name": "Artist Name",
    "profile_picture": "https://...",
    "bio": "Digital artist from Indonesia",
    "website": "https://portfolio.com",
    "is_verified": true,
    "role": "artist",
    "certificate_count": 15,
    "created_at": "2024-01-01T00:00:00Z"
  }
}
```

---

#### `PUT /profile`

Update current user profile.

**Request Body:**

```json
{
  "full_name": "New Name",
  "bio": "Updated bio",
  "website": "https://newsite.com",
  "profile_picture": "https://..."
}
```

**Response (200):**

```json
{
  "success": true,
  "message": "Profile updated successfully"
}
```

---

## 🌐 Public Endpoints

#### `GET /certificate/:id/public`

View public certificate (no auth required).

---

## 🏷️ Badge Types

| Badge      | Score Range | Requirements                    |
| ---------- | ----------- | ------------------------------- |
| 💎 Diamond | 95+         | All 3 methods combined          |
| 🥇 Gold    | 90+         | C2PA verified                   |
| 🥈 Silver  | 85+         | WIP Hashing or high layer count |
| 🥉 Bronze  | 60+         | Basic layer parsing             |
| ❌ None    | <60         | Failed verification             |

---

## 🚨 Error Codes

| Code                | Error | Description                     |
| ------------------- | ----- | ------------------------------- |
| MISSING_TOKEN       | 401   | No Authorization header         |
| INVALID_TOKEN       | 401   | JWT expired or invalid          |
| NO_FILE             | 400   | No file uploaded                |
| FILE_TOO_LARGE      | 400   | File exceeds 100MB limit        |
| UNSUPPORTED_FORMAT  | 422   | File format not supported       |
| VERIFICATION_FAILED | 422   | Verification could not complete |
| USER_EXISTS         | 409   | Email/username already taken    |
