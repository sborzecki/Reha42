# Test plan v2.1

Rewizja dokumentacji: v2.1 — Clean Start / onboarding i ustawienia.

## Final deployed smoke acceptance — 2026-12-01

The user confirms the updated phone application now looks correct after the release instructions and the comparison of old/current settings icons. Record the final deployed visual/update smoke as passed by user report on the existing GitHub Pages application. Release source is 0695767, observed on local master/origin/master. Previous full P01–P11 functional/device acceptance, 49 final E2E and 146 unit/static results retain their stated scope. No independent remote workflow log, deployment ID or new automated browser run is inferred from this report.

R42-11 and Sprint 4 are complete. No new test is necessary for these documentation-only closure notes. Keep the clinical review packet/content unchanged and all known maintenance limitations explicit. A future code/dependency change should trigger checks appropriate to that change; the completed release does not require identical repeated acceptance now.

## Independent static code review — 2026-11-30

A separate agent completed the user-requested independent read-only code review: no new P0–P3 findings or code-based publication blocker. Scope included the diff, critical state/lifecycle/settings/activity/stats flows, PWA/CI, package/lock/overrides, review packet and recorded QA evidence. The reviewer independently checked promotion hashes, registry sources/lock consistency, 13 JPEGs and 22 packet source hashes and absence of scripts/forms. No new test/build/install/server run was performed or claimed. A main-agent Node SHA-256 check confirmed the same 92 repository files were unchanged during review. Only documentation records the result afterward; earlier 146-unit/49-E2E/build/audit results retain their scope. The remote workflow and final deployed smoke test remain pending with R42-11.

## Final E2E acceptance and QA closure — 2026-11-30

The user reports all 49 tests passed in the requested final browser run after dependency promotion. Inspected test-results/.last-run.json: passed, failedTests empty. This marker does not enumerate tests or command flags; the count comes from the user's response to the headed-run request. Accept the current local-root Chromium suite as passed; no new agent-run pass is claimed. This supersedes pending-final-regression statements below, while preserving the earlier agent spawn EPERM result as a historical environment failure before scenario execution.

R42-10 is DONE. Local validation is complete: 146 unit/static tests, 49 final E2E scenarios, lint, root/Pages PWA/build/HTTP checks and fresh zero-finding audit for the identical promoted lockfile. Full-content specialist review and P01–P11 phone results remain accepted as user-reported evidence. Only separately authorized final publication and the actual new-deployment smoke test remain. No identical test rerun is needed for this documentation-only status update.

## Promoted dependency set: root acceptance — 2026-11-30

Fresh user-run candidate audit passed: exit 0; info/low/moderate/high/critical/total all zero. Inspected the actual UTF-8 report and promoted the identical candidate manifest/lock after baseline/source checks. Root clean offline npm ci with lifecycle scripts suppressed succeeded. Actual root lint, all 146 tests in seven files, PWA dependency loading, root and /Reha42/ generateSW builds and both strict 25-resource PWA/HTTP checks passed. Workflow YAML validation covers the new suppressed-hooks install and moderate-or-higher audit gate before artifact upload/deploy. Normal root dist is restored, and all 41 files match the validated candidate byte-for-byte. No remote workflow/deployment is inferred.

Fresh root Playwright attempt: npm.cmd run test:e2e stops at spawn EPERM before executing scenarios. Requested the final npm.cmd run test:e2e -- --headed run in the user's normal terminal, after completing all dist mutations and stopping the owned 4173 preview. Await its actual result. The old 49-scenario pass is baseline only. Existing specialist approval and P01–P11 phone acceptance remain valid for their recorded version/scope. Retained EOL/deprecated lint dependencies remain a maintenance limitation despite the current zero-finding audit.

## Isolated security-update candidate verification — 2026-11-30

