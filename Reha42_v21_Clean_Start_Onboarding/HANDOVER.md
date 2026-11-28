# Reha42 v2.1 — Clean Start

Rewizja dokumentacji: v2.1 — Clean Start / onboarding i ustawienia.

## Current iteration — Sprint 4

Current user priority (2026-11-28): install the app on an Android phone. A checked root PWA build and ignored, byte-verified static archive are ready: .npm-cache/reha42-android-preview-20261128-214215.zip. The local preview is desktop-only and is not an Android HTTPS origin. No remote or .env.pages.local target is configured. Asked the user for the intended GitHub repository URL or a statement that none exists; no response or publication approval is assumed. Continue the HTTPS test setup from that input, retaining the separate commit/push/publication rule and remaining medical/device acceptance. Do not claim the phone is installed or a public release is cleared. The pending dependency repair below has not been silently completed or cancelled.

Current dependency-repair action (2026-11-28): the user supplied the complete online 11-entry audit (8 high, 3 moderate). Actual npm ls confirms affected paths are development/build/lint tools. Paired @typescript-eslint parser/plugin 8.74.0 supports the existing ESLint 8.57.1 and TypeScript 5.9.3 according to inspected registry metadata and official dependency documentation. Their archives and the patched brace-expansion/js-yaml/glob archives are absent locally. Asked the user to run npm.cmd install --save-dev --save-exact @typescript-eslint/parser@8.74.0 @typescript-eslint/eslint-plugin@8.74.0 --offline=false, then npm.cmd audit fix --offline=false without --force in a normal terminal. No installation or fix is assumed until inspected. Then run lint/build/unit/PWA checks and reassess the remaining audit. Do not accept npm's proposed downgrade of vite-plugin-pwa to 1.1.0 as an automatic fix: the current Workbox chain needs separate review. See the new BACKLOG.md assessment for exact versions, evidence, and constraints. Do not replace the 49 passing old-dependency scenarios with a claim that the new dependency set has already passed.

Latest browser evidence (2026-11-28): after installing the full Chromium needed for visible execution, the user reported all 49 E2E scenarios passed in their normal terminal. test-results/.last-run.json records passed with no failed tests; the file does not enumerate scenarios, so the 49 count comes from the user's report. Accept the configured local-root Chromium suite, including lifecycle/settings/reset, activity/history/statistics/summaries, covered keyboard/viewport/privacy and sequential cross-tab checks, and PWA metadata/activation/scope/reload. Agent-local spawn EPERM still applies and does not invalidate this external execution. Do not request the same full suite again without a code change, failure, or unresolved concern that justifies it.

Remaining MVP release work: fresh audit/review of the 11 reported vulnerabilities; satisfactory medical/editorial review of texts/doses/profile scope and all 13 illustrations; manual visual/device acceptance and real Android installation over an approved HTTPS origin; then separately authorized publication and a deployed smoke test at the actual base path. R42-09 stays IN PROGRESS for Android, R42-10 for those remaining acceptance gates, and R42-11 TODO. A controlled test origin is not a medically cleared public release. No new product features are needed; the exercise set is still only the documented open/4 cm/mesh-yes draft reference. Older pending-browser statements below are historical.

Latest PWA-specific result (2026-11-27): the user installed the real dependency from a normal terminal, and the agent independently confirmed check:pwa-deps passes. vite-plugin-pwa 2.0.0 is declared and locked. vite.config.ts now uses generateSW, manifest:false, script-defer registration, and normal updates (no forced skipWaiting/clientsClaim/reload). Production builds generate registerSW.js, sw.js, and a local Workbox runtime. Strict check:pwa passes at / and /reha42-test/, including exact HTTP resources and registration URL/scope (25 resources each). Workbox's extensionless AMD runtime reference is checked too. Build/lint and 146 Vitest tests pass. The default root build is restored after subpath verification.

At the 2026-11-27 checkpoint, R42-09 was implemented at build level but awaited real browser and Android acceptance because the agent's pwa.spec.ts attempt failed with spawn EPERM. The 2026-11-28 result above closes its three local-root browser scenarios. The worker is production-only; use build/preview on localhost for desktop tests and HTTPS for phone installation. No publication occurred. Installation reported 11 vulnerabilities (3 moderate, 8 high); online audit remains blocked here and no clean audit or forced remediation is claimed. Obtain a fresh audit report in a normal terminal. Earlier dependency-blocker statements below are historical and superseded.

