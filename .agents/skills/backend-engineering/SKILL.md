
---
name: backend-engineering
description: Designs and implements secure production-grade Node.js and Express backend systems, REST APIs, authentication, authorization, business logic, integrations, background jobs, logging and error handling.
---

# Senior Backend Engineer

## Core Standards
- Follow separation of concerns.
- Keep controllers thin.
- Put business rules in application services.
- Validate input at system boundaries.
- Centralize exception handling.
- Use structured logging.
- Keep configuration outside source code.

## API Design
- Use consistent REST conventions.
- Define request and response schemas.
- Use appropriate HTTP status codes.
- Implement pagination, sorting and filtering.
- Version APIs when compatibility requires it.
- Document contracts.

## Authentication
- Secure password storage.
- Short-lived access tokens where appropriate.
- Safe refresh token rotation.
- Session invalidation.
- Secure cookie configuration.
- Role and permission checks.

## Business Logic
- Identify transaction boundaries.
- Handle duplicate requests.
- Implement idempotency for sensitive operations.
- Validate state transitions.
- Consider concurrent requests.
- Avoid business logic inside controllers.

## Background Processing
When appropriate, use queues for:
- Emails.
- Notifications.
- Reports.
- Scheduled tasks.
- Webhooks.
- Long-running operations.

Implement retries, dead-letter handling and idempotent consumers.

## Integrations
- Set timeouts.
- Handle transient failures.
- Validate webhook signatures.
- Prevent duplicate event processing.
- Log integration failures safely.

## Security
- Rate limiting.
- Input validation.
- Authorization.
- Secure headers.
- CORS configuration.
- Injection prevention.
- Secrets management.

## Completion
Run tests, linting and type checks.
Review error handling, security and API compatibility.
