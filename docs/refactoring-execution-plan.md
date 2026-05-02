# Refactoring Execution Plan

## Objective
The goal of this refactor is to move the frontend from a visually strong but operationally fragile marketing application into a maintainable, secure, and scalable production system. The current codebase works, but it relies on page-level monoliths, duplicated composition patterns, inconsistent async and data handling, and a weak admin and auth boundary. The refactor needs to reduce operational risk first, then establish architectural constraints that stop the same problems from reappearing.

Success means two things. Technically, the app has clear feature boundaries, one consistent data-access model, secure admin auth handling, smaller initial bundles, and automated quality gates. Product-wise, the site keeps its current visual quality and user behavior while becoming safer to extend, easier to debug, and faster to ship changes into without regressions.

---

## Critical Fixes (Do First - Blockers)

### 1. Remove admin token storage from browser localStorage
- Problem: Admin auth state is stored client-side in localStorage.
- Why it matters: Any XSS issue becomes credential theft. This is the highest-risk issue in the frontend.
- Exact fix approach: Replace token persistence with backend-managed HttpOnly session cookies. Remove frontend token read and write helpers. Add a `useAdminSession` query endpoint such as `/api/admin/session` to validate session state. Block admin rendering until session validation resolves.

### 2. Eliminate synchronous XHR from startup theming
- Problem: `index.html` blocks first paint with synchronous branding fetch.
- Why it matters: It is a hard performance anti-pattern, increases startup fragility, and duplicates branding state bootstrapping.
- Exact fix approach: Remove sync XHR entirely. Replace it with one of these, in order of preference:
  1. Server-injected theme variables in initial HTML
  2. Non-blocking inline bootstrap from cached payload only
  3. React Query branding fetch with optimistic cached CSS vars
  Keep a stale-safe cache if needed, but do not block the main thread.

### 3. Stop bypassing the shared API client
- Problem: Public pages use generated React Query hooks, but admin and branding use raw fetch.
- Why it matters: Error handling, auth behavior, retry logic, and request conventions are inconsistent.
- Exact fix approach: Move admin login, logout, branding update, upload URL requests, and color extraction into dedicated API modules that use the shared client. Raw `fetch` should only exist in the shared transport layer.

### 4. Reduce initial bundle pressure with route-level splitting
- Problem: All routes are imported eagerly and the build already warns on bundle size.
- Why it matters: The site is paying the full cost of pages the user may never visit.
- Exact fix approach: Lazy-load all non-home routes with `React.lazy` or route-level dynamic imports. Keep the home route synchronous. Add loading boundaries per route group.

### 5. Break the home page into bounded sections
- Problem: The home page is a monolith combining animation, marketing content, data fetches, and layout orchestration.
- Why it matters: It is the highest-maintenance page and the easiest place for regressions and render cost to accumulate.
- Exact fix approach: Split into section components plus page-specific hooks and content or config files. Move static content and remote image references out of the render body.

---

## Phase 1: Stabilization (Quick Wins)
**Timeline: 1–3 days**

### Task: Add route-level lazy loading
- Problem: The app loads every route up front.
- Solution: Convert all non-home page imports into dynamic imports in the router layer.
- Expected impact: Immediate bundle reduction and faster initial route load.

### Task: Remove dead imports and dead intent
- Problem: Files already contain unused imports and stale code paths.
- Solution: Remove unused imports like `useSpring` and unused query hooks. Enable `noUnusedLocals` and `noUnusedParameters` first before full TS strictness.
- Expected impact: Cleaner code, fewer false dependencies, easier refactor safety.

### Task: Fix navbar accessibility contract
- Problem: Mobile menu trigger lacks proper menu semantics.
- Solution: Add `aria-expanded`, `aria-controls`, and explicit menu state wiring. Ensure keyboard closing behavior works.
- Expected impact: Better accessibility compliance with low implementation cost.

### Task: Fix contact form input semantics
- Problem: Email and phone fields are generic inputs.
- Solution: Use `type="email"` and `type="tel"`, preserve validation schema, and ensure autofill and autocomplete hints are present.
- Expected impact: Better mobile UX, browser validation assist, accessibility improvement.