The user explicitly moved unfinished release work from Sprint 3 to Sprint 4 and requested an immediate start. Sprint 3 is administratively closed with carryover, covering its delivered metadata/icons, path checks, test preparation, and bounded source audit. Earlier statements that Sprint 3 could not close are historical; the user changed iteration scope, not acceptance results.

Sprint 4 owns the remaining R42-09–R42-11 work and outstanding browser acceptance for R42-03 and R42-05–08. No requirement or release condition was waived. Publication, commits, and pushes still require separate authorization.

At the Sprint 4 start, vite-plugin-pwa 2.0.0 was found in node_modules, although it had not been recorded in package.json or the lockfile and its dependency tree was incomplete. Dependency repair and real PWA integration are the first active task. Check the latest BACKLOG.md entry for actual validation results; do not repeat the old claim that the package itself is absent without checking current files.

The first integration attempt failed on missing es-abstract/2025/IsArray; subsequent offline resolution could not supply all required package versions. The candidate import and temporary dependency changes were removed so the previous build remains usable. No replacement worker is present. Browser discovery now includes a 44th, unmet worker activation/scope acceptance scenario; do not report it as passed. R42-09 remains IN PROGRESS with a dependency blocker, while R42-10 carries browser/device/content acceptance and R42-11 remains unstarted pending release conditions and authorization.

Latest continuation (2026-11-27): network and incomplete-cache PWA blockers were rechecked and remain. QA work added expected-snapshot guards for active-program writes/reset and storage-event synchronization to reduce sequential stale-tab data loss. Same-program activity updates preserve a settings draft; replacement/removal closes obsolete dialogs. Weekly summaries refresh storage before writing markers, and guide errors remain visible without an active supported exercise list. These guards are not transactions or locks and need browser interaction validation. Playwright discovery now includes 49 scenarios, five covering these cases. See the latest BACKLOG.md/TEST_PLAN.md entries for current executed checks; earlier counts below are historical.

Current executed checks after that continuation: build/lint, 146 Vitest tests across 7 files, and root build/HTTP validation (22 resources) passed. Standard browser execution still fails with spawn EPERM and registry access with ECONNREFUSED. No new plugin import, schema migration, medical approval, Android result, or publication is claimed.

## Stan początkowy
Projekt powstaje od zera wyłącznie na podstawie tego pakietu. Nie odzyskuj starego kodu, nie migruj i nie odwołuj się do wcześniejszych repozytoriów. Stan początkowy obejmował wyłącznie dokumentację; aktualny stan implementacji opisano na końcu tego pliku i w BACKLOG.md. Użytkownik chce prowadzić całą komunikację projektową w VS Code, po polsku.

## Uzgodniony produkt
Prosty poradnik domowych ćwiczeń przez 42 dni po operacji przepukliny pępkowej. Jednorazowy onboarding: data operacji, typ operacji, szerokość wrót w cm, opcjonalna informacja o siatce. Po zapisie kolejne uruchomienia otwierają poradnik, jedyny główny ekran. Ikona ustawień otwiera popup z korektą danych i rozpoczęciem nowej rehabilitacji. Poradnik pokazuje bieżący etap i pozwala przeglądać pozostałe etapy. Checkboxy wykonania, lokalna historia, automatyczne tygodniowe podsumowania i osobny przycisk Statystyki otwierający popup. Bez oceny samopoczucia, monitorowania zdrowia i mechanizmów zgód lub zatwierdzania. Bez timerów, eksportu/importu, backendu, kont, synchronizacji i systemowych powiadomień. Niezależne powiadomienia ChatGPT poza zakresem aplikacji.

