# Type Safety & Docs Cleanup v5.9.1 - 2026-11-26

- **Fixes**:
  - A catalog link with a filter type that does not exist, such as `/catalog/foo/romance`,
    now falls back to "All covers" instead of keeping the unknown filter active.
  - The app checks the saved favorites and theme when it loads. A stored favorites value
    that is not a list of titles no longer turns into one favorite per character, and an
    unknown theme falls back to the system preference.

- **API**:
  - CI now type-checks `api/` before the smoke test. `tsx` runs the API without checking
    types and the frontend build does not compile it, so a type error there used to reach
    production unnoticed.
  - The API compiles under the same strict options as the frontend, plus checks for
    unused code and unchecked index access.
  - The smoke test validates `animes.json` against its schema (integer fields, non-empty
    strings, unique slugs) and checks every response against the schema published in the
    OpenAPI spec.
  - Fixed the type check that Vercel runs on every build, which failed on `node:crypto`
    and `process` since TypeScript 6 while the deploy went ahead anyway.

- **Build**:
  - Denied the install scripts of `lmdb` and `msgpackr-extract`. The allowlist named
    versions no longer in the tree, so npm warned on every install, and both packages
    load without running their script.
  - The root `tsconfig.json` now only references the app and spec configs, as Angular 22
    generates it. Editors stop flagging 228 errors in specs and `api/` that the build
    never saw, and the browser app no longer loads Node types.

- **Docs**:
  - The README asks for Node 24, explains that local development needs the API server
    running, and lists the public API among the features.
  - `api/README.md` documents the per-IP rate limit of 100 requests per minute that the
    in-app docs and `llms.txt` already described.
  - Removed `api/PROPOSALS.md` and `api/THUMBNAILS-PROPOSAL.md`, since everything they
    proposed has shipped.

# Angular 22.3 & Security Refresh v5.9.0 - 2026-11-26

- **Angular Minor Update (22.2 → 22.3)**:
  - Updated Angular runtime packages and tooling (`@angular/cli`, `@angular/build`,
    `@angular/compiler-cli`) from `22.2.3` to `22.3.0`.

- **Test Environment Major Update**:
  - Updated `jsdom` from `30.1.3` to `31.0.1`. Its breaking changes are the
    `@napi-rs/canvas` backend, the new CSS engine and asynchronous parsing in the `JSDOM`
    constructor. The specs use none of them, so no code changes were needed.

- **Security & Dependency Updates**:
  - Updated `hono` from `4.13.13` to `4.13.23`. This closes five advisories fixed in
    `4.13.16`: `RegExpRouter` skipping wildcard middleware for some route sets
    (GHSA-h7mg-cq63-vhpq), `mount()` forwarding paths that skip the middleware scoped to
    its prefix (GHSA-4m76-xfj5-7975), `csrf()` not checking hyperlink-auditing requests
    (GHSA-46wx-v44x-9hh2), `validator('form')` skipping multipart requests with extra
    parameters (GHSA-4h7h-rv7c-7m2v) and HTML injection through the `css` helper
    (GHSA-3gg2-335m-rxc6).
  - Updated `@hono/node-server` from `2.1.5` to `2.1.11`. This closes the backslash in the
    request path that let requests past path-based rules at a reverse proxy
    (GHSA-jpvv-r467-5p4w) and the crash on `ECONNRESET` during a WebSocket upgrade
    (GHSA-qv5m-9pm6-hqp3).
  - Updated `@hono/swagger-ui` to `0.6.2`, `@lucide/angular` to `1.81.0`, `tslib` to
    `2.9.1`, `vitest` to `5.1.2` and `@types/node` to `24.19.4`.
  - `npm audit` reports **0 vulnerabilities**. The new lockfile carries the patched version
    for each of the 7 open Dependabot alerts (6 moderate, 1 low).

- **Overrides**:
  - Removed the `vite` override. `@angular/build@22.3.0` ships `vite` `8.3.8`, past the
    `8.3.3` fixes the override was added for, and `vitest` resolves `8.4.0` on its own.
    `npm audit` stays at 0 without it.

- **Deliberate Holds**:
  - `typescript` stays on `~6.0.3` (7.0.2 available) because `@angular/compiler-cli` and
    `@angular/build` `22.3.0` still pin the peer range to `>=6.0 <6.1`.
  - `@types/node` stays on `24.x` (26.x available) to match the `24.x` Node engine and the
    Vercel runtime.

# Year Filter v5.8.0 - 2026-11-04

- **Filters**:
  - New Year group after Type, so the catalog can be narrowed to the animes released in a
    given year, with a link of its own such as `/catalog/year/2025`. Years go from the
    newest to the oldest, show the latest eight until "Show all years", and fold like
    the other groups.
  - Years still to come are marked "upcoming". Animes with no release year yet stay out
    of the group and keep showing under "All covers".

# 2025 and 2026 Covers v5.7.0 - 2026-11-04

- **Catalog Expansion**:
  - Added 100 new animes, bringing the total from 1218 to 1318. Most are from 2025 and
    2026, such as Frieren Season 2, Re:Zero Season 4, Jujutsu Kaisen: The Culling Game
    and Chainsaw Man: Assassins Arc. A few are older series the catalog was missing, like
    Laid-Back Camp and Liar Liar.
  - Added 14 alternative covers to 10 animes already in the catalog, among them Oshi no Ko
    Season 3, Kanojo, Okarishimasu Season 4 and Takopi's Original Sin.

- **Filters**:
  - Animes whose format is not announced yet, such as Chainsaw Man: Assassins Arc, appear
    under a new Unknown type.

# Anime Requests v5.6.0 - 2026-10-30

- **Anime Requests**:
  - When a search finds no cover, a "Request this anime" link opens a request form on
    GitHub with the searched title already filled in. Sending it needs a GitHub account.

# Grafito Redesign & Kira Logo v5.5.0 - 2026-10-30

- **New Look**:
  - Redesigned the whole site around a neutral graphite palette with no hue, so the covers
    are the only color on the page. The light and dark themes share the same layout.
  - Switching themes repaints every color at once. Before, the hover transitions animated
    the colors one after another.
  - Icons are now inline SVGs from Lucide, and the page no longer downloads the Material
    Symbols font.
  - The first batch of covers always ends on a full row, so a window with seven columns
    shows 28 covers instead of 24.