### Task: Revoke blob preview URLs in admin upload flow
- Problem: File preview object URLs are created without cleanup.
- Solution: Revoke preview URLs on replacement and unmount.
- Expected impact: Prevent small but real memory leaks in admin workflows.

### Task: Add linting and formatting baseline
- Problem: Code quality depends on manual discipline.
- Solution: Add ESLint with TypeScript, React hooks, and jsx-a11y rules. Add Prettier or standard formatter policy. Wire scripts into `package.json`.
- Expected impact: Stops quality drift before structural refactor begins.

---

## Phase 2: Structural Refactoring
**Timeline: 1–2 weeks**

### Task: Reorganize by feature boundary
- Problem: Current structure is shared-bucket heavy and page-centric.
- Solution: Move from `pages + shared folders` to `app / features / shared`. Start with `admin`, `branding`, `home`, `blog`, `projects`, `services`, and `contact`.
- Expected impact: Better ownership, cleaner imports, simpler future growth.

### Task: Extract page shell primitives
- Problem: Page wrappers and hero sections are duplicated across the app.
- Solution: Create reusable `PageShell`, `PageHero`, and `DetailPageLayout` primitives. Convert pages incrementally rather than all at once.
- Expected impact: Reduces duplication and stabilizes UI composition.

### Task: Decompose the home page
- Problem: Too much logic and markup is concentrated in one file.
- Solution: Split into:
  1. `HeroSection`
  2. `TickerStrip`
  3. `ServicesShowcase`
  4. `StatsBand`
  5. `AboutTeaser`
  6. `ClientsSection`
  7. `CTASection`
  Move copy and image references into a `marketing-content.ts` file.
- Expected impact: Smaller review surface, better testability, cleaner performance tuning.

### Task: Normalize admin into a feature module
- Problem: Admin dashboard, auth, uploads, and branding are mixed in one page.
- Solution: Split admin into:
  1. `api/`
  2. `hooks/`
  3. `components/`
  4. `pages/AdminPage.tsx`
  Separate session handling from dashboard rendering and branding management.
- Expected impact: Makes privileged flows auditable and maintainable.

### Task: Unify async state around React Query
- Problem: The app only partially uses React Query.
- Solution: Convert branding fetch and admin session state into query and mutation hooks. Wrap generated hooks in feature-level adapters so pages stop passing explicit query keys.
- Expected impact: One async model, better cache control, less page-level orchestration.

### Task: Isolate DOM side effects
- Problem: Language and branding providers both mutate document state directly.
- Solution: Move document language, direction, and CSS variable application into dedicated side-effect hooks used by thin providers.
- Expected impact: Providers become state containers instead of imperative controllers.

### Folder restructuring plan
```text
src/
  app/
    App.tsx
    router.tsx
    providers/
  features/
    admin/
    branding/
    home/
    services/
    projects/
    blog/
    contact/
  shared/
    ui/
    hooks/
    lib/
    config/
    types/
    assets/
```

### Component decomposition strategy
- Extract layout primitives first.
- Extract feature sections second.
- Extract data hooks third.
- Only after those are stable, move files physically to the new structure.

### State management improvements
- Keep Context only for cross-app presentation state.
- Move backend-backed mutable state to React Query.
- Remove auth decisions from local component state and derive them from validated session state.

---

## Phase 3: System Maturity
**Timeline: 2–4 weeks**

### Task: Build a consistent API boundary
- Focus: Scaling the system and standardizing integrations.
- Action: Create feature-level API wrappers over the generated client. Pages consume feature hooks, not transport-layer hooks directly.
- Result: API changes stop leaking across the UI.

### Task: Add domain mapping layer
- Focus: Prevent DTO coupling.
- Action: Introduce mapper functions from API response shapes to UI-facing view models where needed, especially in admin, blog, and project detail flows.
- Result: Safer API evolution and cleaner rendering code.

### Task: Optimize asset delivery
- Focus: Performance and ownership.
- Action: Replace remote Unsplash dependencies with owned optimized assets or a controlled CDN pipeline.
- Result: Better performance, fewer external dependencies, predictable visuals.

