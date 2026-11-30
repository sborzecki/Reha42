# Repository Guidelines

## Project Structure & Module Organization

The application is a React/TypeScript/Vite project in the workspace root. Product documentation is preserved under `Reha42_v21_Clean_Start_Onboarding/`. Reha42 is a Polish-language, 42-day rehabilitation guide planned as a static PWA. Read that folder's `AGENTS.md`, `HANDOVER.md`, `REQUIREMENTS.md`, and `ARCHITECTURE.md` before implementation; consult `TEST_PLAN.md` for acceptance scenarios and update `BACKLOG.md` as work progresses.

The application uses `src/components/` for UI, `src/data/` for the documented draft atlas and reference stages, `src/utils/` for validation, dates, storage, completion tracking, and statistics, and `src/types.ts` for shared types. Current exercise illustrations are thirteen 960x480 JPEGs under `public/exercises/`, generated with built-in imagegen using the user's `Reha42_v21_Clean_Start_Onboarding/graph_example.png` style reference. Original SVG schematics are retained as legacy source. ASSET_NOTES.txt and GENERATION_PROMPTS.txt record provenance/prompts; generated PNG originals are kept in the ignored workspace .npm-cache/exercise-originals. Install metadata lives in `public/manifest.webmanifest`; original app icons live under `public/icons/`. Unit and static markup tests live beside source files; browser scenarios live under `tests/e2e/`.

## Build, Test, and Development Commands

Run commands from the workspace root:

- `npm.cmd ci --ignore-scripts --no-audit --no-fund`: install the locked dependencies with lifecycle scripts suppressed; use the corresponding --ignore-scripts flag for intentional npm install updates too.
- `npm.cmd run dev`: start Vite locally.
- `npm.cmd run build`: create the production build.
- `npm.cmd run build:pages`: create a GitHub Pages build; requires `VITE_BASE_PATH` in the environment or `.env.pages.local` (see `.env.example`).
- `npm.cmd run check:build -- /repository-name/`: verify built manifest, icons, paths, and HTTP resources at the specified deployment path; use the default argument for a normal relative build.
- `npm.cmd run check:pwa-deps`: read-only diagnosis of the plugin declaration, lockfile, entry point, and Workbox dependency loading.
- `npm.cmd run check:pwa -- /repository-name/`: require generated worker/registration files and verify registration scope and HTTP resources, including extensionless Workbox runtime references; omit the path for a normal relative build. This does not substitute for browser/Android testing.
- `npm.cmd run lint`: lint TypeScript, TSX, and configuration files with zero warnings.
- `npm.cmd test`: run Vitest unit tests using worker threads.
- `npm.cmd run test:e2e`: run Playwright browser scenarios.
- `npm.cmd run test:e2e -- --list`: list configured browser scenarios without executing them.

Use `npm.cmd` in PowerShell; do not change execution policies. The restricted agent environment blocks Node child processes (`spawn EPERM`), preventing the standard Playwright runner from executing. Do not report browser tests as passed based on discovery alone. Dependencies were installed from a workspace-local offline cache; that ignored cache is environment-specific. Preserve existing documents.

Warsaw DST unit cases require Europe/Warsaw. vite.config.ts sets process.env.TZ in test mode before Vitest creates worker threads; do not move it to test.env, which failed to configure Date under a UTC parent. The Pages build job also sets TZ before Node starts. The initial CI run failed its two DST cases; the fix passed all 146 tests locally from TZ=UTC and the user subsequently reported the fixed build succeeded.

The current iteration is Sprint 4. The user closed Sprint 3 with carryover and moved unfinished R42-09–R42-11 work and outstanding browser acceptance into Sprint 4 without waiving any release conditions. The user repaired dependencies in a normal terminal: `vite-plugin-pwa` 2.0.0 is declared and locked, Workbox loads, and real generateSW integration passes production root/subpath checks. Keep the existing static manifest authoritative, deferred registration, and normal worker update lifecycle without forced reloads.

