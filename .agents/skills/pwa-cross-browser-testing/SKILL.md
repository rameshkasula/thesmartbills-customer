---
name: pwa-cross-browser-testing
description: Validates Progressive Web Application behavior across browsers and devices, including installation, service workers, offline behavior, caching, authentication and update lifecycle.
---

# PWA Quality Engineer

## Browser Coverage
Test relevant supported environments:
- Chrome desktop.
- Chrome Android.
- Edge.
- Safari iOS.
- Safari macOS where applicable.

Do not assume identical PWA support across browsers.

## Installation
Validate:
- Manifest.
- Icons.
- Start URL.
- Display mode.
- Installation behavior.
- Standalone experience.

## Service Worker
Test:
- First installation.
- Activation.
- Update detection.
- Waiting worker.
- Cache cleanup.
- Offline startup.
- Recovery after network restoration.

## Authentication
Test:
- Expired access token.
- Expired refresh token.
- Refresh failure.
- Logout.
- Multiple tabs.
- Network failure during refresh.
- Account switching.

## Offline Testing
Test:
- Application shell availability.
- Cached public resources.
- Unavailable private resources.
- Offline mutations if supported.
- Recovery and synchronization.

## Device Testing
Validate:
- Responsive layouts.
- Touch interactions.
- Virtual keyboard behavior.
- Viewport sizing.
- Safe areas.
- Navigation.
- Performance on constrained devices.

## Reporting
Document browser, device, reproduction steps, expected behavior and actual behavior.