The user installed the staged candidate with lifecycle hooks suppressed. Candidate-only checks passed: metadata/lock consistency and known direct-advisory matching; npm ls --all without problems; six Workbox old/new glob matching comparisons; ESLint; all 146 unit/static cases in seven files; check:pwa-deps; root and /Reha42/ generateSW builds and strict 25-resource PWA/HTTP checks. A clean npm ci --offline --ignore-scripts --no-audit --no-fund reproduced the 480-package tree from the shared cache. A binary/hash comparison confirmed all 41 candidate root-build files match the existing root output. These results validate the selected Workbox glob override for this application/build setup, not arbitrary future Workbox upgrades or every possible glob option.

Fresh candidate audit is pending because the user's pasted PowerShell pipeline split Out-File into two invalid commands. Replaced that handoff with short node .npm-cache/audit-candidate.cjs, saving UTF-8 JSON through a built-in-only read-only wrapper. No clean audit, root dependency promotion, fresh Playwright run or release acceptance is inferred. Existing medical/phone acceptance remains complete for its recorded content/device scope. Retained ESLint 8 deprecation/EOL remains a maintenance limitation.

## Completed medical/editorial acceptance — 2026-11-30

The user confirms a specialist in postoperative rehabilitation reviewed the full supplied MVP_REVIEW.html packet on 2026-11-30 and approved it without corrections, including graphics, doses, stages and warnings. Record this as user-reported acceptance for content fingerprint 47530dcfe8e63c6c6474e3343afb6046a0738afa7d43ab560f5877d787ae9913. This closes the content/illustration review gate for that version; no application content, profile scope or reviewed packet was changed. Additional reviewer references/identity were not supplied or required to be invented. R42-06 is DONE; R42-10 still requires dependency remediation and final technical regression. No new automated test was necessary for this documentation-only result.

## User-reported Android checklist result — 2026-11-30

After receiving the MVP_REVIEW.html handoff, the user reports all task-2 phone tests passed. Record P01–P11 as passed by user report on the previously identified Xiaomi Redmi Note 8 Pro, including installed standalone launch, direct guide on relaunch, completion persistence, preview-only behavior, stats, unchanged/cancelled/confirmed settings actions, reset, weekly summary, layout and update preservation. This supersedes older pending-device statements for the tested deployment. OS/Chrome versions and exact tested revision were not specified. No new agent-run browser test or final-dependency regression is claimed, and no identical rerun is requested absent a relevant change.

Task 1 also reports specialist approval of the exercises without corrections; reviewer role/date and explicit full-packet scope are requested for the review record. Task 3 installation/audit is starting in the user's terminal. Keep dependency files untouched while it runs; inspect the actual result before testing the final toolchain. The existing 146-unit and 49-browser results retain their recorded scope.

## MVP closure handoff — 2026-11-30

The user accepts the updated phone appearance; itemized functional/device outcomes remain separate. MVP_REVIEW.html contains the personal P01–P11 Android checklist, reviewer questions, exact stage doses/current illustrations and a source fingerprint. Restrict correction/reset checks to synthetic programs and preserve existing personal history. Record OS/Chrome versions, tested deployment revision and each actual result; do not treat the general visual acceptance as all scenarios passing. The weekly-summary device case uses a synthetic operation date eight days earlier instead of changing the device clock. The update/persistence case follows a subsequent authorized test deployment.

Fresh local checks passed: 146 unit/static tests in seven files, lint, Pages build and strict PWA/HTTP checks at /Reha42/ (25 resources). Packet validation confirms 13 exact JPEG embeddings, valid internal anchors, source-rendered safety/scope copy and no scripts, forms or external asset loads. Normal root output is restored/checked afterward. No fresh E2E execution is claimed; the environment's child-process restriction still requires final browser regression in the user's terminal after the remaining fixes. Online audit/metadata retrieval failed with ECONNREFUSED; no security remediation or clean audit is inferred. The last supplied audit and older 49-scenario pass retain their stated scope.

## Illustration and safety-layout verification — 2026-11-29