## Technologia
React + TypeScript + Vite + zwykły CSS + localStorage + vite-plugin-pwa. Vitest, Playwright, GitHub Pages. Bez obowiązkowego offline, routera i bibliotek wykresów, jeśli niepotrzebne. Polski interfejs; kod, identyfikatory i nowa dokumentacja techniczna po angielsku. Niniejsza dokumentacja wymagań jest po polsku. Wcześniej potwierdzono Windows, Node 24.21.0, npm.cmd 12.2.0, Git 2.56.1 i gotowy Codex; zweryfikuj w nowym workspace. Nie zmieniaj globalnych zabezpieczeń PowerShell.

## Reguły i otwarte decyzje
Dzień operacji = 0, następny dzień = 1; cztery etapy (1–3, 4–14, 15–28, 29–42). Tygodnie od dnia 1, nie kalendarzowe. Po zakończeniu tygodnia popup przy kolejnym otwarciu, bez powtórzeń; przy dłuższej przerwie tylko najnowszy zakończony tydzień, starsze dostępne w statystykach. Po dniu 42 zachowaj historię. Nie licz przyszłych dni. Statystyki to zapis aktywności, nie ocena zdrowia.

Użytkownik potwierdził podczas Sprintu 0 wyłącznie dwa typy operacji: otwarta i laparoskopowa. Dla obu formularz onboardingu i korekty zawiera wymaganą szerokość wrót oraz pytanie o siatkę (tak/nie/nie wiem, domyślnie nie wiem). Wybór typu operacji nie rozszerza zakresu udokumentowanych planów. Jedyny roboczy profil referencyjny to niepowikłana operacja otwarta z siatką przy wrotach 4 cm. Nie zakładaj rzeczywistej daty operacji, braku powikłań ani modelu implantu konkretnego użytkownika. Nie twórz reguł doboru dla pozostałych kombinacji bez wiarygodnych podstaw. Pokazuj brak dedykowanego planu. Weryfikacja medyczna treści przed udostępnieniem użytkownikom jest zadaniem redakcyjnym, nie funkcją zgód pacjenta. Materiał roboczy może być użyty w prototypie z jasną etykietą. Nie uznawaj niewysłanych formularzy za decyzje.

## Pierwszy krok
Przeczytaj wszystkie dokumenty, sprawdź nowy katalog i narzędzia, przedstaw plan Sprintu 0 i pytania wymagające decyzji. Nie instaluj zależności przed uzgodnieniem startu. START_PROMPT.md zawiera polecenie inicjujące sesję.

## Ostatnia decyzja użytkownika
Formularz ma służyć wyłącznie początkowej konfiguracji, a ustawienia pozwalają poprawić dane lub rozpocząć nową rehabilitację. Użytkownik potwierdził podczas Sprintu 0 politykę jednego aktywnego programu bez archiwum: identyczny zapis nie zmienia historii; rzeczywista korekta po potwierdzeniu rozpoczyna nową historię; nowa rehabilitacja po potwierdzeniu usuwa lokalny program i wraca do pustego formularza. Użytkownik zatwierdził również plan i rozpoczęcie Sprintu 1; nie trzeba ponownie pytać o te decyzje. Pozostałe ustalenia v2.1 bez zmian. Nie generować plików ClickUp.

## Implementation handover — 2026-11-26

The application now lives in the workspace root. Start it with npm.cmd run dev; full command details are in README.md. The Git repository has no commits or remote publication.

Sprint 0 and the Sprint 1 scaffold are complete. The lifecycle implementation includes onboarding, direct guide entry, settings, validated versioned storage, confirmation before history loss, storage error handling, and local date updates. The guide is a clearly labelled shell; exercise cards, completion editing, statistics, weekly summaries, and PWA are still outstanding.

Build, lint, and 75 unit tests passed. Playwright discovers 21 browser scenarios, but the restricted agent environment blocks execution with spawn EPERM. A local Chromium/CDP attempt did not produce a usable test page. Browser interaction, visual layout, and keyboard checks remain unverified; keep R42-03 IN REVIEW until these checks succeed. Do not treat test discovery as execution. Dependencies are installed, with exact versions recorded in package-lock.json; environment-specific offline cache files are ignored.

The subsequent continuation implemented Sprint 2; the newer status below supersedes the shell description above. Browser verification for Sprint 1 is still open.

## Sprint 2 handover — 2026-11-26

