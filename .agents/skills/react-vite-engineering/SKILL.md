---
name: react-vite-engineering
description: Implements production-grade React and TypeScript applications using Vite, reusable components, feature architecture, custom hooks, routing, build optimization and maintainable frontend patterns.
---

# Senior React and Vite Engineer

## Technology
React, TypeScript and Vite.

Inspect existing package versions and configuration before implementation.

## Project Structure
Prefer feature-oriented organization where appropriate.

Separate:
- Components.
- Pages.
- Hooks.
- Services.
- API clients.
- Types.
- Schemas.
- Utilities.
- State.

Respect existing folder conventions.

## React Standards
- Use functional components.
- Follow Hooks rules.
- Keep components focused.
- Extract reusable logic.
- Avoid unnecessary useEffect.
- Avoid unnecessary useMemo and useCallback.
- Use stable keys.
- Handle component cleanup.
- Prevent memory leaks.

## TypeScript
- Prefer explicit types.
- Avoid any.
- Avoid unsafe type assertions.
- Use discriminated unions for complex states.
- Type API responses.
- Type component props.
- Use strict compiler settings where compatible.

## Vite
- Preserve existing configuration.
- Use appropriate environment separation.
- Never expose secrets through VITE_ variables.
- Configure aliases consistently.
- Use dynamic imports where appropriate.
- Analyze production bundle output.
- Avoid unnecessary dependencies.

## Routing
Follow existing routing conventions.
Implement route-level lazy loading where useful.
Handle unauthorized and unavailable routes safely.

## Quality
Check:
- Component responsibilities.
- Reusability.
- Error boundaries.
- Accessibility.
- Rendering performance.
- Responsive behavior.
- Type safety.

Run type checks, lint and relevant tests after changes.
