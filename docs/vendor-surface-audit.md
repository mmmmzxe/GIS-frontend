# Vendor Surface Audit

## April 21, 2026

This pass targeted dependencies that were installed and chunked into the frontend build but had no live imports from application routes or shared runtime modules.

### Motion Reduction Follow-Up

After the dead-dependency cleanup, a targeted `framer-motion` pass removed low-value motion usage from always-loaded shell pieces and shared content primitives:

- `src/components/layout/Navbar.tsx`
- `src/components/WhatsAppButton.tsx`
- `src/components/layout/PageHero.tsx`
- `src/components/content/ProjectCard.tsx`
- `src/components/content/BlogPostCard.tsx`

That follow-up reduced the dedicated motion chunk from roughly `40.87 kB` to `37.03 kB` before gzip, and from roughly `14.25 kB` to `12.80 kB` after gzip.

### Home Motion Reduction Follow-Up

The next pass removed decorative motion from home section reveals, tickers, marquees, and number counters while keeping the hero parallax and higher-value page animations intact:

- `src/components/home/FadeSection.tsx`
- `src/components/home/ServicesSection.tsx`
- `src/components/home/AboutTeaserSection.tsx`
- `src/components/home/ProjectsShowcaseSection.tsx`
- `src/components/home/ClientsMarqueeSection.tsx`
- `src/components/home/NumbersBand.tsx`
- `src/components/home/TickerStrip.tsx`
- `src/components/home/Counter.tsx`

That brought the motion chunk down again from roughly `37.03 kB` to `36.27 kB` before gzip, and from roughly `12.80 kB` to `12.56 kB` after gzip.

### Public Page Motion Follow-Up

Another pass removed decorative `framer-motion` usage from:

- `src/pages/about.tsx`
- `src/pages/contact.tsx`
- `src/pages/clients.tsx`
- `src/components/content/ServiceCard.tsx`

This reduced several individual route chunks such as `about`, `clients`, and `services`, but it did **not** materially change the shared `motion` chunk. That indicates the remaining shared motion cost is concentrated in still-live features such as the homepage hero, admin interactions, and detail-page animations rather than these static public-page reveals.

### Second Sweep

After the initial cleanup, a deeper inbound-import audit of `src/components/ui` removed another dead set of generated wrappers and package dependencies that had zero runtime consumers.

### UI Vendor Reachability Sweep

After the motion cleanup, a final reachability pass removed the remaining unused UI wrappers that were still keeping a small Radix surface alive.

This did **not** materially reduce the `ui-vendor` JavaScript chunk, which means the remaining shared Radix cost is tied to components that are still live. It did, however, further reduce generated CSS and remove more unused wrapper maintenance overhead.

### Dead Radix Surface Removal

After the feature-boundary cleanup stabilized, another reachability pass confirmed that the old tooltip and sidebar-related UI wrappers were no longer imported by the live app:

- `src/components/ui/sidebar.tsx`
- `src/components/ui/sheet.tsx`
- `src/components/ui/tooltip.tsx`
- the global `TooltipProvider` mount in `src/App.tsx`

That pass also removed the matching unused Radix packages from the frontend dependency set.

This materially reduced both CSS and shared vendor reachability:

- main CSS asset dropped from `103.39 kB` to `86.95 kB` before gzip
- `ui-vendor` dropped from `35.15 kB` to `24.25 kB` before gzip
- main `vendor` dropped from `369.80 kB` to `346.95 kB` before gzip

The `forms` and `motion` chunks were effectively unchanged, which confirms that the remaining cost there is live runtime code rather than dead wrapper surface.

### Contact Form Stack Reduction

The next pass targeted the `forms` chunk directly. The live frontend no longer needed `react-hook-form`, `@hookform/resolvers`, or the custom `src/components/ui/form.tsx` wrapper stack, because the only remaining consumer was the contact page.

That pass:

- rewrote `src/features/contact/pages/ContactPage.tsx` to use local form state with `zod` validation
- removed the dead helper wrappers:
	- `src/components/ui/form.tsx`
	- `src/components/ui/field.tsx`
	- `src/components/ui/label.tsx`
	- `src/components/ui/separator.tsx`
- removed the matching unused dependencies from `package.json`

The first follow-up build showed that removing the manual `forms` chunk rule entirely pushed `zod` back into the main `vendor` chunk, which was worse for the public path. That change was reverted and replaced with a narrower route-scoped chunk for `zod` only.