Updated the existing atlas artwork check to require real local JPEG headers/end markers and descriptive alt text for all 13 exercise IDs. All 146 tests in 7 files passed, including existing guide/special-state, date, storage and activity cases. Lint passed. Built the real /Reha42/ Pages output: 23 precached entries (963.86 KiB) and strict PWA/HTTP validation passed for 25 resources. The build checker now also asserts every current JPEG is in the worker manifest and verifies its image/jpeg MIME and bytes. Legacy SVGs remain source files outside the active exercise precache. Generated images were visually inspected; a bridge head-support issue was corrected through imagegen before delivery. Exported JPEGs retain 2:1 proportions without clipping.

SafetyNotice now appears after the exercise list and before the existing discharge-advice scope note, with unchanged content. Earlier mobile text/selector changes remain included. Actual new-layout/image review on the user's phone and medical/editorial review remain pending; earlier 49-scenario E2E evidence does not validate the revised visuals. The established agent-local spawn EPERM limit is unchanged; no fresh browser pass is claimed. Normal root build/HTTP checks are repeated after the Pages path check to restore the desktop preview output.

## CI timezone regression verification — 2026-11-28

The first user-run Pages workflow failed the two local-midnight DST cases. Reproduction before the fix: start npm.cmd test -- src/utils/calendarDay.test.ts with TZ=UTC; 30/32 passed, with exactly the reported spring-offset and autumn-duration failures. After moving timezone setup to the test coordinator before worker creation, the full npm.cmd test suite started from TZ=UTC passed all 146 tests in 7 files. The workflow also sets TZ at build-job startup. Existing 23/25-hour assertions remain unchanged.

Lint, build:pages, check:pwa -- /Reha42/ (25 HTTP resources), and workflow YAML checks passed locally. A new GitHub workflow execution for the fixed commit and the actual HTTPS/Android checks remain pending. This local reproduction is not a claim that the GitHub Linux job was rerun successfully. The earlier 49-scenario browser result is unchanged; this correction affects the unit-test environment, not application date calculation.

## Latest full E2E result — 2026-11-28

The user reported the full configured suite passed all 49 scenarios in a normal terminal after installing the missing full Chromium browser. The agent inspected test-results/.last-run.json: status passed, failedTests empty. This marker does not enumerate tests or command flags; the count comes from the user's report. No successful agent-local rerun is claimed. This supersedes the earlier state with only 3 accepted PWA scenarios; the other 46 are now accepted too.

Accepted automated scope: local-root Chromium lifecycle/onboarding/settings/reset/date states, guide/activity/history, statistics and weekly summaries, covered keyboard/focus, viewport, privacy/storage-error and sequential cross-tab cases, plus PWA assets/activation/scope/control on reload. Existing 146 Vitest and root/subpath build/HTTP results remain their separately recorded evidence. Do not repeat the full suite without new changes or concerns that justify it.

Remaining acceptance: inspect actual layouts/illustrations/readability and device use; execute the Android installation checklist below over an approved HTTPS origin; obtain a fresh dependency audit and review; document satisfactory medical/editorial review; and smoke-test the separately authorized actual deployment. Passing desktop Chromium with emulated viewport widths is not an Android install or a complete accessibility/visual inspection. No deployed-subpath browser result is inferred. R42-09/R42-10 remain open only for these outstanding criteria, not unexecuted automated E2E.

## Earlier PWA-only browser result — 2026-11-28

User-reported execution: npm.cmd run test:e2e -- tests/e2e/pwa.spec.ts passed all 3 scenarios in a normal terminal. The agent inspected test-results/.last-run.json: status passed, failedTests empty. That marker does not identify individual scenarios; the count and command attribution come from the user's report. No successful agent-local rerun is claimed.

