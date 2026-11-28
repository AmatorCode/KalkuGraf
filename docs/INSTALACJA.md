# Kalkulator Graficzny Naukowy: instalacja na Androidzie

Aplikacja to PWA (Progressive Web App): instaluje się z przeglądarki jak zwykła aplikacja, ma własną ikonę, działa offline, nie ma reklam i sama sprawdza, czy są aktualizacje.

## Pliki

| Plik | Do czego służy |
|---|---|
| `index.html` | aplikacja (interfejs i silnik obliczeń) |
| `lib.js` | biblioteka ponad 4000 funkcji |
| `pyworker.js` | Python (Pyodide) z modułami turtle, matplotlib, kandinsky, casioplot |
| `i18n.js`, `lang-*.js` | 77 języków |
| `help.js` | instrukcja obsługi w aplikacji i przykładowe skrypty Pythona |
| `manifest.webmanifest` | nazwa, ikona i tryb pełnoekranowy |
| `sw.js` | praca offline i aktualizacje |
| `version.json` | numer najnowszej wersji, który aplikacja sprawdza |
| `icon-*.png`, `apple-touch-icon.png` | ikony |

## Instalacja (zalecana): darmowy hosting na GitHub Pages

1. Załóż konto na github.com i utwórz nowe repozytorium, np. `kalkulator` (Public).
2. Kliknij **Add file → Upload files** i wgraj wszystkie pliki z tego folderu (wszystkie leżą w jednym folderze, bez podfolderów).
3. Otwórz **Settings → Pages**, w polu *Branch* wybierz `main` i `/ (root)`, potem kliknij **Save**.
4. Po około minucie strona będzie pod adresem `https://TWOJA-NAZWA.github.io/kalkulator/`.
5. Otwórz ten adres w **Chrome na Androidzie**, potem **⋮ → Zainstaluj aplikację** (albo „Dodaj do ekranu głównego”).

Gotowe: ikona „KalkuGraf” pojawi się na ekranie głównym, a aplikacja uruchomi się bez paska przeglądarki i zadziała bez internetu.

Zamiast GitHub możesz użyć **Netlify Drop** (app.netlify.com/drop). Przeciągasz tam folder i od razu dostajesz adres.

## iPhone i iPad

1. Wgraj pliki na GitHub Pages (jak wyżej) i otwórz adres w **Safari**.
2. Dotknij **Udostępnij** (kwadrat ze strzałką) → **Do ekranu początkowego** → **Dodaj**.
3. KalkuGraf pojawi się na ekranie początkowym, działa offline i sam się aktualizuje.

Na iPadzie przycisk **Udostępnij** jest u góry ekranu, obok paska adresu. W iPadOS 26 zostaw włączone „Otwórz jako aplikację internetową”.

Działa na każdej wersji iPadOS (13–26) i na starszych iPadach od iOS 10.3 – starsze Safari automatycznie dostaje wersję zgodną.
Python wymaga iOS/iPadOS 16.4 lub nowszego, praca offline – iOS 11.3 lub nowszego. iPad 2, 3 i mini 1 (iOS 9) nie są obsługiwane.
„Zapisz PDF” otwiera arkusz udostępniania („Zachowaj w Plikach”, iCloud Drive, Mail).

## Chromebook

1. Otwórz adres aplikacji (np. z GitHub Pages) w Chrome na Chromebooku.
2. Menu ⋮ → **Przesyłaj, zapisuj i udostępniaj** → **Zainstaluj stronę jako aplikację** (albo ikona instalacji na pasku adresu).
3. KalkuGraf pojawi się w programie uruchamiającym i na półce, otwiera się we własnym oknie.
4. Rozmiar: przycisk ⤢ (lub F11 / klawisz pełnego ekranu) przełącza pełny ekran; w **Ustawienia → Okno i praca w tle** są przyciski *Okno kompaktowe* (420×860), *Okno średnie* i *Okno szerokie*. Układ sam się dopasowuje: w wąskim oknie jak telefon, w szerokim z panelem ostatnich wyników.
5. Minimalizowanie: mini kalkulator (▣ lub Alt+M) można wysunąć przyciskiem ⧉ do osobnego małego okna zawsze na wierzchu. Programy Pythona liczą dalej w tle; po włączeniu powiadomień dostaniesz informację o zakończeniu.
6. Na Chromebooku ze Sklepem Play można też zainstalować plik KalkuGraf.apk, ale wersja z Chrome lepiej obsługuje okna, klawiaturę i powiadomienia.

## Plik APK (opcjonalnie)

Jeśli chcesz mieć klasyczny plik `.apk`:

1. Wejdź na **pwabuilder.com** i wpisz adres swojej strony z GitHub Pages.
2. Wybierz **Package for stores → Android → Generate** i pobierz paczkę.
3. Zainstaluj plik `.apk` z paczki na telefonie (Android zapyta o zgodę na instalację z nieznanego źródła).

Aplikacja z APK nadal pobiera aktualizacje z Twojej strony, więc nie trzeba budować APK od nowa.

## Wydawanie aktualizacji

1. Wprowadź zmiany w `index.html`.
2. Podnieś numer wersji, np. z `1.1.0` na `1.2.0`, **w trzech miejscach**:
   - `index.html`: `const APP_VERSION='1.2.0';`
   - `sw.js`: `const VERSION = '1.2.0';`
   - `version.json`: `"version": "1.2.0"` (w `notes` możesz opisać zmiany)
3. Wgraj zmienione pliki do repozytorium.

Telefon sprawdza aktualizacje co 12 godzin. Możesz też wcześniej użyć przycisku **Ustawienia → Sprawdź aktualizacje**. Gdy wyjdzie nowa wersja, na górze ekranu pojawi się pasek z przyciskiem **Aktualizuj**.

## Zapis PDF i wysyłanie do chmury

- **Raport → Zapisz PDF** zapisuje plik w folderze Pobrane.
- **Raport → Wyślij PDF do chmury** otwiera menu udostępniania Androida. Wybierz Dysk Google, OneDrive, Dropbox, Gmail lub inną aplikację.
- **Kopia zapasowa** zapisuje całą historię i ustawienia w pliku `.json`, który możesz wysłać do chmury. **Przywróć z pliku** wczytuje ją na innym telefonie.

Wszystkie dane zostają na urządzeniu. Aplikacja nie wysyła nic na żaden serwer.

## Możliwe też bez hostingu

Możesz otworzyć `index.html` bezpośrednio z pamięci telefonu. Kalkulator działa, ale bez instalacji jako aplikacja i bez automatycznych aktualizacji.

## Python

Python (Pyodide 0.29) przy pierwszym uruchomieniu pobiera ok. 10 MB z cdn.jsdelivr.net. Potem działa bez internetu. Python wymaga aplikacji otwartej z adresu www; z lokalnego pliku nie zadziała. Pakiety `numpy`, `sympy` i `scipy` pobierają się przy pierwszym `import`.

## Języki

Polski i angielski są przetłumaczone w całości. W pozostałych 75 językach przetłumaczony jest główny interfejs (88 najważniejszych napisów), a reszta tekstów wyświetla się po angielsku. Tłumaczenia przygotowała AI, więc warto, by przejrzał je native speaker. Poprawki wpisuje się w pliku `lang-<kod>.js`.
