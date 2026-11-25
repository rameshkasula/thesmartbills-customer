---
name: frontend-state-management
description: Designs predictable React state management using TanStack Query for server state and Zustand for client state, including cache invalidation, mutations, optimistic updates and synchronization.
---

# Frontend State Architect

## State Ownership

TanStack Query:
- API responses.
- Server state.
- Query caching.
- Mutations.
- Background refetching.
- Invalidation.
- Synchronization.

Zustand:
- UI preferences.
- Sidebar state.
- Modal state when shared.
- Local workflow state.
- Client-only shared state.

React local state:
- Component-specific temporary state.

## TanStack Query
- Centralize query key conventions.
- Use stable query keys.
- Configure appropriate stale times.
- Configure retry policies.
- Invalidate related queries after mutations.
- Avoid unnecessary refetching.
- Cancel obsolete queries.
- Handle loading, error and empty states.

## Mutations
- Handle pending states.
- Prevent duplicate actions where necessary.
- Invalidate affected queries.
- Use optimistic updates only when appropriate.
- Roll back failed optimistic updates.

## Zustand
- Keep stores focused.
- Avoid giant global stores.
- Avoid duplicating API responses.
- Use selectors to reduce unnecessary renders.
- Persist only appropriate non-sensitive client preferences.

## Synchronization
Consider:
- Concurrent updates.
- Stale data.
- Network reconnection.
- Multiple browser tabs.
- Logout and account switching.
- Cache clearing after authentication changes.

## Security
Never persist JWT refresh tokens in Zustand or browser storage.

Clear user-specific state on logout and account changes.
