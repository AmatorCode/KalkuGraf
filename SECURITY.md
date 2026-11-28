# Bezpieczeństwo

## Obsługiwane wersje

| Wersja | Wsparcie |
|---|---|
| 1.4.x | ✅ |
| < 1.4 | ❌ (zaktualizuj przyciskiem „Aktualizacje”) |

## Zgłaszanie podatności

Nie zgłaszaj podatności w publicznych Issues. Użyj zakładki **Security → Report a vulnerability**
(prywatne zgłoszenie w GitHubie). Opisz problem, wersję, kroki do odtworzenia i możliwy wpływ.
Odpowiedź postaramy się dać w ciągu 7 dni.

## Model bezpieczeństwa (w skrócie)

- Aplikacja nie ma serwera ani kont; dane są tylko w `localStorage` urządzenia.
- Wyrażenia użytkownika są parsowane własnym parserem, bez `eval()`.
- Kod Pythona działa w Pyodide w osobnym Web Workerze (piaskownica przeglądarki).
- W APK `WebView` ładuje wyłącznie lokalne pliki z `assets`; mostek JS udostępnia tylko zapis pliku i kopiowanie.
- Klucz podpisu APK nie jest częścią repozytorium. Oficjalne pliki APK są publikowane wyłącznie w zakładce *Releases*.
