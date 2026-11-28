# Jak współtworzyć KalkuGraf

Dziękujemy za chęć pomocy! Każda forma wkładu się liczy: zgłoszenie błędu, test na urządzeniu, tłumaczenie, kod.

## Zgłaszanie błędów

Otwórz *Issue* i podaj:
- wersję aplikacji (Ustawienia → Wersja),
- urządzenie i system (np. „Pixel 7, Android 14, APK” albo „iPhone 13, iOS 18, Safari PWA”),
- kroki, które prowadzą do błędu, oraz wynik oczekiwany i otrzymany,
- zrzut ekranu lub plik PDF z raportem, jeśli to pomaga.

Przy błędnym wyniku obliczeń podaj dokładne wyrażenie, tryb kątów (DEG/RAD) i wartość poprawną (ze źródłem).

## Praca z kodem

```bash
git clone https://github.com/StaryG/KalkuGraf.git
cd KalkuGraf
python3 -m http.server 8000   # http://localhost:8000
```

- Bez frameworków i bez kroku budowania – zmiany w `index.html`, `help.js`, `i18n.js` widać od razu po odświeżeniu.
- Podczas pracy wyłącz cache service workera (DevTools → Application → *Update on reload*).
- `lib.js` jest generowany: zmieniaj `tools/lib-a.js` / `tools/lib-b.js`, a potem `cat tools/lib-a.js tools/lib-b.js > lib.js`.
- Nowe teksty interfejsu pisz po polsku (są kluczami tłumaczeń) i dodaj angielski odpowiednik w `i18n.js`.
- Sprawdź widok telefonu (~390 px), tabletu i szerokiego ekranu oraz tryb jasny i ciemny.
- Konsola przeglądarki nie może pokazywać błędów.

## Pull requesty

1. Utwórz gałąź od `main` (`fix/opis` lub `feat/opis`).
2. Jedna zmiana na jeden PR, z krótkim opisem „co i dlaczego”.
3. Przy zmianach widocznych dla użytkownika dodaj wpis w `CHANGELOG.md` (sekcja *Unreleased*).
4. Nie dołączaj kluczy podpisu, plików APK ani archiwów ZIP.

## Tłumaczenia

Paczki językowe to pliki `lang-xx.js`. Poprawki tłumaczeń można zgłaszać jako PR albo w Issue
(podaj tekst oryginalny i proponowane tłumaczenie).
