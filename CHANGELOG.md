# Historia zmian

Format oparty na [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), numeracja [SemVer](https://semver.org/lang/pl/).

## [Unreleased]

## [1.5.5] – 2026-12-06
### Dodane
- Anonimowe liczniki otwarć i instalacji (GoatCounter): wysyłane jest tylko zdarzenie `/otwarcie` przy uruchomieniu
  i `/instalacja` raz na urządzenie – bez ciasteczek i danych osobowych. Do wyłączenia w *Ustawienia → Anonimowe
  liczniki* lub opcją „Do Not Track”. Łączne liczby jako odznaki w README.

## [1.5.4] – 2026-12-05
### Bezpieczeństwo
- Rotacja klucza podpisu APK (APK Signature Scheme v3 z *proof-of-rotation*): nowy klucz jest poświadczony starym,
  więc APK 1.5.1 i starsze przyjmują nową wersję jako zwykłą aktualizację – bez odinstalowywania, dane zostają.
  Rodowód kluczy (tylko publiczne certyfikaty) jest w `tools/signing-lineage.bin`, podpis v3 dodaje
  `tools/apksig_v3.py`, a GitHub Actions sprawdza go przed każdym wydaniem.
### Zmienione
- Wsparcie projektu przeniesione na samą górę zakładki *Pomoc*: duża ramka z danymi do wpłaty, przyciskiem PayPal
  i logo AmatorCode.

## [1.5.3] – 2026-12-05
### Bezpieczeństwo
- Nowy klucz podpisu APK (RSA 4096, silne hasło). Stary klucz był dołączony do paczek ZIP rozsyłanych poza
  repozytorium, dlatego został wycofany. Odcisk SHA-256 nowego certyfikatu:
  `D5:56:47:CB:57:8F:DF:43:59:DB:ED:6D:82:73:2B:F8:9C:A0:23:1E:72:61:4F:D6:62:A2:E5:1B:CB:2B:C0:A3`.
  Wersja APK 1.5.3 nie została wydana – zastąpiła ją 1.5.4 z rotacją klucza.
### Dodane
- Wersja APK sama sprawdza aktualizacje (plik `version.json` na stronie projektu) i otwiera pobieranie nowego APK
  z GitHub Releases.

## [1.5.2] – 2026-11-29
### Dodane
- Dobrowolne wsparcie projektu przez PayPal: *Ustawienia → Wesprzyj projekt*, rozdział w Pomocy (PL/EN),
  sekcja w README i przycisk *Sponsor* na GitHubie. Aplikacja pozostaje darmowa, bez reklam, na licencji MIT;
  wpłata nie odblokowuje żadnych funkcji.

## [1.5.1] – 2026-11-29
### Dodane
- Automatyczne budowanie APK w GitHub Actions: każda zmiana jest sprawdzana, a wydania z gotowym `KalkuGraf.apk`
  i paczką WWW pojawiają się w Releases.
- Nowe zrzuty ekranu i instrukcja instalacji w README, szablony zgłoszeń błędów i propozycji.
### Poprawione
- Długi wynik nie wychodzi już poza wyświetlacz – czcionka zmniejsza się automatycznie.

## [1.5.0] – 2026-11-28
### Dodane
- Obsługa wszystkich wersji iPadOS (13–26) oraz starszych iPadów z iOS 10.3–12: automatyczne przejście na
  wersję zgodną (`index-legacy.html`, kod w ES5) i `polyfills.js` (Pointer Events z dotyku, ResizeObserver,
  structuredClone, schowek, matchMedia, tryb bez BigInt).
- Zastępcze style dla starszego Safari: `clamp()`, `min()`, `dvh`, `color-mix()`, `inset`, flex `gap`, prefiksy `-webkit-`.
- Pomoc: rozdział „iPad – wszystkie wersje systemu” (PL/EN), instrukcja instalacji na iPadzie.
- Narzędzie `tools/build_legacy.mjs` i `package.json` ze skryptami `npm run build`.
### Zmienione
- Biblioteka funkcji bez literałów BigInt; `isprime`, `powmod`, `primroot` liczą dokładnie także bez BigInt,
  `nextafter`/`ulp` nie wymagają już BigInt64Array.
- Przyciski rozmiaru okna ukryte na iPadzie (Safari ich nie obsługuje).

## [1.4.0] – 2026-11-27
### Dodane
- Wykresy 3D: powierzchnie `z=f(x,y)`, krzywe i powierzchnie parametryczne, obrót, zoom, punkt, ekstrema, objętość.
- Wykresy 2D: krzywe uwikłane i nierówności z cieniowaniem.
- 18 skórek, skórki losowe i własne; 7 układów przycisków.
- Wersja na Chromebooka: pełny ekran, okno kompaktowe/średnie/szerokie, skróty klawiszowe, układ dla dużych ekranów.
- Dostępność: tryby dla daltonistów (czerwień–zieleń, niebieski–żółty, bez kolorów) z różnymi stylami linii,
  powiększenie interfejsu, grube linie, skórka „Kontrast jasny”, wyraźny fokus.
- Pływający mini kalkulator (Alt+M), zwijanie do bąbelka, osobne okno zawsze na wierzchu.
- Praca w tle: powiadomienie i plakietka po zakończeniu programu Pythona.
### Poprawione
- Przełączenie na 3D nie ukrywało wykresu 2D na niektórych ekranach.
- Nakładające się opisy osi w 3D.

## [1.2.1] – 2026-11-27
### Dodane
- Obsługa iPhone'a i iPada (Safari): instalacja na ekranie początkowym, PDF przez arkusz udostępniania.

## [1.2.0] – 2026-11-26
### Dodane
- Plik APK instalowany dotknięciem po rozpakowaniu paczki.

## [1.1.0] – 2026-11-26
### Dodane
- 77 języków interfejsu z wyborem języka, ponad 3000 funkcji, Python (Pyodide) z modułami kalkulatorów graficznych,
  wbudowana instrukcja obsługi.

## [1.0.0] – 2026-11-26
### Dodane
- Pierwsze wydanie: kalkulator naukowy, wykresy 2D, równania, macierze, statystyka, analiza, liczby zespolone,
  systemy liczbowe, jednostki, stałe, raport PDF, wysyłanie do chmury, aktualizacje, tryb offline.