### Task: Introduce route and section loading strategy
- Focus: Progressive rendering.
- Action: Keep home critical path lean, defer below-the-fold sections where sensible, and load detail and admin and blog pages on demand.
- Result: Faster time-to-interactive and lower first-load cost.

### Task: Stabilize configuration and conventions
- Focus: Team scalability.
- Action: Add architecture notes, folder conventions, lint rules, and import rules that match the target structure.
- Result: Refactor gains persist instead of regressing.

---

## Phase 4: Production Hardening

### Task: Replace frontend auth assumptions
- Focus: Security.
- Action: Use server session validation for admin access, remove frontend token persistence, and require authenticated backend responses for admin bootstrap.
- Result: Frontend no longer holds privileged credentials.

### Task: Validate all branding inputs
- Focus: Data validation.
- Action: Ensure backend only accepts allowlisted color formats, URLs, and safe payload shapes. Treat all branding values as untrusted input.
- Result: Lower injection and broken-style risk.

### Task: Standardize error handling
- Focus: Reliability.
- Action: Use structured errors from the shared client. Add consistent mutation error states and user-facing fallback messages.
- Result: Fewer silent failures and easier diagnosis.

### Task: Audit `dangerouslySetInnerHTML` and privileged surfaces
- Focus: XSS prevention.
- Action: Review the chart utility use and any future HTML rendering path. Ban arbitrary HTML rendering unless sanitized.
- Result: Reduced XSS attack surface.

### Task: Add safe fallback behavior for branding and session failures
- Focus: Resilience.
- Action: Define explicit fallback rules for branding load failure, session expiration, and admin upload errors.
- Result: Predictable degraded behavior in production.

---

## Performance Optimization Plan

### Bundle size reduction strategy
- Lazy-load all non-home routes.
- Split home page into section-level modules.
- Remove dead imports and reduce page-local animation dependencies where not essential.
- Avoid loading admin-only dependencies on public routes.
- Add bundle analysis to CI or release checks.

### Lazy loading plan
- Keep `Home` eager.
- Lazy-load `About`, `Services`, `ServiceDetail`, `Projects`, `ProjectDetail`, `Clients`, `Blog`, `BlogDetail`, `Contact`, and `Admin`.
- Add route-level suspense fallbacks.
- Consider deferring below-the-fold sections on home if bundle pressure remains high.

### Rendering optimization
- Extract static content constants out of component bodies.
- Remove repeated inline object creation where it matters in hot sections.
- Audit `framer-motion` usage and keep animation only where it improves perceived quality.
- Avoid provider-driven rerender cascades by reducing imperative state churn.

---

## Testing Strategy

### What to test first
1. Admin session validation and logout behavior
2. Branding fetch, cache fallback, and CSS variable application
3. Contact form validation, mutation success, and error states
4. Route detail pages with invalid IDs
5. Language toggle updates to `lang` and `dir`
6. Mobile navbar open and close accessibility behavior

### Tools
- Vitest for unit and small integration tests
- React Testing Library for component and page behavior
- Playwright for browser-level smoke flows

### Coverage priorities
- First priority: privileged and stateful flows
- Second priority: async data and fallback logic
- Third priority: rendering regression coverage for shared shells and navigation
- Do not start with snapshot-heavy coverage of static marketing sections

---

## Architecture Target State
The target architecture is feature-based, with transport concerns hidden behind feature APIs and rendering split into reusable shells plus feature sections. `app/` owns bootstrapping and providers. `features/` owns domain behavior, hooks, view models, and page-specific components. `shared/` owns generic UI primitives and low-level utilities only.

Desired data flow:
1. Route enters feature page
2. Page calls feature hook
3. Feature hook calls feature API wrapper
4. Feature API wrapper uses shared client or generated client
5. Data is mapped into UI-friendly shape if necessary
6. Page composes shared layout primitives and feature components

Target separation of concerns:
- `app/`: routing, providers, global boot
- `features/`: domain logic and page composition
- `shared/`: generic UI and infrastructure
- No raw fetch in pages
- No auth logic in render components
- No DOM mutation embedded directly in business-state providers

Example structure:

