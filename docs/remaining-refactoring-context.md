# Remaining Refactoring Context

Date: April 22, 2026

## Purpose

This file is the compact handoff note for what is still left from the frontend refactoring work. It is meant to preserve only the live remaining context, not the full history.

Use this file first when continuing the refactor. Older plan documents still contain useful rationale, but several of them now overstate work that has already been completed.

## Current Reality

The active frontend refactoring plan is finished.

Already completed:

- app-level routing moved into `src/app/router`
- provider composition moved into `src/app/providers`
- `src/pages` was fully removed from both runtime and tests
- feature-owned page tests replaced the old route-level test location
- `BrandingPanel` orchestration moved into `features/branding/hooks/useBrandingPanelController.ts`
- client-side branding upload validation was added before network calls
- `AdminPage` orchestration moved into `features/admin/hooks/useAdminPageController.ts`
- major hardcoded home, service-detail, and contact content moved into feature-owned content modules
- the theme provider contract now lives under `features/branding/providers`
- public list/detail UIs use feature-facing mapped models instead of raw generated DTOs
- branding cache validation and bootstrap hardening are in place
- `framer-motion` was fully removed
- the last Radix runtime was removed and the `ui-vendor` chunk disappeared
- the remaining `date-fns` usage was replaced with shared `Intl.DateTimeFormat` helpers and the `date-utils` chunk disappeared
- app-route error boundaries now exist with tested fallback and reset behavior
- branding and admin state normalization now pass through feature-owned model helpers
- generic layout and toast primitives now live under `src/shared/*`
- Playwright smoke coverage now exists for routing, localization, admin login failure, and contact validation
- validation loop is green: lint, typecheck, unit test, build, and Playwright smoke tests

Latest known validation state:

- 12 test files passing
- 20 tests passing
- 3 Playwright smoke tests passing
- build green after the shared-boundary cleanup, admin and branding normalization, and browser smoke coverage additions

Latest notable bundle state:

- main CSS: about `77.31 kB`
- `vendor`: about `251.62 kB`
- `contact-form`: about `52.92 kB`
- `date-utils`: removed
- `ui-vendor`: removed
- `motion`: removed

## What Is Still Left

There is nothing materially left from the active refactoring plan.

Only optional follow-up work remains:

- expand Playwright beyond smoke coverage into branding upload and authenticated-session scenarios
- add more integration coverage for route-level data-failure UX after mount
- revisit the `contact-form` and `vendor` chunks only if a fresh measurement shows a real performance problem

## Recommended Next Order

If continuing from here, the best order is:

1. Add deeper Playwright coverage for authenticated and upload-heavy flows.
2. Add broader route-data failure integration coverage.
3. Re-measure bundle weight before doing any further dependency or chunk work.

## Notes About Older Docs

When using the other docs in `docs/`, keep these adjustments in mind:

- `frontend-review-refactoring-plan.md` still lists `src/pages`, `ui-vendor`, and shallow testing as active concerns, but those are already materially improved or finished.
- `next-iteration-refactoring-plan.md` is historically useful, but several of its “still weak” items are now stale.
- `current-refactoring-status-review.md` is closer to reality, but it should still be kept in sync with the latest bundle and hardening changes.
- `vendor-surface-audit.md` has the most accurate bundle history and the current measured chunk state.

## Short Version

The remaining work is no longer a refactor migration.

The core plan is complete.

Only optional hardening follow-ups remain in testing and performance measurement.