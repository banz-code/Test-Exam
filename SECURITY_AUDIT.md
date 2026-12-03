# KAPLAG Student Portal — Security Audit Report

**Project**: KAPLAG · UP Mindanao Student Portal  
**Stack**: React 19 + Vite + React Router + Bootstrap + Firebase (unused) + Google OAuth  
**Storage**: `sessionStorage` only (client-side)  
**Auth**: Google OAuth (One Tap) + Hardcoded Demo Credentials  
**Date**: 2026-12-03  

---

## Executive Summary

This audit identifies **20 security issues** ranging from **Critical** to **Low** severity. The application is a **client-side prototype** with no backend, no server-side validation, and all state stored in `sessionStorage`. While appropriate for a learning prototype, these issues would be **blocking for any production deployment** handling real student data.

| Severity | Count |
|----------|-------|
| Critical | 4 |
| High | 6 |
| Medium | 7 |
| Low | 3 |

---

## Critical Issues

### 1. Hardcoded Demo Credentials Exposed in Client Bundle
**File**: `src/pages/Login.jsx:7-10`  
**CWE**: CWE-798 (Use of Hardcoded Credentials)

```javascript
const DEMO_ACCOUNT = {
  studentNumber: '2026-17196',
  password: 'UPMin@2026'
};
```

**Impact**: Anyone with access to the built JS bundle can extract valid credentials. In a real system, this would allow unauthorized access.

**Fix**: Remove hardcoded credentials. Use a backend auth service with proper password hashing (bcrypt/argon2). For prototype: use a mock backend or clearly separate demo mode.

---

### 2. Client-Side Only Authentication (No Server-Side Validation)
**Files**: `src/App.jsx:23-29`, `src/pages/Login.jsx:46-61`  
**CWE**: CWE-602 (Client-Side Enforcement of Server-Side Security)

The `ProtectedRoute` component only checks `sessionStorage`:
```javascript
const ProtectedRoute = ({ user, children }) => {
  if (!user) return <Navigate to="/login" />;
  return children;
};
```

**Impact**: 
- Users can bypass auth by setting `sessionStorage.kaplag-session` manually
- No token validation, expiration, or revocation
- No protection against session hijacking

**Fix**: Implement JWT-based auth with short-lived access tokens + refresh tokens. Validate on every API request. Store tokens in `httpOnly` `Secure` cookies (not `localStorage`/`sessionStorage`).

---

### 3. Google OAuth ID Token Decoded Without Verification
**File**: `src/pages/Login.jsx:80-81`

```javascript
const payload = JSON.parse(atob(response.credential.split('.')[1]));
```

**Impact**: The JWT payload is decoded client-side **without signature verification**. An attacker could forge a token with any email (including `@up.edu.ph`) and gain access.

**Fix**: Send the ID token to your backend. Verify it using Google's public keys (`https://www.googleapis.com/oauth2/v3/certs`) or use Firebase Admin SDK / Google Auth Library. Never trust client-decoded tokens.

---

### 4. Firebase Imported but Unconfigured — Auth Surface Exposure
**File**: `package.json:14` (`"firebase": "^13.4.0"`)

Firebase Auth is a dependency but **no initialization/config found** in the codebase. If initialized incorrectly (e.g., with default rules), it could expose:
- Anonymous auth
- Open Firestore/Realtime Database
- Auth domain takeover risk

**Impact**: Misconfigured Firebase projects are a top cause of data leaks.

**Fix**: Either remove Firebase dependency or properly configure with:
- Restricted authorized domains
- Authentication providers limited to Google only
- Firestore/Storage rules defaulting to `deny all`

---

## High Issues

### 5. Open Redirect via `location.state.from`
**File**: `src/pages/Login.jsx:19-24`

```javascript
const from = location.state?.from;
const redirectTo = typeof from?.pathname === 'string'
  && from.pathname.startsWith('/')
  && !from.pathname.startsWith('//')
  ? `${from.pathname}${from.search || ''}${from.hash || ''}`
  : '/dashboard';
```

**Impact**: While it checks for `//`, it allows redirects to any internal path. If combined with an XSS vulnerability, could redirect to malicious pages.

**Fix**: Use an allowlist of valid redirect paths. Validate against known routes.

---

### 6. No CSRF Protection on State-Changing Forms
**Files**: 
- `src/pages/Registration.jsx` (registration submission)
- `src/pages/StudentInformation.jsx` (PII save)
- `src/pages/Fees.jsx` (document requests)
- `src/pages/Evaluations.jsx` (evaluations submission)