Passed scope: local-root Polish standalone manifest and launcher assets; favicon/touch assets; production worker activation, application scope, and control on reload. This is real browser evidence, unlike the earlier static registration check. It does not verify browser behavior at a repository subpath, Android installation, the other 46 E2E scenarios, or visual/keyboard acceptance. Run the full npm.cmd run test:e2e suite in the normal terminal; the Android checklist and fresh dependency audit remain open. R42-09 is not DONE until device acceptance succeeds. The 2026-11-27 checks below remain historical evidence, superseded where they say the three PWA scenarios have never passed.

## PWA verification — 2026-11-27

After the user's successful dependency installation, check:pwa-deps passed independently. The real plugin is now integrated in vite.config.ts. Production generateSW builds at / and /reha42-test/ passed; each generates registration/worker/runtime files and precaches 23 public entries. Strict check:pwa passed at both paths with 25 HTTP resources, including the extensionless-referenced Workbox runtime. It validates registration arguments using stubbed browser APIs; this is not a real browser or worker activation result. The normal root build is restored after verification.

Build, ESLint, and 146 Vitest tests in 7 files passed. A fresh execution of tests/e2e/pwa.spec.ts still failed with spawn EPERM before its three scenarios ran. The existing activation/scope/relaunch scenario is now implementable but remains unverified. Run npm.cmd run test:e2e -- tests/e2e/pwa.spec.ts from a normal terminal, then complete the full suite and the Android checklist below using an approved HTTPS origin. Development mode intentionally has no worker; use production build/preview for PWA testing.

The dependency installation reported 11 vulnerabilities (3 moderate, 8 high). Online npm audit remains blocked in the agent environment; offline output cannot establish a clean dependency audit. A fresh npm.cmd audit --json report and dependency review remain open. No forced fixes or release clearance are implied. These results supersede the historical missing-plugin/dependency statements below, while browser, Android, and medical/editorial acceptance remain outstanding.

| ID | Scenariusz | Oczekiwany rezultat |
|---|---|---|
| T01 | Brak daty/typu/szerokości; sprawdzenie dla operacji otwartej i laparoskopowej | Czytelna walidacja; szerokość wrót wymagana przy obu typach. |
| T02 | 0, liczba ujemna, tekst, nieskończoność | Odrzucone. |
| T03 | 4,0 i 4.0 | Normalizacja do 4 cm. |
| T04 | Siatka nieznana przy operacji otwartej i laparoskopowej | Formularz akceptuje; nie zakłada obecności siatki. Pytania o wrota i siatkę widoczne przy obu typach. |
| T05 | Data przyszła / dzień 0 | Stan informacyjny bez planu ćwiczeń. |
| T06 | Dni 1,3,4,14,15,28,29,42,43 | Poprawne granice etapów i koniec programu. |
| T07 | Zmiana czasu, północ, rok przestępny | Różnica dni kalendarzowych poprawna. |
| T08 | Obsługiwany profil | Właściwy zestaw ćwiczeń. |
| T09 | Nieobsługiwany typ/rozmiar/siatka | Brak fałszywej personalizacji. |
| T10 | Podgląd późniejszego etapu | Jasna etykieta podglądu; nie sugeruje gotowości. |
| T11 | Popup ustawień | Dostępny z poradnika, akcje korekty i nowej rehabilitacji, bez osobnego ekranu. |
| T12 | Odświeżenie / uszkodzony localStorage | Bez awarii, poprawny fallback. |
| T13 | UI 320–1440 px, klawiatura | Czytelny i dostępny interfejs. |
| T14 | Sieć i repozytorium | Brak transmisji parametrów i danych prywatnych. |
| T15 | Instalacja Android / hosting subpath | Manifest, ikony, uruchomienie działają. |
| T16 | Regresja zakresu | Brak zgód, ankiet zdrowotnych, timerów i powiadomień; historia tylko wykonania ćwiczeń. |
| T17 | Treść i ostrzeżenia | Brak twierdzeń o gwarantowanym bezpieczeństwie; dawki orientacyjne, źródła opisane. |

