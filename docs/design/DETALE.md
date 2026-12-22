# Detale

Stan na 22.12.2026. Pomiary z własnych zrzutów i kodu. Wpływ: 3 duży, 1 mały. „Zrobione” znaczy: w wersji do wydania, data na żywo jest w `STATUS.md`.

| # | Element | Jest | Ma być | Z czego wynika | Co czuje klient | Wpływ | Status |
|---|---|---|---|---|---|---|---|
| 1 | Nagłówek strony głównej | litery odsłaniane z obcięciem do 1 s | cały napis widać od pierwszej klatki | obserwacja właściciela, raport 11 | widzę ofertę od razu | 3 | zrobione |
| 2 | Akapit i przyciski pierwszego ekranu | niewidoczne jeszcze po 500 ms | widoczne od pierwszej klatki, bez animacji wejścia | raport 11 | nic na mnie nie czeka | 3 | zrobione |
| 3 | Przycisk wyceny, telefon 390 px | 697 do 747 px, pod oknem zgody od 640 px | 452 do 501 px, nad oknem zgody | zrzuty przed i po | wiem, co kliknąć | 3 | zrobione |
| 4 | Numer telefonu, strona główna, telefon | brak na pierwszym ekranie | przycisk z pełnym numerem, 511 do 560 px | symulacja 15 | mogę zadzwonić bez szukania | 3 | zrobione |
| 5 | Przycisk wyceny, strony internetowe, 1440 px | 935 do 985 px, poza ekranem | 541 do 591 px | zrzuty przed i po | nie muszę przewijać | 3 | zrobione |
| 6 | Formularz na pierwszym ekranie, 1440 px | dopiero na końcu strony | karta zlecenia obok nagłówka | raport 11 | to zajmie chwilę | 3 | zrobione |
| 7 | Pola pierwszego formularza | usługa, kontakt, opis, budżet, źródło, kod | kontakt i nieobowiązkowy opis | Baymard, raport 05 | dam radę w minutę | 3 | zrobione |
| 8 | Pole kontaktu | sama linia, bez tła | delikatne tło i linia, 52 px wysokości | symulacja 15, osoba 60+ | widzę, gdzie pisać | 3 | zrobione |
| 9 | Pole opisu w karcie | 4 linie, duża pusta kartka | 2 linie, można powiększyć | symulacja 15 | krótka wiadomość wystarczy | 2 | zrobione |
| 10 | Metki cen na pierwszym ekranie | brak | strona od 3 500 zł, sklep od 4 500 zł na jednym drążku | symulacja 15 | znam cenę bez pytania | 3 | zrobione |
| 11 | Metka aplikacji za 18 000 zł | otwiera cennik | trzecia w cenniku, nie na pierwszym ekranie | symulacja 15 | to nie jest dla mnie za drogie | 2 | zrobione |
| 12 | Cyfry w cenach | cyfry nautyczne kroju nagłówkowego | cyfry równej wysokości i szerokości, Schibsted Grotesk | krój nagłówkowy nie ma takich cyfr | łatwo porównać | 2 | zrobione |
| 13 | Cyfry w akapicie pierwszego ekranu | mieszane kroje | jeden krój w całym akapicie, cena grubsza | własny zrzut | czyta się gładko | 1 | zrobione |
| 14 | Spacja przed „zł” | twarda | twarda, bez zmian | kod: funkcja łącząca | cena się nie łamie | 1 | sprawdzone |
| 15 | Jednoliterowe słowa na końcu wiersza | twarda spacja | bez zmian | kod: funkcja łącząca | staranność | 1 | sprawdzone |
| 16 | Podziałka taśmy, komputer | krok 60 px, ostatni odcinek ucięty | 24 równe odcinki, co drugi trafia w linię siatki, ostatnia kreska na krawędzi | pomiar: szerokość 1314 px nie dzieli się przez 60 | dokładność krawca | 1 | zrobione |
| 17 | Podziałka taśmy, telefon | krok 60 px przy 356 px | 8 równych odcinków na 4 kolumnach | pomiar | to samo | 1 | zrobione |
| 18 | Ścieg na przyciskach | 4 px z każdej strony | 4 px | kod | równy szew | 1 | sprawdzone |
| 19 | Ścieg na metkach | 3 px z każdej strony | 3 px | kod | równy szew | 1 | sprawdzone |
| 20 | Ścieg na kartach zlecenia i realizacji | 6 px z każdej strony | 6 px | kod | równy szew | 1 | sprawdzone |
| 21 | Ścieg na kartach cennika | 4 px, inaczej niż inne karty | 6 px | kod | jeden warsztat | 1 | zrobione |
| 22 | Karta zlecenia na telefonie, pierwszy ekran | wychodzi 8 px poza siatkę z obu stron | równo z nagłówkiem i przyciskami | własny zrzut | porządek | 1 | zrobione |
| 23 | Linie cięcia w tle | 12 kolumn na komputerze, 4 na telefonie | bez zmian, elementy stoją na tych liniach | kod | prawdziwy wykrój | 1 | sprawdzone |
| 24 | Kreska pod nagłówkiem usługi | brak ceny przy nagłówku | tabela miar: cena i termin, linie przerywane | plan, układ usługi | znam ramy projektu | 3 | zrobione |
| 25 | Cena w tabeli miar na telefonie | „do 5 podstron” łamane w środku | kwota w osobnej linii | własny zrzut | czytelnie | 1 | zrobione |
| 26 | Odstęp menu i linii nad nagłówkiem, telefon | około 24 px mniej | 112 px od góry | własny zrzut | oddech | 1 | zrobione |
| 27 | Tytuł karty „Behawiorystka psów” | wychodził poza kartę przy 1440 px | rozmiar zależny od szerokości karty | własny zrzut | staranność | 2 | zrobione |
| 28 | Opinie na stronie głównej | brak | dwie z imieniem, nazwą firmy i linkiem do Google | wizytówka, 22.12 | inni mu zaufali | 3 | zrobione |
| 29 | Ocena przy przyciskach | brak | 4 opinie w Google, 5,0, link do sekcji | symulacja 15 | jest się na czym oprzeć | 3 | zrobione |
| 30 | Data przy liczbie opinii | brak | stan na 22.12.2026 | uczciwość liczby | nie naciąga | 1 | zrobione |
| 31 | Kolejność opinii i metki z nazwiskiem, telefon | metka przed opiniami | opinie pierwsze | własny zrzut | dowód przed przedstawieniem się | 2 | zrobione |
| 32 | Nagłówek sekcji realizacji | po etapach i dostępności | zaraz po opiniach | raport 04 | widzę prawdziwą pracę | 3 | zrobione |
| 33 | Galeria marek zmyślonych firm | na stronie głównej, 6 dużych kart | na stronie realizacji, na głównej jeden link | obserwacja właściciela | wiem, co jest prawdziwe | 2 | zrobione |
| 34 | Podpis „firmy zmyślone, projekty moje” | widoczny | widoczny w obu miejscach | zasada uczciwości | nie wprowadza w błąd | 2 | sprawdzone |
| 35 | Kolejność usług w cenniku | aplikacje za 18 000 zł pierwsze | strony, sklepy, aplikacje | reklama i frazy dotyczą stron | to o mnie | 3 | zrobione |
| 36 | Pięć mniejszych usług | równe duże metki | spokojne wiersze z ceną po prawej | obserwacja właściciela | nie gubię się | 2 | zrobione |
| 37 | Skaner w pierwszym ekranie | drugi duży przycisk | link pod oceną | 16 wejść, 0 zgłoszeń od 17.11 | jeden główny krok | 2 | zrobione |
| 38 | Notatka „raport w kilkanaście minut” | dotyka przycisku | usunięta z pierwszego ekranu | obserwacja właściciela | porządek | 1 | zrobione |
| 39 | Przycisk kontaktu w środku strony | powtórzony blok | usunięty, zostaje pasek na telefonie | najpierw usuwaj | mniej szumu | 1 | zrobione |
| 40 | Pasek kontaktu na telefonie | prowadzi na sam dół | prowadzi do krótkiej karty i chowa się przy niej | WCAG 2.4.11 | kontakt pod ręką | 2 | zrobione |
| 41 | Strona kontaktu, telefon | link tekstowy | główny przycisk z numerem, 283 do 333 px | własny zrzut | dzwonię od razu | 3 | zrobione |
| 42 | Strona kontaktu, godziny | ukośna metka obok | wiersz pod przyciskami | miejsce dla formularza | wiem, kiedy dzwonić | 1 | zrobione |
| 43 | Nazwa „Projekty” w stopce | inna niż w menu | Realizacje w obu miejscach | obserwacja właściciela | ta sama rzecz, ta sama nazwa | 1 | zrobione |
| 44 | Nazwa „Blog” w stopce | myli się z Poradnikiem | Blog techniczny (po angielsku) | raport 12 | wiem, co dla mnie | 1 | zrobione |
| 45 | Przełącznik PL i EN | 44 px szerokości, 36 px, pole dotyku 46 px | bez zmian, pola równe | kod | łatwo trafić | 1 | sprawdzone |
| 46 | Pola menu na telefonie | poniżej 44 px | powiększone pole dotyku niewidoczną warstwą | raport 11 | trafiam kciukiem | 2 | do sprawdzenia |
| 47 | Link do polityki w karcie | 18 px, link w zdaniu | bez zmian, wyjątek dla linku w tekście | WCAG 2.5.8 | zgodne z zasadą | 1 | sprawdzone |
| 48 | Reakcja przycisku na wciśnięcie | brak | przygasa do 80% | raport 10 | czuję, że kliknąłem | 1 | zrobione |
| 49 | Najechanie na przycisk | ścieg się ściąga o 2,5% | bez zmian | kod | szew pracuje | 1 | sprawdzone |
| 50 | Ograniczony ruch | 16 osobnych reguł | bez zmian, pierwszy ekran nie ma już animacji wejścia | kod | nic mnie nie rozprasza | 2 | sprawdzone |
| 51 | Fokus klawiatury w cenniku | obrys przeglądarki | 3 px obrys z odstępem 4 px | WCAG 2.4.7 | widzę, gdzie jestem | 2 | zrobione |
| 52 | Treść okna zgody | 6 linii, 23% wysokości telefonu | skrócenie wymaga decyzji, bo to treść prawna | raport 11 | mniej zasłania | 2 | decyzja właściciela |
| 53 | Przyciski w oknie zgody | równe | równe, ten sam styl | kod | uczciwy wybór | 1 | sprawdzone |
| 54 | Tytuły stron w Google | do 105 znaków | do 65 znaków, bez powtórzeń | raport 12 | widzę cały tytuł | 2 | zrobione |
| 55 | Opisy usług w Google | do 259 znaków, cena na końcu | do 160 znaków, cena na początku | raport 12 | cena bez wchodzenia | 2 | zrobione |
| 56 | Cennik w danych dla wyszukiwarek | także na stronach bez cen | tylko tam, gdzie ceny widać | raport 12 | brak | 1 | zrobione |
| 57 | Wersja językowa strony dla rekrutera | wskazuje na stronę wyłączoną z Google | brak wskazania | raport 12 | brak | 1 | zrobione |
| 58 | Przykładowe podpisy e-mail | mogły wejść do Google | wyłączone z Google | raport 12 | brak | 1 | zrobione |
| 59 | Link z poradnika o aplikacjach | ogólny tekst | „aplikacja webowa na zamówienie” | Search Console, 90 dni | wiem, dokąd prowadzi | 1 | zrobione |
| 60 | Komunikat po awarii wysyłki | przy wypełnionej pułapce mówił „dziękuję” | zawsze mówi o błędzie i podaje telefon i e-mail | niezależna recenzja | moja wiadomość nie ginie | 3 | zrobione |
| 61 | Liczenie sekcji po kliknięciu w przycisk | od nowa przy każdym skoku | raz na odsłonę | niezależna recenzja | brak | 2 | zrobione |
| 62 | Stawka w poradniku | 140 zł, w usługach 160 zł | jedna stawka | raport 12 | ceny się zgadzają | 2 | zrobione, 160 zł, decyzja właściciela 22.12.2026 |
| 63 | E-mail bez skryptów | ukryty przez ochronę Cloudflare | jawny adres | raport 12 | widzę adres | 2 | decyzja właściciela |
| 64 | Literówka w opinii stolarza („techczninej”) | jak w oryginale Google | poprawia tylko autor, cytatu nie zmieniam | symulacja 15 | autentyczne | 1 | decyzja właściciela |
