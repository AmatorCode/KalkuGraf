# KalkuGraf – graficzny kalkulator naukowy

![wersja](https://img.shields.io/badge/wersja-1.5.0-blue)
![platformy](https://img.shields.io/badge/platformy-Android%20%7C%20iPhone%20%7C%20iPad%20%7C%20ChromeOS%20%7C%20WWW-green)
![licencja](https://img.shields.io/badge/licencja-MIT-lightgrey)
![reklamy](https://img.shields.io/badge/reklamy-brak-brightgreen)

Darmowy, otwarty kalkulator naukowy z wykresami 2D/3D, Pythonem, macierzami, statystyką i raportami PDF.
Bez reklam, bez śledzenia, bez kont. Działa offline jako aplikacja PWA (Android, iPhone/iPad, Chromebook, komputer)
oraz jako natywny plik APK na Androida.

> **English summary:** KalkuGraf is a free, ad-free scientific graphing calculator written as a single-page
> Progressive Web App (vanilla JS, no frameworks, no build step). It includes 2D/3D plotting, ~4,400 functions,
> an in-browser Python 3 (Pyodide), PDF reports, 77 UI languages and accessibility modes. An Android APK
> wrapper is built with a pure-Python toolchain (no Android SDK required). Reviews and pull requests are welcome.

<p>
<img src="docs/kalkulator.png" width="200" alt="Kalkulator">
<img src="docs/wykres-3d.png" width="200" alt="Wykres 3D">
<img src="docs/python.png" width="200" alt="Python">
<img src="docs/daltonizm.png" width="200" alt="Tryb dla daltonistów">
</p>

---

## Spis treści

- [Funkcje](#funkcje)
- [Szybki start](#szybki-start)
- [Struktura repozytorium](#struktura-repozytorium)
- [Architektura](#architektura)
- [Budowanie APK](#budowanie-apk)
- [Wydawanie aktualizacji](#wydawanie-aktualizacji)
- [Prywatność i uprawnienia](#prywatność-i-uprawnienia)
- [Testowanie](#testowanie)
- [Znane ograniczenia](#znane-ograniczenia)
- [Jak pomóc](#jak-pomóc)
- [Licencja i biblioteki zewnętrzne](#licencja-i-biblioteki-zewnętrzne)

---

## Funkcje

| Obszar | Co potrafi |
|---|---|
| **Kalkulator** | Działania naukowe, liczby zespolone, ułamki, stopnie/radiany/grady, historia, zmienna `ans`, mnożenie domyślne (`2x`, `3sin(x)`) |
| **Biblioteka funkcji** | **4387 funkcji**: 947 własnych (trygonometria, hiperboliczne, specjalne – gamma, beta, Bessel, Lambert W, zeta, erf…), 243 rozkłady prawdopodobieństwa, 2892 przeliczniki jednostek, aliasy w stylu Pythona (`math.sqrt`, `np.mean`) |
| **Wykresy 2D** | Funkcje `y=f(x)`, parametryczne, biegunowe, krzywe uwikłane (`x^2+y^2=9`), nierówności z cieniowaniem, miejsca zerowe, ekstrema, przecięcia, tabela wartości, śledzenie punktu, zoom/przesuwanie gestami |
| **Wykresy 3D** | Powierzchnie `z=f(x,y)`, krzywe i powierzchnie parametryczne, mapa kolorów, obrót i zoom, punkt, ekstrema, objętość |
| **Matematyka** | Równania i układy równań, wielomiany, macierze (wyznacznik, odwrotność, wartości własne…), statystyka i regresja, pochodne, całki, granice, sumy, systemy liczbowe, stałe fizyczne |
| **Python** | Python 3 (Pyodide) w osobnym wątku: `math`, `cmath`, `random`, `statistics`, `fractions`, `numpy`; moduły kalkulatorów graficznych `turtle`, `matplotlib.pyplot`, `kandinsky`, `casioplot`, `ion`, `ti_plotlib`; praca w tle z powiadomieniem o zakończeniu |
| **Raporty** | Zapis wyników i wykresów do PDF, wysyłanie do chmury przez systemowe „Udostępnij” (Dysk Google, OneDrive, iCloud, e-mail…), kopia zapasowa i przywracanie danych |
| **Wygląd** | 18 skórek + losowe i własne, jasny/ciemny motyw, 7 układów przycisków (standard, pro, prosty, duże przyciski, dla leworęcznych…) |
| **Dostępność** | Tryby dla daltonistów (czerwień–zieleń, niebieski–żółty, bez kolorów) z różnymi stylami linii, powiększenie interfejsu do 150 %, grube linie, skórki wysokiego kontrastu, wyraźny fokus klawiatury, RTL |
| **Języki** | 77 języków interfejsu (wszystkie języki Androida), automatyczny wybór lub ręczny |
| **Okna i Chromebook** | Dopasowanie do telefonu, tabletu i dużego ekranu, pełny ekran, okno kompaktowe/szerokie, skróty klawiszowe, pływający mini kalkulator, osobne okno „zawsze na wierzchu” (Document Picture-in-Picture) |
| **Aktualizacje** | Sprawdzanie nowej wersji (`version.json`) i aktualizacja jednym przyciskiem |
| **Pomoc** | Wbudowana instrukcja obsługi z przykładami (PL/EN) |

## Szybki start

Aplikacja nie wymaga kompilacji ani instalowania zależności.

```bash
git clone https://github.com/StaryG/KalkuGraf.git
cd KalkuGraf
python3 -m http.server 8000
# otwórz http://localhost:8000 w przeglądarce
```

> Otwarcie `index.html` bezpośrednio z dysku (`file://`) też działa, ale wtedy nie działa service worker
> (tryb offline i instalacja jako aplikacja).

**Publikacja na GitHub Pages:** Settings → Pages → *Deploy from a branch* → `main` / `(root)`.
Po chwili aplikacja będzie dostępna pod `https://StaryG.github.io/KalkuGraf/` i można ją zainstalować:

- **Android:** Chrome → menu ⋮ → *Zainstaluj aplikację* (albo plik APK z zakładki *Releases*),
- **iPhone/iPad:** Safari → *Udostępnij* → *Do ekranu początkowego* (wszystkie wersje iPadOS i starsze iPady od iOS 10.3 – patrz niżej),
- **Chromebook / komputer:** Chrome → ikona instalacji w pasku adresu.

Szczegóły: [docs/INSTALACJA.md](docs/INSTALACJA.md).

### Obsługiwane wersje iPada

| System | Przykładowe iPady | Wersja aplikacji | Co działa |
|---|---|---|---|
| iPadOS 16.4 – 26 | iPad 5. gen. i nowsze, Air 3+, mini 5+, wszystkie Pro | główna | wszystko, także Python, powiadomienia, plakietka |
| iPadOS 13 – 16.3 | iPad Air 2, mini 4 | główna lub zgodna* | wszystko oprócz Pythona i powiadomień |
| iOS 12 | iPad Air (1), mini 2, mini 3 | zgodna | kalkulator, wykresy 2D/3D, PDF, offline; bez Pythona |
| iOS 10.3 – 11 | iPad 4. gen. | zgodna | jak wyżej; offline od iOS 11.3 |
| iOS 9 i starsze | iPad 2, 3, mini 1 | – | nieobsługiwane (brak CSS Grid) |

\* `index.html` sprawdza na starcie, czy przeglądarka rozumie nowoczesną składnię JS; jeśli nie – przechodzi na
`index-legacy.html` (ten sam kod przetłumaczony do ES5). Brakujące funkcje przeglądarki uzupełnia `polyfills.js`
(m.in. Pointer Events z dotyku, `ResizeObserver`, `structuredClone`, tryb bez `BigInt`). Poniżej iOS/iPadOS 14
zakładka *Systemy liczbowe* działa na słowach 8 i 16 bit.

## Struktura repozytorium

```
KalkuGraf/
├── index.html              # cała aplikacja: interfejs, style, silnik obliczeń, wykresy, PDF (vanilla JS)
├── lib.js                  # rejestr 4387 funkcji (window.LIB) i jednostek (window.UNITS) – plik generowany
├── i18n.js                 # lista 77 języków, słownik angielski, mechanizm tłumaczeń
├── lang-xx.js              # paczki tłumaczeń (75 plików, ładowane na żądanie)
├── help.js                 # treść zakładki Pomoc (PL i EN) + przykłady Pythona
├── pyworker.js             # Web Worker z Pyodide (Python 3) + moduły kalkulatorów graficznych
├── pyworker-src.js         # ten sam worker jako tekst – używany, gdy aplikacja działa z file:// (APK)
├── sw.js                   # service worker: cache offline, cache Pyodide, powiadomienia
├── manifest.webmanifest    # manifest PWA (ikony, skróty, tryb okna)
├── version.json            # aktualna wersja + opis zmian (sprawdzane przez przycisk „Aktualizacje”)
├── icon-*.png, apple-touch-icon.png
├── polyfills.js            # uzupełnienia API dla starszego Safari (ES5, ładowane zawsze, nic nie zmienia na nowych systemach)
├── index-legacy.html       # GENEROWANY: wersja zgodna dla starszych iPadów (kod w ES5)
├── *.legacy.js, compat.css # GENEROWANE: lib/i18n/help w ES5 + zastępstwa CSS (flex gap)
├── package.json            # skrypty dla twórców (npm run build) – nie jest potrzebny do działania
├── docs/
│   ├── INSTALACJA.md       # instrukcja instalacji i publikacji (Android, iPhone, iPad, Chromebook)
│   └── *.png               # zrzuty ekranu
└── tools/                  # narzędzia dla twórców – NIE są potrzebne do działania aplikacji
    ├── lib-a.js, lib-b.js  # źródła biblioteki funkcji → łączone w lib.js
    ├── build_legacy.mjs    # tworzy wersję zgodną (TypeScript → ES5, kontrola parserem acorn)
    ├── build_apk.py        # buduje APK bez Android SDK (DEX, binarny manifest, resources.arsc, podpis)
    ├── dexasm.py           # minimalny asembler plików DEX (kod Javy opakowujący WebView)
    ├── check.py            # niezależny dekoder APK do weryfikacji wyniku
    ├── pyshim.py           # moduły turtle / matplotlib.pyplot / kandinsky / casioplot / ion / ti_plotlib
    ├── pyworker.tpl.js     # szablon workera Pythona
    └── packs1-4.py         # dane tłumaczeń używane do wygenerowania lang-xx.js
```

## Architektura

- **Bez frameworków.** Całość to statyczne pliki – można je przejrzeć bezpośrednio. Jedyny krok budowania
  (`npm run build`) odtwarza `lib.js` i wersję zgodną dla starszych iPadów; wygenerowane pliki są w repozytorium.
- **Silnik obliczeń** (`index.html`): własny tokenizer i parser (mnożenie domyślne, nazwy z kropką, listy i krotki
  z rozgłaszaniem), osobne biblioteki dla liczb rzeczywistych i zespolonych. Brak `eval()` dla wyrażeń użytkownika.
- **Wykresy:** canvas 2D; krzywe uwikłane i nierówności metodą *marching squares*; 3D – algorytm malarza
  z oświetleniem i mapą kolorów viridis.
- **Python:** [Pyodide](https://pyodide.org) 0.29.3 ładowany przy pierwszym użyciu z CDN jsDelivr i zapisywany w cache;
  działa w Web Workerze, więc nie blokuje interfejsu i liczy dalej po zminimalizowaniu aplikacji.
- **PDF:** strony renderowane na canvas i składane w plik PDF ręcznie (bez bibliotek); wysyłanie przez Web Share API.
- **Tłumaczenia:** kluczami są polskie teksty; `MutationObserver` tłumaczy interfejs w locie; obsługa języków RTL.
- **Skórki:** generator palety w HSL zapisujący zmienne CSS; układy przycisków opisane danymi.
- **APK:** minimalna aktywność z `WebView` ładującym `file:///android_asset/index.html` oraz mostek
  `AndroidBridge` (zapis plików do Pobranych przez MediaStore, kopiowanie). minSdk 29 (Android 10), targetSdk 29.

## Budowanie APK

Wymagania: Python 3.8+, JDK (`keytool`, `jarsigner`). Android SDK **nie** jest potrzebny.

```bash
# podpis kluczem testowym (tworzony automatycznie w tools/debug.jks)
python3 tools/build_apk.py build/KalkuGraf.apk 1.5.0 5

# podpis własnym kluczem wydania (klucza NIE trzymaj w repozytorium)
export KALKUGRAF_KEYSTORE=~/klucze/kalkugraf-release.jks
export KALKUGRAF_KEY_PASS='twoje-hasło'
python3 tools/build_apk.py build/KalkuGraf.apk 1.5.0 5

# weryfikacja
python3 tools/check.py build/KalkuGraf.apk
jarsigner -verify build/KalkuGraf.apk
```

Argumenty: `ścieżka_wyjściowa versionName versionCode`. `versionCode` musi rosnąć przy każdym wydaniu.
Aplikacja z APK aktualizuje się tylko wtedy, gdy nowa wersja jest podpisana **tym samym kluczem**.

## Wydawanie aktualizacji

1. Zmień numer wersji w trzech miejscach: `APP_VERSION` w `index.html`, `VERSION` w `sw.js`, `version` w `version.json`
   (w `version.json` wpisz też krótki opis zmian).
2. Jeśli zmieniłeś `index.html`, `tools/lib-*.js`, `i18n.js` lub `help.js`, uruchom `npm install` (raz) i `npm run build`
   – odświeży `lib.js` oraz pliki wersji zgodnej (`index-legacy.html`, `*.legacy.js`, `compat.css`).
3. Dopisz zmiany do [CHANGELOG.md](CHANGELOG.md).
4. Wypchnij zmiany na `main` – GitHub Pages opublikuje nową wersję, a użytkownicy dostaną ją przyciskiem *Aktualizacje*.
5. Zbuduj APK z nowym `versionCode` i dodaj go do *Releases* z tagiem `v1.x.y`.

## Prywatność i uprawnienia

- Brak reklam, analityki, kont i serwerów – wszystkie dane zostają w pamięci urządzenia (`localStorage`).
- Połączenia sieciowe: tylko pobranie `version.json` (sprawdzanie aktualizacji, z tego samego adresu co aplikacja)
  i jednorazowe pobranie Pyodide z `cdn.jsdelivr.net` przy pierwszym uruchomieniu Pythona.
- Pliki trafiają do chmury tylko wtedy, gdy użytkownik sam wybierze „Udostępnij”.
- Uprawnienia APK: `INTERNET` (Pyodide, aktualizacje) i `VIBRATE` (wibracja klawiszy).
- Powiadomienia (tylko PWA) są wyłączone domyślnie i wymagają zgody użytkownika.

## Testowanie

Projekt był testowany ręcznie i skryptami Playwright (Chrome) w widokach telefonu, tabletu, Chromebooka
(1366×768) i małego okna, w trybie jasnym i ciemnym oraz w kilku językach (w tym RTL).

Sprawdzone: wyniki silnika obliczeń, poprawność plików PDF, tryb offline (service worker), wykresy 2D/3D,
skórki, układy przycisków, tryby dostępności, mini kalkulator, poprawność struktury APK (`check.py`, `jarsigner -verify`).

**Jeszcze nie sprawdzone na prawdziwych urządzeniach** – szczególnie mile widziane zgłoszenia z testów:
instalacja APK na różnych wersjach Androida, Python (Pyodide) na telefonach, Safari na iPhonie i iPadach (szczególnie starszych: iOS 10.3–15 – wersja zgodna była sprawdzana tylko w Chrome z symulacją starego API i parserem ES5),
powiadomienia o zakończeniu programu Pythona, okno „zawsze na wierzchu” na Chromebooku.

## Znane ograniczenia

- `targetSdk 29` – wystarcza do instalacji z pliku, ale Google Play wymaga nowszego; publikacja w sklepie
  wymagałaby przebudowy opakowania APK.
- Python potrzebuje internetu przy pierwszym uruchomieniu (~10 MB), później działa offline.
- Na iOS nie działają: wibracja, powiadomienia o pracy w tle i osobne okno mini kalkulatora (ograniczenia Safari).
- Zmiana rozmiaru okna przyciskami działa tylko w zainstalowanej aplikacji PWA, nie w zwykłej karcie przeglądarki.
- `index.html` jest dużym, jednym plikiem (~215 KB) – podział na moduły jest otwartym zadaniem.
- Nowe napisy interfejsu są przetłumaczone na polski i angielski; w pozostałych językach mogą wyświetlać się po angielsku.

## Jak pomóc

Zgłoszenia błędów, propozycje i pull requesty są mile widziane – zobacz [CONTRIBUTING.md](CONTRIBUTING.md).
Problemy z bezpieczeństwem zgłaszaj zgodnie z [SECURITY.md](SECURITY.md).

Szczególnie przydatne:
- testy na prawdziwych urządzeniach (model, wersja systemu, zrzut ekranu),
- sprawdzenie poprawności wyników funkcji specjalnych i rozkładów,
- poprawki tłumaczeń (pliki `lang-xx.js`),
- testy automatyczne i podział `index.html` na moduły.

## Licencja i biblioteki zewnętrzne

Kod projektu: licencja **MIT** – zobacz [LICENSE](LICENSE).

| Komponent | Licencja | Sposób użycia |
|---|---|---|
| [Pyodide](https://github.com/pyodide/pyodide) 0.29.3 | MPL-2.0 | ładowany z CDN w czasie działania, nie jest dołączony do repozytorium |
| CPython i pakiety Pyodide (NumPy itd.) | PSF / BSD | j.w. |
| Paleta Okabe–Ito (tryb dla daltonistów) | wolna do użytku | tylko wartości kolorów |

Pozostała część (parser, biblioteka funkcji, wykresy, generator PDF, narzędzia APK) to kod własny projektu.