Vitest: daty, walidacja, profile, storage. Playwright: formularz, poradnik, edycja, stany specjalne, responsywność. Test ręczny instalacji Android i przegląd treści. Warunek wydania: build/lint/testy przechodzą, reguły medyczne nie są wymyślone, brak danych osobistych.

| ID | Scenariusz | Oczekiwany rezultat |
|---|---|---|
| T18 | Odhaczenie, odświeżenie, odznaczenie | Trwałość i brak duplikatów. |
| T19 | Podgląd innego etapu | Nie zmienia historii bieżącego dnia. |
| T20 | Dni 7/8, 14/15, 42/43 | Popup po zakończeniu tygodnia, tylko raz; ostatni tydzień dostępny po dniu 42. |
| T21 | Powrót po kilku tygodniach | Jeden popup za ostatni zakończony tydzień; pozostałe dostępne ręcznie. |
| T22 | Brak danych, częściowe wykonanie, dzień przyszły, brak profilu | Poprawny mianownik, brak dzielenia przez zero; przyszłe dni wykluczone. |
| T23 | Zmiana parametrów i reset | Po potwierdzeniu brak mieszania historii i znaczników; reset usuwa tylko własny klucz. |
| T24 | Przycisk statystyk, modal, Escape, focus | Dostępny popup i powrót do poradnika. |
| T25 | Wynik niski lub wysoki | Brak sugestii nadrabiania lub automatycznej progresji. |
| T26 | Nowy workspace z samą dokumentacją | Inicjalizacja nie nadpisuje dokumentów, nie wymaga starego kodu. |
| T27 | Dzień 43 i później | Dostęp do historii i końcowego podsumowania; brak nowych zadań. |
| T28 | Filtry statystyk | Dzień, bieżący/wybrany tydzień i cały okres; poprawne zakresy. |
| T29 | Brak możliwości zapisu | Jawna informacja, brak fałszywego potwierdzenia trwałego zapisu. |

Testy rozwijać w trakcie sprintów. Przed publikacją wymagany przegląd merytoryczny treści medycznej, niezależnie od testów technicznych.

## Dodatkowe scenariusze onboardingu i ustawień
| ID | Scenariusz | Oczekiwany rezultat |
|---|---|---|
| T30 | Pierwsze otwarcie bez konfiguracji | Pusty onboarding, bez domyślnej daty i bez gotowego planu. |
| T31 | Poprawny zapis i ponowne uruchomienie | Bezpośrednio poradnik, aktualny dzień przeliczony. |
| T32 | Zapisany nieobsługiwany profil, przyszła data lub dzień 43 | Bez ponownego onboardingu; właściwy stan poradnika. |
| T33 | Otwarcie korekty i anulowanie | Dane wstępnie uzupełnione; parametry, historia i znaczniki bez zmian. |
| T34 | Identyczny zapis, także 4,0 zamiast 4.0 | Brak resetu, ten sam programId i historia. |
| T35 | Rzeczywista korekta daty/typu/rozmiaru/siatki | Ostrzeżenie, anulowanie zachowuje dane; potwierdzenie tworzy nowy program, przelicza plan i zeruje historię oraz znaczniki. |
| T36 | Nowa rehabilitacja — anulowanie/potwierdzenie | Anulowanie bez zmian; potwierdzenie usuwa własny klucz, zachowuje obce klucze, pokazuje pusty onboarding. |
| T37 | Nowy program po resecie | Brak odziedziczonych ćwiczeń i znaczników, nowy programId. |
| T38 | Błąd zapisu korekty lub usunięcia | Jawny błąd, poprzedni stan zachowany, brak fałszywego sukcesu. |
| T39 | Uszkodzona konfiguracja | Czytelny stan odzyskiwania; brak cichego usunięcia historii. |
| T40 | Ustawienia i pozostałe popupy | Obsługa klawiatury, Escape, przywrócenie focusu, brak nakładania dialogów. |
| T41 | Opcje typu operacji w onboardingu i korekcie | Wyłącznie „Otwarta” i „Laparoskopowa”; oba warianty pozwalają podać wrota i siatkę. Sam wybór laparoskopii nie przypisuje planu referencyjnego dla operacji otwartej. |

