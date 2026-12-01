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

The MVP is RELEASED and Sprint 4 CLOSED as of 2026-12-01; R42-01–R42-11 are DONE. The user authorized publication and confirms the new phone appearance/update after release source 0695767 was committed/pushed to master/origin/master. Record final deployed visual/update smoke as user-reported evidence; no independent remote CI-log inspection is claimed. No new product sprint is active; agree the next scope separately. Sprint 3 was earlier closed with carryover into Sprint 4 without waiving acceptance. `vite-plugin-pwa` 2.0.0 is declared/locked, Workbox loads, and root/subpath generateSW checks pass. Keep the static manifest authoritative, deferred registration and normal worker lifecycle without forced reloads.

On 2026-11-28 the user reported 49 E2E scenarios passed in their normal terminal; on 2026-11-30 they again reported all 49 passed in the final run after dependency promotion. test-results/.last-run.json records passed with no failed tests but no scenario count, so attribution remains user-reported. Accept the final local-root Chromium suite; the agent's spawn EPERM does not invalidate it. Full P01–P11 phone acceptance on Xiaomi Redmi Note 8 Pro, the postoperative rehabilitation specialist's full-packet approval without corrections on 2026-11-30, independent review with no new findings, and final phone visual/update confirmation on 2026-12-01 are recorded. Publication was explicitly authorized and the completed release must not be subjected to the same approval request again. These results do not broaden supported medical profiles or authorize arbitrary future releases.

The old 11-finding user audit was remediated through an isolated candidate and a fresh user-executed zero-finding audit in .npm-cache/mvp-audit-candidate-user.json. The validated manifest/lock are promoted to the root and a clean offline --ignore-scripts install succeeded. Paired typescript-eslint 8.74.0 and targeted patch overrides address the lint chain; scoped Workbox 7.4.1 -> glob 14.0.6 crossed a declared major and passed actual glob comparisons and root/Pages generateSW/PWA checks. Root lint/146 tests and 25-resource checks at both paths pass; 41 production files match the candidate exactly, and the final 49-scenario browser run passed by user report. Do not repeat checks without a relevant change/concern, run automatic fixes/--force, bypass network restrictions or turn the zero-finding audit into a universal safety claim. ESLint 8/EOL deprecation warnings remain a documented maintenance limitation.

## Coding Style & Naming Conventions

Use TypeScript, React function components, and plain CSS with minimal dependencies. Prefer two-space indentation, PascalCase component filenames such as `SettingsDialog.tsx`, and camelCase utilities such as `calendarDay.ts`. Keep identifiers and new technical documentation in English; product copy remains Polish. ESLint is configured in `.eslintrc.cjs`; TypeScript strict checks run during build.

## Testing Guidelines

Use Vitest for pure logic and Playwright for user flows. Use `*.test.ts` for unit tests and `*.spec.ts` for browser tests. Cover local calendar boundaries, profile selection, storage failures, unchanged settings, confirmed resets, and weekly summaries. Use synthetic data only. Follow `TEST_PLAN.md`; manually verify keyboard access, responsive layouts, and Android installation. No numerical coverage threshold is specified.

## Commit & Pull Request Guidelines

The user created the initial commit and connected origin to https://github.com/sborzecki/Reha42.git; the current branch is master. Use concise, imperative subjects, such as `Add profile validation`. PRs should explain behavior changes, link relevant backlog items or issues, report actual checks, and include screenshots for UI changes. Obtain authorization before committing, pushing, or publishing.

The .github/workflows/deploy-pages.yml is workflow_dispatch only: pushing does not deploy. It installs with --ignore-scripts --no-audit --no-fund, audits moderate-or-higher findings before lint/unit/build, reads the Pages base path, and publishes checked dist after manual invocation. The ignored .env.pages.local sets /Reha42/ for local checks. Workflow YAML/order and local PWA/HTTP checks pass; the user confirms the released phone update, while independent remote logs remain unavailable. Future code/dependency changes need appropriate regression and separate publication authorization; closure-only documentation does not require another app deployment.

## Privacy & Product Constraints

Keep user data local; never include personal or medical records in source, URLs, or external services. Use versioned application storage keys and reset only Reha42 data after confirmation. Do not invent medical rules or assign unsupported profiles a fallback plan. Medical content requires review before publication.

The guide stage picker sits directly below the current rehabilitation day. Reference-profile details belong in settings; the separate preview paragraph was removed at the user's request. Keep preview option labels and read-only behavior. The complete SafetyNotice follows the displayed exercise list and precedes App's scope/discharge-advice note. Current JPEG artwork is precached; legacy exercise SVGs are not. Generated illustrations do not constitute medical review.

Active-program writes and reset calls must pass the expected snapshot to storage helpers so stale tabs cannot sequentially overwrite newer records or recreate a removed program. Onboarding uses an expected empty key; explicit corrupt-data replacement is allowed only after its existing confirmation. The guard is synchronous and is not a distributed transaction or lock. Covered sequential cross-tab scenarios passed in the user's full E2E run; truly simultaneous interleavings remain a limitation.
