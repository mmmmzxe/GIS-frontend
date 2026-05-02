# Next Iteration Refactoring Plan

## Objective
The first refactor pass improved safety, bundle behavior, code reuse, and tooling, but it stopped before the codebase became truly scalable. The next iteration should not be a rewrite. It should finish the architectural work that is still incomplete: feature boundaries, provider cleanup, API-layer consistency, test coverage, and harder guarantees around privileged flows.

This plan assumes the current codebase already has:
- route-level lazy loading
- shared page and detail layout primitives
- decomposed home page sections
- shared content cards for list pages
- cookie or session-oriented admin requests through the shared fetch layer
- working `typecheck`, `lint`, and `build`

The goal now is to turn those improvements into a stable, maintainable frontend architecture.

---

## Current State Summary

### What is already improved
- `src/App.tsx` now lazy-loads non-home routes.
- `vite.config.ts` now uses manual chunking and no longer emits the previous large entry-chunk warning.
- Shared layout primitives exist under `src/components/layout`.
- Home page decomposition exists under `src/components/home`.
- Shared content cards exist under `src/components/content`.
- Admin login, overview, and branding UI have been extracted into `src/components/admin`.
- Tooling is stricter: lint scripts exist and TypeScript now enforces `strictNullChecks`, `noUnusedLocals`, and `noUnusedParameters`.

### What is still structurally weak
- The repository is still organized by shared buckets (`components`, `pages`, `context`, `lib`) instead of feature boundaries.
- `ThemeContext` still mixes state exposure, cache fallback, DOM mutation, and runtime branding application.
- `LanguageContext` still duplicates document-side effects.
- Pages still depend directly on generated API hooks rather than feature-level adapters.
- The admin flow is safer than before, but it is still orchestrated at the page layer and not encapsulated as a full feature module.
- The project still has no tests.

---

## Refactoring Priorities

### Priority 1: Add Regression Protection
This is the highest-leverage next step.

#### Why
The codebase has now had multiple structural passes. Without tests, every next refactor becomes a manual verification exercise.

#### Deliverables
- Add `vitest` and React Testing Library.
- Add a `test` script to `package.json`.
- Add smoke integration tests for:
  - admin session check and login failure state
  - branding fetch fallback behavior in `ThemeContext`
  - contact form success and error flows
  - invalid route detail pages
  - language switch updating `lang` and `dir`
  - navbar mobile open/close behavior

#### Exit Criteria
- At least 5 to 8 meaningful tests exist and pass in CI or local validation.
- The most recently refactored flows are covered first, not low-value static rendering.

---

### Priority 2: Finish the Feature Boundary Migration
The current repo is cleaner, but not yet scalable.

#### Why
The current structure still spreads domain logic across `pages`, `context`, `components`, and `lib`. Reusable components alone do not create ownership boundaries.

#### Target Structure

```text
src/
  app/
    App.tsx
    router.tsx
    providers/
  features/
    admin/
      api/
      hooks/
      components/
      pages/
    branding/
      api/
      hooks/
      model/
    blog/
      api/
      hooks/
      components/
      pages/
    projects/
      api/
      hooks/
      components/
      pages/
    services/
      api/
      hooks/
      components/
      pages/
    contact/
      api/
      components/
      pages/
    home/
      components/
      content/
      pages/
  shared/
    ui/
    layout/
    hooks/
    lib/
    types/
```

#### Implementation Order
1. Move `admin` and `branding` first.
2. Move `blog`, `projects`, and `services` second.
3. Move `home` last, because it is already split and less risky.

#### Exit Criteria
- `pages` stops being the primary home for feature logic.
- The majority of feature-specific components and async logic are colocated.

---

### Priority 3: Separate Provider State from DOM Side Effects

#### Why
`ThemeContext` and `LanguageContext` still behave like imperative controllers. That makes them harder to reason about and harder to test.

#### Current Problems
- `src/context/ThemeContext.tsx` does all of the following:
  - fetches branding
  - normalizes branding
  - applies CSS custom properties
  - reads localStorage fallback
  - writes localStorage cache
- `src/i18n/LanguageContext.tsx` updates document `lang` and `dir` in both setter code and an effect.

#### Refactor Goal
Split into:
- state provider
- side-effect hooks
- cache utilities

#### Proposed Extraction
- `src/features/branding/hooks/useBrandingCssVars.ts`
- `src/features/branding/lib/branding-cache.ts`
- `src/features/branding/model/normalize-branding.ts`
- `src/shared/hooks/useDocumentLanguage.ts`

#### Exit Criteria
- Providers expose state and commands only.
- DOM mutation is isolated and testable.

---

### Priority 4: Introduce Feature-Level API Adapters

#### Why
The app now uses generated API hooks more consistently, but the UI still depends directly on transport-layer shapes and query configuration details.

#### Current Problems
- Pages still import generated hooks directly.
- `queryKey` knowledge leaks into page-level code.
- DTO shapes are consumed directly in rendering logic.

#### Refactor Goal
Wrap generated hooks inside feature APIs.