- **Anime Details**:
  - The details window shows the main cover and its alternatives in one strip, and
    downloads or copies whichever one is selected. The separate covers window is gone.
  - The window can also copy a link to the anime, opens long synopses with "Read more",
    and links each genre, theme and demographic to its filtered catalog.

- **Filters and Sorting**:
  - Filters are grouped into Type, Demographic, Genres, Themes and Explicit, each ordered
    by how many animes use it. A group folds from its header and stays folded between
    visits, and Genres and Themes show their eight most used values until "Show all".
  - Sorting uses one criterion at a time, date or name, and each starts in its usual
    direction: newest first, A to Z. Before, the name and date orders applied together.

- **Navigation**:
  - Changing views or filters keeps the search bar, the filter column and the gallery in
    place instead of rebuilding them, which made the interface flicker.
  - The API page puts the prose on the left and the request and response examples next to
    it. On that page the side column is an "On this page" index that follows the scroll.

- **Logo**:
  - New Kira logo, a grid of four covers with the featured one filled and marked with a
    sparkle. In the header it plays while the catalog loads and when hovered or focused,
    and stays still for visitors who prefer reduced motion.
  - New favicon that follows the system theme, Apple touch icon and link preview image.

# Funimation Posters v5.4.0 - 2026-10-28

- **Catalog Expansion**:
  - Added 754 new animes, bringing the total from 464 to 1218. Almost all come from a pack
    of English Funimation posters, and many are first seasons of series the catalog only
    had later entries of, such as Re:Zero, Dr. Stone and My Hero Academia.
  - Added 29 English posters as alternative covers for animes already in the catalog.

- **Filters**:
  - Ecchi and Erotica now appear once in the filter list. Older records kept them in
    `genres` and newer ones in `explicitGenres`, so each of the two filters showed only
    part of the catalog. All records now use `explicitGenres`; API clients that looked for
    these values in `genres` should read `explicitGenres` instead.
  - The Ecchi and Erotica filters show how many animes they hold, like every other filter.

- **Covers**:
  - Fixed covers that showed another season of the same series, checked against each
    season's official visuals. Three duplicate alternatives are gone ([Oshi no Ko] 3rd
    Season, My Hero Academia: You're Next and Shy), three visuals moved to the season they
    belong to (Dandadan, The Apothecary Diaries and Mushoku Tensei), and the second-season
    visuals of Link Click and Love Live! School Idol Project now head those seasons' own
    entries. The Puella Magi Madoka Magica poster, art from the third film (Rebellion),
    now heads that film's entry.
  - Every new poster was compared with the official images of its entry. Twenty-four were
    art from another season, film or OVA of the same series (for example Black Lagoon: The
    Second Barrage, Tokyo Ghoul √A and My Hero Academia Season 5) and now head that entry
    instead.
  - The Rising of the Shield Hero's cover is now 2000×3000 instead of 768×1152.

# Catalog Expansion & Cloudflare R2 Covers v5.3.0 - 2026-10-28

- **Catalog Expansion**:
  - Added 164 new animes, bringing the total from 300 to 464, and 165 alternative covers
    for 57 animes already in the catalog.
  - Converted the 156 PNG covers to JPEG at quality 95, shrinking them from 0.77 GB to
    0.23 GB.

- **Faster Gallery**:
  - Thumbnails are now 400 px WebP files at less than half the previous size, and the
    gallery and the covers modal load them only as they scroll into view.
  - The API returns the thumbnail URLs in `images.thumb` and `images.alternativesThumbs`,
    so clients no longer have to rewrite the cover URL themselves.
  - Bumped the response shape version to `3`, so clients holding a cached ETag refetch
    instead of keeping the old `.jpg` thumbnail URLs.

- **Full-Size Covers on Cloudflare R2**:
  - Full-size covers are served from a Cloudflare R2 bucket through a read-only Worker
    (`workers/r2-images`), keeping their transfer off the Vercel free-tier quota. The API
    points `images.cover` and `images.alternatives` there when `IMAGES_BASE_URL` is set;
    without it, they are served from the app as before.
  - Full-size covers are no longer tracked in git, so the repository only grows with the
    thumbnails.

- **CI**:
  - Added a check that fails when `animes.json` references a cover missing from the R2
    bucket. It runs only when the catalog or the Worker changes, and reads the bucket
    listing in a single request.

# Angular 22.2 & Security Refresh v5.2.0 - 2026-10-21

- **Angular Minor Update (22.1 → 22.2)**:
  - Updated Angular runtime packages from `22.1.6` to `22.2.3`. This closes three
    denial-of-service advisories in `@angular/router` under SSR, triggered by numeric URL
    matrix parameters, unmatched empty-path outlet routes and `RouterLink` query parameter
    retention.
  - Updated Angular tooling from `22.1.8` to `22.2.3` (`@angular/cli`, `@angular/build`,
    `@angular/compiler-cli`). The new tooling pulls in `piscina` `5.3.2`, which closes the
    critical prototype-pollution RCE in `ThreadPool.options`, and `source-map-js` `1.2.2`,
    which closes the event-loop DoS through indexed source-map offsets.
  - `@angular/cli` now uses `@modelcontextprotocol/server` instead of
    `@modelcontextprotocol/sdk`, so the five open SDK advisories no longer apply to the tree.

- **Test Runner Major Update**:
  - Updated `vitest` from `4.1.11` to `5.0.5`. `@angular/build@22.2.3` widened its peer
    range to `^4.0.8 || ^5.0.0`. The specs use none of the APIs that changed in 5.0, so no
    code changes were needed.

- **Security & Dependency Updates**:
  - Updated `hono` from `4.13.8` to `4.13.13`. This closes the `serveStatic` advisory where
    a second decode of the request path let static paths skip middleware.
  - Updated `@hono/node-server` to `2.1.5`, `zod` to `4.6.7`, `jsdom` to `30.1.3`, `tsx` to
    `4.23.15` and `@types/node` to `24.19.2`.
  - `npm audit` reports **0 vulnerabilities**. The new lockfile carries the patched version
    for each of the 8 open Dependabot alerts (1 critical, 6 high, 1 moderate).