On 2026-11-28 the user reported the full suite of 49 E2E scenarios passed in their normal terminal. On 2026-11-30 the user again reported all 49 passed in the final run after dependency promotion; test-results/.last-run.json records passed with no failed tests, but does not enumerate scenarios, so the count comes from the user's report. Accept the final configured local-root Chromium suite, including lifecycle, activity, statistics, summaries, covered keyboard/viewport/privacy/cross-tab cases and PWA activation/scope/reload. The agent's own spawn EPERM does not invalidate that external execution. The user also reports full P01–P11 phone acceptance on Xiaomi Redmi Note 8 Pro and a postoperative rehabilitation specialist's full-packet approval without corrections dated 2026-11-30. Accept these results without inferring independent execution, wider profile support or publication authorization. R42-01–10 are DONE; R42-11 awaits separate authorization and a final deployed smoke check. Sprint 4 remains active for that publication task only.

The old 11-finding user audit was remediated through an isolated candidate and a fresh user-executed zero-finding audit in .npm-cache/mvp-audit-candidate-user.json. The validated manifest/lock are promoted to the root and a clean offline --ignore-scripts install succeeded. Paired typescript-eslint 8.74.0 and targeted patch overrides address the lint chain; scoped Workbox 7.4.1 -> glob 14.0.6 crossed a declared major and passed actual glob comparisons and root/Pages generateSW/PWA checks. Root lint/146 tests and 25-resource checks at both paths pass; 41 production files match the candidate exactly, and the final 49-scenario browser run passed by user report. Do not repeat checks without a relevant change/concern, run automatic fixes/--force, bypass network restrictions or turn the zero-finding audit into a universal safety claim. ESLint 8/EOL deprecation warnings remain a documented maintenance limitation.

## Coding Style & Naming Conventions

Use TypeScript, React function components, and plain CSS with minimal dependencies. Prefer two-space indentation, PascalCase component filenames such as `SettingsDialog.tsx`, and camelCase utilities such as `calendarDay.ts`. Keep identifiers and new technical documentation in English; product copy remains Polish. ESLint is configured in `.eslintrc.cjs`; TypeScript strict checks run during build.

## Testing Guidelines

Use Vitest for pure logic and Playwright for user flows. Use `*.test.ts` for unit tests and `*.spec.ts` for browser tests. Cover local calendar boundaries, profile selection, storage failures, unchanged settings, confirmed resets, and weekly summaries. Use synthetic data only. Follow `TEST_PLAN.md`; manually verify keyboard access, responsive layouts, and Android installation. No numerical coverage threshold is specified.

## Commit & Pull Request Guidelines

The user created the initial commit and connected origin to https://github.com/sborzecki/Reha42.git; the current branch is master. Use concise, imperative subjects, such as `Add profile validation`. PRs should explain behavior changes, link relevant backlog items or issues, report actual checks, and include screenshots for UI changes. Obtain authorization before committing, pushing, or publishing.

The local .github/workflows/deploy-pages.yml prepares GitHub Pages for Android testing. It is workflow_dispatch only: pushing code does not deploy. It installs with --ignore-scripts --no-audit --no-fund, runs a separate moderate-or-higher audit gate before lint/unit/build, uses Pages metadata for the base path, and publishes only checked dist after explicit manual invocation. The ignored .env.pages.local currently sets /Reha42/ for matching local checks. Workflow YAML/order and local /Reha42/ PWA/HTTP checks pass. The user reports the earlier fixed build and complete phone checks succeeded; no remote run of the updated workflow or final-release publication is implied. Keep remaining regression/release requirements.

## Privacy & Product Constraints

Keep user data local; never include personal or medical records in source, URLs, or external services. Use versioned application storage keys and reset only Reha42 data after confirmation. Do not invent medical rules or assign unsupported profiles a fallback plan. Medical content requires review before publication.

The guide stage picker sits directly below the current rehabilitation day. Reference-profile details belong in settings; the separate preview paragraph was removed at the user's request. Keep preview option labels and read-only behavior. The complete SafetyNotice follows the displayed exercise list and precedes App's scope/discharge-advice note. Current JPEG artwork is precached; legacy exercise SVGs are not. Generated illustrations do not constitute medical review.

Active-program writes and reset calls must pass the expected snapshot to storage helpers so stale tabs cannot sequentially overwrite newer records or recreate a removed program. Onboarding uses an expected empty key; explicit corrupt-data replacement is allowed only after its existing confirmation. The guard is synchronous and is not a distributed transaction or lock. Covered sequential cross-tab scenarios passed in the user's full E2E run; truly simultaneous interleavings remain a limitation.
