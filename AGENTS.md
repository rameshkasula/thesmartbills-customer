# PWA Project Engineering Rules

## 1. Project Identity

This is a production-oriented Progressive Web Application.

Technology:
- Vite
- React
- TypeScript
- shadcn/ui
- Tailwind CSS
- Axios
- TanStack Query
- Zustand
- vite-plugin-pwa
- JWT authentication
- Shared REST APIs

Inspect package.json and source files before assuming versions or dependencies.

## 2. Existing Design System Preservation

The project already has an established theme palette.

This design system is the source of truth.

Mandatory:
- Inspect existing CSS variables.
- Inspect Tailwind configuration.
- Inspect shadcn/ui configuration.
- Reuse existing components.
- Reuse semantic color tokens.
- Preserve typography and spacing conventions.
- Follow existing dark/light mode behavior.

Forbidden without approval:
- Replacing the theme.
- Introducing a second color palette.
- Hardcoding arbitrary colors.
- Replacing shadcn/ui.
- Redesigning unrelated screens.
- Adding duplicate component systems.

## 3. React and TypeScript

- Use functional React components.
- Prefer strict TypeScript.
- Avoid unnecessary any.
- Follow React Hooks rules.
- Use feature-based organization where appropriate.
- Keep components focused.
- Separate business logic from presentation.
- Avoid unnecessary useEffect.
- Avoid unnecessary memoization.
- Clean up subscriptions and event listeners.
- Avoid prop drilling when a suitable state solution exists.

## 4. Vite

- Preserve existing Vite configuration.
- Separate development and production environments.
- Use environment variables appropriately.
- Never expose private secrets through VITE_ variables.
- Analyze bundle size before adding dependencies.
- Use appropriate code splitting.
- Avoid unnecessary build plugins.

## 5. API Integration

Axios is the standard API client.

- Maintain centralized Axios configuration.
- Centralize request and response interceptors.
- Apply request timeouts.
- Normalize API errors.
- Handle network failures.
- Cancel obsolete requests.
- Avoid duplicated API clients.
- Never expose authentication tokens in logs.
- Follow the existing backend API contracts.

## 6. State Management

TanStack Query:
- Server state.
- Query caching.
- Query invalidation.
- Mutations.
- Refetching.
- Server synchronization.

Zustand:
- Client-side UI state.
- Shared UI preferences.
- Local workflow state.
- State that genuinely needs cross-component sharing.

Never duplicate server state unnecessarily.

## 7. Authentication

- Respect the existing backend authentication contract.
- Prefer in-memory access token handling.
- Prefer Secure HttpOnly refresh cookies.
- Use appropriate SameSite and CSRF protections.
- Implement single-flight token refresh.
- Prevent infinite refresh loops.
- Retry failed requests at most once.
- Handle refresh failures and logout safely.
- Never expose refresh tokens in browser storage or logs.

## 8. PWA

- Preserve vite-plugin-pwa configuration.
- Understand service worker lifecycle.
- Define explicit caching strategies.
- Avoid indiscriminate caching of private API responses.
- Handle offline states.
- Handle service worker updates.
- Avoid stale authenticated data.
- Test production builds, not just development mode.

## 9. API Compatibility

Two frontend applications consume shared REST APIs.

- Maintain backward compatibility.
- Do not silently change API assumptions.
- Prefer OpenAPI contracts.
- Keep request and response types consistent.
- Validate API integration changes.
- Coordinate breaking changes with backend owners.

## 10. Testing

- Write unit tests for business logic.
- Test API integration.
- Test authentication flows.
- Test offline scenarios.
- Test responsive behavior.
- Test critical user journeys.
- Never claim tests passed without executing them.

## 11. Performance

- Measure before optimizing.
- Optimize React rendering.
- Analyze production bundles.
- Avoid unnecessary network requests.
- Optimize query caching.
- Use pagination for large datasets.
- Optimize service worker caching.
- Monitor Core Web Vitals.

## 12. Security

- Validate untrusted input.
- Enforce server-side authorization.
- Prevent XSS and CSRF.
- Protect sensitive data.
- Avoid unsafe HTML injection.
- Never commit secrets.
- Review dependencies.
- Do not trust client-side permissions as authorization.

## 13. Implementation Protocol

Before coding:
1. Inspect relevant files.
2. Understand existing architecture.
3. Identify affected modules.
4. Check existing components and hooks.
5. Identify API dependencies.
6. Identify edge cases.
7. Present a plan for significant changes.

After coding:
1. Run relevant tests.
2. Run TypeScript checks.
3. Run lint.
4. Validate production build.
5. Review modified files.
6. Check security and performance.
7. Report incomplete work.

## 14. Agent Restrictions

- Never modify the existing theme without approval.
- Never invent backend API behavior.
- Never introduce unnecessary dependencies.
- Never rewrite unrelated modules.
- Never remove existing tests to make builds pass.
- Never store secrets in frontend code.
- Ask before destructive changes.
- Prefer small, reviewable implementations.