- **Overrides**:
  - Added a `vite` override to `^8.3.5`. `@angular/build@22.2.3` pins `vite` to exactly
    `8.3.0`, which is affected by six advisories fixed in `8.3.3`: three in
    `launch-editor` (one high), cross-origin script execution through custom middleware,
    files outside `server.fs.allow` being served, and the `?vite-wasm-instance` leak. The
    override can go once a stable `@angular/build` ships `vite` `8.3.3` or later
    (`22.3.0-next.2` already uses `8.3.4`).

- **Deliberate Holds**:
  - `typescript` stays on `~6.0.3` (7.0.2 available) because `@angular/compiler-cli` and
    `@angular/build` `22.2.3` still pin the peer range to `>=6.0 <6.1`.
  - `@types/node` stays on `24.x` (26.x available) to match the `24.x` Node engine and the
    Vercel runtime.

# Security Patch Update v5.1.1 - 2026-09-15

- **Security & Dependency Updates**:
  - Updated Angular runtime packages from `22.1.0` to `22.1.6` — closes the
    `HttpTransferCache` information leak via `withRequestsMadeViaParent`, fixed in `22.1.1`.
  - Updated Angular tooling from `22.1.3` to `22.1.8` (`@angular/cli`, `@angular/build`).
  - Updated `@angular/compiler-cli` to `22.1.6`.
  - Updated `hono` from `4.13.0` to `4.13.8` — closes three advisories fixed in `4.13.5`:
    the `toSSG()` path escape, unbounded dot-notation nesting in `parseBody()`, and the
    query parser reading parameters past the URL fragment.
  - Updated `vitest` from `4.1.10` to `4.1.11` — closes the arbitrary file read through the
    `@vitest/mocker` redirect mock.
  - Updated `@hono/zod-openapi` to `1.6.3`, `@hono/node-server` to `2.1.1`, `zod` to
    `4.6.5`, `tsx` to `4.23.13` and `@types/node` to `24.13.5`.
  - Refreshed the lockfile with patched transitive dependencies pulled in by the Angular
    tooling: `browserslist` `4.28.4` → `4.29.0`, `fast-uri` `3.1.5` → `3.1.8`,
    `baseline-browser-mapping` `2.10.38` → `2.11.24`, `nanoid` `3.3.16` → `3.3.19` and
    `qs` `6.15.2` → `6.16.0`.
  - `npm audit` now reports **0 vulnerabilities**, clearing the 12 open Dependabot alerts
    (9 moderate, 3 high).

- **Overrides**:
  - Removed the `@hono/node-server` dedup pin. `@modelcontextprotocol/sdk@1.30.0` now
    declares `^1.19.9 || ^2.0.5`, so the tree resolves a single `2.1.1` on its own and the
    pin no longer changes anything.

- **Deliberate Holds**:
  - `typescript` stays on `~6.0.3` (7.0.2 available) — `@angular/compiler-cli` and
    `@angular/build` pin the peer range to `>=6.0 <6.1`.
  - `vitest` stays on `4.x` (5.0.1 available) — `@angular/build@22.1.8` declares the peer
    range `^4.0.8`.
  - `@types/node` stays on `24.x` to match the `24.x` Node engine and the Vercel runtime.

- **Build**:
  - Realigned the `allowScripts` policy to `esbuild@0.28.2` and `@parcel/watcher@2.6.0`,
    the versions the Angular 22.1.8 tooling resolves.

# Angular 22.1 & Security Refresh v5.1.0 - 2026-08-06

- **Angular Minor Update (22.0 → 22.1)**:
  - Updated Angular runtime packages from `22.0.8` to `22.1.0`.
  - Updated Angular tooling from `22.0.8` to `22.1.3` (`@angular/cli`, `@angular/build`).
  - Updated `@angular/compiler-cli` to `22.1.0`.

- **Security & Dependency Updates**:
  - Updated `hono` from `4.12.32` to `4.13.0` — closes the ReDoS advisory in the CORS
    middleware (`Access-Control-Request-Headers`), fixed in `4.12.34`.
  - Bumped the transitive `fast-uri` from `3.1.4` to `3.1.5` — closes the host confusion
    advisory via backslash authority introducer (pulled in by `@angular/cli` → `ajv`).
  - Updated `@hono/node-server` to `2.1.0`.
  - Updated `tsx` from `4.23.1` to `4.23.9`.
  - `npm audit` reports **0 vulnerabilities**.

- **Overrides**:
  - Kept the `@hono/node-server` dedup pin: without it, `@angular/cli` →
    `@modelcontextprotocol/sdk` resolves a nested `@hono/node-server@1.19.17`, vulnerable
    to path traversal in `serve-static` on Windows via encoded backslash (`%5C`).

- **Deliberate Holds**:
  - `@types/node` stays on `24.x` (26.x available) to match the `24.x` Node engine and the
    Vercel runtime.
  - `typescript` stays on `~6.0.3` (7.0.2 available) — Angular 22 pins the peer range to
    `>=6.0 <6.1`.

- **CI**:
  - Updated `actions/checkout` and `actions/setup-node` to `v7`.
  - Realigned the `allowScripts` policy to `lmdb@3.5.6` (pulled in by the Angular 22.1
    tooling), restoring its native build cache.

# Angular 22 Major Update & Dependency Refresh v5.0.0 - 2026-07-28

- **Angular Major Update (21 → 22)**:
  - Updated Angular core and tooling packages from `21.2.x` to `22.0.8`.
  - Upgraded TypeScript from `5.9.3` to `6.0.3` (required by Angular 22).
  - Migrated build system to `@angular/build` (replacing `@angular-devkit/build-angular`).
  - Switched to zoneless change detection (`provideZonelessChangeDetection()`).
  - Adopted the stable Resource API for catalog data loading.
  - Migrated test runner from Karma/Jasmine to Vitest.
  - Removed unused `@angular/animations` and `platform-browser-dynamic` packages.
  - Set Node.js engine to `24.x` for Vercel runtime.

- **Catalog Expansion**:
  - Added 46 new animes to the catalog in two batches (27 + 19), bringing the total to 300.
  - Added cover images and thumbnails for all new entries.

