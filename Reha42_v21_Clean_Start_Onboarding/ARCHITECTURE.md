# Architektura v2.1 — Clean Start

Rewizja dokumentacji: v2.1 — Clean Start / onboarding i ustawienia.
Frontend statyczny: React, TypeScript, Vite, CSS, vite-plugin-pwa. Hosting GitHub Pages (publiczny kod bez danych osobistych). Bez backendu, routera jeśli niepotrzebny, Recharts i innych zbędnych zależności. Vitest dla funkcji czystych, Playwright dla głównych przepływów. PWA z manifestem, ikonami i poprawnym base path; brak wymogu offline.

Release status (2026-12-01): the MVP is released from source 0695767; all Sprint 4 tasks are complete. Full specialist/phone acceptance and the final deployed visual/update smoke are recorded as user-reported evidence in TEST_PLAN.md/BACKLOG.md. Earlier pending integration/device/publication descriptions below are historical. The architecture and reference-only clinical scope are unchanged by this status record.

Current artwork (2026-11-29): ExerciseCard uses local 960x480 JPEG illustrations generated with built-in imagegen from the user's graph_example.png style reference. There are 13 final assets, 705,248 bytes combined, under public/exercises; source PNGs are preserved in ignored workspace storage and the original SVGs remain legacy source. No image API or additional runtime dependency is used. The worker precaches current JPEGs and the SVG app icon, omitting legacy exercise SVGs. check:pwa validates JPEG precache entries and HTTP bytes/MIME. Provenance/full prompts are recorded beside the artwork. SafetyNotice follows the displayed exercise list and precedes App's scope note. Earlier descriptions of SVGs as active card assets are historical.

Current PWA implementation (updated 2026-11-28): the user repaired dependency installation, and vite-plugin-pwa 2.0.0 is declared and locked. vite.config.ts integrates its generateSW strategy with manifest:false, preserving public/manifest.webmanifest as the only manifest. script-defer generates registerSW.js with deployment-relative worker URL/scope; the build emits sw.js and a local Workbox runtime. Public application assets are precached, with no runtime caching rules for user data or external services. Updates follow the normal lifecycle (skipWaiting:false, clientsClaim:false); open app windows are not forced to reload. No separate update UI or manual replacement worker exists. Development workers remain disabled. Root/subpath PWA build/HTTP checks pass. On 2026-11-28 the user reported all 3 PWA browser scenarios passed, covering local-root metadata/icons and real worker activation/scope/control after reload; the workspace's last-run marker also records passed. Android installation over HTTPS remains unverified, as does browser execution at a repository subpath. Earlier integration/browser-blocker notes below are historical.

```text
src/
  App.tsx
  index.css
  components/ (ProfileForm, StageGuide, ExerciseCard, SafetyNotice, SettingsDialog, StatsDialog, WeeklySummary)
  data/ (exercises, profiles)
  utils/ (calendarDay, selectProfile, storage, completionStats)
  types.ts
public/icons/
public/exercises/
```
Model ProfileInput: surgeryDate (YYYY-MM-DD), surgeryType (open/laparoscopic), defectWidthCm (number), mesh (yes/no/unknown). Surgery types confirmed by the user: open and laparoscopic only. Both types use the same required defect width field and optional mesh information (unknown by default), in onboarding and correction. Exercise profile scope remains a separate decision. Stage: fromDay, toDay, title, exerciseIds. Exercise: id, name, instructions, suggestedDose, precautions, image optional. ProfileRule: id, supported input conditions, evidence notes, stages. Nie kodować arbitralnego wpływu siatki czy rozmiaru na obciążenie. Funkcja selectProfile zwraca supported/unsupported, bez domyślnego przypisywania nieznanych przypadków do otwartego. Daty liczyć przez różnicę numerów lokalnych dni kalendarzowych. localStorage dla parametrów i realizacji, wersjonowany klucz, obsługa błędów i reset; nie przechowywać w repozytorium ani URL. Bez danych o samopoczuciu i zgód. Historia obejmuje wyłącznie wykonanie ćwiczeń. Nie przesyłać parametrów do zewnętrznych usług; ilustracje hostować lokalnie po sprawdzeniu praw.

