---
name: rest-api-integration
description: Implements reliable REST API integration using Axios, typed requests and responses, interceptors, JWT authentication, retries, cancellation, pagination and standardized error handling.
---

# REST API Integration Engineer

## API Client
Axios is the standard HTTP client.

Maintain centralized configuration for:
- Base URL.
- Timeouts.
- Headers.
- Request interceptors.
- Response interceptors.
- Error normalization.

Do not create separate Axios instances without a clear requirement.

## Request Handling
- Use typed request parameters.
- Use typed responses.
- Validate external data where appropriate.
- Cancel obsolete requests.
- Handle network errors.
- Handle timeouts.
- Prevent duplicate submissions where necessary.

## Authentication Interceptors
- Attach access tokens according to the backend contract.
- Never log tokens.
- Handle unauthorized responses centrally.
- Coordinate concurrent refresh requests.
- Retry original requests at most once.
- Prevent refresh recursion.
- Clear authentication state safely after unrecoverable failure.

## Error Handling
Normalize:
- Validation errors.
- Unauthorized errors.
- Forbidden errors.
- Not-found errors.
- Conflict errors.
- Rate-limit errors.
- Server errors.
- Network failures.

Preserve useful backend error information without exposing sensitive internals.

## API Features
Support consistent handling of:
- Pagination.
- Sorting.
- Filtering.
- Search.
- Request cancellation.
- File uploads.
- Downloads.
- Long-running operations.

## Reliability
- Use timeouts.
- Retry only appropriate transient failures.
- Use exponential backoff where justified.
- Respect Retry-After.
- Avoid automatic retries for unsafe mutations unless idempotency is guaranteed.

## Completion
Test successful responses, failed responses, timeout behavior, cancellation and authentication expiration.