Testy jednostkowe normalizacji i cyklu programu; E2E pierwszego startu, ponownego wejścia, korekty i resetu. Użyć wyłącznie syntetycznych danych.

## Sprint 1 verification — 2026-11-26

- Passed: production build and ESLint with zero warnings.
- Passed: 75 Vitest tests in calendarDay.test.ts, profile.test.ts, and storage.test.ts. These cover calendar boundaries, Warsaw DST changes, leap years, stage boundaries, both surgery types, numeric normalization, reference-only profile selection, storage validation/failures, program replacement, equivalent corrections, and isolated reset.
- Authored: 21 Playwright scenarios in tests/e2e/program.spec.ts for onboarding, reload, unsupported profiles, special dates, all four corrected fields, unchanged values, cancellation, reset, write/delete failures, corrupt/unavailable storage, modal focus/Escape, midnight refresh, viewport sizes, and network/URL privacy.
- Discovery passed with npm.cmd run test:e2e -- --list. Browser execution remains blocked: npm.cmd run test:e2e fails with spawn EPERM before scenarios run. A supplemental local Chromium/CDP attempt also failed to initialize a usable test page. No browser scenario, screenshot review, responsive visual check, or manual keyboard check is marked as passed.
- Pending: browser execution and visual/keyboard inspection for Sprint 1; Sprint 2 activity/statistics scenarios; Sprint 3 PWA/Android and medical content review. Unit tests alone do not establish release readiness.

## Sprint 2 verification — 2026-11-26

- Passed: production build, lint, and 131 unit/static markup tests across 6 files. New tests verify completion toggling and storage failures, stage-specific denominators, elapsed-day clipping, week boundaries, optional/foreign/duplicate filtering, marker persistence, atlas references and local SVG integrity, and React-rendered special-state markup.
- Expected trackable denominators: weeks 1–6 = 25, 28, 28, 28, 21, 21; all 42 days = 151. Before day 1 and for unsupported profiles there is no percentage. A valid elapsed day without recorded activity has 0% activity.
- Added 20 Playwright scenarios in activity.spec.ts, bringing discovery to 41 scenarios. These cover image loading, checkboxes/reload/unchecking, read-only previews, day 0/future/unsupported states, failed completion writes, filters, automatic summaries at days 7/8/14/15/42/43, long absence, failed marker writes, retained history after day 42, midnight, and mobile/desktop layout.
- A fresh standard E2E run still failed with spawn EPERM before scenarios executed. No browser pass, responsive visual inspection, keyboard check, screenshot review, Android installation, or medical review is claimed. Static markup checks exercise React rendering only.
- Remaining acceptance: execute all 41 E2E scenarios and review actual UI/illustrations, then complete Sprint 3 PWA and Android checks. The user-requested dev server remains available at http://127.0.0.1:5173/.

## Sprint 3 technical verification — 2026-11-26

- Passed: build/lint and 137 Vitest tests in 7 files. New tests verify install metadata, relative identity/scope/start at root and nested paths, actual PNG dimensions, maskable icon presence, and local vector/touch sources.
- Passed: production build/HTTP checks at / and /reha42-test/, 22 resources each. scripts/check-build.mjs checks exact served bytes and manifest/PNG MIME types, preventing HTML fallback responses from being mistaken for working assets. These checks do not execute the app in a browser.
- Expected rejection verified: build:pages without VITE_BASE_PATH. A valid synthetic path build succeeded. Normal builds remain available.
- Inspected the generated 512px icon. The maskable PNG is fully opaque; measured foreground radius is 174.2px, inside the 204.8px central safe circle. Actual launcher appearance is unverified.
- Added 2 PWA metadata/icon Playwright scenarios, bringing discovery to 43 scenarios in 3 files. A fresh E2E execution attempt still failed with spawn EPERM before scenarios ran.
- Blocked: the required vite-plugin-pwa package is not cached, and registry installation failed with ECONNREFUSED. Plugin integration is outstanding. Manifest/icon preparation alone does not close R42-09 or the release checks.