```text
src/
  app/
    App.tsx
    router.tsx
    providers/
      QueryProvider.tsx
      ThemeProvider.tsx
      LanguageProvider.tsx
  features/
    admin/
      api/
        login.ts
        session.ts
        branding.ts
        uploads.ts
      hooks/
        useAdminSession.ts
        useBrandingSettings.ts
      components/
        AdminDashboard.tsx
        BrandingPanel.tsx
      pages/
        AdminPage.tsx
    home/
      components/
        HeroSection.tsx
        ServicesShowcase.tsx
        StatsBand.tsx
        ClientsSection.tsx
      data/
        marketing-content.ts
      pages/
        HomePage.tsx
    services/
      api/
      hooks/
      components/
      pages/
    projects/
      api/
      hooks/
      components/
      pages/
    blog/
      api/
      hooks/
      components/
      pages/
    contact/
      api/
      schema/
      components/
      pages/
    branding/
      api/
      hooks/
      model/
  shared/
    ui/
    hooks/
    lib/
    config/
    types/
    assets/
```

---

## Execution Roadmap

### Phase 0: Blockers
- [ ] Replace localStorage-based admin auth with backend session validation
- [ ] Remove synchronous XHR from startup theming
- [ ] Move admin and branding API calls onto the shared client
- [ ] Add route-level lazy loading for all non-home pages

### Phase 1: Stabilization
- [ ] Add ESLint with TypeScript, React hooks, and accessibility rules
- [ ] Add formatting policy and scripts
- [ ] Enable `noUnusedLocals` and `noUnusedParameters`
- [ ] Remove dead imports and dead code paths
- [ ] Fix mobile navbar accessibility attributes and keyboard behavior
- [ ] Change contact inputs to semantic field types
- [ ] Revoke admin upload object URLs on cleanup

### Phase 2: Structural Refactoring
- [ ] Create `app / features / shared` target structure
- [ ] Extract `PageShell`, `PageHero`, and `DetailPageLayout`
- [ ] Split `home.tsx` into feature sections
- [ ] Move marketing content and image definitions into data or config files
- [ ] Split admin page into session, dashboard, and branding modules
- [ ] Convert branding flow into query and mutation hooks
- [ ] Isolate document language and branding CSS side effects into dedicated hooks

### Phase 3: System Maturity
- [ ] Add feature-level API wrappers over generated hooks
- [ ] Introduce DTO-to-view-model mapping where pages are tightly coupled to transport shapes
- [ ] Replace remote marketing images with owned optimized assets
- [ ] Add bundle analysis and performance budget checks
- [ ] Document architecture conventions for contributors

### Phase 4: Production Hardening
- [ ] Add tests for admin session flow
- [ ] Add tests for branding fallback and theme application
- [ ] Add tests for contact form success and error behavior
- [ ] Add tests for invalid detail routes
- [ ] Add Playwright smoke coverage for public nav and admin access rules
- [ ] Audit HTML injection surfaces and branding input validation
- [ ] Standardize user-facing async error handling across features

---

## Anti-Patterns to Eliminate
- Raw `fetch` inside pages and context providers
- Admin auth tokens stored in localStorage
- Synchronous XHR during HTML bootstrap
- Page files that mix layout, content, data fetching, animation, and domain logic
- Repeated page shells implemented by copy and paste
- Providers that both own state and directly orchestrate DOM mutations
- Generated transport hooks consumed directly across page components
- No-test delivery for auth, branding, and form flows
- External marketing assets hardcoded in render logic
- Global config decisions applied bluntly to all queries without feature-level intent

---

## Expected Outcome

### Before
- Admin auth is unsafe
- Branding bootstrapping is duplicated and blocking
- Initial bundle is heavier than necessary
- Pages are monolithic and repetitive
- Async and data behavior is inconsistent
- There are no meaningful automated safety nets

### After
- Admin access is session-based and auditable
- Branding is loaded through one non-blocking model
- Public routes load only what they need
- Pages are composed from reusable shells and feature sections
- Data access is consistent and isolated from rendering
- Tests cover the highest-risk flows
- Team onboarding and feature extension become materially easier

### Impact by dimension
- Maintainability: high improvement
- Performance: medium-to-high improvement
- Scalability: high improvement
- Security: critical improvement
- Delivery confidence: high improvement