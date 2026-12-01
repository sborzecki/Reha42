# Reha42 v2.1 — Clean Start

Rewizja dokumentacji: v2.1 — Clean Start / onboarding i ustawienia.

## MVP release status — 2026-12-01

The documented MVP is released; Sprint 4 and R42-01–R42-11 are complete. Release source: 0695767 on master/origin/master. The user authorized publication and confirms the updated application now looks correct on the phone, including the expected settings gear. Target: https://sborzecki.github.io/Reha42/. This final deployed visual/update smoke is user-reported; no independent remote CI-log inspection is claimed. Earlier full phone/content acceptance, 146 unit/static tests, 49 final E2E tests, build/lint/PWA checks, the recorded zero-finding audit and independent review retain their documented scope.

Only closure documentation changes after the release. No rebuild or repeat acceptance is needed for those notes. Next work is not yet scoped; retain the reference-only plan and known maintenance limitations. Historical handoff/pending-publication text below describes earlier checkpoints, not unfinished MVP work.

## Current dependency fixes and validation — 2026-11-30

The audited security-update candidate has been promoted to the root package.json/package-lock.json. The user-run online audit reports zero known findings at every severity; report/lock hashes are recorded in BACKLOG.md. Paired typescript-eslint parser/plugin are 8.74.0. Targeted overrides select patched brace-expansion 1.x/2.x and js-yaml 4.x. Workbox 7.4.1 alone uses exact glob 14.0.6; this crosses its declared major and was validated with old/new matching comparisons, real root/Pages generateSW builds and strict PWA/HTTP checks. Reassess the scoped override when upgrading Workbox. Keep the existing Vite/PWA stack and clinical scope.

Install the committed locked tree with install lifecycle scripts disabled:

```powershell
npm.cmd ci --ignore-scripts --no-audit --no-fund
```