- **Dependency Updates (Major)**:
  - Updated `zod` from `3.x` to `4.4.3` — migrated `errorMap` to the unified `error` callback in API schemas.
  - Updated `@hono/zod-openapi` from `0.18.4` to `1.5.1` (built for Zod v4).
  - Updated `@vercel/analytics` from `1.x` to `2.0.1`.
  - Updated `jsdom` from `29.x` to `30.0.1`.

- **Dependency Updates (Minor/Patch)**:
  - Updated `@hono/node-server` to `2.0.12`.
  - Updated `@hono/swagger-ui` from `0.5.3` to `0.6.1`.
  - Updated `@types/node` from `22.x` to `24.x` (aligned with Node 24 runtime).
  - Updated `tsx` to `4.23.1`.

- **Security & Maintenance**:
  - Deduplicated `@hono/node-server` to close the last npm audit alert.
  - Updated security override pins (`tar`, `undici`, and transitive deps).
  - `npm audit` reports **0 vulnerabilities**.

# Security Patch Update v4.0.1 - 2026-04-12

- **MCP Config Migration**:
  - Added root `.mcp.json` using `mcpServers` format for Copilot CLI MCP support.

- **Security & Dependency Updates**:
  - Updated Angular runtime packages from `21.2.0` to `21.2.8`.
  - Updated Angular tooling from `21.2.0` to `21.2.7` (`@angular/cli`, `@angular-devkit/build-angular`).
  - Updated `@angular/compiler-cli` to `21.2.8`.
  - Updated security overrides to `tar@7.5.11` and `undici@7.24.0`.
  - Refreshed lockfile with patched transitive dependencies (`vite`, `picomatch`, `hono`, `@hono/node-server`, `lodash`, and related tree).
  - `npm audit` now reports **0 vulnerabilities** (all deps and prod deps).

# Angular 21.2.0 Major Update v4.0.0 - 2026-02-28

- **Angular Major Update (20 → 21)**:
  - Updated Angular core packages from 20.3.16 to 21.2.0
  - Updated Angular CLI from 20.3.14 to 21.2.0
  - Updated @angular-devkit/build-angular from 20.3.14 to 21.2.0
  - Updated @angular/compiler-cli from 20.3.16 to 21.2.0
  - Upgraded TypeScript from 5.8 to 5.9.3 (required by Angular 21)
  - Updated zone.js from ~0.15.0 to ~0.16.0
  - All Angular packages now on latest stable version (21.2.0)

- **UI/UX Design Overhaul — Refined Monochrome Editorial**:
  - Redesigned the entire visual identity with a refined monochrome editorial aesthetic
  - Updated color system with zinc-based dark palette and subtle accent colors
  - Improved typography, spacing, and visual hierarchy across all components

- **Alternative Covers Feature**:
  - Added support for alternative cover images per anime entry
  - Gallery cards display alternative covers with indicator badge and navigation
  - Anime info modal shows all available covers with thumbnail strip and selection
  - Alternative covers stored in `alternativeCovers` array field in `animes.json`

# Angular 20.3.16 Patch Update v3.1.1 - 2026-01-16

- **Angular Patch Update**:
  - Updated Angular core packages from 20.3.14 to 20.3.16
  - Updated Angular CLI from 20.3.12 to 20.3.14
  - Updated @angular-devkit/build-angular from 20.3.12 to 20.3.14
  - All Angular packages now on latest patch version (20.3.16) for improved stability and bug fixes

- **Security Fixes**:
  - Added package override for `tar` dependency to address vulnerability GHSA-8qq5-rm4j-mr97
  - Forced tar version to ^7.5.3 to fix path sanitization bypass on Windows
  - Resolved high severity vulnerabilities in development dependencies

# UI/UX Redesign: Floating Containers & Minimal Header v3.1.0 - 2025-12-5

- **Angular 20 Update**:
  - Updated Angular core packages from 20.3.9 to 20.3.14
  - Updated Angular CLI from 20.3.8 to 20.3.12
  - Upgraded TypeScript from 5.7.3 to 5.8 to meet Angular 20.3.14 requirements
  - Fixed js-yaml security vulnerability via `npm audit fix`

- **Icon Style Update**:
  - Changed Google Material Icons from `material-symbols-outlined` to `material-symbols-rounded`
  - Added Fill=1 and weight=300 for a more polished, filled icon appearance
  - Updated font link to use `opsz,wght,FILL,GRAD@20..48,300,1,0`

- **Floating Container Design**:
  - Implemented floating container effect for main content area with margins from edges
  - Added `--body-background` CSS variable for page background color
  - Added `--main-container-bg` and `--main-container-shadow` variables for container styling
  - Main content now has `border-radius: 16px` and box-shadow for elevated appearance
  - Filter sidebar matches main content styling with rounded corners and shadow

- **Search Bar Redesign**:
  - Converted search bar from floating bottom element to fixed top position
  - Positioned between header and main content container
  - Simplified structure by removing nested background wrapper
  - Search container now directly uses main container styling (shadow, border-radius)
  - Cleaner single-level visual design

- **Header Redesign**:
  - Removed background color and backdrop blur for transparent header
  - Removed bottom border for cleaner, integrated look
  - Reduced title font size to 1.5rem with font-weight 600 and letter-spacing -0.02em
  - Subtitle uses lighter font-weight 400
  - Buttons reduced from 40px to 36px with subtler colors
  - Buttons use `--subtitle-color` by default, `--text-color` on hover
  - Mobile: subtitle hidden for more space, elements stay horizontal
  - Increased header button and icon sizes (40px buttons, 24px icons)
  - Improved hover states visibility in light mode using `--surface-hover`

- **Sticky Top Controls**:
  - Sort controls (A-Z, Date) now sticky within main content
  - Added backdrop blur effect when scrolling
  - Added anime counter badge with icon showing total filtered results

- **Header Navigation**:
  - Changed header title link from `href` to `routerLink` to prevent page reload

- **Responsive Improvements**:
  - Adjusted spacing and positioning for mobile breakpoints
  - Filter bar maintains floating container style on desktop
  - Improved mobile layout with appropriate border-radius (12px)
  - Increased mobile header icon sizes for better touch targets

