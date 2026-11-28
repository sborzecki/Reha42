# Wymagania funkcjonalne v2.1

Rewizja dokumentacji: v2.1 — Clean Start / onboarding i ustawienia.
| ID | Wymaganie | Kryterium akceptacji |
|---|---|---|
| R01 | Jednorazowy onboarding | Formularz tylko przy braku poprawnie zapisanej konfiguracji: data operacji, typ (wyłącznie otwarta lub laparoskopowa), szerokość wrót w cm, siatka: tak/nie/nie wiem (domyślnie nie wiem). Dla obu typów operacji pytaj o szerokość wrót i siatkę; szerokość jest wymagana, informacja o siatce może pozostać nieznana. Te same pola i opcje obowiązują przy korekcie danych. Po poprawnym zapisie przejście do poradnika; kolejne uruchomienia bez formularza. |
| R02 | Walidacja | Data poprawna, szerokość dodatnia i skończona, przecinek dziesiętny akceptowany; błędy po polsku. |
| R03 | Dzień rehabilitacji | Dzień operacji = 0, następny = 1; różnica lokalnych dat kalendarzowych, nie godzin; przyszła data pokazuje stan przed operacją, po 42. dniu koniec zakresu. |
| R04 | Dobór treści | Jawne, udokumentowane reguły profilu i etapu. Wariant nieobsługiwany nie otrzymuje udawanego spersonalizowanego zestawu. |
| R05 | Poradnik | Pokazuje etap, listę ćwiczeń, instrukcje, orientacyjne dawki i ilustracje, jeśli dostępne. Z możliwością odhaczenia ćwiczeń bieżącego dnia. |
| R06 | Podgląd etapów | Możliwość przeglądania czterech etapów; wyraźne odróżnienie aktualnego od przyszłych. |
| R07 | Popup ustawień | Mała ikona ustawień w poradniku; „Popraw dane operacji” oraz „Rozpocznij nową rehabilitację”. Bez osobnego ekranu ustawień. Korekta i reset według reguł R15–R17. |
| R08 | Informacja o bezpieczeństwie | Statyczna informacja o zakresie poradnika, objawach alarmowych i pierwszeństwie zaleceń wypisowych. Brak ankiety, skali bólu, zgód i blokad opartych o odpowiedzi. |
| R09 | PWA | Responsywny polski interfejs, manifest i ikony, instalacja na Androidzie przez HTTPS; offline niewymagane. |
| R10 | Prywatność | Bez kont, backendu, analityki i przesyłania parametrów w URL lub do usług zewnętrznych. |

Poza zakresem: ocena samopoczucia, monitorowanie rany, masa ciała, liczba kroków, timer, raporty medyczne, rozbudowane wykresy, proces zgód i zatwierdzania, powiadomienia, synchronizacja i eksport historii. Nie dodawać nowych funkcji bez uzgodnienia. Poradnik nie diagnozuje ani nie potwierdza gotowości do wysiłku.

## Dodatkowe wymagania v2.1
| ID | Wymaganie | Kryterium akceptacji |
|---|---|---|
| R11 | Rejestracja wykonania | Checkbox przy ćwiczeniu bieżącego dnia, odznaczanie możliwe; zapis po odświeżeniu; podgląd innych etapów nie zapisuje wykonania. |
| R12 | Podsumowanie tygodniowe | Po ukończeniu tygodnia rehabilitacji przy pierwszym wejściu pojawia się popup za najnowszy zakończony tydzień z liczbą wykonanych ćwiczeń, liczbą ćwiczeń w poradniku, procentem i liczbą dni z aktywnością. Można zamknąć; nie pojawia się ponownie automatycznie. |
| R13 | Statystyki | Osobny przycisk „Statystyki” otwiera popup z wynikiem bieżącego dnia, bieżącego tygodnia, wybranego tygodnia i całego okresu do dziś. Brak danych wyświetlany jasno. |
| R14 | Neutralność statystyk | Wyniki opisują odnotowaną aktywność, nie stan zdrowia ani gotowość do wysiłku. Brak presji nadrabiania, celów obowiązkowych i automatycznej progresji na podstawie wyniku. |

## Reguły przekrojowe
- Po dniu 42 nie prezentować nowych zadań; zachować podgląd etapów i statystyk oraz końcowe podsumowanie.
- Przy kilku pominiętych tygodniach automatycznie pokazać tylko najnowszy zakończony; pozostałe dostępne ręcznie.
- Nie liczyć przyszłych dni, opcjonalnych wskazówek ani ćwiczeń spoza bieżącego programu w mianowniku. Brak planu oznacza brak wyniku.
- Nie przywracać eksportu/importu; poinformować o ryzyku utraty lokalnej historii.
- Niezależne powiadomienia ChatGPT są poza zakresem projektu.

## Onboarding i ustawienia — kryteria dodatkowe
| ID | Wymaganie | Kryterium akceptacji |
|---|---|---|
| R15 | Start aplikacji | Poprawna zapisana konfiguracja otwiera bezpośrednio poradnik (także dla wariantu nieobsługiwanego, daty przyszłej i zakończonego programu). Brak lub nieprawidłowa konfiguracja otwiera onboarding z informacją o problemie w razie uszkodzenia. Sam brak dedykowanego planu nie oznacza braku konfiguracji. |
| R16 | Korekta | Formularz w popupie wypełniony obecnymi wartościami; walidacja taka jak przy onboardingu. Anulowanie nie zmienia danych. Zapis identycznych wartości po normalizacji zachowuje historię i znaczniki podsumowań. Zmiana któregokolwiek parametru wymaga jasnego potwierdzenia, że dotychczasowa historia i znaczniki zostaną usunięte, a plan przeliczony. Po potwierdzeniu zapis nowego programu i powrót do poradnika. Bez potwierdzenia brak zmian. |
| R17 | Nowa rehabilitacja | Osobna akcja w ustawieniach. Dialog wyraźnie ostrzega o nieodwracalnym usunięciu lokalnych parametrów, historii i znaczników podsumowań. Anulowanie niczego nie usuwa. Potwierdzenie czyści tylko dane Reha42 i otwiera pusty onboarding. Nowy program powstaje po poprawnym zapisie formularza. |

Potwierdzona przez użytkownika podczas Sprintu 0 polityka uproszczonej historii: jeden aktywny program, bez archiwum poprzednich rehabilitacji. Korekta zmieniająca parametry po wyraźnym potwierdzeniu rozpoczyna nową historię, aby nie przypisywać wpisów do niewłaściwej daty lub planu. To decyzja projektowa, nie zgoda medyczna. Nie usuwaj danych przy błędzie zapisu ani bez wyraźnej akcji użytkownika.