The final measured outcome of the pass was:

- main CSS asset dropped from `86.95 kB` to `81.83 kB` before gzip
- the old `forms` chunk dropped from `83.59 kB` to `52.92 kB` before gzip
- the contact route chunk dropped from `7.17 kB` to `6.69 kB` before gzip
- main `vendor` stayed at `346.95 kB` before gzip after restoring the dedicated validation chunk

This confirms that the largest remaining part of the old forms cost was the removed form library stack rather than the contact page UI itself.

### Final Motion Removal

The final animation pass removed the remaining low-value motion wrappers from admin and detail routes, then replaced the homepage hero's `framer-motion` parallax and reveal logic with native scroll state plus CSS transitions/keyframes:

- `src/features/admin/components/AdminDashboard.tsx`
- `src/features/branding/components/BrandingPanel.tsx`
- `src/features/blog/pages/BlogDetailPage.tsx`
- `src/features/projects/pages/ProjectDetailPage.tsx`
- `src/features/services/pages/ServiceDetailPage.tsx`
- `src/features/home/components/HeroSection.tsx`

That first reduced some individual route chunks without changing the shared motion chunk, which confirmed that the homepage hero was the controlling path. After the hero rewrite and package removal, the dedicated `motion` chunk disappeared entirely.

The final measured outcome of the pass was:

- main CSS asset increased slightly from `81.83 kB` to `82.03 kB` before gzip
- the dedicated `motion` chunk was removed entirely
- main `vendor` dropped from `346.95 kB` to `251.66 kB` before gzip
- the home entry chunk (`index`) rose modestly from `45.26 kB` to `45.90 kB` before gzip

This is a clear net win: the app traded a tiny amount of route-local CSS and JS for the removal of a large shared runtime dependency from the public path.

### Final Radix Removal

The next pass targeted the remaining `ui-vendor` chunk directly. A reachability check showed that the only live Radix runtime left was:

- `@radix-ui/react-toast` through the global toaster
- `@radix-ui/react-slot` through `Button`'s unused `asChild` support

That pass:

- replaced the Radix toast wrapper with a lightweight local toaster implementation
- removed the unused `Button.asChild` path
- removed the final Radix dependencies from `package.json`
- removed the dedicated `ui-vendor` manual chunk rule from `vite.config.ts`

The measured outcome of the pass was:

- main CSS asset dropped from `82.06 kB` to `77.31 kB` before gzip
- the dedicated `ui-vendor` chunk was removed entirely
- main entry chunk (`index`) dropped from `46.74 kB` to `44.80 kB` before gzip
- main `vendor` stayed effectively flat at `251.62 kB` before gzip

This is another clear win: the frontend no longer carries a separate shared Radix runtime slice just for notifications and an unused button abstraction path.

### Final Date Formatting Removal

The next pass targeted the `date-utils` chunk directly. A reachability check showed that `date-fns` was only still live in three simple display-formatting call sites:

- `src/components/content/BlogPostCard.tsx`
- `src/features/blog/model/blogPostDetail.ts`
- `src/features/projects/model/projectDetail.ts`

That pass:

- replaced the remaining `date-fns` formatting with a small shared `Intl.DateTimeFormat` helper
- kept the formatting behavior at the UI/model boundary instead of pulling date logic back into render code

The measured outcome of the pass was:

- the dedicated `date-utils` chunk was removed entirely
- the main entry chunk rose slightly from `44.80 kB` to `45.01 kB` before gzip
- main `vendor` stayed effectively flat at `251.62 kB` before gzip
- route chunks that used formatted dates grew only marginally

This is a good trade: the app no longer carries a dedicated date-library chunk for trivial formatting, and the replacement remains readable and localized.

## Removed Dead UI Vendor Paths