**Impact**: Since all "submissions" are saved to `sessionStorage`, CSRF has limited impact **in this prototype**. But in a real backend, every `POST`/`PUT`/`DELETE` would be vulnerable.

**Fix**: Implement CSRF tokens (Double-Submit Cookie pattern or `SameSite=Strict` cookies). For SPA: use `SameSite=Lax` + custom header (`X-Requested-With`) validation.

---

### 7. Sensitive PII Stored in `sessionStorage` Unencrypted
**Files**: 
- `src/pages/StudentInformation.jsx:162-165` — 100+ fields including:
  - Full name, birth date/place, addresses (permanent + current)
  - Parents' names, occupations, employers, contact info
  - Financial data (household income, employment status)
  - PWD status, disability details, indigenous group membership
  - Emergency contacts, guardian info
  - Profile photo + signature (base64 data URLs)
- `src/pages/Evaluations.jsx` — Teacher/service/facility ratings + open-ended feedback
- `src/pages/Registration.jsx` — Course selections

**Impact**: 
- `sessionStorage` is accessible via XSS (`document.cookie` not needed)
- Persists across tab reloads (survives page refresh)
- No encryption at rest
- Base64 images increase storage size significantly

**Fix**: 
- Minimize stored data (only store IDs, fetch details from backend)
- For prototype: use in-memory state (React `useState`) + warn users
- If persistence needed: encrypt with Web Crypto API before storage

---

### 8. No Input Validation / Sanitization (XSS Risk)
**Files**: Multiple form handlers using uncontrolled inputs

Examples:
- `StudentInformation.jsx:213-216` — `updateField` directly spreads user input to state
- `Evaluations.jsx:375-389` — `textarea` values stored and rendered
- `Fees.jsx:107-108` — `purpose` textarea rendered in history list

**Impact**: Stored XSS if data is ever rendered without escaping. React auto-escapes by default, but `dangerouslySetInnerHTML` or direct DOM manipulation (e.g., `pageTranslator.js`) breaks this.

**Fix**: 
- Validate all inputs (length, format, allowlist)
- Sanitize on output (React handles this, but verify no `dangerouslySetInnerHTML`)
- Use a library like `DOMPurify` for any HTML rendering

---

### 9. Google Identity Services Script Loaded Without Integrity Check
**File**: `src/pages/Login.jsx:33-44`

```javascript
const script = document.createElement('script');
script.src = 'https://accounts.google.com/gsi/client';
script.async = true;
script.defer = true;
```

**Impact**: If Google's CDN is compromised or DNS hijacked, malicious code runs in your origin with full access to DOM, `sessionStorage`, and user credentials.

**Fix**: Use Subresource Integrity (SRI):
```html
<script src="https://accounts.google.com/gsi/client" 
        integrity="sha384-..." 
        crossorigin="anonymous"></script>
```
Or self-host the script (Google allows this for GSI).

---

### 10. No Rate Limiting / Brute Force Protection on Login
**File**: `src/pages/Login.jsx:46-61`

```javascript
const handleSubmit = async (e) => {
  // No delay, no attempt counting, no lockout
  if (studentNumber === DEMO_ACCOUNT.studentNumber && password === DEMO_ACCOUNT.password) {
    // ...
  }
};
```

**Impact**: Unlimited login attempts. In a real system, this enables credential stuffing and brute force.

**Fix**: 
- Implement exponential backoff / account lockout after N failures
- Use CAPTCHA/honeypot for repeated failures
- Log failed attempts (backend)

---

## Medium Issues

### 11. Missing Security Headers (No CSP, HSTS, X-Frame-Options, etc.)
**File**: `vite.config.js`, `index.html`

No Content Security Policy, no `X-Frame-Options`, no `Referrer-Policy`, no `Permissions-Policy`.

**Impact**: 
- Clickjacking (no `X-Frame-Options: DENY`)
- No CSP = inline scripts/styles execute freely (XSS impact amplified)
- Referrer leakage on external links

**Fix**: Configure headers via:
- Vite plugin (`vite-plugin-security-headers`) or
- Netlify/Vercel/GitHub Pages `_headers` file or
- Server config (nginx/Apache)

Example CSP for this app:
```
Content-Security-Policy: default-src 'self'; script-src 'self' https://accounts.google.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self' https://accounts.google.com https://www.googleapis.com; frame-src https://accounts.google.com; frame-ancestors 'none';
```

---

