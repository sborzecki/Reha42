# Backlog v2.1 — Clean Start

Rewizja dokumentacji: v2.1 — Clean Start / onboarding i ustawienia.
Current status: MVP RELEASED; Sprint 4 CLOSED on 2026-12-01. R42-01–R42-11 are DONE. The user authorized publication and confirms the updated application now looks correct on the phone after comparing the settings gear. Release source is commit 0695767 on master/origin/master. Accept the final phone visual/update smoke check as user-reported evidence, alongside the recorded full device, medical, automated QA, zero-finding audit and independent review results. No independent remote CI-log inspection is claimed. No new product sprint is active; agree the next scope separately. Historical entries below retain their original checkpoint context.

| ID | Sprint | Zadanie | Kryterium ukończenia |
|---|---|---|---|
| R42-01 | 0 | Analiza specyfikacji i środowiska | Nowy workspace sprawdzony, pytania i plan uzgodnione. |
| R42-02 | 1 | Minimalny szkielet React/TS/Vite i Git | Build i lint działają; brak zbędnych bibliotek; .gitignore. |
| R42-03 | 1 | Onboarding, walidacja, daty i popup ustawień | Pierwsze uruchomienie, pominięcie formularza przy zapisanej konfiguracji, korekta i nowa rehabilitacja z potwierdzeniem, poprawne granice dni. |
| R42-04 | 2 | Dane ćwiczeń i reguły profili | Udokumentowany zakres; brak fikcyjnych reguł; treść robocza oznaczona. |
| R42-05 | 2 | Poradnik i podgląd etapów | Karty, instrukcje, dawki i stany specjalne. |
| R42-06 | 2 | Ilustracje i tekst bezpieczeństwa | Czytelne grafiki z prawami użycia i alt; ostrzeżenia widoczne. |
| R42-07 | 2 | Odhaczanie i historia | Trwały zapis, odznaczanie, izolacja profili, brak duplikatów. |
| R42-08 | 2 | Statystyki i tygodniowe podsumowania | Poprawne liczniki, dostępne popupy, brak powtórzeń. |
| R42-09 | 4 (z 3) | Dokończenie PWA | Zachowane manifest i ikony; integracja vite-plugin-pwa, rzeczywisty test instalacji Android i poprawne ścieżki GitHub Pages. |
| R42-10 | 4 (z 3) | QA i przegląd treści | Build/lint/testy przechodzą; domknięte zaległe E2E i przegląd medyczny przed wydaniem. |
| R42-11 | 4 (z 3) | Publikacja | Po osobnej zgodzie użytkownika i spełnieniu kryteriów wydania; smoke test GitHub Pages. |

Testy pisz w trakcie implementacji, nie dopiero w Sprincie 3. Nie rozszerzaj zakresu bez uzgodnienia.

## MVP publication and Sprint 4 closure — 2026-12-01

The user explicitly authorized publication after QA and independent review, then committed/pushed the reviewed changes. Read-only Git inspection shows master and origin/master at 0695767 (commit timestamp 2026-12-01T00:07:43+01:00), with a clean worktree before these closure notes. Target: the existing GitHub Pages application at https://sborzecki.github.io/Reha42/.

After asking to compare the settings icon, the user confirms everything now looks correct on the phone and requests continuing. Accept this as user-reported final deployed visual/update smoke evidence for the released version, together with the previously accepted P01–P11 device/functional checks. Do not invent independent GitHub build/deploy logs, a remote deployment ID or new browser execution; those were not supplied or retrieved. The observed correct new icon identifies the requested UI update, while the existing 146-unit/49-E2E/build/audit/content evidence retains its recorded scope.

R42-11 is DONE and Sprint 4 is CLOSED. R42-01–R42-11 are complete; the documented MVP is released. Only documentation records this closure, with no application, medical content, storage or dependency changes. No repeated tests, new publication or release tag is needed for these notes. Do not reopen the same acceptance gates without a relevant change or new concern.

Remaining maintenance notes are separate from MVP completion: retained ESLint 8 EOL/deprecated lint dependencies; the tested Workbox-scoped glob override to reassess on future updates; known local-storage/cross-tab limits; and the reference-only exercise scope. Asked the user to choose the next direction (recommended technical maintenance, further UI refinement or a separately specified feature). No new sprint, feature, medical profile or dependency upgrade is started by this closure.

## Independent code review completed — 2026-11-30

At the user's explicit request, a separate agent, /root/independent_code_review, performed an independent read-only review before publication. Scope: the diff against HEAD, settings gear/accessibility, dependency manifest/lock and overrides, manual Pages/PWA workflow, untracked MVP_REVIEW.html, supporting QA evidence and critical onboarding/settings/reset/completion/statistics/storage flows.

Outcome: no new P0–P3 findings and no code-based publication blocker identified. The reviewer independently checked declaration/lock consistency and package sources; manifest/lock/audit hashes against the promotion record; all 13 embedded JPEGs and 22 source hashes in the review packet; absence of scripts/forms in that packet; and consistency of QA claims with the audit report and Playwright marker. Known ESLint 8 EOL, non-atomic cross-tab storage and reference-profile limits remain documented; review did not broaden their guarantees.

The reviewer edited no files and ran no installations, tests, builds or servers. Main-agent snapshot verification confirmed all 92 repository files remained byte-identical throughout review (Node SHA-256; same Git file inventory). Only documentation recording this result is updated afterward; no application/dependency change or repeated test is required. Review is an additional static check, not a remote workflow run or deployed smoke result. R42-01–10 remain DONE; R42-11 still awaits separate publication authorization and the final deployment/smoke check. No commit, push or publication occurred.

## Final browser regression passed; QA closed — 2026-11-30

The user reports the requested final browser run passed all 49 tests after the promoted dependency fixes. Inspected test-results/.last-run.json: status passed, failedTests empty. The marker does not enumerate scenarios or command flags; the count comes from the user's report in response to the headed-run request. Accept this as the final local-root Chromium regression on the current source/toolchain. The agent's earlier spawn EPERM remains an environment limitation and does not invalidate this external execution. No new code change, identical rerun or dependency audit is needed merely to record the result.

R42-10 is DONE. Completed evidence: 146 unit/static tests, 49 final E2E scenarios, lint, root/Pages build and strict PWA checks, fresh zero-finding audit for the identical promoted lockfile, user-reported full specialist approval and P01–P11 phone acceptance. Existing recorded limitations remain: local storage is not a backup or atomic cross-tab transaction, content scope is the documented reference profile, and retained ESLint 8 is EOL maintenance debt. None of those was silently expanded or represented as a universal guarantee.

Only R42-11 remains: obtain separate authorization for commit/push/publication, publish the tested changes from master through the existing manual Pages workflow, and smoke-test the new deployed revision (gear icon, launch/assets, completion persistence and update activation). The Git state is still master at 345e432 with the prepared changes uncommitted; no agent commit, push or workflow run occurred. Do not mark Sprint 4 or publication complete until the actual deployment and smoke result are recorded.

## Audited dependency fixes promoted; final browser regression pending — 2026-11-30

The user's short audit wrapper succeeded: npm audit exit 0, all severities/total zero, empty vulnerabilities object. Independently inspected .npm-cache/mvp-audit-candidate-user.json. This is a fresh user-executed audit for the selected candidate, not an agent-online audit or a blanket security guarantee. Report SHA-256: bf6d00f56b275833f0e059561fc34531f69b8133f125dc1dc34cec8cd582f56f.

