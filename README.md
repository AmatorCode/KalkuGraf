# KalkuGraf – graficzny kalkulator naukowy

[![Budowanie APK](https://github.com/AmatorCode/KalkuGraf/actions/workflows/build.yml/badge.svg)](https://github.com/AmatorCode/KalkuGraf/actions/workflows/build.yml)
[![Najnowsze wydanie](https://img.shields.io/github/v/release/AmatorCode/KalkuGraf?label=wydanie)](https://github.com/AmatorCode/KalkuGraf/releases/latest)
[![Pobrania](https://img.shields.io/github/downloads/AmatorCode/KalkuGraf/total?label=pobrania)](https://github.com/AmatorCode/KalkuGraf/releases)
[![Pobrania najnowszej wersji](https://img.shields.io/github/downloads/AmatorCode/KalkuGraf/latest/total?label=pobrania%20najnowszej)](https://github.com/AmatorCode/KalkuGraf/releases/latest)
[![Gwiazdki](https://img.shields.io/github/stars/AmatorCode/KalkuGraf?label=gwiazdki&logo=github)](https://github.com/AmatorCode/KalkuGraf/stargazers)
[![Forki](https://img.shields.io/github/forks/AmatorCode/KalkuGraf?label=forki&logo=github)](https://github.com/AmatorCode/KalkuGraf/forks)
[![Ostatnia zmiana](https://img.shields.io/github/last-commit/AmatorCode/KalkuGraf?label=ostatnia%20zmiana)](https://github.com/AmatorCode/KalkuGraf/commits/main)
[![Otwarte zgłoszenia](https://img.shields.io/github/issues/AmatorCode/KalkuGraf?label=zg%C5%82oszenia)](https://github.com/AmatorCode/KalkuGraf/issues)
[![Otwarcia](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fkalkugraf.goatcounter.com%2Fcounter%2F%2Fotwarcie.json&query=%24.count&label=otwarcia&color=blue&cacheSeconds=3600)](#prywatność-i-uprawnienia)
[![Instalacje](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fkalkugraf.goatcounter.com%2Fcounter%2F%2Finstalacja.json&query=%24.count&label=instalacje&color=brightgreen&cacheSeconds=3600)](#prywatność-i-uprawnienia)
![platformy](https://img.shields.io/badge/platformy-Android%20%7C%20iPhone%20%7C%20iPad%20%7C%20ChromeOS%20%7C%20WWW-green)
![licencja](https://img.shields.io/badge/licencja-MIT-lightgrey)
![reklamy](https://img.shields.io/badge/reklamy-brak-brightgreen)
[![Wesprzyj](https://img.shields.io/badge/wesprzyj-PayPal-00457C?logo=paypal)](https://paypal.me/pwrp543)

Darmowy, otwarty kalkulator naukowy z wykresami 2D/3D, Pythonem, macierzami, statystyką i raportami PDF.
Bez reklam, bez kont, bez śledzenia użytkowników (tylko anonimowe liczniki otwarć i instalacji). Działa offline jako aplikacja PWA (Android, iPhone, iPad, Chromebook, komputer)
oraz jako plik APK na Androida.

> **English summary:** KalkuGraf is a free, ad-free scientific graphing calculator written as a Progressive Web App
> (vanilla JS, no frameworks). It includes 2D/3D plotting, ~4,400 functions, an in-browser Python 3 (Pyodide),
> PDF reports, 77 UI languages and accessibility modes. Ready-to-install APKs are built automatically by GitHub Actions
> and published in [Releases](https://github.com/AmatorCode/KalkuGraf/releases/latest). Reviews and pull requests are welcome.

## Pobierz

| Urządzenie | Jak zainstalować |
|---|---|
| **Android** | [**⬇ Pobierz KalkuGraf.apk**](https://github.com/AmatorCode/KalkuGraf/releases/latest/download/KalkuGraf.apk) – albo otwórz [wersję online](https://amatorcode.github.io/KalkuGraf/) w Chrome i wybierz *Zainstaluj aplikację* |
| **iPhone / iPad** | otwórz [**amatorcode.github.io/KalkuGraf**](https://amatorcode.github.io/KalkuGraf/) w Safari → *Udostępnij* → *Do ekranu początkowego* |
| **Chromebook / komputer** | otwórz [**amatorcode.github.io/KalkuGraf**](https://amatorcode.github.io/KalkuGraf/) w Chrome lub Edge → ikona instalacji w pasku adresu |
| **Własny serwer** | [KalkuGraf-www.zip](https://github.com/AmatorCode/KalkuGraf/releases/latest/download/KalkuGraf-www.zip) – rozpakuj i wgraj na dowolny hosting HTTPS |

Nie trzeba niczego kompilować – każde wydanie jest budowane automatycznie przez GitHub Actions.

## Zrzuty ekranu

<table>
<tr>
<td align="center"><img src="docs/kalkulator.png" width="190" alt="Kalkulator naukowy"><br><sub>Kalkulator</sub></td>
<td align="center"><img src="docs/wykres-2d.png" width="190" alt="Wykresy 2D"><br><sub>Wykresy 2D: funkcje, krzywe uwikłane, nierówności</sub></td>
<td align="center"><img src="docs/wykres-3d.png" width="190" alt="Wykres 3D"><br><sub>Wykresy 3D</sub></td>
<td align="center"><img src="docs/python.png" width="190" alt="Python"><br><sub>Python 3</sub></td>
</tr>
<tr>
<td align="center"><img src="docs/skorka-ocean.png" width="190" alt="Skórka Ocean, układ Pro"><br><sub>Skórka „Ocean”, układ Pro</sub></td>
<td align="center"><img src="docs/skorki.png" width="190" alt="Wybór skórek"><br><sub>18 skórek + losowe</sub></td>
<td align="center"><img src="docs/daltonizm.png" width="190" alt="Tryb dla daltonistów"><br><sub>Tryb dla daltonistów</sub></td>
<td align="center"><img src="docs/mini-kalkulator.png" width="190" alt="Mini kalkulator"><br><sub>Pływający mini kalkulator</sub></td>
</tr>
</table>

<p align="center"><img src="docs/chromebook.png" width="800" alt="Widok na Chromebooku"><br><sub>Duży ekran (Chromebook, tablet, komputer)</sub></p>

## Instalacja krok po kroku

<details open><summary><b>Android – plik APK</b></summary>

1. Na telefonie otwórz [link do pobrania KalkuGraf.apk](https://github.com/AmatorCode/KalkuGraf/releases/latest/download/KalkuGraf.apk).
2. Po pobraniu dotknij powiadomienia lub otwórz plik w aplikacji *Pliki*.
3. Gdy telefon zapyta, zezwól na *instalowanie nieznanych aplikacji* z przeglądarki lub menedżera plików.
4. Dotknij **Zainstaluj**. Wymagany Android 10 lub nowszy.

Aktualizacja: aplikacja sama informuje o nowej wersji (*Ustawienia → Sprawdź aktualizacje*) i otwiera pobieranie
nowego APK; instalujesz go na poprzednim – dane zostają.

> **Nowy klucz podpisu (od wersji 1.5.4).** APK zawiera poświadczenie zmiany klucza (APK Signature Scheme v3,
> *proof-of-rotation*) podpisane poprzednim kluczem, więc nowa wersja instaluje się na starszej jak zwykła
> aktualizacja – bez odinstalowywania i bez utraty danych (Android 10+). Prawdziwy KalkuGraf ma certyfikat
> `CN=KalkuGraf, O=AmatorCode, C=PL` o odcisku SHA-256:
> `D5:56:47:CB:57:8F:DF:43:59:DB:ED:6D:82:73:2B:F8:9C:A0:23:1E:72:61:4F:D6:62:A2:E5:1B:CB:2B:C0:A3`
</details>

<details><summary><b>iPhone i iPad</b></summary>

1. Otwórz [amatorcode.github.io/KalkuGraf](https://amatorcode.github.io/KalkuGraf/) w **Safari**.
2. Dotknij **Udostępnij** (kwadrat ze strzałką – na iPadzie u góry ekranu) → **Do ekranu początkowego** → **Dodaj**.
   W iOS/iPadOS 26 zostaw włączone *Otwórz jako aplikację internetową*.
3. Uruchamiaj KalkuGraf ikoną z ekranu początkowego – działa na pełnym ekranie i bez internetu.

Działa na każdej wersji iPadOS i na starszych iPadach od iOS 10.3 (szczegóły w tabeli niżej).
</details>

<details><summary><b>Chromebook, Windows, macOS, Linux</b></summary>

1. Otwórz [amatorcode.github.io/KalkuGraf](https://amatorcode.github.io/KalkuGraf/) w Chrome lub Edge.
2. Kliknij ikonę instalacji po prawej stronie paska adresu (albo menu ⋮ → *Przesyłaj, zapisuj i udostępniaj* → *Zainstaluj stronę jako aplikację*).
3. KalkuGraf otwiera się we własnym oknie; skróty: <kbd>Alt</kbd>+<kbd>1</kbd>…<kbd>0</kbd> zakładki, <kbd>Alt</kbd>+<kbd>M</kbd> mini kalkulator, <kbd>F1</kbd> pomoc.

Na Chromebooku ze Sklepem Play można też zainstalować plik APK.
</details>

Więcej: [docs/INSTALACJA.md](docs/INSTALACJA.md).

---

## Spis treści

- [Funkcje](#funkcje)
- [Uruchomienie z kodu](#uruchomienie-z-kodu)
- [Struktura repozytorium](#struktura-repozytorium)
- [Architektura](#architektura)
- [Budowanie APK](#budowanie-apk)
- [Automatyczne budowanie (GitHub Actions)](#automatyczne-budowanie-github-actions)
- [Wydawanie aktualizacji](#wydawanie-aktualizacji)
- [Prywatność i uprawnienia](#prywatność-i-uprawnienia)
- [Testowanie](#testowanie)
- [Znane ograniczenia](#znane-ograniczenia)
- [Jak pomóc](#jak-pomóc)
- [Wesprzyj projekt](#wesprzyj-projekt)
- [Licencja i biblioteki zewnętrzne](#licencja-i-biblioteki-zewnętrzne)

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

## Uruchomienie z kodu

Aplikacja to statyczne pliki – nie wymaga kompilacji.

```bash
git clone https://github.com/AmatorCode/KalkuGraf.git
cd KalkuGraf
python3 -m http.server 8000
# otwórz http://localhost:8000 w przeglądarce
```

> Otwarcie `index.html` bezpośrednio z dysku (`file://`) też działa, ale wtedy nie działa service worker
> (tryb offline i instalacja jako aplikacja).

**Własna kopia online:** Settings → Pages → *Deploy from a branch* → `main` / `(root)`.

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
    ├── apksig_v3.py        # podpis APK Signature Scheme v3 z rotacją klucza + weryfikator
    ├── signing-lineage.bin # publiczny rodowód kluczy: stary certyfikat → nowy (bez kluczy prywatnych)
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
python3 tools/build_apk.py build/KalkuGraf.apk 1.5.1 10501

# podpis własnym kluczem wydania (klucza NIE trzymaj w repozytorium)
export KALKUGRAF_KEYSTORE=~/klucze/kalkugraf-release.jks
export KALKUGRAF_KEY_PASS='twoje-hasło'
python3 tools/build_apk.py build/KalkuGraf.apk 1.5.1 10501

# weryfikacja
python3 tools/check.py build/KalkuGraf.apk
jarsigner -verify build/KalkuGraf.apk
```

Argumenty: `ścieżka_wyjściowa versionName versionCode`. `versionCode` musi rosnąć przy każdym wydaniu.
Aplikacja z APK aktualizuje się tylko wtedy, gdy nowa wersja jest podpisana **tym samym kluczem**.

## Automatyczne budowanie (GitHub Actions)

Plik [`.github/workflows/build.yml`](.github/workflows/build.yml) uruchamia się przy każdym pushu i pull requeście:

1. **Sprawdzenie plików** – odtwarza pliki generowane (`npm run build`) i sprawdza, czy są aktualne,
   porównuje numer wersji w `version.json`, `package.json`, `index.html` i `sw.js`, sprawdza składnię JS.
2. **Budowanie APK** – buduje i weryfikuje `KalkuGraf.apk` oraz paczkę `KalkuGraf-www.zip`
   (do pobrania w zakładce *Actions* → wybrany przebieg → *Artifacts*).
3. **Wydanie** – po wypchnięciu tagu `v1.2.3` albo ręcznie (*Actions* → *Budowanie APK* → *Run workflow* →
   zaznacz *Opublikuj wydanie*) tworzy wydanie w *Releases* z opisem zmian z `CHANGELOG.md`.

`versionCode` APK jest liczony z numeru wersji: `1.5.1` → `10501`.

**Podpis APK.** Aby wydania aktualizowały się na telefonach, dodaj w *Settings → Secrets and variables → Actions*:

| Sekret | Zawartość |
|---|---|
| `KALKUGRAF_KEYSTORE_B64` | plik klucza `.jks` zakodowany w base64 (`base64 -w0 klucz.jks`) |
| `KALKUGRAF_KEY_PASS` | hasło do klucza |

Bez sekretów APK jest podpisywany kluczem testowym (instaluje się normalnie, ale nie zaktualizuje wersji podpisanej
kluczem wydania). W pull requestach z forków sekrety nie są dostępne – to zamierzone.

## Wydawanie aktualizacji

1. Zmień numer wersji w `version.json` (z krótkim opisem zmian), `package.json`, `APP_VERSION` w `index.html` i `VERSION` w `sw.js`.
2. Jeśli zmieniłeś `index.html`, `tools/lib-*.js`, `i18n.js` lub `help.js`, uruchom `npm install` (raz) i `npm run build`.
3. Dopisz zmiany do [CHANGELOG.md](CHANGELOG.md) w sekcji `## [x.y.z] – data`.
4. Wypchnij zmiany na `main` – GitHub Pages opublikuje nową wersję, a zainstalowane aplikacje dostaną ją przyciskiem *Aktualizacje*.
5. Opublikuj wydanie: `git tag v1.2.3 && git push origin v1.2.3` albo *Run workflow* z zaznaczonym *Opublikuj wydanie*.
   GitHub Actions zbuduje APK i doda go do *Releases*.

## Prywatność i uprawnienia

- Brak reklam, kont i własnych serwerów – wszystkie dane zostają w pamięci urządzenia (`localStorage`).
- **Anonimowe liczniki** (odznaki *otwarcia* i *instalacje* u góry): przy uruchomieniu aplikacja wysyła do
  [GoatCounter](https://www.goatcounter.com) wyłącznie zdarzenie `/otwarcie`, a raz na urządzenie `/instalacja`.
  Bez ciasteczek, bez danych osobowych, bez treści obliczeń. Wyłączenie: *Ustawienia → Anonimowe liczniki*
  albo „Do Not Track” w przeglądarce. Kod: funkcje `gcHit`/`gcInstall` w `index.html`.
- Pozostałe połączenia sieciowe: tylko pobranie `version.json` (sprawdzanie aktualizacji, z tego samego adresu co aplikacja)
  i jednorazowe pobranie Pyodide z `cdn.jsdelivr.net` przy pierwszym uruchomieniu Pythona.
- Pliki trafiają do chmury tylko wtedy, gdy użytkownik sam wybierze „Udostępnij”.
- Uprawnienia APK: `INTERNET` (Pyodide, aktualizacje) i `VIBRATE` (wibracja klawiszy).
- Powiadomienia (tylko PWA) są wyłączone domyślnie i wymagają zgody użytkownika.

## Testowanie

Każda zmiana przechodzi automatyczne sprawdzenie w GitHub Actions (pliki generowane, wersje, składnia, budowa i weryfikacja APK).
Aplikacja była testowana ręcznie i skryptami Playwright (Chrome) w widokach telefonu, tabletu, Chromebooka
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

## Wesprzyj projekt

KalkuGraf jest i pozostanie **darmowy, bez reklam i na licencji MIT**. Jeśli aplikacja Ci pomaga, możesz dobrowolnie
wesprzeć jej rozwój dowolną kwotą:

[![Wesprzyj przez PayPal](https://img.shields.io/badge/Wesprzyj_przez-PayPal-00457C?style=for-the-badge&logo=paypal)](https://paypal.me/pwrp543)

- Wpłata nie odblokowuje żadnych funkcji – wszystko działa tak samo dla każdego.
- Ten sam przycisk jest w aplikacji: *Ustawienia → Wesprzyj projekt* oraz w zakładce *Pomoc*.
- Wsparcie przeznaczone jest na rozwój aplikacji, testy na urządzeniach i utrzymanie projektu.
- Możesz też pomóc za darmo: zgłaszaj błędy, testuj na swoich urządzeniach, tłumacz, dawaj ⭐ repozytorium.

## Licencja i biblioteki zewnętrzne

Kod projektu: licencja **MIT** – zobacz [LICENSE](LICENSE). Licencja się nie zmienia: każdy może używać,
zmieniać i rozpowszechniać kod (także komercyjnie), zachowując informację o prawach autorskich. Dobrowolne wpłaty
nie wpływają na licencję ani na dostęp do funkcji.

| Komponent | Licencja | Sposób użycia |
|---|---|---|
| [Pyodide](https://github.com/pyodide/pyodide) 0.29.3 | MPL-2.0 | ładowany z CDN w czasie działania, nie jest dołączony do repozytorium |
| CPython i pakiety Pyodide (NumPy itd.) | PSF / BSD | j.w. |
| Paleta Okabe–Ito (tryb dla daltonistów) | wolna do użytku | tylko wartości kolorów |

Pozostała część (parser, biblioteka funkcji, wykresy, generator PDF, narzędzia APK) to kod własny projektu.
