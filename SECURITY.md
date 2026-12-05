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
- Klucz podpisu APK nie jest częścią repozytorium – jest przechowywany wyłącznie jako zaszyfrowany sekret GitHub Actions.
  Oficjalne pliki APK są publikowane wyłącznie w zakładce *Releases*.
- Certyfikat oficjalnych APK od wersji 1.5.4: `CN=KalkuGraf, O=AmatorCode, C=PL`, odcisk SHA-256
  `D5:56:47:CB:57:8F:DF:43:59:DB:ED:6D:82:73:2B:F8:9C:A0:23:1E:72:61:4F:D6:62:A2:E5:1B:CB:2B:C0:A3`. APK z innym certyfikatem nie pochodzi z tego projektu.
- Od wersji 1.5.4 APK ma podpis v3 z rotacją klucza: poprzedni certyfikat (SHA-256 `2A:05:CD:B3:…:41:41:DB`) poświadcza nowy,
  bez prawa do wycofania (*rollback*) – po aktualizacji telefon nie przyjmie już APK podpisanego tylko starym kluczem.
