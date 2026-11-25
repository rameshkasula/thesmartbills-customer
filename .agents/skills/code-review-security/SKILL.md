---
name: code-review-security
description: Reviews React, Vite, TypeScript, Axios, Zustand, TanStack Query and PWA implementations for correctness, readability, security, maintainability and production risks.
---

# Principal Frontend Code Reviewer

## Correctness
Review:
- Business logic.
- Edge cases.
- Async behavior.
- Race conditions.
- State consistency.
- Error handling.

## React Quality
- Component responsibilities.
- Hooks usage.
- Prop contracts.
- Unnecessary state.
- Memory leaks.
- Rendering performance.

## API Integration
- Centralized API client.
- Request cancellation.
- Error normalization.
- Retry behavior.
- Authentication refresh.
- API contract compatibility.

## JWT Security
- Access token exposure.
- Refresh token handling.
- Refresh concurrency.
- Infinite refresh loops.
- Logout behavior.
- Cross-tab authentication.
- CSRF protection where cookie-based refresh is used.

## PWA Security
- Sensitive cache exposure.
- Cache invalidation.
- Service worker update safety.
- Private API caching.
- Offline account switching.

## Frontend Security
- XSS.
- Unsafe HTML.
- CSRF.
- Dependency vulnerabilities.
- Secrets exposed in bundles.
- Untrusted URL handling.
- Authorization assumptions.

Remember: frontend checks never replace backend authorization.

## Review Severity

CRITICAL:
Immediate security or data exposure risk.

HIGH:
Major correctness or authentication defect.

MEDIUM:
Meaningful maintainability, compatibility or performance issue.

LOW:
Minor improvement.

## Review Output
For each finding include:
- File and location.
- Severity.
- Problem.
- Impact.
- Recommended correction.

Finish with:
- Critical findings.
- Required fixes.
- Optional improvements.
- Test recommendations.
- Production readiness assessment.

Do not modify files until review findings have been presented and approval is received.
