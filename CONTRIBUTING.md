# Jak współtworzyć KalkuGraf

Dziękujemy za chęć pomocy! Każda forma wkładu się liczy: zgłoszenie błędu, test na urządzeniu, tłumaczenie, kod.

## Zgłaszanie błędów i pomysłów

Otwórz [*Issue*](https://github.com/AmatorCode/KalkuGraf/issues/new/choose) i wybierz szablon:
- **Błąd** – podaj wersję aplikacji (Ustawienia → Wersja), urządzenie i system (np. „Pixel 7, Android 14, APK”
  albo „iPad Air 2, iPadOS 15.8, Safari”), kroki prowadzące do błędu, wynik oczekiwany i otrzymany, zrzut ekranu.
- **Błędny wynik obliczeń** – dokładne wyrażenie, tryb kątów (DEG/RAD/GRAD) i wartość poprawną ze źródłem.
- **Propozycja** – co chcesz osiągnąć i dlaczego, ewentualnie jak robią to inne kalkulatory.

Testy na prawdziwych urządzeniach (szczególnie starsze iPady i różne wersje Androida) są bardzo cenne –
nawet krótkie „działa na …” pomaga.

## Przygotowanie środowiska

Potrzebujesz: Git, Python 3.8+, Node.js 18+. Do budowania APK dodatkowo JDK (`keytool`, `jarsigner`).

```bash
git clone https://github.com/AmatorCode/KalkuGraf.git
cd KalkuGraf
npm install                   # TypeScript i acorn – tylko do budowania wersji zgodnej
python3 -m http.server 8000   # aplikacja pod http://localhost:8000
```

Podczas pracy wyłącz cache service workera: DevTools → *Application* → *Service workers* → *Update on reload*.

## Co gdzie zmieniać

| Chcesz zmienić | Plik | Po zmianie |
|---|---|---|
| interfejs, silnik obliczeń, wykresy | `index.html` | `npm run build` |
| funkcje biblioteki | `tools/lib-a.js`, `tools/lib-b.js` | `npm run build` (odtwarza `lib.js`) |
| tłumaczenia interfejsu (angielski) | `i18n.js` | `npm run build` |
| inne języki | `lang-xx.js` | – |
| treść zakładki Pomoc | `help.js` | `npm run build` |
| obsługa starszych przeglądarek | `polyfills.js` (ES5!) | – |
| Python w aplikacji | `pyworker.js` i `pyworker-src.js` | – |
| budowanie APK | `tools/build_apk.py`, `tools/dexasm.py` | `python3 tools/build_apk.py build/test.apk 0.0.1 1` |

**Nie edytuj ręcznie** plików generowanych: `lib.js`, `index-legacy.html`, `*.legacy.js`, `compat.css`.
Zawsze odtwarzaj je poleceniem `npm run build` i dołączaj do commita – GitHub Actions sprawdza, czy są aktualne.

Zasady:
- Bez frameworków i bibliotek zewnętrznych w aplikacji (wyjątek: Pyodide ładowany z CDN).
- Nowe teksty interfejsu pisz po polsku (są kluczami tłumaczeń) i dodaj angielski odpowiednik w `i18n.js`.
- Nie używaj literałów BigInt (`1n`) ani flag wyrażeń regularnych `s`/`u` w zwykłym kodzie – nie da się ich
  przetłumaczyć dla starszego Safari (`npm run build` zgłosi błąd). Używaj `BigInt(1)` i `new RegExp(…)` w `try`.
- Sprawdź widok telefonu (~390 px), tabletu i szerokiego ekranu, tryb jasny i ciemny oraz brak błędów w konsoli.

## Pull requesty

1. Zrób fork i utwórz gałąź od `main` (`fix/krotki-opis` lub `feat/krotki-opis`).
2. Jedna zmiana na jeden PR, z krótkim opisem „co i dlaczego” oraz zrzutem ekranu przy zmianach wyglądu.
3. Uruchom `npm run build` i dołącz wygenerowane pliki.
4. Przy zmianach widocznych dla użytkownika dopisz wpis w `CHANGELOG.md` (sekcja *Unreleased* na górze).
5. Poczekaj na zielony wynik **Budowanie APK** w zakładce *Checks* – zbudowany APK z Twoją zmianą
   można pobrać z *Artifacts* i przetestować na telefonie.
6. Nie dołączaj kluczy podpisu, plików APK ani archiwów ZIP.

## Wydania (dla opiekunów)

1. Podnieś numer wersji w `version.json`, `package.json`, `index.html` (`APP_VERSION`) i `sw.js` (`VERSION`).
2. Przenieś wpisy z *Unreleased* do sekcji `## [x.y.z] – data` w `CHANGELOG.md`.
3. Wypchnij na `main`, potem tag `vx.y.z` (albo *Actions → Budowanie APK → Run workflow → Opublikuj wydanie*).
   GitHub Actions zbuduje i podpisze APK, a następnie utworzy wydanie w *Releases*.

## Tłumaczenia

Paczki językowe to pliki `lang-xx.js`. Poprawki można zgłaszać jako PR albo w Issue
(podaj tekst oryginalny, język i proponowane tłumaczenie).

## Kodeks postępowania

Bądź życzliwy i rzeczowy. Krytykuj kod, nie ludzi. Opiekunowie mogą usuwać wypowiedzi obraźliwe lub nie na temat.
