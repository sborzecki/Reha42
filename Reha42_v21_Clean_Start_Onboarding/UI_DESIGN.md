# UI v2.1 — prosty poradnik

Rewizja dokumentacji: v2.1 — Clean Start / onboarding i ustawienia.
Mobile first; jasne tło, czytelna typografia, spokojny akcent turkusowy. Bez dashboardów, wykresów, odznak i rozbudowanej nawigacji.

## Mobile guide refinement — 2026-11-29

Follow-up (2026-11-30): the user accepted the updated phone appearance. The top-right settings button now uses a symmetric eight-tooth outline SVG gear with a centered hole, retaining the existing 22px icon, button size and accessible name Ustawienia.

Additional user refinement: position the complete Ważne wskazówki safety block after all displayed exercise cards and before the Zalecenia wypisowe scope/discharge-advice note. Keep it visible without adding a collapse control. When no exercise list is available, it still appears at the end of the guide before the scope note.

The current card artwork consists of 13 simple 2:1 illustrations generated with built-in imagegen in the style of the user's graph_example.png: consistent adult figure, blue/beige clothes, soft outlines/shading, cream background and minimal motion arrows without text. Display local 960x480 JPEGs with descriptive alt text and contain sizing; preserve the existing card image height ratio. Exact prompts and provenance live in public/exercises. Previous SVGs remain legacy source, not the displayed or precached exercise artwork. New drawings still require medical/editorial review.

The user reported preliminary Android checks succeeded on a Xiaomi Redmi Note 8 Pro (Android version not supplied) and requested less vertical clutter. The guide stage label/select now sits directly below the current rehabilitation day section, before safety guidance and daily progress, with tighter spacing above it. The user explicitly clarified that placement.

Move the existing Roboczy profil referencyjny notice into the settings menu, retaining its text and its reference-profile-only condition. Keep unsupported-profile explanations in the guide. Remove the separate Podgląd etapu paragraph. Keep current/future/previous labels in select options, read-only previews, draft labels near the exercises, and the existing safety notice. These refinements change presentation only, with no extra navigation or storage changes; they supersede any older implication that the removed paragraph or reference notice must appear in the guide.

1. **Jednorazowy onboarding — dane operacji** (tylko przy braku poprawnej zapisanej konfiguracji): data, typ (wyłącznie „Otwarta” lub „Laparoskopowa”), wymagana szerokość wrót (cm), opcjonalna informacja o siatce (tak/nie/nie wiem, domyślnie nie wiem). Pytania o wrota i siatkę są widoczne dla obu typów operacji, również podczas korekty w ustawieniach. Przycisk „Pokaż ćwiczenia” zapisuje konfigurację i otwiera poradnik; kolejne uruchomienia pomijają formularz. Krótka informacja o zakresie. Bez zgód i checkboxów medycznych.
2. **Poradnik**: dzień X/42, nazwa etapu, tekstowe ograniczenia, karty ćwiczeń (nazwa, ilustracja, instrukcja, orientacyjne powtórzenia/czas, uwagi). Mała ikona ustawień z dostępną etykietą „Ustawienia” otwiera popup; formularz nie jest częścią głównej nawigacji. Prosty wybór etapu do podglądu; przyszłe etapy opisane jako informacyjne, nie jako automatyczna gotowość.
3. **Stany specjalne**: przed operacją, dzień 0, po dniu 42, nieobsługiwany wariant, błędy formularza. Nie wyświetlać fikcyjnego doboru.

Ostrzeżenia widoczne pod listą ćwiczeń, przed sekcją „Zalecenia wypisowe”, nie jako ankieta. Dostępność: etykiety, focus, obsługa klawiatury, kontrast, alt ilustracji, brak poziomego przewijania na 320 px. Checkbox wykonania na kartach bieżącego dnia. Bez timerów i ocen samopoczucia.

4. **Statystyki (modal)**: przycisk „Statystyki” obok nagłówka poradnika. Pokazuje wykonane / zaprezentowane ćwiczenia, procent, dni z aktywnością, wyniki tygodni oraz sumę od początku. Filtr: aktualny dzień, bieżący tydzień, wybrany tydzień, cały okres do dziś. Proste liczby i paski, bez oddzielnego dashboardu.
5. **Podsumowanie tygodnia (modal)**: ten sam prosty komponent z tytułem „Podsumowanie tygodnia N”; automatycznie raz dla najnowszego zakończonego tygodnia przy wejściu do aplikacji; przycisk „Zamknij”. Nie używać komunikatów nakłaniających do nadrabiania. Modal ma dostępny tytuł, focus trap, Escape, przywrócenie focusu i przewijanie na małym ekranie.

Na poradniku pokaż dzienny licznik i pasek postępu oraz aktualny tydzień. Po dniu 42 nadal dostępny przycisk Statystyki. Nie wyświetlaj nowych ćwiczeń do odhaczenia. Tygodniowy popup zawiera zakres dni, liczby, procent, dni z aktywnością i proste paski dzienne.

## Popup ustawień
Nagłówek poradnika: Reha42 | Statystyki | ikona ustawień (z etykietą dostępną dla czytników ekranu). Popup „Ustawienia” zawiera „Popraw dane operacji”, „Rozpocznij nową rehabilitację” i „Zamknij”. Korekta otwiera w tym samym dialogu formularz z zapisanymi wartościami oraz „Zapisz” i „Anuluj”. Zmiana danych pokazuje ostrzeżenie o utracie dotychczasowej historii i prosi o potwierdzenie. Zapis bez zmian zamyka dialog bez utraty historii. Nowa rehabilitacja pokazuje ostrzeżenie: „Usuniesz dotychczasowe dane operacji i historię ćwiczeń z tego urządzenia. Tej czynności nie można cofnąć.” Przyciski „Anuluj” i „Rozpocznij nową rehabilitację”. Po potwierdzeniu i udanym usunięciu pusty onboarding. Brak osobnego ekranu ustawień. Nie otwierać kilku modalów równocześnie; zachować focus, Escape i obsługę klawiatury.
