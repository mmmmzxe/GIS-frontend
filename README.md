# 🚀 GIS Website Standalone

## 📌 Overview

GIS Website Standalone is the production-oriented frontend for Global Integrated Systems. It delivers the public marketing site, service and project discovery flows, contact funnel, multilingual experience, and the admin surface used for branding and content-adjacent operational workflows.

This repository is designed for engineers joining an existing codebase and needing to become productive quickly. The frontend is decoupled from the original workspace setup and uses a local vendored API client under `src/lib`, so it can be developed and validated independently.

Key capabilities:

- Public marketing site for services, projects, clients, blog, and company pages
- English and Arabic localization with direction-aware UI behavior
- Admin login and branding management workflows
- Feature-based frontend architecture with shared app and UI boundaries
- Unit/integration coverage with Vitest and browser smoke coverage with Playwright
- Vite-powered development and production build pipeline

---

## 🧱 Tech Stack

Frontend:

- React 19
- TypeScript
- Vite 7
- Wouter for routing
- TanStack React Query for server-state management
- Tailwind CSS 4 for styling
- Zod for contact-form validation
- Lucide React for icons

Quality and DX:

- ESLint 10
- Vitest
- Testing Library
- Playwright
- pnpm

API integration:

- Local vendored transport client in `src/lib/generated/*`
- Custom fetch wrapper in `src/lib/custom-fetch.ts`
- Environment-driven API base and Vite dev proxy support

---

## 📁 Project Structure

```bash
front-end/
	public/                  # Static assets copied directly into the build
	src/
		app/                   # App-level composition: providers, router, runtime boundaries
		components/            # Legacy shared UI and layout components still used across features
		features/              # Feature-first modules: pages, APIs, hooks, content, models, tests
		i18n/                  # Language state, translations, direction handling
		lib/                   # API base config, transport client, fetch wrapper, utilities
		shared/                # Reusable cross-feature building blocks and shared hooks/utilities
		test/                  # Test setup for Vitest
		App.tsx                # Root app composition
		main.tsx               # Bootstraps React and configures API base URL
	test/
		e2e/                   # Playwright smoke tests
	dist/public/             # Production build output
	vite.config.ts           # Vite dev/build configuration and manual chunking
	playwright.config.ts     # Playwright configuration and dev server wiring
```

How to read the codebase:

- Start in `src/app/*` to understand runtime composition.
- Go to `src/features/*` for business logic and route ownership.
- Use `src/shared/*` for reusable cross-feature primitives.
- Use `src/lib/*` for transport and API boundary behavior.

---

## ⚡ Quick Start

### Prerequisites

Make sure you have:

- Node.js 20+
- pnpm 10+
- A reachable backend API, either local or remote

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure environment

Create a `.env` file in `front-end/`.

Typical local setup:

```env
VITE_API_BASE_URL=
VITE_API_PROXY_TARGET=http://localhost:8080
```

Use this when running the frontend locally against a backend on port `8080`. Leaving `VITE_API_BASE_URL` empty keeps browser requests same-origin (`/api`) while Vite proxies them during local development.

If you are targeting a deployed backend directly from the browser:

```env
VITE_API_BASE_URL=https://your-api-host
VITE_API_PROXY_TARGET=https://your-api-host
```

### 3. Start the dev server

```bash
pnpm dev
```

Frontend URL:

- Dev: `http://localhost:5173`

### 4. Verify the project boots cleanly

```bash
pnpm lint
pnpm typecheck
pnpm test
```

### 5. Run browser smoke tests

On a fresh machine, install Playwright browsers once:

```bash
pnpm exec playwright install chromium
```

Then run:

```bash
pnpm test:e2e
```

---

## 🔧 Available Scripts

| Script | Purpose |
|---|---|
| `pnpm dev` | Starts the Vite development server on port `5173` |
| `pnpm build` | Produces the production build in `dist/public` |
| `pnpm serve` | Serves the production build locally on port `4173` |
| `pnpm typecheck` | Runs TypeScript type-checking without emitting files |
| `pnpm lint` | Runs ESLint across the project |
| `pnpm lint:fix` | Automatically fixes lint issues where possible |
| `pnpm test` | Runs the Vitest suite against `src/**/*` tests |
| `pnpm test:e2e` | Runs Playwright browser smoke tests |

Recommended local validation before opening a PR:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm test:e2e
```

---

## 🌐 Environment Variables

| Variable | Required | Description |
|---|---|---|
| `VITE_API_BASE_URL` | No | Browser-side API base URL. Leave empty to use same-origin `/api`. |
| `VITE_API_PROXY_TARGET` | No | Target used by the Vite dev proxy for `/api` requests. Defaults to `http://localhost:8080`. |

How the app resolves the API base:

- `src/main.tsx` calls `setBaseUrl(getApiBase() || null)` during bootstrap.
- `src/lib/api-base.ts` strips trailing slashes from `VITE_API_BASE_URL`.
- When `VITE_API_BASE_URL` is empty, the frontend uses relative `/api` requests.
- In local development, Vite proxies `/api` to `VITE_API_PROXY_TARGET`.