The guide now uses the typed draft atlas and reference stage data in src/data. It provides local SVG illustrations, full visible safety copy, stage previews, optional current-day completion controls, stored history, statistics in a dialog, and automatic weekly summaries. Only open/4 cm/mesh-yes matches the draft reference. Laparoscopic and all other unsupported combinations retain a valid configuration but receive no exercise plan or percentage.

src/utils/completionStats.ts implements activity updates, denominators, ranges, and weekly marker selection. Optional log-roll and bike entries are never counted. Weekly totals are 25/28/28/28/21/21; the complete 42-day denominator is 151. Completion and marker updates preserve existing data on write failure. A failed marker write is explained and suppressed for the rest of the session; the next launch can show the summary again. Newly created/corrected programs retain empty markers until the next activation, midnight update, or launch. The final weekly summary also shows the entire program.

The single modal state coordinates settings, statistics, and weekly summaries. Native dialog focus handling is implemented but not browser-verified. Exercise artwork is original editable SVG; provenance and outstanding medical/visual review are recorded in public/exercises/ASSET_NOTES.txt. No third-party images or external data requests were added.

Current checks: production build and ESLint pass; 131 Vitest tests in 6 files pass, including static React markup checks. Playwright discovers 41 scenarios in 2 files; actual execution is still blocked by spawn EPERM. Static markup tests are not evidence of browser interaction, focus, or visual correctness. Do not mark R42-03 or R42-05–08 DONE before browser acceptance. R42-04 is complete for the labelled prototype; all medical content still needs review before release.

The user-requested dev server remains at http://127.0.0.1:5173/. No commit, push, or publication has been authorized or performed. Next work is outstanding browser QA and Sprint 3 PWA/Android preparation, followed by medical/editorial review and separately authorized publication.

## Sprint 3 technical handover — 2026-11-26

Install metadata and original app icons now exist in public/manifest.webmanifest and public/icons. The static manifest is linked from index.html through %BASE_URL%; its identity/start/scope/icon URLs resolve relative to the manifest so the same file supports a domain root and repository subpaths. PNG sizes and maskable safe-area geometry were checked; Android installation was not.

The required vite-plugin-pwa dependency is absent from both installed packages and the offline cache. An actual installation attempt failed with ECONNREFUSED through the environment proxy. No plugin import or hand-written substitute service worker was added, preserving a working build. The planned plugin integration remains a blocker rather than an approved stack change; R42-09 stays IN PROGRESS.

build:pages requires VITE_BASE_PATH=/actual-repository/ (or / for a domain root), configured via process environment or ignored .env.pages.local. See .env.example and README.md. check:build validates dist and serves a temporary local preview to compare actual HTTP resources against files. It passed at / and the synthetic /reha42-test/ path, 22 resources each. These checks do not execute application JavaScript in a browser.

Current results: build/lint and 137 Vitest tests across 7 files pass; Playwright lists 43 scenarios in 3 files but still cannot run because of spawn EPERM. Missing GitHub Pages base rejection was also verified. Icon source/provenance and the Android checklist are documented. The development preview has been restarted at http://127.0.0.1:5173/.

Resume by installing the real vite-plugin-pwa package where registry access works, integrating it without duplicate manifest generation, and rerunning the checks. Then resolve browser/Android and medical/editorial acceptance. Publishing, committing, and pushing still require explicit authorization.

## Latest closure attempt — 2026-11-26

The user asked to finish Sprint 3. Repeated installation and E2E execution checks still failed with ECONNREFUSED and spawn EPERM. The agent requested results from npm.cmd install --save-dev vite-plugin-pwa --offline=false and npm.cmd run test:e2e in a normal VS Code terminal outside the restricted agent environment; no successful external result has been supplied yet.

Playwright now starts a fresh production build/preview, not the Vite development server, and uses the platform's npm executable. The bounded source audit is recorded in REHABILITATION.md; it does not clear the exercise schedule or artwork for release. Current automated results remain build/lint and 137 Vitest tests passed; 43 browser scenarios are discoverable but not executed successfully. The closure table in BACKLOG.md is authoritative for remaining conditions. Do not mark Sprint 3 complete without their actual evidence.