The agent environment reproduced this offline using the workspace cache. Root lint, 146 tests, dependency checks and root/Pages PWA checks passed. All 41 generated root files match the tested candidate exactly. The manual-only Pages workflow uses the same suppressed-hooks installation and a separate npm audit --audit-level=moderate gate before build/artifact/deploy. These flags do not sandbox subsequently executed package code. ESLint 8 and its legacy dependencies still emit deprecation warnings; [ESLint marks this release line EOL](https://eslint.org/version-support/). A maintained-major/flat-config migration remains separate maintenance work; zero known audit findings is not a universal safety guarantee.

The user reports all 49 requested final E2E scenarios passed; test-results/.last-run.json also records passed without enumerating the count. QA is complete (R42-10 DONE). The agent's own earlier spawn EPERM does not invalidate the user's normal-terminal execution. No repeated run is needed without a relevant change. No commit/push/deployment has been performed; final publication remains a separate authorized step.

## Final publication handoff

The user-requested independent review by a separate read-only agent is complete (2026-11-30): no new P0–P3 findings or code-based publication blocker. The reviewed 92-file snapshot was unchanged throughout review; only result documentation was updated afterward. Scope/results are recorded in BACKLOG.md. This review does not itself run or authorize publication.

The prepared source changes are on local master, following commit 345e432. After explicit approval, commit the reviewed files and push master using normal VS Code Git controls or the user's terminal. Suggested commit subject: Fix dependency vulnerabilities and settings icon. Workspace cache, candidate installation, audit JSON and browser artifacts are ignored and should remain local. The reviewed MVP_REVIEW.html snapshot and updated project documentation belong with the source changes.

Pushing does not deploy. On GitHub, select Actions > Deploy Android test to GitHub Pages > Run workflow > master. Start a new run for the newly pushed commit; rerunning an older run reuses older source. Confirm build and deploy both succeed and use the actual deployment URL shown by the job. At the expected /Reha42/ site, check the gear icon, exercise images, direct guide on relaunch and persistence of a synthetic completion. Allow the worker update to activate by closing all Reha42 windows/tabs and reopening; preserve existing site data. Record the deployed commit and smoke outcome, then close R42-11 and Sprint 4. Earlier phone acceptance does not itself constitute this final-deployment result.

## MVP review handoff — 2026-11-30

Current dependency instructions above supersede the operational install/audit-fix block in the preserved review snapshot. The controlled candidate process and zero-finding audit are complete, and the validated fixes are in the root. Use the locked installation with --ignore-scripts; do not use automatic audit fix --force. The reviewed clinical content is unchanged.

Review outcome reported by the user: a specialist in postoperative rehabilitation approved the complete packet (including illustrations, doses, stages and warnings) on 2026-11-30, without corrections. The reviewed content fingerprint is 47530dcfe8e63c6c6474e3343afb6046a0738afa7d43ab560f5877d787ae9913. The original packet is preserved as the review snapshot; its earlier pending-review wording describes the handoff state. BACKLOG.md records the completed review and remaining dependency/final-release work. All P01–P11 phone checks also passed by user report. Older pending-review/device statements below are historical where superseded.

[MVP_REVIEW.html](MVP_REVIEW.html) is a self-contained Polish review packet for the user and medical/editorial reviewer. It embeds the exact current 13 JPEGs, atlas instructions, all four stage-specific dose tables, source-rendered safety/scope copy, review questions, Android acceptance steps, and a source/content fingerprint. It contains no patient records, scripts or external image loads and can be shared as a single HTML file or printed to PDF. It records pending review, not clinical acceptance. Regenerate it when reviewed source files or artwork change; the workspace helper is .npm-cache/prepare-mvp-review.mjs.

The user completed specialist review, phone acceptance, candidate installation/audit and final browser execution. The agent completed dependency fixes, local validation and release preparation. Final publication remains a separate user decision. See the latest BACKLOG/HANDOVER/TEST_PLAN entries; older pending-review/device/browser/publication statements below are historical where superseded by later reports.

## Current PWA integration — updated 2026-11-28

Android HTTPS setup: the user's origin is https://github.com/sborzecki/Reha42.git and the current branch is master. .github/workflows/deploy-pages.yml is prepared locally and runs only through workflow_dispatch, never automatically on push. It installs locked dependencies on Node 24, runs lint/unit checks, reads the real Pages base path, builds/checks the PWA at that path, uploads only dist, and deploys the checked artifact. The ignored .env.pages.local sets /Reha42/ for local Pages builds; the workflow derives its own path from Pages metadata.

To use the workflow after explicitly deciding to publish this draft test build: commit/push the prepared changes to GitHub; in Settings > Pages select GitHub Actions as the source; then in Actions select Deploy Android test to GitHub Pages and Run workflow on master (the workflow must be on the repository's default branch). The expected project URL, provided no custom domain or repository rename changes it, is https://sborzecki.github.io/Reha42/. This URL has not been verified as live. Check the actual successful deployment output before opening it in Android Chrome and choosing the install command. No APK or app-store package is required. The Android checklist in TEST_PLAN.md remains open until actual device results are supplied. Publishing a test build does not establish medical/editorial release acceptance.

Local validation: workflow YAML structure, manual-only trigger, permissions, dependent deployment, base-path build/check, and dist-only upload were inspected. build:pages and check:pwa -- /Reha42/ passed with 25 HTTP resources. GitHub-hosted npm ci, workflow execution, repository Pages settings, live HTTPS behavior, and Android installation are not claimed as verified. The normal root dist output was restored after the path check. [Official Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

The user repaired dependencies in a normal terminal. vite-plugin-pwa 2.0.0 is now declared and locked; check:pwa-deps passes. vite.config.ts integrates its real generateSW strategy with manifest:false, so public/manifest.webmanifest remains the single authoritative manifest. Production builds generate registerSW.js, sw.js, and a local Workbox runtime. Registration is deferred until page load; updates wait until existing app windows close. No automatic reload or extra update dialog is added.

Run from the workspace root:

```powershell
npm.cmd run check:pwa-deps
npm.cmd run build
npm.cmd run check:pwa
npm.cmd run preview
```

For GitHub Pages, configure the actual VITE_BASE_PATH as described below, run build:pages, then check:pwa -- /actual-repository/. Root and synthetic /reha42-test/ production builds and strict PWA/HTTP checks passed (25 resources each, including the worker and its runtime). The read-only dependency diagnostic checks declaration/lockfile consistency and dependency loading. The strict build check validates generated registration URL/scope, files, exact HTTP bytes, and MIME types, including Workbox's extensionless AMD runtime reference. These checks do not execute a real service worker.

The worker is enabled in production builds, not npm.cmd run dev. Use preview on localhost for desktop worker testing. Phone installation requires an HTTPS origin; an ordinary LAN HTTP dev URL can test UI flows but does not validate the worker. No test/public hosting has been published. The plugin precaches public application assets; offline behavior is not a product acceptance requirement.

Build, lint, and all 146 Vitest tests passed on 2026-11-27. On 2026-11-28 the user reported the full suite of 49 E2E scenarios passed in a normal terminal after installing full Chromium; test-results/.last-run.json also records passed with no failed tests but does not enumerate scenarios. The configured local-root Chromium scenarios are accepted, including lifecycle/activity/statistics, covered keyboard/viewport/privacy/cross-tab cases and PWA activation/scope/reload. The agent environment still blocks its own runner with spawn EPERM; this does not invalidate the external result. Remaining release work is a fresh dependency audit/review, satisfactory medical/editorial and manual visual/device review, actual Android installation over HTTPS, and separately authorized publication with a deployed smoke check. Do not rerun the same suite unless changes or concerns justify it. Historical dependency/browser-blocker entries below are superseded by this section.

The user's installation reported 11 vulnerabilities (3 moderate, 8 high). A fresh online npm audit is blocked in the agent environment; offline output is not evidence of a clean audit. No audit fix --force or dependency override was applied. Review a fresh npm.cmd audit --json report from a network-enabled terminal before release.

Prosty polskojęzyczny poradnik domowych ćwiczeń na pierwsze 42 dni po operacji przepukliny pępkowej. Jednorazowy onboarding z parametrami operacji, następnie bezpośredni dostęp do poradnika, aktualny etap, instrukcje i ilustracje, lokalna checklista, tygodniowe podsumowania i statystyki w popupie. Bez monitorowania zdrowia, zgód, kont i backendu. PWA na Androidzie; offline niewymagane.

## Rozpoczęcie
1. Rozpakuj dokumentację do nowego pustego katalogu.
2. Otwórz go w VS Code i rozpocznij nową sesję Codex.
3. Wklej treść START_PROMPT.md.
4. Sprint 0 został uzgodniony, a kod Sprintu 1 znajduje się w katalogu głównym workspace. Aktualny stan i ograniczenia weryfikacji opisano poniżej oraz w HANDOVER.md i BACKLOG.md.

Po zainicjowaniu projektu w PowerShell: `npm.cmd install`, `npm.cmd run dev`, `npm.cmd run build` (o ile odpowiednie skrypty już istnieją). Nie zmieniaj polityki bezpieczeństwa systemu.

Dokumentacja: AGENTS.md, HANDOVER.md, REQUIREMENTS.md, ARCHITECTURE.md, REHABILITATION.md, UI_DESIGN.md, BACKLOG.md, SPRINT_PLAN.md, TEST_PLAN.md. Plan ćwiczeń jest materiałem roboczym, nie indywidualną receptą medyczną. Dane pozostają lokalne; usunięcie danych przeglądarki może skasować historię.

Ustawienia dostępne przez ikonę w poradniku: poprawa parametrów lub rozpoczęcie nowej rehabilitacji. Przy zmianie danych przyjęto nową historię po potwierdzeniu; identyczny zapis nie usuwa historii. Nowa rehabilitacja po potwierdzeniu usuwa dane lokalne i wraca do onboardingu. Bez archiwum poprzednich programów.

## Development — Sprint 1

Run from the workspace root (the parent of this documentation directory), using PowerShell and npm.cmd. Dependencies are already installed in this workspace.

```powershell
npm.cmd install
npm.cmd run dev
npm.cmd run build
npm.cmd run lint
npm.cmd test
npm.cmd run test:e2e
```

Vite prints the local development URL. The application currently implements onboarding and program settings with a guide shell. Exercise content, activity tracking, statistics, and PWA installation are planned for subsequent sprints.

Update after Sprint 2: the guide shell has been replaced with draft exercise cards, stage previews, 13 local SVG schematics, safety text, current-day completion tracking, statistics, and weekly summaries. Only the documented reference profile receives this draft exercise set. PWA installation remains planned for Sprint 3. Current verification is recorded at the end of this file.

Vitest runs *.test.ts files beside the utilities. It uses worker threads because this agent environment rejects child-process creation. Playwright scenarios live in tests/e2e/program.spec.ts; list them without execution using npm.cmd run test:e2e -- --list. Chromium must be available for browser execution; on an unrestricted development machine it can be installed with npm.cmd exec playwright install chromium.

The current agent environment is offline and blocks network access. Installation succeeded using existing public package cache contents copied into the ignored .npm-cache directory, retaining registry integrity hashes. To reinstall from that prepared local cache, use npm.cmd install --offline --cache .npm-cache --no-audit --no-fund. This cache is environment-specific and is not part of the repository; ordinary network-enabled environments should use the lockfile with npm.cmd ci. No online dependency audit was performed. Cached lint tooling uses ESLint 8.57.1 and typescript-eslint 6.21.0, which are older than current upstream releases.

Verified on 2026-11-26: build and lint pass; 75 Vitest tests pass; the dev server responds with HTTP 200. Playwright discovers 21 scenarios but cannot execute here (spawn EPERM); a separate local browser attempt could not initialize a usable test page. Browser interaction, visual responsiveness, keyboard behavior, and Android installation have not been verified. No commit, push, deployment, or medical review was performed.

## Current verification — after Sprint 2

Build and lint pass; 131 Vitest tests in 6 files pass. The tests cover dates, configuration, storage, activity ranges, weekly summaries, atlas/asset integrity, and server-rendered React markup. Playwright discovers 41 scenarios in 2 files. Execution remains blocked by the agent environment's spawn EPERM error; neither E2E discovery nor static rendering verifies browser behavior or visual layout. Medical/editorial review is also outstanding.

Run npm.cmd run dev from the workspace root to inspect the current app. The existing server is at http://127.0.0.1:5173/. Exercise schematics are original source files in public/exercises; ASSET_NOTES.txt documents provenance and review requirements. There are no new dependencies in Sprint 2 and no deployment.

## Sprint 3 build and install preparation

The app now links a Polish standalone manifest and original launcher/touch icons. The required vite-plugin-pwa integration remains blocked: the package is not cached and registry access fails with ECONNREFUSED. No service worker integration or actual Android installation is claimed.

Normal local production checks:

```powershell
npm.cmd run build
npm.cmd run check:build
npm.cmd run preview
```

Prepare a repository-subpath build by copying .env.example to the ignored .env.pages.local and setting VITE_BASE_PATH to the real path, including the leading and trailing slashes. For example, use /actual-repository/ for a project site or / for a domain root. Then run:

```powershell
npm.cmd run build:pages
npm.cmd run check:build -- /actual-repository/
npm.cmd run preview -- --base=/actual-repository/
```

These commands prepare and inspect local files; they do not publish. Missing or invalid VITE_BASE_PATH stops the Pages build. The synthetic /reha42-test/ path was checked successfully, but it is not a configured public site. A subsequent normal build restores the default relative build in dist.

check:build verifies manifest identity/scope/start, actual icon dimensions, asset paths, HTTP status/MIME types, and exact HTTP bodies against build files through an automatically closed local preview server. It does not test browser interaction or Android installation. Current results: build/lint pass, 137 Vitest tests pass, root and subpath HTTP checks pass, and 43 Playwright scenarios are discoverable; E2E execution remains blocked by spawn EPERM. No dependency changes were made by the failed plugin installation.

## Remaining Sprint 3 execution

Historical closure attempt: the following unresolved work was subsequently moved to Sprint 4 by explicit user instruction. See the current iteration section below.

Playwright now creates a fresh production build and preview on port 4173. Do not run another server on that port while executing the suite; the separately requested development preview uses port 5173. The configuration selects npm.cmd on Windows and npm on other platforms.

To unblock the next implementation step, run npm.cmd install --save-dev vite-plugin-pwa --offline=false in a normal VS Code terminal with registry access, then supply the actual installation result. Once the real package is available, its configuration still needs integration and verification. Run npm.cmd run test:e2e outside the agent's child-process restriction and report actual failures/passes; discovery alone is not execution.

The source audit in REHABILITATION.md records evidence and retrieval limits. It is not a satisfactory clinical review of the exact exercise program or illustrations. Android device acceptance, content review, and explicit publication authorization remain necessary; see the Sprint 3 closure table in BACKLOG.md.

## Current iteration — Sprint 4

Sprint 3 is closed with carryover. Sprint 4 has started and owns unfinished PWA integration, production E2E and visual/keyboard acceptance, Android installation, medical/editorial acceptance, and separately authorized publication. Existing task IDs R42-09–R42-11 are preserved. This planning change does not mark unexecuted checks as passed.

The real vite-plugin-pwa 2.0.0 package is declared and locked after the user's successful installation. Integration using the existing static manifest now passes root/subpath production checks. Earlier package/cache failures are historical. See the current PWA section at the top, HANDOVER.md, and BACKLOG.md for actual results and remaining acceptance.

The first Sprint 4 integration attempt exposed an incomplete transitive dependency tree and insufficient cached versions; that blocker has since been resolved. The worker is generated by the plugin and its activation/scope/reload scenario passed in the user's normal-terminal E2E run.

Sprint 4 QA update: active-program writes/resets reject stale snapshots, and storage events refresh sequential changes from another tab while preserving a same-program settings draft. This protection is not an atomic cross-tab transaction. The full 49-scenario suite, including the five sequential cross-tab cases, passed in the user's normal terminal on 2026-11-28. The former PWA dependency blocker is resolved; online audit access remains blocked in the agent environment.

Latest accepted checks: build/lint, 146 Vitest tests, dependency diagnostics, strict root/subpath PWA/HTTP validation, and the user's full 49-scenario E2E run. Android installation, manual visual/device acceptance, fresh dependency audit/review, satisfactory clinical/editorial acceptance, and authorized publication with deployed smoke checks remain outstanding.