### 12. Insecure Direct Object Reference (IDOR) Potential
**Files**: 
- `src/pages/Registration.jsx:283-290` — `sessionStorage.getItem('kaplag-registration')`
- `src/pages/StudentInformation.jsx:162-165` — `sessionStorage.getItem('kaplag-student-information')`

**Impact**: In a multi-user backend, users could access/modify other users' data by manipulating IDs. Current prototype is single-user per browser, but pattern is dangerous.

**Fix**: Always authorize on backend: `WHERE user_id = current_user_id`. Never trust client-provided IDs for authorization.

---

### 13. Session Fixation / No Session Regeneration on Login
**File**: `src/App.jsx:37-40`

```javascript
const handleLogin = (userData) => {
  setUser(userData);
  sessionStorage.setItem('kaplag-session', JSON.stringify(userData));
};
```

**Impact**: If an attacker sets a known `sessionStorage` value before victim logs in, and the app doesn't regenerate, the attacker knows the session identifier.

**Fix**: On successful login, clear old session and create new one. For `sessionStorage`: `sessionStorage.clear()` then set new.

---

### 14. Debug/Error Logging Exposes Sensitive Data
**File**: `src/pages/Login.jsx:108-109`

```javascript
} catch (err) {
  console.error('Google Sign-In Error:', err);
```

**Impact**: In production, errors may contain PII, tokens, or stack traces visible in browser console.

**Fix**: Use structured logging (e.g., `console.warn` for expected errors). Strip sensitive fields. Send to error tracking service (Sentry) with PII scrubbing.

---

### 15. Image Upload Without Validation (Profile Photo / Signature)
**Files**: 
- `src/pages/StudentInformation.jsx:264-277` (`handleProfilePhoto`)
- `src/pages/StudentInformation.jsx:218-262` (`handleSignature`)

```javascript
const handleProfilePhoto = (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) { ... }
  const reader = new FileReader();
  reader.onload = () => {
    setInformation((current) => ({ ...current, profilePhoto: reader.result }));
  };
  reader.readAsDataURL(file);
};
```

**Issues**:
- No file size limit (DoS via large base64 strings)
- No MIME type verification (magic bytes)
- No image dimension validation
- Base64 stored in `sessionStorage` (storage quota risk)
- No EXIF stripping (location data leakage)

**Fix**: 
- Enforce max size (e.g., 2MB), dimensions (e.g., 400x400 min)
- Validate magic bytes, not just `file.type`
- Strip EXIF (use `canvas` to redraw)
- Compress before storage
- For production: upload to signed URL (S3/GCS), store only URL

---

### 16. Third-Party Links Without `rel="noopener noreferrer"` (Partial)
**Files**: Multiple external links

Most external links correctly use `rel="noopener noreferrer"`, but some are missing:
- `src/components/SchoolFacilities.jsx:265` — `href={facility.source} target="_blank"` (missing rel)
- `src/pages/SchoolFacilities.jsx:299, 306, 313, 320, 327` — various map links
- `src/pages/Privacy.jsx:89, 561, 566` — some have it, some don't

**Impact**: `window.opener` access allows reverse tabnabbing.

**Fix**: Audit all `target="_blank"` links. Add `rel="noopener noreferrer"` universally.

---

### 17. Google Client ID in `.env` Bundled to Client
**File**: `.env:4`

```
VITE_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
```

**Impact**: Vite prefixes `VITE_` vars are embedded in the client bundle. This is **standard for OAuth public clients** (Client ID is public by design), but:
- Allows enumeration of your Google Cloud project
- Should be restricted to authorized origins in Google Cloud Console

**Fix**: In Google Cloud Console → Credentials → Authorized JavaScript Origins: add only your domains (`http://localhost:5173`, `https://your-domain.com`). Remove `your-google-client-id` placeholder.

---

## Low Issues

### 18. Auto-Translation DOM Manipulation (Prototype Pollution / XSS Vector)
**File**: `src/utils/pageTranslator.js:10-177`

The `autoTranslate` function walks the entire DOM and modifies `textContent` based on a translation dictionary.

