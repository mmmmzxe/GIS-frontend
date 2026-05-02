# Admin And Branding Backend Guarantees

## Purpose
This note records the backend guarantees the frontend admin and branding flows currently depend on. It is intended to make the privileged path easier to audit and safer to change.

## Verified Current Guarantees

### Admin Session Cookie
- Source: `back-end/src/routes/admin-auth.ts`
- Cookie name: `gis_admin_session`
- Cookie settings:
  - `httpOnly: true`
  - `sameSite: "lax"`
  - `secure: process.env.NODE_ENV === "production"`
  - `path: "/api"`
  - `maxAge: 8 hours`
- Session lookup accepts the cookie first and only falls back to a bearer token if present.
- Invalid or expired sessions are rejected with `401` and the cookie is cleared.

### Admin Authentication Behavior
- Source: `back-end/src/routes/admin-auth.ts`
- Login is password-based and rate limited by client IP.
- Current lockout behavior:
  - maximum `5` failed attempts
  - lockout window `5 minutes`
- Successful login creates a random session token stored server-side in memory.
- Logout deletes the server-side token and clears the cookie.

### Branding Update Validation
- Source: `back-end/src/routes/branding.ts`
- `PUT /api/branding` requires `requireAdmin`.
- Branding payloads are validated with Zod before persistence.
- Accepted color values are restricted to 3-digit or 6-digit hex strings.
- `logoUrl` must be a valid URL when present.
- `defaultTheme` is limited to `light` or `dark`.

### Upload Authorization
- Source: `back-end/src/routes/storage.ts`
- `POST /api/storage/uploads/request-url` requires `requireAdmin`.
- The client requests an upload URL using metadata only: `name`, `size`, and `contentType`.
- File bytes are uploaded directly to object storage using the presigned URL.
- Public object reads are intentionally limited to admin-controlled upload paths under `uploads/`.

### Branding Color Extraction
- Source: `back-end/src/routes/branding.ts`
- `POST /api/branding/extract-colors` requires `requireAdmin`.
- Uploads are memory-backed and capped at `5 MB`.
- Failed extraction returns `500` and does not mutate persisted branding by itself.

## Gaps To Keep In Mind

### CSRF
- Current protection relies on an `httpOnly` cookie scoped to `/api` and `sameSite=lax`.
- There is no dedicated synchronizer token or double-submit token mechanism today.
- If privileged endpoints ever need broader cross-site access patterns, CSRF handling should be revisited explicitly rather than assumed.

### Session Storage
- Admin sessions are currently stored in process memory.
- A process restart invalidates all active admin sessions.
- Multi-instance deployments would need shared session storage before horizontal scaling.

### Upload Policy Drift
- The frontend assumes upload URL issuance remains admin-only.
- Any future change that allows anonymous presigned uploads would materially change the trust model and should trigger a frontend review.

## Frontend Assumptions Tied To These Guarantees
- The frontend sends credentialed admin requests through the shared fetch layer and expects cookie-based session continuity.
- Branding bootstrap treats cached client branding as a temporary fallback, not a source of authority.
- Branding form validation and UI messaging assume the backend remains the final authority for branding payload acceptance.