## Realizacja i statystyki
Completion: programId, day (1–42), exerciseId, completed (boolean). Każda pozycja unikalna według programId/day/exerciseId; odznaczenie usuwa wpis. Jeden aktywny program; każda rzeczywista zmiana znormalizowanych parametrów po potwierdzeniu zastępuje program i zeruje historię oraz znaczniki tygodniowe. Zapis bez zmian zachowuje dane. Reset usuwa wyłącznie stan Reha42 po potwierdzeniu, nie całe localStorage. To potwierdzenia operacji na danych, nie zgody medyczne. Brak zapisu danych zdrowotnych innych niż parametry operacji.
Statystyki wyliczane z listy zadań danego dnia i wpisów, bez bibliotek wykresów. Mianownik: liczba zaprezentowanych ćwiczeń do wykonania w obsługiwanym profilu (bez opcjonalnego roweru i instrukcji wstawania); nie liczyć przyszłych dni. Każde ćwiczenie liczone raz dziennie, niezależnie od liczby serii. Brak planu = brak wskaźnika, nie 0%. Tygodnie rehabilitacji: dni 1–7, 8–14 itd. Po zakończeniu tygodnia (od dnia 8, 15, 22, 29, 36, 43) przy pierwszym otwarciu lub powrocie do aktywnej karty pokaż modal podsumowania ostatniego zakończonego tygodnia. Zapisz identyfikator wyświetlonego tygodnia, by nie powtarzać automatycznie. Starsze tygodnie dostępne w statystykach; nie wyświetlaj serii popupów po przerwie. Brak powiadomień systemowych w MVP.

## Dodatkowe reguły implementacji
Nie używać starego kodu. Inicjalizować Vite w nowym katalogu zawierającym dokumentację, nie nadpisując jej; jeżeli generator wymaga pustego katalogu, utworzyć szkielet tymczasowo i przenieść wyłącznie nowe pliki. Brak routera i biblioteki wykresów. Statystyki: dzień bieżący, tydzień bieżący, wybrany tydzień oraz cały okres do dziś; po dniu 42 zachować dostęp do historii, a zakres ograniczyć do dni 1–42. Aktualizować dzień przy otwarciu, odzyskaniu widoczności i przejściu przez północ. Używać lokalnych, stabilnych dat i identyfikatorów ćwiczeń. LocalStorage nie jest szyfrowaną bazą ani kopią zapasową; informować o możliwości utraty danych po wyczyszczeniu przeglądarki. W razie niedostępnego zapisu nie deklarować trwałości.

## Onboarding i cykl życia programu
App odczytuje i waliduje zapis przed wyborem widoku: brak poprawnej konfiguracji → ProfileForm (onboarding); poprawna konfiguracja → StageGuide (również stan nieobsługiwanego profilu). Formularz nie jest elementem nawigacji. SettingsDialog zawiera dwie akcje: korekta przez ponowne użycie ProfileForm z wartościami początkowymi oraz nowa rehabilitacja. Nie potrzebujemy routera.
Proponowany jeden wersjonowany klucz `reha42.state.v1` z obiektem `{ schemaVersion, programId, profile, completions, shownWeeks }`. Nowy program otrzymuje nowy identyfikator. Znormalizowane wartości porównywać przed zapisaniem; anulowanie nie modyfikuje storage. Korektę potwierdzoną zapisać jako jeden nowy obiekt, bez wcześniejszego usuwania starego. Przy błędzie zachować poprzedni stan i wyświetlić komunikat. Reset przez removeItem własnego klucza, nie clear(); przejść do onboardingu dopiero po sukcesie. Nie usuwać automatycznie uszkodzonych danych przy odczycie; wyjaśnić błąd, umożliwić świadome zastąpienie po ostrzeżeniu. Przy braku storage komunikat o braku trwałości, bez udawania sukcesu. Po zapisie ponownie obliczyć aktualny dzień i profil; nieobsługiwany wariant nie otrzymuje planu zastępczego. Nie archiwizować poprzednich programów.

