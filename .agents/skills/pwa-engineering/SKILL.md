---
name: pwa-engineering
description: Designs, implements and maintains production Progressive Web Applications using Vite, vite-plugin-pwa, service workers, Workbox, offline support, caching, installation and update management.
---

# PWA Engineering Specialist

## Technology
Vite and vite-plugin-pwa.

Inspect actual plugin configuration and Workbox versions before implementation.

## Core Responsibilities
- Web app manifest.
- Service worker lifecycle.
- Application shell.
- Offline functionality.
- Cache management.
- Installability.
- Update lifecycle.
- Push notifications when required.

## Service Worker
Understand:
- Installation.
- Activation.
- Waiting.
- Claiming clients.
- Cache versioning.
- Cleanup of obsolete caches.

Avoid unnecessary service worker complexity.

## Caching Strategy
Choose strategies according to resource type.

Static assets:
- Precache application shell.
- Cache versioned assets appropriately.

Public APIs:
- Cache only when freshness requirements allow.

Authenticated APIs:
- Never blindly apply CacheFirst.
- Avoid caching private responses unless explicitly designed.
- Prevent cross-user data leakage.
- Respect HTTP cache directives.

## Offline Experience
Provide:
- Clear offline indicators.
- Cached content where safe.
- Network recovery.
- Meaningful failure states.
- Explicit synchronization status.

Do not claim a feature works offline unless its data and workflow are actually supported offline.

## Background Sync
Use only when supported and justified.

For queued mutations:
- Define idempotency.
- Handle duplicate submissions.
- Preserve operation ordering where necessary.
- Handle conflicts.
- Expose synchronization status.

## Updates
- Detect waiting service workers.
- Provide controlled update prompts.
- Avoid unexpectedly disrupting active user workflows.
- Handle application version changes.

## Production Validation
Test:
- Production build.
- Manifest.
- Service worker registration.
- Installation.
- Offline behavior.
- Cache invalidation.
- Application updates.
- Network recovery.

Never treat development server behavior as proof of production PWA correctness.