- **Favorites Feature**:
  - Added new `/favorites` route with dedicated `FavoritesPageComponent`
  - Created `FavoritesService` with localStorage persistence for favorite animes
  - Implemented favorites management using Angular signals (`favoriteTitles`, `favoritesCount`)
  - Added favorite toggle button (heart icon) on each anime card in the gallery
  - Favorites button always visible on cards (no hover required)
  - "Clear All Favorites" button with confirmation dialog on favorites page
  - Favorites data persists across browser sessions

- **Navigation Tabs Component**:
  - Created new `NavigationTabsComponent` for page navigation
  - Vertical layout tabs with Catalog and Favorites options
  - Favorites tab displays live badge count of saved animes
  - Uses `RouterLink` and `RouterLinkActive` for route highlighting
  - Positioned in filter bar sidebar

- **Performance Optimization**:
  - Implemented memoized sorting cache for instant sort switching (O(1) lookup)
  - Pre-computes all 4 sort combinations (`asc-newest`, `asc-oldest`, `desc-newest`, `desc-oldest`)
  - Sort switching now instantaneous with zero computation delay
  - Increased `INITIAL_LOAD_COUNT` from 20 to 24 for better initial gallery display
  - Added `filterHasNoAnimes` computed signal to differentiate empty filter vs no search results

- **Modal Redesign**:
  - Redesigned `AnimeInfoModalComponent` with modern grid layout
  - Improved information organization with structured metadata display
  - Redesigned `TrailerModalComponent` with cleaner UI and better visual styling
  - Added copy trailer URL functionality with visual feedback
  - Enhanced modal close interactions

- **Angular Best Practices**:
  - Applied `ChangeDetectionStrategy.OnPush` to all updated components
  - Used native control flow (`@if`, `@for`) instead of structural directives
  - Removed explicit `standalone: true` (default in Angular 19+)
  - Used `inject()` function instead of constructor injection
  - Cached favorites set using `computed()` for efficient lookups in gallery

- **Code Quality**:
  - Used template literals (backticks) for string concatenation throughout codebase
  - Added type-safe sort keys using template literal types (`${SortOrder}-${DateSortOrder}`)
  - Improved error messages for empty states (filter empty vs search no results)

- **Component Removal**:
  - Removed `BackToTopButtonComponent` entirely from the application
  - Cleaned up all references and imports

- **Color System Redesign**:
  - Implemented comprehensive gray scale hierarchy (`--gray-50` to `--gray-950`)
  - Created semantic color variables for consistent theming
  - Added `--background-rgb` for rgba color support
  - Improved light/dark mode color contrast and accessibility
  - Updated all components to use new CSS variable system

- **Theme Switching Optimization**:
  - Removed transition animations from theme switching for instant color changes
  - Changed `transition: all` to specific property transitions (`transform`, `opacity`, `border-color`)
  - Prevents slow color animation when toggling between light and dark modes
  - Updated transitions in: header, side-menu, search-bar, top-controls, anime-gallery, filter-bar, navigation-tabs, anime-info-modal, trailer-modal

- **Side Menu Improvements**:
  - Fixed mobile viewport using `100dvh` and `env(safe-area-inset-bottom)`
  - Replaced header border with CSS mask-image gradient fade effect
  - Separated overlay and menu panel into sibling elements for independent animations
  - Overlay now has smooth opacity fade while menu slides without opacity changes
  - Synchronized overlay fade with panel slide animation timing

- **Gallery Enhancements**:
  - Increased action button sizes (38px) and icon sizes (22px)
  - Changed overlay info from resolution to release year display
  - Added anime type badge (TV, Movie, OVA, etc.) to card overlay
  - Added "Clear filters" button when no results found with active filters

# Angular 20 Upgrade and Security Fixes v3.0.0

- **Angular 20 Framework Upgrade**:
  - Upgraded from Angular 19.2.15 to Angular 20.3.9 (latest stable version)
  - Updated TypeScript from 5.7.2 to 5.9.3 for improved type safety and performance
  - Updated all Angular packages to 20.3.x for consistency and compatibility
  - Upgraded Angular CLI and DevKit to 20.3.8 for latest tooling features

- **Security Improvements**:
  - Resolved critical Vite vulnerability (GHSA-93m4-6634-74q7): "server.fs.deny bypass via backslash on Windows"
  - Updated Vite from vulnerable versions (6.0.0-6.4.0) to secure version (6.4.1+)
  - Executed `npm audit fix` - **0 vulnerabilities** remaining
  - Enabled Git long paths support for Windows to handle long filename paths

- **Configuration Fixes**:
  - Fixed syntax error in `angular.json` (removed trailing comma in scripts array)
  - Cleaned and reinstalled all dependencies (975 packages) for fresh Angular 20 environment
  - Resolved TypeScript declaration file issues for `@angular/common` and `@angular/common/http`

- **Testing Improvements**:
  - Fixed failing unit test in `app.component.spec.ts`
  - Updated test expectations to match actual application structure
  - Changed from checking non-existent `<h1>` element to verifying real components (`app-header`, `app-back-to-top-button`)
  - All tests now passing successfully

- **Git and Repository Management**:
  - Successfully merged `master` branch changes into `main` branch using `--allow-unrelated-histories`
  - Resolved merge conflicts in `package-lock.json` and `app.component.spec.ts`
  - Removed redundant `master` branch (both local and remote)
  - Streamlined repository to single `main` branch workflow

- **Performance and Stability**:
  - Fresh dependency installation ensures optimal package resolution
  - No deprecated package warnings affecting functionality
  - Improved build performance with Angular 20's enhanced compiler
  - Zero compilation errors and clean build output

# Fix: Complete SSR Removal and Client-Only Configuration v2.3.0

- **SSR Completely Disabled**: 
  - Removed Server-Side Rendering (SSR) functionality entirely to eliminate NG0401 platform injector errors and security vulnerabilities.
  - Converted the application to a pure Client-Side Rendering (CSR) Single Page Application for simplified deployment and maintenance.
  - Resolved Angular SSR Global Platform Injector Race Condition security issue that could lead to cross-request data leakage.

- **Configuration Cleanup**:
  - **Removed SSR Files**: Deleted `src/main.server.ts`, `src/server.ts`, and `src/app/app.config.server.ts` files.
  - **Updated angular.json**: Removed `server`, `prerender`, and `ssr` configurations from build options.
  - **Cleaned TypeScript Config**: Updated `tsconfig.app.json` to remove references to deleted SSR files.
  - **Removed Client Hydration**: Eliminated `provideClientHydration()` from app configuration to prevent NG0505 warnings.

