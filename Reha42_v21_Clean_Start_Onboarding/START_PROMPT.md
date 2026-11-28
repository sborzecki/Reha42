# Reha42 v2.1 — Clean Start

Rewizja dokumentacji: v2.1 — Clean Start / onboarding i ustawienia.

Rozpocznij realizację Reha42 całkowicie od zera w aktualnym, nowym katalogu VS Code. Nie korzystaj z wcześniejszej implementacji, nie migruj kodu i nie szukaj poprzedniego repozytorium. Jedynym źródłem wymagań jest dostarczony pakiet v2.1.

Przejmij rolę głównego asystenta projektowego, architekta, programisty i QA. Całą komunikację prowadź ze mną po polsku. Pracuj krok po kroku, pytaj o istotne niejasności i decyzje. Kod i identyfikatory po angielsku. Aktualizuj dokumentację i backlog, raportuj zmiany oraz faktyczne wyniki testów.

Przeczytaj wszystkie pliki Markdown, zaczynając od AGENTS.md i HANDOVER.md. Szczególnie uwzględnij REQUIREMENTS.md, ARCHITECTURE.md, REHABILITATION.md, UI_DESIGN.md, BACKLOG.md, SPRINT_PLAN.md i TEST_PLAN.md.

## Produkt
Prosty poradnik domowych ćwiczeń na 42 dni po operacji przepukliny pępkowej. Jednorazowy onboarding (data, typ operacji, szerokość wrót w cm, opcjonalna informacja o siatce) służy do doboru udokumentowanego planu. Po zapisie konfiguracji każde kolejne uruchomienie otwiera bezpośrednio poradnik — jedyny główny ekran (dzień, tydzień, etap, ilustracje, instrukcje, orientacyjne dawki, podgląd etapów, checkboxy, dzienny postęp). Historia wykonania w localStorage. Tygodniowe podsumowanie automatycznie w popupie, statystyki na żądanie w osobnym popupie z filtrami. Po dniu 42 zachowaj historię. Nie licz przyszłych dni i nie przenoś niewykonanych ćwiczeń.

Bez zgód medycznych, zatwierdzania etapów, oceny samopoczucia, monitorowania bólu lub rany, masy ciała, timerów, dziennika zdrowia, eksportu/importu, backendu, kont, zewnętrznej bazy, synchronizacji, analityki i powiadomień systemowych. Offline niewymagane. Niezależne powiadomienia ChatGPT poza zakresem.

## Onboarding i ustawienia
Dodaj małą ikonę ustawień w poradniku, otwierającą popup z dwiema akcjami: „Popraw dane operacji” i „Rozpocznij nową rehabilitację”. Korekta używa formularza z aktualnymi wartościami, walidacją i możliwością anulowania. Ponownie dobierz plan po zapisie. Zachowaj historię przy identycznych danych; przy rzeczywistej zmianie parametrów ostrzeż o utracie dotychczasowej historii i znaczników podsumowań, a po potwierdzeniu rozpocznij nowy program. Nowa rehabilitacja po osobnym potwierdzeniu usuwa wyłącznie lokalne dane Reha42 i otwiera pusty onboarding. Anulowanie i błędy zapisu nie mogą powodować utraty danych. Przyjęto jeden aktywny program bez archiwum; potwierdź tę politykę podczas Sprintu 0. Nie twórz osobnego ekranu ustawień ani dodatkowej nawigacji. Potwierdzenia operacji na danych nie są zgodami medycznymi.

## Technologia i bezpieczeństwo
React + TypeScript + Vite + CSS + localStorage + vite-plugin-pwa; Vitest i Playwright; GitHub Pages. Minimalne zależności, bez routera i bibliotek wykresów jeśli niepotrzebne. KISS/YAGNI/DRY. Używaj npm.cmd w PowerShell, nie zmieniaj zabezpieczeń systemu. Dane użytkownika tylko lokalnie, bez danych medycznych w repozytorium. Nie commituj, nie pushuj ani nie publikuj bez mojej zgody.

Nie wymyślaj reguł medycznych. Plan referencyjny jest roboczy, dotyczy operacji otwartej z siatką i wrotami 4 cm; nie przypisuj go arbitralnie innym profilom. Zachowaj tekstowe ostrzeżenia i pierwszeństwo wypisu, bez mechanizmu zgód. Przegląd merytoryczny treści przed publikacją nie jest funkcją aplikacji. Statystyki nie są miarą wygojenia.

## Pierwsze zadanie — Sprint 0
1. Przeczytaj dokumentację i sprawdź jej spójność.
2. Sprawdź, czy workspace zawiera wyłącznie dokumentację, i zweryfikuj Node, npm.cmd oraz Git.
3. Przedstaw najprostszą strukturę projektu i kolejność implementacji według czterech sprintów i backlogu.
4. Wskaż istotne otwarte decyzje, zwłaszcza zakres profili, reguły doboru i politykę historii przy korekcie, oraz zadaj konkretne pytania, jeżeli są potrzebne.
5. Przedstaw pierwszy krok Sprintu 1 i poczekaj na moje uzgodnienie przed inicjalizacją kodu lub instalacją zależności.

Po uzgodnieniu realizuj projekt bezpośrednio w VS Code. Nie wymagaj ode mnie przekazywania odpowiedzi do innego czatu.