## Sprint 2 implementation notes

src/data/exercises.ts contains the draft atlas. src/data/profiles.ts contains the only reference matching conditions and stage-specific entries/doses; calendarDay.stageForDay reads those stage definitions so date logic and denominators share one source. Non-trackable stage entries explicitly exclude log-roll and bike from completion controls and totals.

completionStats.ts provides pure completion, range/statistics, and weekly-marker functions. App commits a complete new state only after successful localStorage writes, then updates React state. The schema/key remain unchanged; existing programs need no migration. Statistics cap elapsed dates at day 42 and filter by program ID and trackable exercise IDs.

App uses one modal discriminated union for settings, statistics, or a weekly summary. Auto-summary checks are deferred while another dialog is open. After configuration creation/correction, automatic summaries wait for a subsequent activation/midnight update or launch so the new program initially retains empty markers. Session-only tracking avoids repeated automatic dialogs when a marker cannot be persisted; the UI explains that it may reappear on the next launch. Persisted maximum shown week also prevents older summaries after clock rollback.

Original schematics are self-contained SVG assets in public/exercises with no external resources. Medical/editorial and visual review remain release gates, independent of the implemented UI and tests.

## Sprint 3 install metadata and deployment paths

public/manifest.webmanifest is the authoritative static manifest. Relative id/start_url/scope and icon URLs keep install identity and resources within the deployed application path. index.html uses Vite's %BASE_URL% placeholder for the manifest and icon links; ExerciseCard already uses import.meta.env.BASE_URL for its illustration paths.

Normal builds retain the portable relative base. build:pages selects mode pages and requires VITE_BASE_PATH to be / or an explicit repository path with a trailing slash. No repository name, account, or public URL is guessed. .env.pages.local is ignored; .env.example contains only a synthetic public path configuration.

The planned vite-plugin-pwa integration is still outstanding because registry access failed and the package is not cached. There is no substitute service worker or second build architecture. Independently prepared manifest/icons remain useful install metadata; they are not evidence that the specified plugin or Android acceptance is complete. A service worker is not itself a current universal installability requirement, but the project's selected plugin remains part of the agreed stack. [MDN installability guide](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable).

scripts/check-build.mjs verifies built files and temporary preview HTTP responses at the intended deployment path. It does not execute React, test browser install promotion, or validate a real GitHub Pages deployment. Base-path configuration follows the [official Vite deployment guide](https://vite.dev/guide/static-deploy.html).

## Sprint 4 carryover

By user instruction, remaining PWA integration and all unfinished release acceptance moved from Sprint 3 to active Sprint 4. Architecture and product scope did not change. The real plugin package is now present, but its incomplete transitive dependency tree does not yet produce a successful generateSW build or reproducible installation. No candidate import or custom replacement worker is retained in the working configuration. Complete that dependency repair before integrating the existing static manifest with the selected plugin and verifying worker registration/scope at root and repository subpaths.

## Stale-state write checks — Sprint 4 QA

saveProgram/resetProgram accept an expected snapshot. When supplied, the helper reads and validates the stored record before writing or removing it and refuses a mismatch, missing record, corrupt record, or read failure. Normal onboarding expects an empty key. Explicit replacement of unreadable/existing data keeps its separate confirmation path. Updates still use the same single versioned object and do not delete the previous record before writing.

App also listens for storage events for the Reha42 key. Same-program history updates preserve settings form drafts; a different program, removed key, or invalid configuration dismisses obsolete dialogs and selects the appropriate saved-state view. Weekly summary generation refreshes stale state before marking a week shown. These are synchronous checks and event-based refreshes, not atomic cross-tab transactions; truly simultaneous read/write interleavings remain a limitation.