- **Dependencies Optimization**:
  - **Removed SSR Packages**: Uninstalled `@angular/platform-server`, `@angular/ssr`, `express`, and `@types/express`.
  - **Cleaned Scripts**: Removed `serve:ssr:anime-cover-catalog-angular` script from package.json.
  - **Maintained Core Functionality**: Preserved all client-side features including routing, HTTP client, and analytics.

- **Performance Benefits**:
  - **Faster Development**: Eliminated SSR compilation overhead during development builds.
  - **Simpler Deployment**: No server-side requirements, can be deployed as static files to any CDN or static hosting service.
  - **Reduced Bundle Size**: Removed server-specific dependencies and code, resulting in a lighter application.
  - **No Security Vulnerabilities**: Eliminated SSR-related security risks and platform injector race conditions.

# Performance: Optimized Image Loading with Thumbnails v2.2.0
- **Optimized Page Load Speed**: 
  - Implemented a thumbnail-based image loading strategy to dramatically reduce the initial page load time for the anime gallery.
  - The gallery now loads lightweight, low-resolution preview images (`/assets/AnimeImages_thumbs/`) by default, ensuring a fast and smooth user experience.
  - Original high-resolution images are now only loaded when the user explicitly clicks the "Download" button, optimizing bandwidth usage.

# Feature: Vercel Web Analytics Integration v2.1.0
- **First-party Analytics**  
  - Added Vercel Web Analytics to track privacy-friendly page views with zero cookies.  
  - Installed `@vercel/analytics` as a dependency and injected the script via `inject()` in `src/main.ts`.  
  - Requires enabling the Analytics tab in the Vercel dashboard; starts collecting data automatically after the next deployment.
- **No Runtime Overhead**  
  - The tracking script weighs ~1 kB and is loaded only on the client, keeping SSR builds unaffected.

# Fix: Robust Routing and SSR v2.0.1

- **Robust Root Routing**:
    -   Modified `app.routes.ts` to use the root path (`/`) for the main catalog view, removing the `/catalog` prefix from the default URL for a cleaner user experience.
    -   Ensured that filtered views (e.g., `/catalog/genre/action`) continue to use the `/catalog` prefix, maintaining clear and bookmarkable URLs.
    -   Updated the `filter-bar` component to generate correct router links for both the root catalog and specific filtered views.
- **SSR Data Fetching Fix**:
    -   Resolved a critical issue where accessing filtered URLs directly failed to load anime data during Server-Side Rendering.
    -   Configured `HttpClient` specifically for the server environment (`app.config.server.ts`), enabling the Node.js server to correctly fetch local data assets (e.g., `animes.json`) and properly pre-render the page with the correct filters applied.

# Angular Framework Migration & Full Refactor v2.0.0

- **Complete Framework Overhaul**: Migrated the entire project from static HTML, CSS, and JavaScript to the **Angular framework**, establishing a modern, scalable, and maintainable Single-Page Application (SPA) architecture.
- **Component-Based Structure**: Decomposed the UI into modular, reusable components (e.g., `HeaderComponent`, `FilterBarComponent`, `AnimeGalleryComponent`, `SearchBarComponent`), promoting code organization and reusability.
- **Reactive State Management with Signals**: Implemented state management using Angular Signals within dedicated services (`AnimeService`, `FilterService`), ensuring the UI reacts instantly and efficiently to data changes.
- **Client-Side Routing**: Introduced client-side navigation with Angular Router. URLs are now dynamic and bookmarkable (e.g., `/catalog/genre/action`), enhancing user experience and enabling deep linking.
- **Centralized Logic with Services**: Abstracted data fetching, filtering, sorting, and modal logic into dedicated services, decoupling business logic from UI components.
- **Dynamic and Context-Aware UI**:
    -   The search bar placeholder now dynamically updates to reflect the number of animes within the current filter.
    -   Filter badges show real-time counts of available items.
- **Enhanced UI/UX**:
    -   Refined the filter bar to be a fixed sidebar on desktop and a responsive, fixed top bar on mobile with a backdrop-blur effect.
    -   Implemented a globally consistent, custom-styled scrollbar for all scrollable elements.
    -   Improved user interaction by making card clicks open modals only on desktop devices, preventing accidental taps on mobile.
- **Code Quality and Best Practices**:
    -   Replaced navigation buttons with semantic `<a>` tags using Angular's `RouterLink` for better accessibility and user experience.
    -   Refactored and scoped CSS for better modularity and removed obsolete code.
    -   Corrected all metadata and asset paths for project-wide consistency.

# UI/UX and Accessibility Improvements v1.6.2

- Improved filter button functionality: Clicking on filter badges now triggers the filter selection
- Removed backdrop-filter (blur effect) from all UI elements except the main header for better performance
- Improved modal positioning for better accessibility and visibility on mobile devices
- Optimized button clicks to prevent unnecessary gallery reloads when clicking the same filter
- Adjusted card info overlay position on mobile to make text more visible and readable
- Modified mobile filters bar to use solid background color instead of transparent with blur
- Enhanced mobile layout when displaying anime info and resolution
- Added proper vertical spacing for action buttons in mobile view to prevent overlaps
- Improved initial gallery load by automatically sorting anime by name (A-Z) and date (newest first)
- Fixed filter selection responsiveness for better mobile experience
- Added fade effect to the sides of the mobile filters bar for better visual indication of scrollable content
- Improved horizontal scrolling experience on mobile with gradient mask on filter bar edges

# Fix: Load All button overlap v1.6.1

- Fixed an issue where the "Load All Animes" button could overlap with the floating search bar, especially on smaller screens.
- Added `margin-bottom` to `.load-all-container` in both desktop and mobile views to ensure sufficient spacing.

# UI/UX Overhaul and Feature Refinements v1.6.0

- Refactored filter controls: Replaced sidebar dropdowns with dedicated filter buttons for single-category selection (e.g., Genre, Theme, Type).
- Improved layout: Moved sort controls (Name A-Z/Z-A, Date Newest/Oldest) and View Mode toggle (Cozy/Compact for desktop) to a dedicated bar above the gallery.
- Enhanced gallery cards:
    - Implemented an information overlay on hover, displaying title, resolution, and **image file size**.
    - Added image loading indicators showing percentage and file size.
    - Refined action buttons (Info, Link, Download, Trailer).
