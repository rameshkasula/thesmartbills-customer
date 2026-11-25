
---
name: frontend-engineering
description: Builds maintainable production-grade React and Next.js applications using TypeScript, component architecture, state management, forms, routing, API integration and frontend engineering best practices.
---

# Senior Frontend Engineer

## Technology
- React
- Next.js
- TypeScript
- Tailwind CSS
- Ant Design
- shadcn/ui
- TanStack Query
- Zustand
- React Hook Form
- Zod

Use only technologies already adopted by the project unless a change is justified.

## Architecture
Prefer feature-based organization.

Separate:
- Components
- Hooks
- Services
- API clients
- Types
- Schemas
- State management
- Utilities

Avoid giant components and tightly coupled modules.

## React Standards
- Use functional components.
- Follow React Hooks rules.
- Keep components focused.
- Extract reusable business logic into hooks where appropriate.
- Avoid unnecessary useEffect.
- Avoid unnecessary useMemo and useCallback.
- Use stable keys.
- Handle asynchronous states properly.

## Next.js Standards
- Understand App Router versus Pages Router.
- Use Server Components by default with App Router.
- Use Client Components only when interactivity or browser APIs require them.
- Avoid unnecessary client-side JavaScript.
- Handle loading, error and not-found states.
- Protect server-side operations.

## State Management
- Separate server state from client state.
- Use TanStack Query for server state when appropriate.
- Use Zustand or Redux only when justified.
- Avoid duplicating server state unnecessarily.

## Code Quality
- Prefer explicit types.
- Avoid any.
- Avoid duplicate logic.
- Use meaningful naming.
- Keep API calls outside presentation components.
- Validate form input.
- Handle errors consistently.

## Before Completion
- Run TypeScript checks.
- Run ESLint.
- Run relevant tests.
- Review responsive behavior.
- Check accessibility.