Promoted the validated candidate package.json/package-lock.json after checking the original baseline, the zero-finding report, the identical build comparison, and root/candidate source snapshots. New package.json SHA-256: afeb1e4b448f1bd396672f1acc0afa8fbcb9d3c87b7516354fb0192d16f7f17e; lockfile: 6454a0b6da5e7cf79db42ae7b555be7af244656908d66d18ef8ef0528187cf91. Root npm ci --offline --ignore-scripts --no-audit --no-fund --cache .npm-cache succeeded (480 packages) from the previously downloaded cache, with no lifecycle hooks. The copied lockfile exactly matches the audited one; no additional dependency resolution/update was performed. Baseline metadata backups remain available. No application source, medical content, artwork or local user storage was changed by this promotion; earlier uncommitted gear/docs changes are preserved.

Final root checks passed: lint, 146 Vitest tests in seven files, check:pwa-deps, root and /Reha42/ production generateSW builds and strict PWA/HTTP checks (25 resources each). Restored normal root dist. All 41 produced root files still match the tested candidate byte-for-byte. The owned preview session on port 4173 was stopped before clean root installation/browser testing; do not restart it while the user runs E2E.

Updated the manual-only Pages workflow to install with npm ci --ignore-scripts --no-audit --no-fund and run npm audit --audit-level=moderate before lint/tests/build/artifact upload. This keeps registry audit as an explicit named gate and blocks deployment on moderate-or-higher findings. YAML validation passed for the new gate/order, existing permissions/manual trigger, Pages base and dist-only artifact. No workflow was run or deployment performed by the agent. Retained ESLint 8/legacy deprecation warnings remain the documented maintenance limitation; the current audited tree has no known findings in the supplied report.

A fresh root npm.cmd run test:e2e attempt stopped at spawn EPERM before scenarios ran; this is not a failing application scenario or a new browser pass. Requested npm.cmd run test:e2e -- --headed in the user's normal terminal after all root build checks completed. Await the actual final count/result, then close R42-10 if it passes. Medical and P01–P11 device acceptance remain complete as previously reported. Final commit/push/publication require separate user authorization; R42-11 stays TODO. Pre-promotion helpers intentionally require the old baseline, so use dependency-promotion.json/current hashes for post-promotion checks rather than rerunning their original-root guard.

## Candidate installed and locally validated; fresh audit pending — 2026-11-30

The user completed the isolated --ignore-scripts installation: 480 packages, with deprecation warnings. Candidate metadata inspection passed: paired typescript-eslint 8.74.0, scoped Workbox glob 14.0.6, expected patch overrides, registry/integrity metadata, consistent installed/locked versions, original root hashes preserved, and no versions matching the direct advisory ranges in the original report. There are 26 changed/added lockfile locations; candidate-inspection.json records them and the sole declared install-hook package (fsevents, a Darwin optional dependency). npm ls --all reports no dependency/peer problems. This checks known findings from the old report, not a fresh clean audit.

Candidate execution passed: ESLint with zero warnings, all 146 unit/static tests in seven files, check:pwa-deps, root and /Reha42/ production generateSW builds and strict PWA/HTTP checks (25 resources each). The actual scoped glob upgrade passed six old/new matching comparisons across public/dist/synthetic fixture paths, including spaces, Unicode, brackets/braces and ignored maps/modules. A clean candidate npm ci --offline --ignore-scripts --no-audit --no-fund using the shared workspace cache succeeded, reproducing the 480-package install without network or lifecycle hooks. All 41 candidate root-production output files are byte-identical to the existing root build; candidate-output-comparison.json records hashes. The experimental Workbox override now has actual application build/matching evidence; browser activation is still its separate recorded acceptance, not freshly rerun here.

The requested user audit command was pasted with Out-File split into Out- and File, causing PowerShell command-not-found errors. This is a report-writing failure, not an installation failure; no fresh candidate audit is assumed. Prepared ignored .npm-cache/audit-candidate.cjs, a fixed read-only npm audit wrapper using Node built-ins, candidate cwd, explicit UTF-8 output, validation of returned JSON and transparent reporting of npm's exit code/counts. It installs/fixes nothing. A new async request asks the user to run only node .npm-cache/audit-candidate.cjs; this avoids the long pipeline/copy issue and writes .npm-cache/mvp-audit-candidate-user.json. Await the actual report before promoting dependencies.