- Added Mobile Filter Bar: Introduced a sticky filter bar below the header on mobile devices for easier access to filters.
- Introduced Modals: Implemented modals for displaying detailed anime information and watching trailers.
- Added Filter Badges: Display counts of matching anime directly on the filter buttons.
- **Relocated Author Link**: Moved the author credit link from the footer to a dedicated header button (public icon) next to the theme toggle.
- Optimized Styles: Removed deprecated `.compact` view mode styles for mobile/tablet, focusing on `.cozy` as default for smaller screens. General CSS cleanup and improvements.

# Website Improvements v1.5.0

- Added new Genres filter with multiple options (Action, Adventure, etc.)
- Added Explicit Genres filter (Ecchi, Erotica, Hentai)
- Added Type filter with expanded options (TV, OVA, Movie, etc.)
- Added Episodes field for each anime in the catalog
- Added Genres field for each anime in the catalog
- Added website self-redirect link in header title
- Added custom text selection colors
- Improved filter system to handle multiple active filters simultaneously
- Enhanced anime information display to show episode count and genres
- Updated copy functionality to include episode and genre information
- Updated anime cards to display new fields in information panel
- Fixed genre filtering to work with multiple genre values
- Fixed type filtering to support all anime types
- Optimized filter performance for multiple active filters


# Website Improvements v1.4.3

- Inverted floating search bar theme colors
  - Light mode now shows dark search bar
  - Dark mode now shows light search bar
  - Maintains all existing animations and behaviors


# Website Improvements v1.4.2

- Added "translate=no" attribute to Google Material Icons to prevent automatic translation
- Changed font family to Poppins for search input and placeholder text
- Modified clear search button hover effect to be circular instead of animated
- Centered and reorganized "No results found" message in the anime gallery
- Increased text size and adjusted spacing in "No results found" message
- Repositioned search icon above text in "No results found" message
- Improved visual hierarchy of "No results found" message components
- Optimized mobile compact view with better spacing and readability
- Adjusted card sizes and image heights for mobile compact mode
- Reduced button sizes and spacing for better mobile compact layout
- Improved text readability in compact mode with adjusted font sizes
- Enhanced mobile compact view grid layout with consistent spacing
- Added responsive adjustments for very small screens in compact mode
- Maintained content visibility while maximizing space efficiency in mobile compact view
- Added "translate=no" attribute to anime titles to prevent automatic translation

# Website Improvements v1.4.1

- Increased main content top margin on mobile to prevent header overlap
- Adjusted sidebar to take full screen on mobile while keeping content centered
- Increased border radius of sidebar elements for smoother appearance
- Changed inputs background to transparent in both light and dark modes
- Unified and optimized filter styles:
  - Combined all filter selector styles
  - Standardized filter labels and icons
  - Removed redundant individual filter code
  - Matched appearance across all sorting and filtering options
- Improved mobile layout and spacing adjustments
- Enhanced visual consistency between light and dark modes
- Increased border radius of anime cards and trailer modal
- Reduced size of action buttons and their icons
- Improved hover states across the interface:
  - Added circular hover effect to all buttons
  - Standardized hover transitions
  - Enhanced theme-specific hover backgrounds
- Optimized YouTube trailer player:
  - Set white progress bar for visual consistency
  - Added default 50% volume setting

# Website Improvements v1.4.0

### New Features
- Added new demographic filter with options:
  - Josei
  - Kids
  - Seinen
  - Shoujo
  - Shounen
- Added new theme filter with extensive options including:
  - Adult Cast
  - Anthropomorphic
  - CGDCT
  - Childcare
  - Combat Sports
  - And many more (50+ themes)
- Added demographic information to anime cards and info modal
- Added theme information to anime cards and info modal
- Added new trailer button with YouTube icon in red color for each anime card
- Added modal window for watching trailers with 16:9 aspect ratio
- Added trailer modal header with title and close button
- Added loading progress bar for image covers with smooth animation
- Added proper event handling for modal interactions
- Added "Not Available" message display for animes without trailers
- Added copy trailer URL button in trailer modal
- Added visual feedback when copying trailer URL
- Added proper handling for unavailable trailers in the data structure

### Modifications
- Updated copy functionality to include demographic and theme information
- Updated filter system to handle multiple filter types simultaneously
- Enhanced theme filtering to properly handle animes with multiple themes
- Modified card information display to show new fields
- Enhanced filter reset functionality to include new filters
- Modified button styles to maintain consistency across all action buttons
- Modified modal interaction to prevent page scrolling when open
- Modified image loading system to show real-time progress
- Updated CSS selectors to unify button styles including the new trailer button
- Updated modal z-index to ensure proper display above all elements
- Updated trailer modal header to include copy URL functionality
- Modified trailer button visibility logic to handle "Not Available" cases
- Enhanced trailer modal UI with new button layout
- Updated modal header styling to accommodate new copy URL button
- Modified trailer URL handling to support both YouTube embed and direct links
- Modified mobile sidebar filters to prevent text overflow and improve scrolling experience

### Fixes & Improvements
- Fixed button size consistency in responsive design
- Fixed scroll behavior when modal is open
- Fixed image loading progress visualization
- Improved visual feedback during image loading
- Improved modal close interactions (button and outside click)
- Enhanced loading feedback for image covers
- Enhanced keyboard navigation and accessibility for modal content
- Improved trailer availability detection
- Enhanced modal header button organization
- Added proper spacing between modal header buttons
- Improved visual feedback for URL copying action
- Enhanced error handling for trailer URLs

# Website Improvements v1.3.3

- Added new trailer button with YouTube icon in red color for each anime card
- Added modal window for watching trailers with 16:9 aspect ratio
- Added trailer modal header with title and close button
- Added loading progress bar for image covers with smooth animation
- Added proper event handling for modal interactions
- Modified button styles to maintain consistency across all action buttons
- Modified modal interaction to prevent page scrolling when open
- Modified image loading system to show real-time progress
- Updated CSS selectors to unify button styles including the new trailer button
- Updated modal z-index to ensure proper display above all elements
- Fixed button size consistency in responsive design
- Fixed scroll behavior when modal is open
- Fixed image loading progress visualization
- Improved visual feedback during image loading
- Improved modal close interactions (button and outside click)
- Enhanced loading feedback for image covers
- Enhanced keyboard navigation and accessibility for modal content

