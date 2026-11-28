# UI v2.1 — prosty poradnik

Rewizja dokumentacji: v2.1 — Clean Start / onboarding i ustawienia.
Mobile first; jasne tło, czytelna typografia, spokojny akcent turkusowy. Bez dashboardów, wykresów, odznak i rozbudowanej nawigacji.

1. **Jednorazowy onboarding — dane operacji** (tylko przy braku poprawnej zapisanej konfiguracji): data, typ (wyłącznie „Otwarta” lub „Laparoskopowa”), wymagana szerokość wrót (cm), opcjonalna informacja o siatce (tak/nie/nie wiem, domyślnie nie wiem). Pytania o wrota i siatkę są widoczne dla obu typów operacji, również podczas korekty w ustawieniach. Przycisk „Pokaż ćwiczenia” zapisuje konfigurację i otwiera poradnik; kolejne uruchomienia pomijają formularz. Krótka informacja o zakresie. Bez zgód i checkboxów medycznych.
2. **Poradnik**: dzień X/42, nazwa etapu, tekstowe ograniczenia, karty ćwiczeń (nazwa, ilustracja, instrukcja, orientacyjne powtórzenia/czas, uwagi). Mała ikona ustawień z dostępną etykietą „Ustawienia” otwiera popup; formularz nie jest częścią głównej nawigacji. Prosty wybór etapu do podglądu; przyszłe etapy opisane jako informacyjne, nie jako automatyczna gotowość.
3. **Stany specjalne**: przed operacją, dzień 0, po dniu 42, nieobsługiwany wariant, błędy formularza. Nie wyświetlać fikcyjnego doboru.

Ostrzeżenia widoczne obok ćwiczeń, nie jako ankieta. Dostępność: etykiety, focus, obsługa klawiatury, kontrast, alt ilustracji, brak poziomego przewijania na 320 px. Checkbox wykonania na kartach bieżącego dnia. Bez timerów i ocen samopoczucia.

4. **Statystyki (modal)**: przycisk „Statystyki” obok nagłówka poradnika. Pokazuje wykonane / zaprezentowane ćwiczenia, procent, dni z aktywnością, wyniki tygodni oraz sumę od początku. Filtr: aktualny dzień, bieżący tydzień, wybrany tydzień, cały okres do dziś. Proste liczby i paski, bez oddzielnego dashboardu.
5. **Podsumowanie tygodnia (modal)**: ten sam prosty komponent z tytułem „Podsumowanie tygodnia N”; automatycznie raz dla najnowszego zakończonego tygodnia przy wejściu do aplikacji; przycisk „Zamknij”. Nie używać komunikatów nakłaniających do nadrabiania. Modal ma dostępny tytuł, focus trap, Escape, przywrócenie focusu i przewijanie na małym ekranie.

Na poradniku pokaż dzienny licznik i pasek postępu oraz aktualny tydzień. Po dniu 42 nadal dostępny przycisk Statystyki. Nie wyświetlaj nowych ćwiczeń do odhaczenia. Tygodniowy popup zawiera zakres dni, liczby, procent, dni z aktywnością i proste paski dzienne.

## Popup ustawień
Nagłówek poradnika: Reha42 | Statystyki | ikona ustawień (z etykietą dostępną dla czytników ekranu). Popup „Ustawienia” zawiera „Popraw dane operacji”, „Rozpocznij nową rehabilitację” i „Zamknij”. Korekta otwiera w tym samym dialogu formularz z zapisanymi wartościami oraz „Zapisz” i „Anuluj”. Zmiana danych pokazuje ostrzeżenie o utracie dotychczasowej historii i prosi o potwierdzenie. Zapis bez zmian zamyka dialog bez utraty historii. Nowa rehabilitacja pokazuje ostrzeżenie: „Usuniesz dotychczasowe dane operacji i historię ćwiczeń z tego urządzenia. Tej czynności nie można cofnąć.” Przyciski „Anuluj” i „Rozpocznij nową rehabilitację”. Po potwierdzeniu i udanym usunięciu pusty onboarding. Brak osobnego ekranu ustawień. Nie otwierać kilku modalów równocześnie; zachować focus, Escape i obsługę klawiatury.