### Android acceptance checklist — not executed

1. Complete the required plugin integration, then use an explicitly approved HTTPS test deployment at its real base path. Use synthetic operation data only.
2. Open the app in Android Chrome and verify the manifest name, icons, launch URL, and scope at that path.
3. Install from the browser menu or available install prompt. Verify the launcher icon under the device's mask and launch in standalone mode.
4. Verify first-time onboarding, both surgery types, valid configuration persistence, and direct guide entry on the next launch.
5. Verify completion persistence, preview-only stages, statistics, latest-week summary behavior, confirmed correction/reset, and cancellation using synthetic data.
6. Verify that links/assets stay inside the deployment path; no operation parameters appear in URLs or outbound requests. Offline behavior is not an acceptance requirement.
7. Inspect portrait/landscape layouts, keyboard/focus behavior where applicable, and the local-data-loss notice. Record browser/Android versions and actual results.

Medical/editorial review of all exercise text and illustrations and explicit publication authorization remain separate release conditions.

## Sprint 3 closure follow-up — 2026-11-26

The standard Playwright command now builds and previews production output instead of reusing a development server. It selects npm.cmd on Windows and npm on other platforms; reuseExistingServer is false so a stale dev server cannot be mistaken for the tested build. The 43 scenarios therefore target the production application when the environment permits execution. This configuration change is not evidence that those scenarios passed.

The preliminary source audit in REHABILITATION.md is complete within its stated retrieval limits. It did not clear the exact exercise schedule, illustrations, or profile-selection rule for release. Clinical/editorial acceptance remains open; do not mark it passed from source discovery alone.

## Sprint 4 acceptance ownership

The user moved all unfinished Sprint 3 work to Sprint 4 and requested an immediate start. Retain the existing scenarios and historical results. Sprint 4 must finish real PWA plugin integration, repeat production root/subpath checks, execute browser acceptance for R42-03 and R42-05–08, run Android installation checks, and obtain satisfactory medical/editorial review. Publication requires separate authorization and a deployed smoke test.

Sprint 3 is closed only as a reduced-scope iteration with carryover. No browser result, device result, clinical review, or publication approval follows from that status change. A new production-worker activation/scope scenario accompanies the PWA integration; count it as prepared until actually executed.

Sprint 4 start results: discovery lists 44 scenarios after the added worker activation/scope check. The candidate plugin integration did not build against the incomplete dependency tree and was not retained. The worker check remains unmet until that implementation is completed; this is not a skipped or passing installation test. Existing browser/device and medical acceptance remain outstanding.

## Sprint 4 QA continuation — 2026-11-27

Storage unit coverage now includes stale completion/marker rejection, refusing correction/reset against a replacement program, refusing to recreate a removed program, allowing guarded updates only for a current snapshot, preserving corrupt records, and refusing mutations when the expected-state read fails. Static markup also checks error visibility for unsupported and future-date states.

Five new E2E scenarios cover sequential cross-tab completions, reset from another tab, stale writes before an event is processed, obsolete reset confirmation, and preserving an open settings draft when same-program activity changes. Discovery lists 49 scenarios in 3 files. A fresh execution attempt remains blocked by spawn EPERM, so neither these interactions nor concurrent browser behavior are claimed as verified. No atomic-lock guarantee is provided by the synchronous guard.

Executed checks after the QA change: build/lint and 146 Vitest tests in 7 files passed. Root production build/HTTP validation also passed for 22 resources. These do not close the outstanding browser, plugin, Android, or clinical/editorial acceptance.
