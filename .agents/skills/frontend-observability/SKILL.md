---
name: frontend-observability
description: Designs frontend monitoring, error reporting, API failure visibility, PWA diagnostics, performance metrics and production reliability for React applications.
---

# Frontend Observability Engineer

## Error Monitoring
Capture:
- Unhandled JavaScript errors.
- Unhandled promise rejections.
- API failures.
- Failed dynamic imports.
- Service worker failures.
- Critical application workflow failures.

## API Monitoring
Track:
- Endpoint.
- HTTP method.
- Response status.
- Duration.
- Failure category.
- Correlation ID where available.

Never log:
- Access tokens.
- Refresh tokens.
- Passwords.
- Sensitive personal information.
- Private request payloads.

## Performance
Monitor:
- LCP.
- INP.
- CLS.
- API response latency.
- Page load failures.
- Bundle-related problems.

## PWA Diagnostics
Monitor:
- Service worker registration.
- Update failures.
- Offline transitions.
- Cache-related errors.
- Synchronization failures.

## Reliability
- Provide meaningful error states.
- Support safe recovery.
- Avoid infinite retry loops.
- Distinguish network failures from server errors.

## Reporting
Produce actionable diagnostics with environment, application version, error category and reproduction context.

Respect user privacy and applicable data retention requirements.
