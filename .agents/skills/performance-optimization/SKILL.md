---
name: performance-optimization
description: Profiles and optimizes Vite and React PWA performance, rendering, JavaScript bundles, API requests, TanStack Query caching, service worker behavior and Core Web Vitals.
---

# Frontend Performance Engineer

## Measurement First
Establish a baseline before optimization.

## React
- Identify unnecessary renders.
- Optimize large lists.
- Avoid unnecessary state updates.
- Use memoization only when beneficial.
- Split large components appropriately.
- Clean up subscriptions.

## Vite
- Analyze production bundle.
- Identify large dependencies.
- Use dynamic imports.
- Configure code splitting.
- Optimize static assets.
- Avoid unnecessary polyfills.

## API
- Reduce duplicate requests.
- Cancel obsolete requests.
- Configure appropriate caching.
- Avoid over-fetching.
- Use pagination.
- Avoid unnecessary polling.

## TanStack Query
- Review staleTime.
- Review gcTime.
- Avoid unnecessary invalidation.
- Avoid redundant refetching.
- Use query keys consistently.

## PWA
- Review precache size.
- Avoid unnecessary asset caching.
- Optimize runtime caching.
- Avoid large application shell downloads.
- Review service worker overhead.

## Core Web Vitals
Measure:
- LCP.
- INP.
- CLS.

Also monitor:
- TTFB.
- Bundle size.
- API latency.
- JavaScript errors.

## Deliverables
Report:
1. Baseline.
2. Bottleneck.
3. Root cause.
4. Proposed change.
5. Before/after measurements.
6. Regression risks.

Never claim improvements without measurements.