- `react-day-picker`
- `embla-carousel-react`
- `recharts`
- `react-resizable-panels`
- `next-themes`
- `react-icons`
- `sonner`
- `vaul`
- `@radix-ui/react-accordion`
- `@radix-ui/react-aspect-ratio`
- `@radix-ui/react-avatar`
- `@radix-ui/react-checkbox`
- `@radix-ui/react-collapsible`
- `@radix-ui/react-context-menu`
- `@radix-ui/react-dropdown-menu`
- `@radix-ui/react-hover-card`
- `@radix-ui/react-menubar`
- `@radix-ui/react-navigation-menu`
- `@radix-ui/react-popover`
- `@radix-ui/react-progress`
- `@radix-ui/react-radio-group`
- `@radix-ui/react-scroll-area`
- `@radix-ui/react-select`
- `@radix-ui/react-slider`
- `@radix-ui/react-switch`
- `@radix-ui/react-alert-dialog`
- `@radix-ui/react-tabs`
- `@radix-ui/react-toggle`
- `@radix-ui/react-toggle-group`
- `cmdk`
- `input-otp`
- `@types/lodash`

## Removed Unused UI Wrappers

- `src/components/ui/calendar.tsx`
- `src/components/ui/carousel.tsx`
- `src/components/ui/chart.tsx`
- `src/components/ui/drawer.tsx`
- `src/components/ui/resizable.tsx`
- `src/components/ui/sonner.tsx`
- `src/components/ui/accordion.tsx`
- `src/components/ui/aspect-ratio.tsx`
- `src/components/ui/avatar.tsx`
- `src/components/ui/badge.tsx`
- `src/components/ui/breadcrumb.tsx`
- `src/components/ui/checkbox.tsx`
- `src/components/ui/collapsible.tsx`
- `src/components/ui/command.tsx`
- `src/components/ui/context-menu.tsx`
- `src/components/ui/dropdown-menu.tsx`
- `src/components/ui/empty.tsx`
- `src/components/ui/hover-card.tsx`
- `src/components/ui/input-otp.tsx`
- `src/components/ui/kbd.tsx`
- `src/components/ui/menubar.tsx`
- `src/components/ui/navigation-menu.tsx`
- `src/components/ui/popover.tsx`
- `src/components/ui/progress.tsx`
- `src/components/ui/radio-group.tsx`
- `src/components/ui/scroll-area.tsx`
- `src/components/ui/select.tsx`
- `src/components/ui/slider.tsx`
- `src/components/ui/spinner.tsx`
- `src/components/ui/switch.tsx`
- `src/components/ui/table.tsx`
- `src/components/ui/alert-dialog.tsx`
- `src/components/ui/alert.tsx`
- `src/components/ui/button-group.tsx`
- `src/components/ui/dialog.tsx`
- `src/components/ui/input-group.tsx`
- `src/components/ui/item.tsx`
- `src/components/ui/pagination.tsx`
- `src/components/ui/tabs.tsx`
- `src/components/ui/toggle.tsx`
- `src/components/ui/toggle-group.tsx`

These files had no inbound imports from the current app code, but their packages were still present in `package.json` and accounted for in the Vite manual chunking rules.

## Remaining Heavy Runtime Areas

- `zod`: currently isolated into the route-scoped `contact-form` chunk.
- main `vendor`: still the largest always-loaded runtime area.

## Measured Results So Far

- Main CSS asset dropped from about `141.03 kB` to `115.36 kB` before gzip.
- Main CSS asset dropped further to about `103.39 kB` before gzip after the final UI wrapper sweep.
- Main CSS asset dropped again to about `86.95 kB` before gzip after removing the dead tooltip/sidebar Radix surface.
- Main CSS asset dropped again to about `81.83 kB` before gzip after removing the contact form library stack.
- Main CSS asset changed slightly to about `82.03 kB` before gzip after removing the final motion runtime.
- Main CSS asset dropped again to about `77.31 kB` before gzip after removing the final Radix runtime.
- Motion chunk dropped from about `40.87 kB` to `36.27 kB` before gzip before being removed entirely.
- `ui-vendor` dropped from about `35.15 kB` to `24.25 kB` before gzip.
- `ui-vendor` was then removed entirely.
- `date-utils` was then removed entirely.
- Main `vendor` dropped from about `369.80 kB` to `346.95 kB`, then to `251.66 kB` before gzip.
- The remaining contact validation chunk dropped from about `83.59 kB` to `52.92 kB` before gzip.
- Remaining largest unchanged areas are now the main `vendor` chunk and the route-scoped `contact-form` slice.

## Suggested Next Pass

1. Investigate whether any remaining `vendor` weight can be moved off the always-loaded public path without damaging route caching.
2. Decide whether the `contact-form` chunk should remain isolated around `zod` or be replaced with lighter local validation if that path needs further shrinking.