# Badania: wnioski dla strony

Stan na 22.12.2026. Pełne notatki: `~/reports/adrianturbinski/redesign-2026-12-22/research/`. Siła: A dane własne albo dokumentacja, B opisane badanie, C strona konkurenta w streszczeniu narzędzia lub blog. Wnioski z siłą C to kierunek, nie dowód.

| Wniosek | Dowód | Siła | Co zmienia u nas |
|---|---|---|---|
| Na telefonie pierwszy ekran nie ma przycisku, a zgoda zasłania ofertę | własny zrzut 390 na 844 px, produkcja, 22.12 | A | przycisk wyceny i telefon nad oknem zgody |
| Połowa sesji nie dochodzi do 50% strony (50 z 119) | GA4, 90 dni, tylko osoby ze zgodą | A, mała próba | opinie, realizacje i ceny w pierwszych ekranach |
| 57% czasu oglądania przypada na pierwszy ekran, 74% na dwa pierwsze | [NN/g, 120 osób](https://www.nngroup.com/articles/scrolling-and-attention/) | A | to samo |
| Liczba pól waży więcej niż liczba kroków | [Baymard, kasy sklepów](https://baymard.com/research-articles/checkout-flow-average-form-fields) | A, inny typ formularza | krótki formularz bez podziału na kroki |
| Przyklejony pasek nie może zasłaniać pola z fokusem | [WCAG 2.2, 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) | A | pasek kontaktu chowa się przy formularzu |
| Konkurenci z Wrocławia mają miasto w tytule lub nagłówku (6 z 6), oceny lub liczby (5 z 6), czas odpowiedzi (5 z 6) | notatka 01 | C | miasto nad nagłówkiem i w tytule, 5,0 z 4 opinii, „dwa dni robocze” przy formularzu |
| Jawne ceny nas nie wyróżniają: pokazują je 4 z 6 sprawdzonych konkurentów, a progi wejścia bywają niższe | weryfikacja 14 (obaliła wcześniejsze twierdzenie) | B | na pierwszym ekranie obok ceny to, co jest w cenie; progów nie zmieniam |
| Żaden sprawdzony konkurent nie łączy podpisanej opinii z mierzalnym wynikiem | notatki 01 i 02 | C | opinie z nazwą firmy obok realizacji z pomiarem przed i po |
| Firmy pytają, co obejmuje cena, kto ma domenę i dostępy, co z poprawkami i zaliczką | notatka 04 | C | na cenę i własność odpowiadamy; zaliczka i gwarancja to decyzja właściciela |
| Wyniki FAQ w Google już się nie pokazują | notatka 06, wpis Google z maja 2026 | A | pytania zostają dla ludzi, nie liczymy na dodatkowe miejsce w wynikach |
| „Aplikacja webowa na zamówienie” prowadzi do dwóch stron: usługa 88, poradnik 91 | Search Console, 90 dni | A | usługa przejmuje zamówienie, poradnik wyjaśnia pojęcie i linkuje do niej |
| Lokalny wynik zależy od trafności, odległości i rozpoznawalności, w tym liczby opinii | [Google](https://support.google.com/business/answer/7091) | A | prośby o kolejne opinie |
| AI Overviews nie wymagają llms.txt ani specjalnych znaczników | dokumentacja Google, notatka 07 | A | nie robię osobnej wersji dla AI |
| Raport AI Performance w Bing pokazuje cytowania | wpis Microsoft z 10.02.2026, notatka 07 | A | stan wyjściowy i kontrola po 4 do 6 tygodniach |
| Promień wewnętrzny to zewnętrzny minus padding | [WWDC25, sesja 356](https://developer.apple.com/videos/play/wwdc2025/356/) | A | nasze kąty są proste, więc ta sama zasada dotyczy ściegu: równy odstęp z każdej strony, liczony z jednego tokenu |
| Pierwsza przymiarka rozstrzyga konstrukcję, później zmiany się zawężają | notatka 08 | C | etapy współpracy: najpierw układ na prawdziwych treściach, potem wygląd |

## Czego nie udało się ustalić
- Clarity: brak dostępu do czasu zalogowania. Bez mapy ciepła i nagrań.
- Pozycje na główne frazy z Wrocławiem: Search Console ich nie pokazuje w eksporcie zapytań.
- Polskie badanie o wyborze wykonawcy strony: nie znalazłem z podaną próbą.
- Układ wizualny najlepszych stron: notatka 03 powstała z samego tekstu.