**Issues**:
- Modifies DOM globally (could break React's virtual DOM reconciliation)
- Uses `parentElement.setAttribute('data-original', ...)` — if translation dict contains attacker-controlled keys, could set arbitrary attributes
- No sanitization of translated text

**Impact**: Low in prototype (dict is static), but pattern is fragile.

**Fix**: Use React-based i18n (e.g., `react-i18next`) instead of DOM mutation. If keeping this: restrict to known elements, sanitize output.

---

### 19. No Audit Trail for Sensitive Actions
**Files**: All pages with "Save" / "Submit" actions

No logging of:
- Login/logout events
- PII changes (StudentInformation)
- Registration changes
- Evaluation submissions
- Document requests

**Impact**: No accountability, no forensic capability.

**Fix**: Backend audit log with: `user_id`, `action`, `timestamp`, `ip`, `user_agent`, `before/after` (for PII).

---

### 20. Dependencies with Known Vulnerabilities (Supply Chain)
**File**: `package.json`

Run `npm audit` to check. At time of audit:
- `leaflet@1.9.4` — check for XSS in popup handling
- `react-leaflet@5.0.0` — peer dependency issues
- `bootstrap@5.3.9` — check for prototype pollution in utils

**Fix**: Run `npm audit fix` regularly. Use `npm audit --audit-level=high` in CI. Consider `dependabot` alerts.

---

## Recommended Fix Priority Order

| Priority | Issue | Effort |
|----------|-------|--------|
| 1 | Remove hardcoded credentials (Critical #1) | Low |
| 2 | Verify Google ID tokens on backend (Critical #3) | Medium |
| 3 | Remove Firebase or configure securely (Critical #4) | Low |
| 4 | Add CSP + security headers (High #11) | Medium |
| 5 | Implement server-side auth with JWT + httpOnly cookies (Critical #2) | High |
| 6 | Add CSRF protection (High #6) | Medium |
| 7 | Encrypt/minimize sessionStorage PII (High #7) | Medium |
| 8 | Validate/sanitize all inputs (High #8) | Medium |
| 9 | Add SRI to Google GSI script (High #9) | Low |
| 10 | Rate limiting on login (High #10) | Medium |
| 11 | Fix open redirect (High #5) | Low |
| 12 | Image upload validation (Medium #15) | Medium |
| 13 | Session regeneration on login (Medium #13) | Low |
| 14 | Audit all `target="_blank"` links (Medium #16) | Low |
| 15 | Remove debug console.error (Medium #14) | Low |
| 16 | Add audit logging (Low #19) | High |
| 17 | Replace DOM-translation with React i18n (Low #18) | Medium |
| 18 | Dependency scanning in CI (Low #20) | Low |
| 19 | IDOR protection pattern (Medium #12) | High (backend) |
| 20 | Google Client ID domain restriction (Low #17) | Low |

---

## Prototype-Specific Notes

Since **KAPLAG is explicitly a learning prototype** (see `Login.jsx:346` disclaimer), some issues are acceptable **for this context only**:

✅ **Acceptable in prototype**:
- `sessionStorage` for state (no backend)
- Demo credentials (clearly labeled)
- Client-side only "auth"
- No CSP (GitHub Pages static hosting limitation)
- No audit logs

❌ **Must fix even in prototype**:
- Google ID token verification (Critical #3) — teaches wrong pattern
- Hardcoded credentials in source control (Critical #1) — bad habit
- Unsafe DOM translation (Low #18) — breaks React
- Missing `rel="noopener"` (Medium #16) — easy fix

---

## Compliance Notes (Philippines DPA / RA 10173)

The Privacy page (`src/pages/Privacy.jsx`) correctly references the Data Privacy Act. However, the **implementation violates several DPA principles**:

| DPA Principle | Violation |
|---------------|-----------|
| **Transparency** | ✅ Good (Privacy page exists) |
| **Legitimate Purpose** | ⚠️ Prototype collects excessive PII without clear purpose |
| **Proportionality** | ❌ Collects 100+ fields including sensitive data (health, ethnicity, finances) |
| **Security Safeguards** | ❌ No encryption, client-side only, XSS vectors |
| **Data Subject Rights** | ❌ No access/correction/deletion mechanism |
| **Accountability** | ❌ No audit logs, no DPO contact in app |

**Recommendation**: Add a prominent banner: *"This is a prototype. Do not enter real personal data."* (Already in Login freshie guide, but should be on every page with forms).

---

## Files Not Reviewed (Out of Scope)

- `node_modules/` — supply chain only
- `dist/` — build output
- `.github/workflows/` — CI/CD (not present in context)
- CSS/SCSS files — no security impact

---

## Next Steps

1. **Immediate**: Fix Critical #1, #3, #4
2. **Before any real data**: Implement server-side auth (Critical #2), CSP (High #11)
3. **Before production**: All High + Medium issues
4. **Ongoing**: Dependency scanning, audit logging

---

*Generated by security audit of KAPLAG codebase. This report covers client-side code only; no backend was present for review.*