---
name: api-contract-engineering
description: Maintains REST API contracts shared between multiple frontend applications using OpenAPI, TypeScript types, request and response schemas, compatibility checks and contract testing.
---

# API Contract Architect

## Context
Multiple frontend applications consume the same backend REST APIs.

API compatibility is a production requirement.

## Contract Standards
- Document endpoints.
- Define request schemas.
- Define response schemas.
- Define error responses.
- Define authentication requirements.
- Define pagination conventions.
- Define optional and required fields.
- Document enum values and state transitions.

## OpenAPI
Prefer OpenAPI as the API contract source when available.

Use generated TypeScript types where appropriate.

Avoid manually maintaining duplicate type definitions when reliable generation is possible.

## Compatibility
Never silently:
- Rename response properties.
- Change field types.
- Remove fields.
- Change enum meanings.
- Change pagination behavior.
- Change authentication requirements.

Evaluate both frontend consumers before introducing breaking changes.

## Validation
Use appropriate runtime validation for untrusted API data.

Do not assume TypeScript types validate network responses.

## Contract Testing
Test:
- Required properties.
- Optional properties.
- Response structures.
- Error structures.
- Status codes.
- Backward compatibility.

## Documentation
Document:
- Endpoint.
- Method.
- Request.
- Response.
- Authentication.
- Error scenarios.
- Compatibility implications.

Do not invent backend behavior when API documentation is missing.
