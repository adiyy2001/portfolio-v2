# Przebudowa strony: stan

Start: 22.12.2026. Gałąź `redesign/tailor-conversion`, kopia robocza `pf-redesign`. Dane i zrzuty: `~/reports/adrianturbinski/redesign-2026-12-22/`. Po przerwie zacznij od tego pliku.

| Fala | Stan | Data na żywo | Cofnięcie |
|---|---|---|---|
| 0 Pomiar i punkt odniesienia | serwer formularza na żywo, reszta w wydaniu strony | 22.12.2026, 17:11 (serwer formularza) | kopia poprzedniej wersji: `baseline/worker-quote-przed.txt` w folderze danych |
| 1 Techniczne SEO | w wydaniu | | wycofanie jednego scalenia na `main` i ponowne wdrożenie |
| 2 Pierwszy ekran, formularz, kontakt | w wydaniu | | jak wyżej |
| 3 Strona główna i menu | w wydaniu | | jak wyżej |
| 4 Strony usług i realizacje | w wydaniu | | jak wyżej |
| 5 Poradnik, blog, skaner, EN | w wydaniu: tytuły, nazwy, linki; bez zmian układu | | jak wyżej |
| 6 Detale | `DETALE.md`, 64 pozycje | | jak wyżej |

Fale 1 do 6 idą jednym wydaniem, bo dotyczą tych samych plików (pierwszy ekran jest wspólny dla głównej, usług i kontaktu). Jedno wydanie to jedno cofnięcie.

## Punkt odniesienia, 23.09 do 21.12.2026
GA4 i Clarity widzą tylko osoby ze zgodą. To wskazówki, nie dowody.

| Miara | Wynik | Źródło |
|---|---|---|
| Sesje | 119 (telefon 69, komputer 49, tablet 1) | GA4 |
| Rozpoczęty formularz | 11 sesji | GA4 |
| Wysłany formularz | 2 sesje | GA4 |
| Kliknięcie przycisku | 7 sesji | GA4 |
| Przewinięcie do 50% i 75% | 50 i 40 sesji | GA4 |
| Kliknięcia w Google | 12 na 1290 wyświetleń, 22.11 do 21.12 | Search Console |
| Google Ads | 470 zł, 45 kliknięć, 0 konwersji | Google Ads |
| Wizyty z reklam ze zgodą | 9, żadna nie kliknęła telefonu ani nie zaczęła formularza | własny licznik |
| Skaner | 0 zgłoszeń od 17.11 | baza skanera |

## Ustalenia o pomiarze
- Sekcja liczyła się dopiero, gdy widać było 35% jej wysokości, więc sekcje dłuższe niż około 3 ekrany nie liczyły się nigdy. Liczby `section_view` sprzed wydania fali 0 są zaniżone i nie wolno ich porównywać z późniejszymi.
- Zgłoszenia wysłane z pominięciem skryptów strony (bez pomiaru czasu i adresu) zapisywały się jak prawdziwe. Od fali 0 są oznaczone jako podejrzane, ale powiadomienie nadal przychodzi.
- Clarity: sesja wygasła, czeka na logowanie Adriana. Mapa kliknięć, przewijania i nagrania nieobejrzane.

## Opinie
Profil Google, 22.12.2026: 4 opinie, 5,0. Na stronie wolno pokazać dwie z nazwą firmy, zatwierdzone 17.11. Pozostałych nazwisk nie podajemy, jedna może należeć do klienta zanonimizowanej realizacji.

## Wybór układu
Symulacja na zrzutach, 4 role, wersje bez etykiet: metki cen 4,5 na 5 za zrozumiałość, karta zlecenia 3,75, przymiarka 3,25, wersja dotychczasowa 2,5. Wydany układ łączy metki z kartą zlecenia. Na stronie usługi wygrała tabela miar z kartą: przycisk na 541 px zamiast 935 px przy 1440 px szerokości.

## Decyzje właściciela, 22.12.2026 po południu

- Skaner wraca do menu w polskiej wersji i dostaje własny pas na stronie głównej, pod cennikiem.
- Realizacja Psi Pawer pokazana w całości: nazwa, logo, zdjęcia i telefon jak na stronie klientki. Cofa to maskowanie z 17 i 18.12.2026. Właściciel potwierdził 22.12.2026, że klientka zgodziła się ustnie. Adres podstrony bez zmian.

## Wydanie, 22.12.2026

- Całość weszła na produkcję jednym wydaniem. Na żywo: 76 z 76 adresów z mapy strony odpowiada, telefon, mail, zgoda i skrypty pomiarowe są w kodzie, jedno oznaczone zgłoszenie testowe z telefonu przyjęte.
- Cofnięcie: `git revert --no-edit 2594fad..1f28c3c` i push na main, około 5 minut. Usługa formularza ma osobną kopię w `~/reports/adrianturbinski/redesign-2026-12-22/baseline/worker-quote-przed.txt`.
- Do zrobienia: pomiar PageSpeed na żywo po odnowieniu limitu, odczyt Clarity, ponowny pomiar odpowiedzi systemów AI po 4 do 6 tygodniach.
- Szybkość starej i nowej wersji w równych warunkach (serwer domowy, telefon z wolnym łączem, mediana z 5): strona główna 604 i 628 ms, strony internetowe 560 i 572 ms do największego elementu, przesunięcia układu do 0,001. Różnica w granicach szumu.