#### Example Direction
- `features/blog/api/useBlogPosts.ts`
- `features/projects/api/useProjects.ts`
- `features/services/api/useServices.ts`
- `features/admin/api/useAdminSession.ts`
- `features/branding/api/useBrandingSettings.ts`

#### Add View-Model Mapping Where Useful
Especially for:
- project cards
- blog post cards
- admin summary cards
- branding settings state

#### Exit Criteria
- Pages and feature components import feature hooks, not generated transport hooks.
- Query options and DTO normalization move out of render layers.

---

### Priority 5: Harden Admin and Branding Workflows

#### Why
The highest-risk issue was fixed, but the privileged workflow is still not mature enough.

#### Current Gaps
- Admin session handling still lives in `src/pages/admin.tsx`.
- Branding bootstrap still trusts cached client payloads before React mount.
- There is no visible test coverage for admin session expiration or branding mutation flows.

#### Refactor Goal
Move from “safer than before” to “auditable and predictable.”

#### Concrete Tasks
- Create `useAdminSession()` query hook and stop managing auth flags manually in the admin page.
- Convert admin page into a thin route shell that renders feature-owned components.
- Introduce explicit branding cache validation utilities instead of ad hoc localStorage reads.
- Document expected backend guarantees for:
  - CSRF protection
  - cookie settings
  - branding input validation
  - upload authorization

#### Exit Criteria
- Admin state is derived from a single session source.
- Branding bootstrap has one clear fallback strategy, not layered ad hoc behavior.

---

### Priority 6: Replace Low-Fidelity Loading Gaps with Intentional UX

#### Why
Performance improved, but the current async boundaries sometimes render blank vertical space instead of meaningful loading states.

#### Current Example
- `src/pages/home.tsx` uses height-only suspense fallbacks for lazy sections.

#### Refactor Goal
Preserve chunking gains without degrading perceived quality.

#### Tasks
- Replace blank placeholders with section-specific loading states.
- Reuse `ContentGridSkeleton` where applicable.
- Add one shared marketing-section skeleton for home page sections.

#### Exit Criteria
- No prominent empty-space fallbacks remain in user-visible key paths.

---

### Priority 7: Narrow the Vendor Surface

#### Why
The bundle warning is gone, but shared vendor weight is still high for the project type.

#### Tasks
- Run a bundle analysis pass after the feature migration.
- Identify whether `framer-motion`, `date-fns`, chart code, or admin-only dependencies are leaking into the public path more than necessary.
- Defer or isolate dependencies that are not needed in public routes.
- Audit whether all current UI dependencies are actually used.

#### Important Constraint
Do not optimize vendor splitting again before feature boundaries and tests are in place. Otherwise you risk tuning around an unstable architecture.

---

## Suggested Delivery Phases

### Phase A: Safety Net
Timeline: 2 to 4 days

- Add test runner and first regression tests.
- Add a minimal CI or documented validation pipeline:
  - `pnpm run typecheck`
  - `pnpm run lint`
  - `pnpm run test`
  - `pnpm run build`

### Phase B: Core Architecture
Timeline: 1 to 2 weeks

- Move `admin` and `branding` into feature modules.
- Extract provider side-effect hooks.
- Add feature API adapters.
- Reduce page files to route shells.

### Phase C: UX and Performance Refinement
Timeline: 3 to 5 days

- Replace blank suspense fallbacks.
- Run bundle analysis.
- Remove unnecessary vendor dependencies or shift them to route-specific paths.

### Phase D: Hardening
Timeline: 3 to 5 days

- Add admin and branding edge-case tests.
- Audit cached branding trust boundaries.
- Add lightweight architectural documentation for contributors.

---

## File-Level Focus Areas

### Highest Priority Files
- `src/context/ThemeContext.tsx`
- `src/i18n/LanguageContext.tsx`
- `src/pages/admin.tsx`
- `src/components/admin/BrandingPanel.tsx`
- `src/App.tsx`
- `src/pages/home.tsx`

### Structural Targets
- Move feature logic out of:
  - `src/pages/*`
  - `src/context/*`
- Into:
  - `src/features/*`
  - `src/shared/*`

---

## Definition of Success
This next iteration is successful if all of the following are true:

- The project has at least a minimal automated regression suite.
- `admin`, `branding`, `blog`, `projects`, and `services` have feature-owned boundaries.
- Providers no longer mix state and DOM mutation responsibilities.
- Pages are mostly route shells or simple composition layers.
- Generated transport hooks are no longer imported directly across page files.
- The admin and branding flows are easier to audit and safer to change.
- Performance remains stable or improves after the structural migration.

---

## Recommended Order of Execution
1. Add tests.
2. Move `admin` and `branding` into feature modules.
3. Extract provider side effects and cache utilities.
4. Add feature-level API hooks and view-model mapping.
5. Migrate `blog`, `projects`, and `services` onto those feature boundaries.
6. Replace low-fidelity loading states.
7. Run bundle analysis and dependency reduction.

This order matters. Testing and architecture should come before the next round of performance micro-optimizations.