# Website Improvements v1.3.2

- Added new filter option to sort animes by type (TV, Movie, Special, OVA)
- Added type information in anime details modal
- Added type information when copying anime details
- Updated styles for type filter select element to match existing design
- Enhanced "Load All" button to respect type filter selection
- Added Material Icons for filter sections (sort_by_alpha, calendar_month, movie)
- Improved filter robustness when combining multiple filter options

# Website Improvements v1.3.1

- Renamed `icon` folder to `icons`
- Added new social preview image `catalog_logo.png`
- Updated image paths in HTML

# Website Improvements v1.3.0

- Enhanced SEO with expanded meta tags (Twitter cards, OpenGraph, mobile web app)
- Implemented new floating search bar design with improved UI
- Restructured header layout and theme toggle position
- Added full website URL support in meta tags for better sharing
- Improved meta descriptions and content organization
- Redesigned side controls panel with fixed position and improved scrolling
- Enhanced gallery layout with better grid system for cozy and compact views
- Added new animations and transitions for better UX
- Improved responsive design for all screen sizes
- Added blur effect when sidebar is active
- Optimized search bar interactions and animations
- Updated theme toggle button styling and positioning
- Added new sidebar functionality with mobile-first approach
- Improved copy functionality with visual feedback animations
- Enhanced search functionality with dynamic placeholder text
- Improved back-to-top button with dynamic positioning
- Improved lazy loading implementation
- Added sidebar state management and responsive behavior

# Website Improvements v1.2.5

- Fixed image URL copying to include full domain path

# Website Improvements v1.2.4

- Added "Copy Image URL" button with link icon and visual feedback
- Changed labels to `<h4>` elements (`View Mode : ` and `Theme : `)
- Added sticky behavior to filters section
- Improved filters section visibility when zooming
- Adjusted filters section height calculation using `95vh`
- Added proper spacing and rounded borders visibility for filters
- Fixed filters section overlap with fixed header in cozy mode
- Added custom scrollbar styles for filters section
- Optimized filters section display for 1366x768 resolution
- Added blur effect to background when sidebar is active
- Added website favicon and Apple touch icon
- Improved search bar hover effect in dark mode with white border
- Enhanced back-to-top button with theme-dependent background
- Optimized mobile header layout with improved title and search bar positioning

# Website Improvements v1.2.3

- Expanded anime library, adding more titles to the list for a richer user experience.

# Website Improvements v1.2.2  

- Implemented lazy loading for images using the Intersection Observer API to improve initial page load performance.  
- Added placeholder images while content loads to prevent layout shifts and enhance visual stability.  
- Optimized bandwidth usage by loading images only when they become visible in the viewport, reducing unnecessary data consumption.  
- Enhanced user experience with smooth opacity transitions when images load.  
- Improved resolution handling, ensuring display updates only after the image is fully loaded.  
- Preloaded images with a 50px margin to ensure seamless transitions as users scroll.  
- Reduced initial network requests for hidden images, significantly boosting page performance.  
- Enhanced anime title functionality, making them clickable with copy-to-clipboard features, accompanied by visual feedback (copy/check icons with smooth transitions).  
- Fixed sorting system to ensure consistent order in both initial and expanded anime list views when filtering by name or date.  
- Updated anime images, replacing some with higher-resolution versions to improve visual quality and overall user experience. 

# Website improvements v1.2.1

- Adjusted cozy view mode to display 3 cards per row in desktop view for better content visibility
- Reduced spacing between anime cards in cozy view mode for a more compact layout
- Optimized grid layout spacing from 2rem to 1rem for improved visual consistency
- Maintained responsive design with 2 cards per row on tablets and 1 card on mobile devices
- Improved grid system implementation for better performance and maintainability

# Website improvements v1.2.0
- Added new "Copy Information" button between info and download buttons
- Added visual feedback when copying anime information (icon changes to check mark)
- Added compact view mode option for gallery display (4 cards per row)
- Added cozy view mode option for gallery display (2 cards per row)
- Added sidebar menu for mobile devices with theme toggle and filters
- Added compact header style when compact view mode is active
- Added Poppins font to all buttons and labels for consistency
- Fixed button sizes in mobile view to maintain uniformity
- Fixed sidebar content overflow issues in mobile view
- Improved responsive design for different screen sizes
- Consolidated and optimized media queries for improved code maintainability and performance

# Website improvements v1.1.0

- Added arrow_downward icon to "Load All Animes" button
- Fixed icon and text alignment in "Load All Animes" button
- Added Poppins font to "Load All Animes" button text
- Added Poppins font to Filter options and labels
- Added fixed header with blur effect when scrolling
- Added scroll to top when searching for results
- Added clear search button in search input
- Added "No results found" message with search term when no matches are found
- Hidden "Load All Animes" button when no search results are found
- Improved counter logic in "Load All Animes" button to show remaining animes
- Added the word "more" next to the counter for better clarity
- Implemented total load persistence: once all animes are loaded, subsequent searches will show complete results
- Updated footer link to direct to https://donyaep.vercel.app/
- Fixed filters visibility on mobile devices:
  - Increased margin-top to 4rem in filters-group for better spacing
  - Adjusted main-content margin-top to prevent filters from being hidden behind fixed header
  - Improved responsive layout for better filter accessibility on smaller screens


# Website improvements v1.0.1

- Added arrow_downward icon to "Load All Animes" button
- Fixed icon and text alignment in "Load All Animes" button
- Added Poppins font to "Load All Animes" button text
- Added Poppins font to Filter options and labels
- Added fixed header with blur effect when scrolling
- Added scroll to top when searching for results
- Added clear search button in search input
- Added "No results found" message with search term when no matches are found
- Hide "Load All Animes" button when no search results are found
- Improve counter logic in "Load All Animes" button to show remaining animes
- Add the word "more" next to the counter for better clarity
- Implement total load persistence: once all animes are loaded, subsequent searches will show complete results
- Update footer link to direct to https://donyaep.vercel.app/