---

## 🏗️ Architecture Notes

### App Composition

The application bootstraps through `src/main.tsx`, then renders the root app in `src/App.tsx`.

Current app composition responsibilities:

- `src/app/providers/AppProviders.tsx`: React Query, theme, and language providers
- `src/app/router/AppRouter.tsx`: route registry and lazy-loaded pages
- `src/app/router/AppRouteErrorBoundary.tsx`: route-level crash protection with reset behavior
- `src/components/layout/Layout.tsx`: global shell layout

### Feature Ownership

The codebase is organized around feature folders instead of page-centric sprawl. Each feature can own:

- page components
- server-state hooks
- models and adapters
- static content
- local tests

Examples:

- `src/features/home/*`
- `src/features/services/*`
- `src/features/admin/*`
- `src/features/branding/*`

### Shared Boundaries

Use these rules when adding code:

- Put app runtime composition in `src/app/*`
- Put business-specific UI and logic in the owning `src/features/<feature>/*`
- Put cross-feature reusable code in `src/shared/*`
- Put transport and low-level API utilities in `src/lib/*`

### Data Flow

The frontend intentionally keeps transport concerns away from page components:

- transport clients live in `src/lib/generated/*` and `src/lib/admin-client.ts`
- feature APIs wrap transport details and expose app-facing hooks
- feature models normalize backend payloads before they reach the UI

This separation is important. New code should preserve it.

---

## 🧪 Testing Strategy

### Unit and integration tests

Vitest and Testing Library cover key user-facing and architectural behavior, including:

- route error boundary behavior
- language switching
- admin login/session behavior
- branding save flows
- contact form validation and submission behavior
- invalid detail-route handling

Run with:

```bash
pnpm test
```

### Browser smoke tests

Playwright currently validates:

- public routing and language switching
- admin invalid login flow
- client-side contact validation

Run with:

```bash
pnpm test:e2e
```

If Playwright fails on a fresh environment, install browsers first:

```bash
pnpm exec playwright install chromium
```

---

## 🚦Developer Workflow

Recommended onboarding path for a new engineer:

1. Run the app locally and confirm the homepage, admin page, and contact page load.
2. Read `src/App.tsx`, `src/app/providers/AppProviders.tsx`, and `src/app/router/AppRouter.tsx`.
3. Pick one feature folder and trace page → API hook → model → transport client.
4. Run the test suite before making changes so you know the local baseline.
5. Make changes inside the owning feature boundary first; only move code to `shared/*` if it is truly cross-feature.

Recommended change flow:

1. Create or update code in the relevant feature.
2. Add or update tests near the affected feature.
3. Run `pnpm lint`, `pnpm typecheck`, and `pnpm test`.
4. Run `pnpm test:e2e` for route, auth, or form changes.
5. Run `pnpm build` before opening a PR.

---

## 🤝 Contributing Guidelines

When contributing, prefer these project conventions:

- Keep page files thin and push logic into feature hooks or models.
- Avoid importing generated API hooks or DTOs directly into page components.
- Preserve the feature-first structure instead of creating new global buckets.
- Add tests for behavior changes, not just implementation details.
- Keep shared abstractions small and justified.

Before opening a PR, verify:

- the affected flow works locally
- lint, typecheck, tests, and build are green
- new code follows the existing architecture boundaries
- environment assumptions are documented if they changed

---

## 🐛 Troubleshooting

### The app loads but API calls fail locally

Check:

- your backend is running
- `VITE_API_PROXY_TARGET` points to the correct backend host
- `VITE_API_BASE_URL` is empty for same-origin proxy mode, or correct for direct browser mode

### The dev server starts but routes look broken

Check whether a feature route is throwing inside the lazy-loaded page. The app uses a route error boundary, so failures will surface as a visible fallback instead of crashing the entire shell.

### Playwright fails on a new machine

Install the browser runtime:

```bash
pnpm exec playwright install chromium
```

### TypeScript path aliases are not resolving

The project uses the `@/*` alias mapped to `src/*`. Make sure your editor picked up the local TypeScript project and that dependencies are installed.

---

## 📦 Production Build Notes

The production build is created with:

```bash
pnpm build
```

Build output goes to:

```bash
dist/public
```

Vite currently separates several dependency surfaces into explicit chunks, including:

- `vendor`
- `react-query`
- `icons`
- `contact-form`

This is intentional and should be preserved unless a measured performance reason justifies changing it.

---

## 📬 Support for New Developers

If you are onboarding to this project, the fastest path to productivity is:

1. Boot the app and backend locally.
2. Run the full validation pipeline once.
3. Read the app boundary files.
4. Work from feature folders inward.
5. Keep transport, feature, and shared concerns separated.

That should get a new engineer to useful contribution level in well under an hour.
