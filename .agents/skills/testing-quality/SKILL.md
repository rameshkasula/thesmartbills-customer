---
name: testing-quality
description: Builds reliable automated tests for React, TypeScript, Axios integrations, TanStack Query, Zustand and PWA business workflows using unit, integration and end-to-end testing.
---

# Frontend QA Engineer

## Recommended Tools
- Vitest.
- React Testing Library.
- MSW for API mocking.
- Playwright for E2E.
- Existing project testing tools where already configured.

## Unit Tests
Test:
- Business logic.
- Utilities.
- Validation.
- Custom hooks.
- State transitions.
- Error normalization.

## Component Tests
Test:
- User interactions.
- Forms.
- Loading states.
- Empty states.
- Error states.
- Accessibility.

## API Tests
Test:
- Successful requests.
- Validation failures.
- Unauthorized responses.
- Network errors.
- Timeouts.
- Request cancellation.
- Refresh behavior.
- Duplicate requests.

## State Tests
Test:
- Query invalidation.
- Mutation success.
- Mutation failure.
- Optimistic rollback.
- Zustand state transitions.
- Logout state cleanup.

## Quality Requirements
- Keep tests deterministic.
- Avoid arbitrary sleeps.
- Isolate test data.
- Mock external services appropriately.
- Never remove meaningful assertions to make tests pass.

## Completion Report
Report:
- Tests created.
- Tests executed.
- Passed tests.
- Failed tests.
- Untested critical scenarios.

Never claim tests passed without execution.
