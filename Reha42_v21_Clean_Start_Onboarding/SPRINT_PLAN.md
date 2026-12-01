# Plan sprintów v2.1 — Clean Start

Rewizja dokumentacji: v2.1 — Clean Start / onboarding i ustawienia.

## Sprint 0 — Start projektu
R42-01: weryfikacja nowego katalogu, narzędzi, spójności dokumentacji i otwartych decyzji. Rezultat: uzgodniony plan implementacji.

## Sprint 1 — Fundament aplikacji
R42-02, R42-03: czysty React + TS + Vite, Git, jednorazowy onboarding, walidacja, obliczanie dni, localStorage i popup ustawień (korekta/nowa rehabilitacja). Rezultat: poprawne przejście onboarding → poradnik, kolejne uruchomienia bez formularza i bezpieczne operacje na danych.

## Sprint 2 — Poradnik i aktywność
R42-04–R42-08: dane i reguły profili, atlas, karty, podgląd etapów, bezpieczeństwo, checklisty, historia, tygodniowe podsumowania i popup statystyk. Rezultat: komplet funkcji MVP do testów, treść robocza oznaczona.

## Sprint 3 — Przygotowanie PWA i wydania
Zakończony w ograniczonym zakresie na polecenie użytkownika: manifest i ikony, konfiguracja ścieżki GitHub Pages, kontrole build/HTTP, przygotowanie E2E oraz wstępny audyt źródeł. Niedokończone części R42-09–R42-11 przechodzą do Sprintu 4. Zamknięcie tej iteracji nie oznacza gotowości wydania ani zaliczenia brakujących testów.

## Sprint 4 — Integracja PWA i akceptacja wydania
Rozpoczęty na polecenie użytkownika. Zachowaj identyfikatory R42-09–R42-11 oraz zaległe kryteria przeglądarkowe R42-03 i R42-05–R42-08.

1. R42-09: potwierdź dostępność rzeczywistej zależności vite-plugin-pwa, zintegruj generowanie i rejestrację service workera z istniejącym manifestem, sprawdź build oraz ścieżki root/subpath.
2. R42-10: wykonaj E2E na buildzie produkcyjnym, sprawdź klawiaturę i układ, przeprowadź test instalacji na Androidzie i zamknij przegląd medyczny/redakcyjny treści oraz ilustracji. Wyniki mają być rzeczywiste, nie zastępowane listą scenariuszy.
3. R42-11: publikacja i smoke test GitHub Pages dopiero po spełnieniu warunków wydania i osobnej zgodzie użytkownika. Przeniesienie zadań i rozpoczęcie sprintu nie stanowią zgody na publikację, commit ani push.

5 sprintów (0–4), 11 zadań; bez przypisanych terminów. Nie dodano nowych funkcji produktu. Testy jednostkowe i E2E rozwijane w odpowiednich sprintach.

## Current closure status — 2026-12-01

MVP RELEASED; Sprint 4 CLOSED. R42-01–R42-11 are DONE. The user authorized publication and confirms the updated app looks correct on the phone; release source 0695767 is on master/origin/master. Accept the final deployed visual/update smoke as user-reported evidence alongside the recorded full device, content, independent review, automated QA and audit results. No new product sprint is active. Agree the next scope separately; maintenance debt is documented in BACKLOG.md. The checkpoint below and older implementation statuses are historical.

## Earlier closure readiness — 2026-11-30

R42-01–R42-10 are DONE. The user reports the final 49 E2E scenarios passed after the promoted dependency fixes; the passed marker was inspected. Root lint, 146 unit/static tests, root/Pages build/PWA checks and fresh zero-finding audit are recorded, as are full specialist and phone acceptance. Sprint 4 remains ACTIVE only for R42-11: separate commit/push/publication authorization, the manual Pages workflow and an actual deployed smoke test. The complete publication handoff is in README.md; do not mark the sprint/release complete before that final result. Historical implementation statuses below retain their checkpoint date.

## Implementation status — updated 2026-11-28

- Sprint 0: complete. The user confirmed two surgery types, the one-program history policy, and the Sprint 1 start.
- Sprint 1: scaffold complete (R42-02); lifecycle implemented (R42-03). Its automated browser criteria passed in the user's full 49-scenario run on 2026-11-28; final manual review is owned by Sprint 4. Historical Sprint 1 checks were build/lint and 75 unit tests.
- Sprint 2: prototype implementation complete. Atlas, reference matching, cards, original illustrations, safety copy, previews, completion storage, statistics, and summaries are implemented. Automated browser criteria passed in the user's full suite. R42-04 is DONE; R42-05–08 remain IN REVIEW for remaining manual/visual acceptance in Sprint 4. Historical Sprint 2 checks were build/lint and 131 unit/static markup tests.
- Sprint 3: CLOSED WITH CARRYOVER by explicit user instruction. Its delivered scope is metadata/icons/base-path preparation, automated checks, E2E preparation, and a bounded source audit. Unmet acceptance criteria were moved to Sprint 4 without being marked passed.
- Sprint 4: ACTIVE. Real vite-plugin-pwa integration generates registration/worker/runtime files. Root and /reha42-test/ builds pass strict PWA scope/path/HTTP checks (25 resources each). On 2026-11-28 the user reported the full 49-scenario E2E suite passed; the last-run marker also records passed without enumerating tests. All configured local-root Chromium scenarios are accepted. Build/lint and 146 Vitest tests pass. The agent-local runner restriction remains, without invalidating the external result. R42-09 awaits actual Android installation over HTTPS; R42-10 awaits fresh audit/review of the 11 reported vulnerabilities, manual visual/device acceptance and satisfactory medical/editorial review. R42-11 requires separately authorized publication and a deployed smoke check. No new product feature is needed for the documented MVP.
