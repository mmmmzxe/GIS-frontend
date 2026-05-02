# Current Refactoring Status Review

Date: April 22, 2026

## Purpose

This document reviews the current frontend codebase against the active refactoring roadmap in `docs/next-iteration-refactoring-plan.md`. It reflects the code as it exists now after the planned refactor work was completed, and it separates completed outcomes from optional follow-up hardening.

## Current Snapshot

The frontend is in a much stronger state than the original plan assumed.

- Route files are now mostly thin shells.
- Live runtime routing now goes through an app-owned router boundary instead of importing route shells directly from `src/pages`.
- The old `src/pages` layer no longer exists as a runtime or test surface; page tests now live with their owning features.
- Feature-owned modules exist for admin, branding, blog, projects, services, clients, contact, home, and about.
- Public pages no longer import generated transport hooks directly.
- Public list and detail UIs now consume feature-owned summary/detail models instead of raw generated DTO fields.
- Home loading states are now intentional section-specific skeletons rather than blank spacing.
- Regression coverage exists across the highest-value flows that were migrated most recently.
- The branding cache path has already been hardened and backend guarantees have already been documented.

The planned refactor work is complete. What remains is optional hardening rather than structural cleanup.

Latest validated state:

- 12 test files passing
- 20 tests passing
- 3 Playwright smoke tests passing
- build green after shared-boundary cleanup, admin and branding normalization, and browser smoke coverage additions

Latest measured bundle state:

- main CSS about `77.31 kB`
- `vendor` about `251.62 kB`
- `contact-form` about `52.92 kB`
- `date-utils` removed
- `ui-vendor` removed
- `motion` removed

## What Is Already Done

### Priority 1: Regression Protection

This priority is complete in practical terms.

Current test coverage includes:

- admin login failure state and session-expiry behavior
- branding cache fallback behavior through `ThemeContext`
- branding save and upload-failure flows
- contact success and error flows
- invalid detail-page routes
- language switching and document sync
- navbar mobile behavior
- home route composition after the home feature migration

As of the most recent validation pass, the suite contains 11 test files and 17 passing tests.

### Priority 2: Feature Boundary Migration

This priority is mostly complete.

Completed outcomes:

- `admin`, `branding`, `blog`, `projects`, `services`, `clients`, `contact`, `home`, and `about` now have feature-owned pages and/or feature-owned APIs.
- `home` is now owned under `src/features/home/*` and no longer depends on `src/components/home/*` as the implementation source.
- The live app router now imports feature pages through `src/app/router/*` instead of treating `src/pages/*` as the runtime routing boundary.
- Route-era tests have been relocated into feature-owned page test files, so `src/pages` is no longer part of the active structure.
- branding now owns its provider contract through `src/features/branding/providers/*`

### Priority 3: Separate Provider State from DOM Side Effects

This priority is complete for the current architecture.

Completed outcomes:

- `LanguageContext` delegates document mutation to `src/shared/hooks/useDocumentLanguage.ts`.
- Branding CSS variable application moved into `src/features/branding/hooks/useBrandingCssVars.ts`.
- Branding cache behavior moved into `src/features/branding/lib/branding-cache.ts`.
- the theme provider contract now lives under `src/features/branding/providers/*` instead of the old generic context bucket
- app-level provider composition now lives under `src/app/providers/*`

### Priority 4: Feature-Level API Adapters

This priority is largely complete at the page-boundary level.

Completed outcomes:

- Pages and route shells now consume feature APIs instead of importing generated hooks directly.
- `queryKey` leakage has been moved out of page-level code and into feature adapters.
- Home content now consumes feature-level adapters instead of reaching into the generated client directly.
- Public card and detail renderers for blog, projects, services, and clients now receive feature-facing view models instead of raw transport-shaped data.
- the remaining simple `date-fns` formatting was replaced with shared `Intl.DateTimeFormat` helpers

### Priority 5: Harden Admin and Branding Workflows

This priority is complete for the planned scope.

Completed outcomes:

- `useAdminSession()` exists and drives admin state.
- the admin route is a thin shell over a feature-owned page
- `AdminPage` now delegates login/logout/session orchestration to a dedicated page controller hook
- branding cache validation utilities exist and are shared with the pre-paint bootstrap path
- `BrandingPanel` now delegates save/upload/extraction orchestration to a dedicated controller hook
- backend guarantees were documented in `docs/admin-branding-backend-guarantees.md`
- tests cover branding save failure, branding upload failure, and admin session expiry
- app-route errors now have a dedicated boundary with fallback and reset behavior
- branding query state and admin session state now normalize transport shapes through feature-owned model helpers

### Priority 6: Replace Low-Fidelity Loading Gaps

This priority is effectively complete for the current home route.

Completed outcomes:

- the home route uses section-specific suspense fallbacks
- the user-visible blank-space loading gaps described in the original plan are no longer present in the main home path

## Optional Follow-Up Work

## 1. Expand Browser Coverage

The suite now has browser-level smoke coverage for public routing, localization, admin login failure, and contact validation.

Optional next additions:

- authenticated admin-session happy-path coverage
- branding upload and extraction browser coverage
- broader route integration checks across more public pages

## 2. Expand Route Failure Coverage

The app now has route error-boundary behavior plus dedicated tests. Additional integration coverage is optional rather than required.

Possible follow-up targets:

- data-failure UX after mount
- broader route-level fallback assertions through full-page navigation

## 3. Re-measure Bundle Weight Before Any More Tuning

The large vendor-surface reduction work is complete. Any further dependency or chunk work should start from a fresh measurement, not from the old plan assumptions.

## What Is No Longer A Real Gap

The following items from the original plan should be considered done or substantially done, and should not continue to be treated as active blockers:

- adding a test runner and first regression tests
- moving admin state behind `useAdminSession()`
- converting admin route handling into a thin page shell
- removing direct generated-hook imports from page files
- improving home suspense fallbacks
- extracting document language side effects out of `LanguageContext`
- hardening branding cache trust behavior

## Recommended Remaining Order

If the work continues, the remaining refactor plan should be executed in this order:

1. Expand Playwright from smoke coverage into authenticated and upload-heavy flows.
2. Add broader route-data failure integration coverage.
3. Re-measure bundle weight before deciding whether any further tuning is justified.

## Practical Conclusion

The refactoring plan is no longer in flight. The planned architectural work is complete.

What remains is optional hardening, not another migration:

- deepen browser coverage where it adds real protection
- expand route-data failure integration coverage where UX confidence is needed
- re-measure performance before reopening bundle work