Deprecation warnings remain for the retained ESLint 8/legacy dependency chain. The [ESLint support policy](https://eslint.org/version-support/) identifies ESLint 8 as EOL; record this maintenance limitation rather than representing deprecation warnings as either a failed install or proof of active exploitation. This bounded remediation retains its existing configuration; a supported-major/flat-config migration is separate maintenance work and not silently bundled into these already tested changes. No clean-audit claim, root dependency changes, commit, push or publication has occurred yet.

## Isolated dependency candidate prepared — 2026-11-30

The user authorized continuing targeted remediation. Registry fetching remains blocked in the agent environment. A bounded npm view attempt surfaced E404, but its debug log confirms ECONNREFUSED followed by stale-cache fallback with incomplete metadata; this is not evidence that the audited 8.74.0 version does not exist. Do not retry broad/root installation or bypass the environment's network policy.

Prepared an ignored isolated working copy at .npm-cache/dependency-candidate, preserving the root package.json/lock hashes. It starts from the original lockfile and direct dependency declarations, upgrading only paired @typescript-eslint/parser and eslint-plugin to 8.74.0. Candidate-only overrides select brace-expansion 1.1.22 for the old 1.x chain, 2.1.7 for 2.x and js-yaml 4.3.2 for 4.x. The experimental scoped override workbox-build@7.4.1 -> glob 14.0.6 addresses both the glob and minimatch chain while retaining Vite/PWA/Workbox versions; it crosses Workbox's declared glob major and is NOT accepted until tested. [npm override semantics](https://docs.npmjs.com/cli/v11/configuring-npm/package-json/#overrides) and [glob API documentation](https://isaacs.github.io/node-glob/) were consulted. Existing Workbox has one actual globSync call with cwd/follow/ignore options; API similarity alone is not compatibility evidence.

Copied 73 current public/source/test/config files for actual candidate lint/unit/root/Pages/PWA validation without changing the working application. Source hashes are in SOURCE_SNAPSHOT.json; only the known public /Reha42/ base-path value was written as candidate .env.pages.local. No personal storage, Git data, private environment files or clinical review packet was copied. The candidate .npmrc disables install lifecycle scripts and automatic audit/funding prompts. The user was asked to run this one bounded download/install command in their normal terminal, with an explicit --ignore-scripts flag:

```powershell
npm.cmd install --prefix .npm-cache/dependency-candidate --ignore-scripts --offline=false --no-audit --no-fund --cache .npm-cache
```

This changes the candidate directory/npm cache, not root dependency files, and does not provide an OS sandbox or a full supply-chain guarantee. No --force/global configuration change or automatic audit fix is involved. Await the actual user completion result; do not infer it from preparing the directory.

Prepared workspace-only helpers .npm-cache/inspect-dependency-candidate.mjs and check-glob-candidate.mjs. They check root preservation, manifest/lock consistency, registry URLs/integrity metadata, new versions against direct advisories in the supplied report, installed candidate versions, and old/new glob file matching for actual assets and synthetic Unicode/space/bracket/brace paths with ignored maps/modules. The candidate must resolve its own modules rather than fall back to root. These helpers have syntax checks only until packages are installed; no candidate compatibility or clean-audit pass is claimed. After installation: inspect metadata and scripts, compare glob behavior, execute actual candidate lint/tests/generateSW/root/subpath HTTP checks, obtain a fresh candidate audit, then promote only validated dependency/config/lock changes with the saved baseline available. R42-10 remains IN PROGRESS; no commit/push/publication occurred.

## Fresh user audit received; nonzero exit explained — 2026-11-30

The user ran the revised plain-audit command and reported exit code 1. Inspected .npm-cache/mvp-audit-user.json: valid auditReportVersion 2 report, 18,201 bytes, no audit-service error, 11 affected entries (8 high, 3 moderate, no critical). This completes fresh audit collection; remediation remains open. [npm's documented exit-code behavior](https://docs.npmjs.com/cli/v11/commands/npm-audit/#exit-code) returns nonzero for findings, so the reported status is expected for this report, not a failed installation.

Both dependency-file hashes exactly match the saved baseline (package.json 514c9b418675e7c8c6aa0aabeac31ea039f672b2aa30b333383471b99c747fd3; package-lock.json 6d83a7c0fc9ba18f96fc9158d094cae147d4a46e136bfe0591fa34fa78211643); Git reports no changes to either. No packages were installed, fixed or published in this step. Do not request the same audit again without a dependency change/new concern, and do not treat exit code 1 alone as reason to run automatic audit fix.

Findings remain grouped under the old paired typescript-eslint toolchain, brace-expansion/js-yaml, and Workbox's glob/minimatch chain. Plan exact targeted changes with suppressed lifecycle scripts/lockfile review rather than the earlier automatic fix sequence. Preserve the working PWA stack. The fresh glob direct advisory now reports >=9.0.0 <13.0.7, with the aggregate glob finding extending through 13.0.7 via minimatch; this supersedes older copied version ranges for that report. A change to a fixed glob major still crosses Workbox's declared ^11.0.1 range and needs actual compatibility validation. No override or downgrade was applied.

## Revised dependency procedure after security concern — 2026-11-30

The user asked whether the previously supplied install/audit-fix commands can be guaranteed safe. No absolute guarantee is appropriate: install and audit fix change the dependency tree and may execute package lifecycle scripts. Official [npm audit documentation](https://docs.npmjs.com/cli/v11/commands/npm-audit/) states audit fix runs an installation; [script documentation](https://docs.npmjs.com/cli/v11/using-npm/scripts/) lists install hooks. The [ignore-scripts configuration](https://docs.npmjs.com/cli/v11/using-npm/config/#ignore-scripts) can suppress those hooks but does not sandbox package code when subsequently executed.

Supersede the earlier immediate paired install + automatic audit-fix instruction, including the operational commands in the preserved review snapshot. Next user action is only npm.cmd audit --json --offline=false piped to Out-File -Encoding utf8 .npm-cache/mvp-audit-user.json. Plain audit reports dependency findings without installing updates; it submits dependency metadata to the configured registry. Inspect that fresh report before selecting exact targeted changes. Use reviewed lockfile changes and suppressed lifecycle scripts where applicable for later installation; do not silently perform automatic fixes or global security-policy changes.

Read-only inspection found the original parser/plugin 6.21.0 declarations, no dependency-file diff and no saved user audit yet. Created an ignored baseline backup at .npm-cache/dependency-baseline-818e6c25b3374708b10c607c8d929af6 with package.json (SHA-256 514c9b418675e7c8c6aa0aabeac31ea039f672b2aa30b333383471b99c747fd3) and package-lock.json (6d83a7c0fc9ba18f96fc9158d094cae147d4a46e136bfe0591fa34fa78211643). This preserves dependency metadata for comparison/rollback; it is not protection against arbitrary code execution or a backup of browser history. No packages, application content, reviewed packet or publication state were changed. Medical/device acceptance remains completed as recorded below.

## Completed specialist review record — 2026-11-30

The user confirmed the reviewer role as specialist in postoperative rehabilitation, the actual review date as today (2026-11-30, Europe/Warsaw), and approval of the entire supplied MVP_REVIEW.html packet, including illustrations, doses, stages and warnings, with no corrections. Record the review as user-reported, with outcome accepted for the reviewed scope. Content fingerprint: 47530dcfe8e63c6c6474e3343afb6046a0738afa7d43ab560f5877d787ae9913. The packet identifies the exact reviewed sources/artwork and contains the existing reference list; no additional reviewer-provided references or credentials were supplied or invented. No personal identity is needed.

This completes the medical/editorial acceptance record for this content version and closes R42-06. The medical/editorial portion of R42-10 is complete; dependency remediation and final regression remain open. The approval concerns the existing documented reference scope and does not add plans for other parameter combinations. Preserve the reviewed packet/content; future substantive changes require assessing their impact on this review. The user is still performing task 3; no dependency installation result, final release authorization, commit, push or publication is inferred.

## User-reported specialist and Android acceptance — 2026-11-30

The user reports task 1 complete: the specialist approved the exercises with no corrections. Record that approval as user-reported evidence against the supplied review packet (content fingerprint 47530dcfe8e63c6c6474e3343afb6046a0738afa7d43ab560f5877d787ae9913). Reviewer role, actual review date and confirmation of full scope (illustrations, doses, stages and safety copy) were not specified; requested those details without asking for personal identity. Do not invent reviewer credentials, independent review, supporting references or clinical suitability for additional profiles. Preserve the reviewed content and packet; do not remove draft wording or alter clinical rules from this abbreviated report.

The user also reports task 2 complete: all phone tests passed. Accept the supplied P01–P11 checklist as passed by user report on the previously identified Xiaomi Redmi Note 8 Pro. This closes the outstanding manual functional/device acceptance for R42-03/R42-05/R42-07–09 on the tested deployed build, including installation/standalone launch, lifecycle, persistence, previews, statistics/summary, correction/reset/cancellation, layouts and update preservation. OS/Chrome versions and exact tested deployment revision remain unspecified metadata; no agent-local execution or new 49-scenario desktop E2E run is implied. Do not request identical phone tests again without relevant changes or failures.

The user is starting task 3 (dependency installation/audit) in their normal terminal. Do not modify dependency files concurrently or assume completion. After their completion message, inspect the actual package/lock changes and .npm-cache/mvp-audit-user.json, address remaining findings/lint issues, then validate the final dependency set. R42-10 remains IN PROGRESS and R42-11 remains pending. No commit/push/publication or release approval follows from these acceptance reports.

## Assigned MVP closure work and prepared review packet — 2026-11-30

The user asked for a concrete personal task list and delegated the remaining authorized work to the agent. Preserved existing uncommitted gear-icon/documentation edits. Prepared MVP_REVIEW.html: a standalone Polish artifact with exact embedded copies of all 13 current JPEGs, four actual stage dose tables, atlas instructions/precautions/alt text, rendered SafetyNotice and App scope note, static guide copy, reviewer questions and P01–P11 Android acceptance steps. A source SHA-256 fingerprint and per-file hashes identify the reviewed content. It contains no user records or automatic network loads; it can be shared alone or printed to PDF. This preparation is not medical approval.

User actions now: obtain the specialist review; return actual phone results and Android/Chrome versions; run the paired typescript-eslint 8.74.0 installation followed by ordinary npm audit fix --offline=false and save npm audit --json to .npm-cache/mvp-audit-user.json in a normal PowerShell terminal. Stop on actual download/resolution failures; remaining audit findings may themselves cause a nonzero audit/audit-fix status and should still be recorded. Do not use --force or publish changed dependencies before agent validation. The packet contains exact commands. Browser regression in the user's terminal is needed after the final fixes, not immediately before unresolved dependency changes. Destructive phone cases are restricted to a synthetic test program; skip and report them if the current program contains history to preserve.

Agent work completed: repeated the full 146-test unit/static suite, lint, Pages build and strict /Reha42/ PWA/HTTP check (25 resources). Validated the packet's 13 embedded images byte-for-byte, section anchors, rendered safety/scope copy and absence of scripts/forms/remote asset loading. Normal root output is restored and checked after the Pages validation. No new browser/device execution is claimed.

Dependency work is blocked on actual downloads: bounded npm view and online audit requests both still fail with ECONNREFUSED 127.0.0.1:9. Rechecked both local caches: paired 8.74.0 archives and the needed compatible patched js-yaml/brace-expansion/glob/minimatch archives are absent. Package.json and lockfile are unchanged. Official [typescript-eslint compatibility documentation](https://typescript-eslint.io/users/dependency-versions/) and cached exact-version metadata support retaining ESLint 8.57.1/TypeScript 5.9.3 with the planned pair. The [glob advisory](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4) and [minimatch advisory](https://github.com/advisories/GHSA-g3hv-75wg-m249) still identify fixed floors 14.0.2 and 11.0.1; installed Workbox 7.4.1 still declares glob ^11.0.1. Its fixed local patterns/globSync usage do not remove the affected dependency. No unvalidated override/downgrade, clean-audit claim, commit, push or publication was made. After the user installation, inspect the actual lockfile/report, fix resulting lint issues, reassess remaining Workbox findings and rerun final checks.

## Phone visual acceptance and MVP closure checklist — 2026-11-30

The user reports that everything looks correct on the phone after the illustration/layout update. Accept that as user-reported visual acceptance on the previously identified Xiaomi Redmi Note 8 Pro, not as an itemized functional, installation, accessibility, or medical review. Replace the irregular settings symbol with a symmetric eight-tooth inline SVG gear in the existing top-right button. Retain its accessible name, button dimensions and existing settings action. Lint and production build passed for this icon change; no new browser/device result is claimed for it.

Remaining Sprint 4 / MVP release checklist:

1. R42-10: obtain a fresh dependency audit, remedy applicable findings and assess any remaining findings. The last supplied report has 11 affected entries (8 high, 3 moderate); no successful remediation is recorded.
2. R42-06/R42-10: complete and record satisfactory medical/editorial review of the 13 current illustrations, instructions, stage doses/timing, safety copy and exact reference-profile scope. The implemented draft matches only open surgery / exactly 4 cm / mesh yes; do not add unsupported plans to close MVP.
3. R42-03/R42-05–09: complete the remaining itemized Android acceptance using synthetic data: installed standalone launch, direct guide on relaunch, completion persistence, preview-only stages, statistics/summary, correction/reset with cancellation, portrait/landscape, and OS/Chrome versions. The new layout/artwork has user-reported visual acceptance. Earlier 49-scenario E2E success predates these UI edits; rerun relevant browser regression after the final changes and full validation on the final dependency/content set.
4. R42-11: after release checks and separate user authorization, publish the final version through the manual GitHub Pages workflow and smoke-test the deployed application at its actual base path, including PWA updating without losing local progress. Existing phone test deployment is not completion of this final release task.

No additional product feature is required by the current requirements. No agent commit, push or publication was performed.

## Safety placement and full illustration refresh — 2026-11-29

The user requested moving Ważne wskazówki below the displayed exercises, above App's Zalecenia wypisowe scope note, and generating new simple artwork for every exercise using graph_example.png as the style reference. Moved the entire unchanged SafetyNotice to the end of StageGuide; it remains visible in special states too. Preserved all earlier uncommitted mobile layout refinements and existing draft/safety wording.

Inspected the user's local reference and generated all 13 requested illustrations with the built-in imagegen tool, one prompt per exercise plus one targeted correction to support the head in the small-bridge drawing. Visually checked the generated compositions against the existing exercise actions, including heel contact and single-arm-only Bird Dog. This is a visual/content-consistency check, not medical validation. Preserved the generated PNG originals under ignored .npm-cache/exercise-originals, exported unclipped 960x480 quality-92 JPEGs to public/exercises, and connected every card to its local JPEG. Total delivered image size is 705,248 bytes. No extra application dependency, remote image URL, or medical dose/rule was added. Legacy SVGs remain preserved.

Updated alt text where needed, source/provenance notes, and the full prompt record at public/exercises/GENERATION_PROMPTS.txt. Updated the existing artwork-integrity test for JPEG signatures. The PWA now precaches the current JPEGs, omits legacy exercise SVGs, and check:pwa verifies all 13 JPEG precache references plus exact image/jpeg HTTP resources. Pages build at /Reha42/ passed: 23 precache entries, 963.86 KiB, 25 checked HTTP resources. All 146 tests in 7 files and lint passed. Normal root build/HTTP verification is performed afterward for preview. Earlier 49 E2E results do not verify this new artwork/layout; the known agent spawn EPERM and actual phone review remain separate. No commit, push or deployment was performed.

## Mobile layout refinement — 2026-11-29

The user reported preliminary phone tests passed on a Xiaomi Redmi Note 8 Pro running Android; OS/browser versions and individual checklist results were not supplied, so complete Android acceptance is not inferred. Requested three presentation changes and clarified the stage picker belongs directly below the current rehabilitation day section.

Moved the reference-profile notice with its existing text/condition into SettingsDialog's menu. Removed its block from the main guide while retaining unsupported-plan explanations. Removed the separate preview notice; option labels still distinguish current/future/previous stages, previews still cannot record completions, and existing safety/draft text remains. Moved the unchanged stage select immediately after the guide heading and reduced its preceding spacing. No profile rules, medical doses, storage schema, completion logic, or dependencies changed.

Updated existing static-markup and browser expectations that referred to the removed paragraph. Local checks passed: 146 Vitest tests in 7 files, lint, Pages build and strict PWA/HTTP validation at /Reha42/ (25 resources). Updated UI_DESIGN.md to capture the user's clarified layout requirements. New phone/visual acceptance and browser rerun results are separate from the earlier 49-scenario baseline; no commit, push, or publication is performed by this edit.

A targeted preview E2E attempt first encountered the agent-owned local preview on port 4173. Stopped that owned preview and retried; execution then failed with the existing spawn EPERM restriction, before the scenario ran. It is not a passing test. Rebuilt and verified the normal root output (25 HTTP resources) and restored the local preview at http://127.0.0.1:4173/ for review. The modified phone layout still needs inspection after the user-controlled commit/push/manual deployment; the normal worker lifecycle requires closing old app windows before the update activates.

## Successful build reported; Android checks started — 2026-11-29

The user reported the build succeeded after the timezone fix and is checking the app on an Android phone. Local Git shows the fix committed as 489f499. Accept the successful build as user-reported evidence; do not claim independent inspection of GitHub logs or all deployment jobs. The previous CI timezone failure is no longer the current reported build blocker.

Device acceptance is IN PROGRESS, not passed. Pending results include actual installation and standalone launch, one-time onboarding/direct guide on relaunch, completion persistence, settings/cancellation, portrait/landscape readability, and device/Android/Chrome details. R42-09 and the relevant R42-10 manual checks stay open until results arrive. The dependency review, medical/editorial acceptance, and final deployed smoke checks are not cleared by build success. No code changes or repeated automated tests were needed for this status update.

## Pages CI timezone correction — 2026-11-28

The user ran the prepared GitHub workflow and reported two failing Warsaw DST tests: the spring offset was 0 instead of -60, and the autumn day was 24 instead of 25 hours. The build job exited before deployment. Reproduced both exact failures locally by starting the calendar test file with TZ=UTC: 30 passed, 2 failed. This establishes that the existing test.env setting was insufficient for Date's timezone under the worker-thread pool.

Moved process.env.TZ = Europe/Warsaw into the test-mode configuration callback, before worker creation, and removed the late test.env setting. Also set TZ in the Pages build job environment so Node starts in the intended test zone on the GitHub runner. Date utility code and the 23/25-hour assertions remain unchanged. Application builds retain normal browser-local date behavior.

Passed after the fix: the full 146-test suite in 7 files starting from TZ=UTC, lint, Pages build and strict PWA/HTTP check at /Reha42/ (25 resources), and workflow YAML structure checks. Restored the normal root build afterward. No successful remote rerun or live HTTPS installation is inferred from these local results. The user must push the fix and start a new workflow from master so it uses the new commit; rerunning an old failed run would use its old source revision. Content/security/device gates remain open.

## GitHub Pages test-deployment preparation — 2026-11-28

The user reported the source is on GitHub. Local inspection confirms initial commit 56b00c7, branch master, and origin https://github.com/sborzecki/Reha42.git. Prepared .github/workflows/deploy-pages.yml locally: manual workflow_dispatch only, Node 24/npm ci, lint/unit checks, configure-pages metadata, build:pages/check:pwa at the actual Pages base path, upload only dist, and dependent deploy with scoped Pages/OIDC permissions. It does not publish on push. No new application dependencies or UI were introduced.

Added an ignored .env.pages.local for /Reha42/. Local build:pages and strict check:pwa -- /Reha42/ passed (25 HTTP resources); workflow YAML/manual trigger/permissions/job dependency/path build/dist upload were inspected. Restored the normal root dist output for local preview. GitHub-hosted installation/execution has not run here. The earlier 146-unit/49-E2E acceptance remains its separately recorded baseline, not a new CI result.

Next user-controlled steps: commit/push the prepared configuration, select GitHub Actions as the Pages source, then explicitly run Deploy Android test to GitHub Pages on master when deciding to publish this draft test build. Expected URL: https://sborzecki.github.io/Reha42/ in the default project-site configuration. No live URL was verified; unavailable web retrieval cannot establish a 404 or success. No agent commit/push/publication occurred. R42-09 remains IN PROGRESS for real HTTPS/device results, R42-10 for remaining acceptance, and final-release R42-11 remains pending its separate conditions. Medical/editorial review and unresolved dependency audit are not cleared by this preparation.

## Earlier Android installation preparation — 2026-11-28

The user explicitly wants to install the app on their Android phone now. Prioritize this personal test setup; dependency repair remains pending its requested external installation. Rechecked the existing production build with check:pwa: root registration/scope and 25 HTTP resources passed. Prepared an ignored local archive, .npm-cache/reha42-android-preview-20261128-214215.zip, containing the existing static dist output with PWA entry files at archive root. The archive was verified byte-for-byte against dist. It contains public app assets, not localStorage records or repository credentials.

No remote is configured, no Pages base configuration is present, and no hosting/deployment has occurred. Asked for the intended GitHub repository URL or confirmation that none exists; do not guess an account/repository/base path. The next required input is the hosting target, followed by the repository's separate commit/push/publication authorization where applicable. Prepare the concrete test deployment before requesting that final approval. An Android install result, public-release clearance, or security remediation is not implied by the archive. After a permitted HTTPS test origin exists, use Android Chrome's install command and run the existing device acceptance checklist.

## Dependency audit assessment — 2026-11-28

The user supplied a complete online npm audit report: 11 vulnerable package entries, 8 high and 3 moderate. Several entries are propagated dependency findings, not 11 separate defects in application code. Installed paths were independently inspected with npm ls. All reported entries belong to development/build/lint tooling; npm ls --omit=dev --all lists React, React DOM, and scheduler. This dependency classification is not a claim that build tooling can be ignored or that the application has no security risks.

| Dependency group | Finding and bounded next action |
|---|---|
| Five @typescript-eslint entries at 6.21.0 | Upgrade parser and eslint-plugin together to exact 8.74.0. Cached registry metadata confirms ESLint ^8.57.0 and TypeScript >=4.8.4 <6.1.0 compatibility, so retain ESLint 8.57.1 and the legacy configuration. New recommended rules still require an actual lint run. |
| brace-expansion 1.1.14/2.1.0 and js-yaml 4.1.1 | Apply normal within-range npm audit fix, without --force, and inspect the resulting lockfile/report. Reported fixed floors are brace-expansion 1.1.21/2.1.7 and js-yaml 4.3.2. |
| minimatch | The obsolete typescript-estree pins 9.0.3; 8.74.0 declares ^11.0.1. Workbox's glob 11.1.0 also uses minimatch 10.2.6, so not all minimatch findings necessarily disappear with the lint upgrade. |
| glob / workbox-build / vite-plugin-pwa | Workbox 7.4.1 declares glob ^11.0.1; the report flags glob through 14.0.1 and suggests downgrading the PWA plugin to 1.1.0. Do not perform that automatic major downgrade. Preserve the working Vite 8/PWA 2 integration. Assess the remaining report separately; a scoped newer-glob override would cross a declared major range and must not be labelled compatible or applied without actual build/manifest validation. |

Sources checked: [typescript-eslint supported dependencies](https://typescript-eslint.io/users/dependency-versions/), the installed Workbox get-file-details implementation (globSync with fixed project patterns), registry metadata in the public npm cache, [glob advisory](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4), and [minimatch advisory](https://github.com/advisories/GHSA-g3hv-75wg-m249). The advisory documents glob 14.0.2 and minimatch 11.0.1 as fixed floors. Workbox's current synchronous fixed-pattern use narrows exposure compared with an attacker-controlled globbing service; this is a code-based inference, not removal of the affected dependency.

The required new package archives are absent from both inspected caches. Asked the user to run the exact paired typescript-eslint installation and ordinary npm audit fix --offline=false in their normal network-enabled terminal, then report completion. No successful repair, clean audit, newer-toolchain lint/build, or remediation of the remaining Workbox chain is assumed. Until installation succeeds, the existing 49-scenario E2E result remains baseline evidence for the old dependencies. After changes, repeat relevant lint/build/unit/PWA checks and inspect a fresh audit.

## Latest full browser acceptance and release remainder — 2026-11-28

The user reported all 49 E2E scenarios passed in a normal terminal after installing the full Chromium browser needed for visible execution. The agent inspected test-results/.last-run.json: status passed, failedTests empty. The marker does not enumerate scenarios or command flags; the 49 count comes from the user's report. No agent-local successful rerun is claimed.

Accept the configured local-root Chromium suite: onboarding/settings/reset and date states, guide/activity/history, statistics/weekly summaries, covered keyboard/viewport/privacy/error cases, sequential cross-tab synchronization, and PWA metadata/activation/scope/reload. No automated E2E execution remains pending for this suite. This does not establish Android installation, manual visual/illustration acceptance, all accessibility, browser behavior at the deployed repository path, atomic cross-tab locking, or medical suitability. Keep remaining review tasks open for their actual criteria, not because the automated scenarios are still supposedly unexecuted.

| Remaining release work | Next evidence needed |
|---|---|
| Dependency review (R42-10) | A fresh npm audit report for the 11 previously reported vulnerabilities, assessed and remedied where applicable; no forced update or clean-audit result is assumed. |
| Medical/editorial and manual visual review (R42-06/R42-10) | Review the exact exercise texts, doses, reference-profile scope, safety copy and all 13 illustrations; record corrections and outcome. Inspect actual device layouts/readability. |
| Android PWA acceptance (R42-09) | Approved HTTPS test origin; actual install, launcher/standalone launch, one-time onboarding, persistence/settings/reset, portrait/landscape checks with synthetic data. |
| Publication (R42-11) | Actual GitHub Pages target/base, explicit publication authorization, prerequisites satisfied, and deployed smoke test. A controlled test deployment is not medical clearance for public release. |

The functional implementation is ready for this release acceptance work; no new product feature is required by the current documentation. The draft exercise set remains limited to the documented open/4 cm/mesh-yes reference profile. No commit, push, publication, Android result, vulnerability remediation, or clinical approval follows from 49 passing E2E scenarios.

## Earlier PWA-only browser acceptance — 2026-11-28

The user reported all 3 scenarios from npm.cmd run test:e2e -- tests/e2e/pwa.spec.ts passed in their normal terminal. The workspace's test-results/.last-run.json independently records status passed and an empty failedTests list, but does not enumerate scenarios. Accept the three-scenario count from the user's report; do not claim the agent reran them successfully.

This closes local-root browser checks for the Polish standalone manifest/launcher icons, favicon/touch icon, and production worker activation/scope/control after reload. The root/subpath build/HTTP results from 2026-11-27 remain valid evidence; no browser execution at the repository subpath is inferred. R42-09 stays IN PROGRESS pending actual Android installation/launch over HTTPS. R42-10 still owns the other 46 E2E scenarios, visual/keyboard acceptance, dependency audit/review, and medical/editorial acceptance. R42-11 remains TODO; no publication, push, or commit is authorized by this result.

## PWA integration result — 2026-11-27

- The user supplied a successful network-enabled installation result. Independent check:pwa-deps now passes: vite-plugin-pwa 2.0.0 is declared, integrity-pinned in the lockfile, installed, and loads with Workbox. The former missing-dependency blocker is resolved.
- Integrated the real plugin in vite.config.ts using generateSW. Retained the single static manifest, deferred registration, local public assets, and normal worker lifecycle without forced updates/reloads. No application state schema or medical content changed.
- Normal and Pages production builds generate registerSW.js, sw.js, and workbox-2fbc6a65.js. Each precaches 23 public entries (about 282 KiB). Strict check:pwa passed at / and /reha42-test/, validating registration URL/scope and 25 exact HTTP resources. Fixed the checker to follow Workbox's extensionless AMD dependency ID to its actual .js runtime.
- Build, lint, and all 146 Vitest tests across 7 files passed. A fresh attempt to execute the three PWA Playwright scenarios still failed with spawn EPERM before scenarios ran. R42-09 remains IN PROGRESS for real browser activation/relaunch and Android installation over HTTPS; metadata/build success does not close these checks.
- The user's installation reported 11 vulnerabilities (3 moderate, 8 high). A fresh online audit attempt failed with ECONNREFUSED. Cached advisory matches mention build/lint dependencies and their parents; they are partial historical evidence, not a current audit. Offline audit output does not clear the reported issues. No forced fixes, overrides, or unverified security remediation were introduced. Obtain a fresh audit report before release.
- Updated current documentation and repository guidance. Restored the normal root build after subpath verification. No commit, push, publication, Android result, or medical acceptance is claimed. The next external checks are npm.cmd run test:e2e -- tests/e2e/pwa.spec.ts and npm.cmd audit --json in a normal network-enabled terminal.

## Earlier PWA repair preparation — 2026-11-27

The user explicitly requested resolving the PWA blockers and identifying any required help. Added read-only check:pwa-deps to distinguish a loadable plugin entry point from an incomplete Workbox tree and missing declaration/lockfile entries. Actual diagnosis: plugin import succeeds, but it is extraneous and Workbox fails on es-abstract/2025/IsArray. The previously identified regenerate-unicode-properties cache gap also remains. A fresh bounded registry ping fails with ECONNREFUSED 127.0.0.1:9.

Added strict check:pwa on the production-build checker. It requires a single generated deferred registration script, executes that registration glue with stubbed browser APIs to validate URL/scope, requires a nonempty worker, and verifies worker/runtime HTTP bytes and JavaScript MIME types. It deliberately fails on the current metadata-only build; it is not real worker activation evidence. Ordinary check:build remains available for existing metadata/path checks.

Requested one external prerequisite: in a normal network-enabled terminal run npm.cmd install --save-dev --save-exact vite-plugin-pwa@2.0.0 --offline=false and supply its result. No successful result has been received yet. This is a dependency-download prerequisite, not a publication or security-policy approval. R42-09 remains blocked; do not mark the integration complete or add a broken import. README.md contains the exact recovery and follow-up verification commands.

Executed checks for this preparation: build, lint, and ordinary metadata/HTTP checks at / and /reha42-test/ passed (22 resources each). The default root build was restored afterward. check:pwa-deps failed on the documented dependency/declaration problems; check:pwa failed on the absent registration script, as expected. No positive worker-generation, browser-activation, or Android result is claimed. Application source and existing unit tests were unchanged.

## Sprint 0 audit — 2026-11-26

- Read all 12 Markdown files, starting with the workspace and package AGENTS.md files and HANDOVER.md. Current documentation is the only requirements source; no previous implementation was consulted.
- Verified that the workspace contains documentation only. No application scaffold, package.json, dependencies, or Git repository exists.
- Verified tools in PowerShell: Node v24.21.0, npm.cmd 12.2.0, Git 2.56.1.windows.1. Git repository detection returned the expected "not a git repository" result.
- Core lifecycle requirements are consistent: one-time onboarding, direct guide entry for any valid saved configuration, settings in a dialog, and no router. Unsupported profiles still have a valid configuration.
- Confirmed user decision: exactly two surgery types, open/laparoscopic. Both types expose defect width and mesh questions in onboarding and correction. Defect width remains required; mesh remains yes/no/unknown, default unknown. Updated REQUIREMENTS.md, ARCHITECTURE.md, UI_DESIGN.md, HANDOVER.md, and TEST_PLAN.md. This decision does not authorize a laparoscopic exercise plan.
- Prototype scope follows the documented draft reference profile (open surgery, exactly 4 cm after normalization, mesh yes). Other combinations receive no dedicated exercise plan. The form does not establish complication status or implant type; matching must not imply clinical suitability. Medical review remains required before publication.
- Confirmed user decision: one active program without an archive. Unchanged normalized input preserves history and shown-week markers; a real correction replaces them only after confirmation and a successful write. A separately confirmed reset removes only Reha42 data.
- Proposed application location: workspace root, alongside the preserved documentation directory. Follow ARCHITECTURE.md with src/components, src/data, src/utils, src/types.ts, and local public assets; add tests with the relevant implementation.
- Implementation order remains Sprint 1 foundation and program lifecycle (R42-02–03), Sprint 2 guide and activity (R42-04–08), Sprint 3 PWA, QA, content review, and authorized publication (R42-09–11).
- First Sprint 1 step after agreement: create a minimal React/TypeScript/Vite scaffold, .gitignore, Git repository without a commit, and lint/test tooling; install dependencies with npm.cmd and verify the initial build and lint. Then implement and test onboarding, calendar dates, storage, and settings.
- At the initial audit no code had been initialized and no application tests existed. The user subsequently confirmed the history policy and explicitly approved the plan and Sprint 1 start. R42-01 is now complete. No commits or publication were authorized.

## Sprint 1 implementation — 2026-11-26

- R42-02 DONE: React/TypeScript/Vite scaffold in the workspace root, strict TypeScript, ESLint, Vitest, Playwright configuration, lockfile, .gitignore, and Git initialization without a commit. Documentation was preserved. Dependencies installed offline using public cached packages copied into the ignored workspace-local .npm-cache directory; system configuration was not changed. ESLint 8 and typescript-eslint 6 are the available cached lint toolchain, rather than current upstream versions.
- R42-03 IN REVIEW: one-time onboarding, two surgery types, shared width/mesh fields, Polish validation, normalized decimal input, local calendar dates, stage boundaries, future/day-zero/completed states, direct guide entry for valid saved configurations, settings correction and reset, and guarded corrupt-data replacement.
- Program state uses reha42.state.v1 with schema validation. Equivalent corrections do not write or reset history; confirmed changes replace the full program in one write. Failed writes/deletions retain the existing state. Reset only removes the Reha42 key. Corrupt data are never silently deleted or overwritten.
- Date refresh runs at local midnight and when the tab becomes visible or the window regains focus. Native dialogs include keyboard focus handling, Escape, and focus restoration; interactive browser verification is still outstanding.
- The guide is explicitly a Sprint 1 shell: no exercise cards, activity editing, statistics, weekly summaries, or PWA yet. Those remain in Sprints 2 and 3; profile matching does not imply clinical suitability.
- Checks passed: npm.cmd run build; npm.cmd run lint; npm.cmd test (75 tests across 3 files). A local dev server returned HTTP 200.
- Browser suite discovery passed: npm.cmd run test:e2e -- --list (21 scenarios). Execution of npm.cmd run test:e2e is blocked by spawn EPERM when Node attempts to create child processes. A separate local Chromium/CDP attempt also could not initialize a usable test page; no browser scenario or visual check is claimed as passed. R42-03 remains open for verification.
- Remaining Sprint 1 validation: run the 21 browser scenarios in an environment that permits the runner/browser processes; inspect keyboard access and layouts at 320–1440 px. No Android installation or medical review was performed; both belong to Sprint 3.
- No commit, push, or publication performed.

## Sprint 2 implementation — 2026-11-26

- R42-04 DONE for the prototype: a typed atlas and four stage definitions in src/data, with doses copied from REHABILITATION.md. Only the documented open/4 cm/mesh-yes reference is matched. No laparoscopic or other unsupported plan is inferred; unknown implant and complication status remain explicit limitations. Draft content is labelled and not medically verified.
- R42-05 IN REVIEW: exercise cards, stage selection with current/future/past labels, read-only previews, and states before surgery, on day 0, after day 42, and without a dedicated plan. Future/day-zero states have no exercise cards. Unsupported profiles have no exercise set or reference stage assignment.
- R42-06 IN REVIEW: visible safety text copied from the specification and 13 original local SVG schematics with descriptive Polish alt text. public/exercises/ASSET_NOTES.txt records provenance and review limits. No third-party artwork was used; visual and medical review are outstanding.
- R42-07 IN REVIEW: current-day completion checkboxes, immutable completion updates, unchecking, and local persistence. Only documented trackable exercises for today's stage can be recorded. Previews never edit history; optional log-roll and bike guidance are excluded. Failed writes retain the stored and displayed completion state.
- R42-08 IN REVIEW: daily counts/progress, statistics dialog with day/current-week/selected-week/all-elapsed filters, and automatic summaries for the latest completed week only. Persisted shown-week markers prevent repetition; a session guard prevents repeat prompts after a failed marker write while explaining that the marker was not saved. No overlapping dialogs. A new/corrected program leaves markers empty until its next activation, midnight update, or launch. Week 6 includes the entire-program summary; history and previews remain after day 42.
- Denominators are based only on trackable exercises in elapsed days: week totals 25/28/28/28/21/21, 151 for days 1–42. No future days, optional guidance, unknown exercises, duplicate entries, or foreign program IDs enter the result. No plan or no elapsed days produces no percentage; elapsed days without records show zero activity.
- Passed: npm.cmd run build; npm.cmd run lint; npm.cmd test (131 tests in 6 files). Tests include static React markup assertions, which do not substitute for browser interaction or visual review. The local dev server and an exercise asset returned HTTP 200.
- Playwright discovery passes for 41 scenarios across program.spec.ts and activity.spec.ts. A fresh execution attempt still failed before tests ran with spawn EPERM. Browser, focus, responsive layout, and actual asset appearance remain unverified; Sprint 1 and Sprint 2 browser acceptance are open.
- No new dependencies, medical rules, backend, analytics, timers, health diary, commits, pushes, or publication were added. The existing user-requested development server remains available on http://127.0.0.1:5173/.
- Next: browser acceptance for R42-03 and R42-05–08, followed by Sprint 3 PWA/Android work and the required medical/editorial review. Publication still requires explicit user authorization.

## Sprint 3 technical preparation — 2026-11-26

- R42-09 IN PROGRESS: added a Polish standalone manifest with relative app identity, start URL, scope, and launcher icon URLs. index.html references the manifest, favicon, and 180px touch icon through Vite's base placeholder. Original 192px/512px PNG icons, a 512px maskable icon, editable SVG source, and provenance notes are in public/icons.
- Inspected the generated 512px icon. Pixel checks confirm an opaque maskable background and a 174.2px foreground radius inside the 204.8px safe circle. Actual Android launcher rendering and installation have not been tested.
- Added build:pages with explicit VITE_BASE_PATH validation; .env.example documents project-path and domain-root configuration. A missing path is rejected rather than guessing a repository name. No deployment workflow or remote changes were added.
- Added scripts/check-build.mjs and check:build. The script validates built metadata, actual PNG sizes, local resource URLs, and HTTP bodies/MIME types using a temporary Vite preview server. Both / and the synthetic /reha42-test/ path passed with 22 HTTP resources. These are build/HTTP checks, not browser interaction or an Android install test.
- Dependency blocker: vite-plugin-pwa is not cached. An offline metadata lookup failed with ENOTCACHED; an installation attempt failed with ECONNREFUSED at the environment proxy. package.json/package-lock.json retain their existing dependency set. Plugin/service-worker integration was not replaced or claimed complete. Do not mark R42-09 DONE before the specified plugin is integrated and installation is verified.
- Passed: production build, GitHub Pages build with VITE_BASE_PATH=/reha42-test/, lint, 137 Vitest tests across 7 files, and root/subpath build/HTTP checks. Missing-base rejection was also checked as an expected failure.
- R42-10 IN PROGRESS: added metadata/icon browser scenarios; Playwright discovery now lists 43 scenarios in 3 files. A fresh execution attempt still failed before tests ran with spawn EPERM. Browser interaction, responsive layout/focus, Android installation, and medical/editorial review remain outstanding.
- Next: obtain the real vite-plugin-pwa dependency in an environment with registry access, integrate it while retaining one authoritative manifest, and repeat build/subpath/browser checks. Complete the Android checklist and medical/editorial review before an explicitly authorized release.
- No commit, push, or publication. The local development preview has been restarted at http://127.0.0.1:5173/.

## Sprint 3 closure attempt — 2026-11-26

- Rechecked the two technical blockers after the request to finish Sprint 3. Registry installation still fails with ECONNREFUSED, and the standard E2E runner still fails with spawn EPERM before any scenario executes. No placeholder package or replacement service worker was introduced.
- Checked available browser integrations through Plugin Management. The relevant result provides a cloud browser rather than access to this local loopback server, so it cannot resolve the local acceptance checks within the current authorized setup. No account connection or hosted publication was requested or performed.
- Changed Playwright to build and preview the production application, selecting npm.cmd on Windows and npm elsewhere. Existing server reuse is disabled to avoid accepting an old dev server as the tested release. Browser results are still pending; this configuration improvement does not imply execution.
- Completed a bounded editorial source audit in REHABILITATION.md, documenting accessible material and retrieval limits. It did not validate the exact stage doses, reference matching, or illustrations for release. Clinical/editorial acceptance remains unresolved; the program is still a labelled draft.
- Passed after these changes: build/lint and 137 Vitest tests. All 43 browser scenarios are discoverable. No Android installation or successful E2E execution is claimed.
- Requested the registry installation and E2E results from a normal VS Code terminal outside the restricted agent environment. These are missing execution evidence, not a new request for project authorization. Continue plugin integration once the real dependency is available.

| Sprint 3 closure condition | Current evidence | Status |
|---|---|---|
| Required PWA plugin integration | Dependency cannot be fetched in the agent environment | BLOCKED |
| Manifest, icons, deployment paths | Root/subpath build and HTTP checks passed; icon geometry checked | IMPLEMENTED |
| Browser acceptance | 43 scenarios prepared; process creation fails before execution | BLOCKED |
| Android installation | Checklist prepared; no device result | NOT VERIFIED |
| Medical/editorial acceptance | Preliminary evidence audit completed with unresolved validation limits | NOT CLEARED |
| Publication | No approved target or explicit release authorization; acceptance gates remain open | NOT STARTED |

Sprint 3 is not complete. Repeating successful unit tests or changing this status cannot replace the missing plugin, browser/device results, and satisfactory content review.

## Sprint 4 start and carryover — 2026-11-26

The user explicitly moved unfinished Sprint 3 tasks to Sprint 4 and requested an immediate start. Sprint 3 is now CLOSED WITH CARRYOVER for its delivered preparation work. The previous closure table remains historical execution evidence, not the current iteration assignment. No unfinished task or acceptance check was marked completed by the move.

| Carried task | Sprint 4 status | Next action / acceptance |
|---|---|---|
| R42-09 — remaining PWA integration and installation | IN PROGRESS; dependency repair blocked | Complete the real plugin dependency tree and lockfile, integrate with the existing manifest, verify root/subpath builds and worker scope, then test Android installation. |
| R42-10 — final QA and medical/editorial review | IN PROGRESS | Execute production E2E, visual/keyboard/device checks and satisfactory content review; includes open browser criteria from R42-03 and R42-05–08. |
| R42-11 — publication | TODO, dependent on acceptance and explicit authorization | Agree the actual target and base path, obtain separate authorization, publish, and perform the deployed smoke test. |

First Sprint 4 work performed:

- Inspected the current environment and found vite-plugin-pwa 2.0.0 present as an extraneous installed package, superseding the earlier package-absence observation.
- Tried the real generateSW integration against the existing manifest. The build failed on missing es-abstract/2025/IsArray in the incomplete dependency tree. Reproducible offline installation then failed because required cached dependencies were missing (including regenerate-unicode-properties; an initial resolution also lacked the required caniuse-lite version).
- Did not retain the candidate plugin import, dependency declaration, or temporary transitive override without a successful reproducible install. The application keeps its prior working build configuration and unchanged declared dependency set. This is an active dependency blocker, not a substitute implementation.
- Added a production service-worker activation/scope/relaunch acceptance scenario in pwa.spec.ts for R42-09. It is prepared, not passed, and is expected to remain unmet until plugin integration is completed. Existing browser execution restrictions remain separate.
- Updated SPRINT_PLAN.md, HANDOVER.md, README.md, TEST_PLAN.md, and repository guidance to make Sprint 4 the active iteration. Clinical/editorial requirements, local-data rules, one-program history policy, and publication/commit/push authorization are preserved.
- Checks after the Sprint 4 start: working build, lint, all 137 Vitest tests, dependency declaration/lockfile consistency, and the root build/HTTP check passed (22 resources). Playwright discovery lists 44 scenarios. No scenario execution, Android installation, or medical acceptance is newly claimed.

No new product features or external publication were introduced. Sprint 4 is active with the first task started; renumbering the iteration does not remove environment or review blockers.

## Sprint 4 QA continuation — 2026-11-27

- Rechecked the PWA environment: the plugin remains extraneous, es-abstract/2025/IsArray and regenerate-unicode-properties are absent, and the cache has metadata but no complete required package archive. A registry ping still fails with ECONNREFUSED. Repeating the previous offline resolution cannot repair those missing inputs; no broken plugin import was added.
- A fresh standard E2E attempt still failed with spawn EPERM before scenarios ran. Browser, Android, and medical/editorial acceptance remain open.
- R42-10 QA identified a sequential stale-tab data-loss path: a tab holding an older program snapshot could overwrite newer completion/summary records or delete a replacement program. Added an expected-snapshot guard before configured-program writes and resets; ordinary onboarding checks for an empty key. A failed or conflicting read refuses mutation. Explicit recovery keeps its separate confirmation requirement.
- Added storage-event synchronization. Same-program activity changes update the view while keeping an open settings draft; replacement/removal closes obsolete dialogs and uses the current saved configuration. Weekly summaries reread current storage before calculating a marker. Storage errors are visible even for unsupported or pre-program guide states.
- This is best-effort synchronous stale-state protection, not a cross-tab transaction or lock. Truly simultaneous interleavings are not claimed to be solved. No schema, storage key, exercise rules, or medical workflow changed.
- Added 8 storage unit cases and a static markup check for error visibility. Added 5 browser scenarios for sequential two-tab updates, external reset, a delayed-event stale write, obsolete reset confirmation, and preservation of an in-progress settings draft. Discovery now lists 49 scenarios; they are prepared, not passed.
- Passed after the QA changes: build, lint, all 146 Vitest tests in 7 files, and the root build/HTTP check (22 resources). Runtime browser behavior remains unverified; the new checks do not close R42-09, R42-10, or the release conditions.
