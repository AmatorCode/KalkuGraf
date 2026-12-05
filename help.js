/* KalkuGraf – instrukcja obsługi (PL/EN) i przykładowe skrypty Pythona */
window.HELP={
pl:`<h2>Instrukcja obsługi</h2>
<p>Kalkulator Graficzny łączy kalkulator naukowy, wykresy, Pythona i ponad 4000 funkcji. Działa bez reklam, a dane zostają tylko na Twoim urządzeniu. Dotknij nagłówka sekcji, aby ją rozwinąć.</p>
<details open><summary>Pierwsze kroki</summary>
<ol><li>Wybierz moduł na górnym pasku (przewijaj go w bok).</li><li>Język zmienisz przyciskiem z kodem języka (np. PL) w prawym górnym rogu lub w Ustawieniach.</li><li>Każde obliczenie trafia automatycznie do zakładki <b>Raport</b>, skąd zapiszesz je jako PDF albo wyślesz do chmury.</li><li>Ekran dopasowuje się do telefonu, tabletu i orientacji poziomej: obróć urządzenie, by zobaczyć klawiaturę w dwóch kolumnach.</li></ol></details>
<details><summary>Kalkulator</summary>
<ul><li><b>2nd</b> włącza funkcje opisane na niebiesko nad klawiszem (np. sin⁻¹, eˣ, x³, nCr). <b>hyp</b> zamienia sin/cos/tan na funkcje hiperboliczne. Oba działają na jeden klawisz.</li>
<li><b>DEG/RAD/GRAD</b> na wyświetlaczu: dotknij, by zmienić jednostkę kąta.</li>
<li><b>=</b> liczy wynik. Podgląd wyniku pojawia się już w trakcie pisania.</li>
<li><b>⇄</b> przełącza widok wyniku: dziesiętny, ułamek, zapis naukowy, inżynierski, stopnie-minuty-sekundy. Pod wynikiem widać też postać z √ i π.</li>
<li><b>Ans</b> to ostatni wynik. Gdy zaczniesz od operatora (np. ×), kalkulator sam wstawi Ans.</li>
<li><b>MC MR M+ M−</b> to pamięć (zmienna <code>M</code>).</li>
<li><b>Zmienne</b>: wpisz <code>a = 5</code> i naciśnij =, albo użyj <b>2nd → STO</b>. Potem pisz np. <code>3a²</code>.</li>
<li><b>◀ ▶</b> przesuwają kursor. Możesz też dotknąć wyrażenia, by ustawić kursor. Przytrzymaj <b>⌫</b>, by wyczyścić wszystko.</li>
<li><b>f(x)</b> otwiera bibliotekę funkcji. <b>Hist</b> otwiera raport.</li>
<li><b>Listy</b>: <code>(1, 2, 3)</code> to lista. Działania na listach działają element po elemencie: <code>(1,2,3)·2</code>, <code>sin((0,30,90))</code>, <code>sum((1,2,3))</code>, <code>sorted((3,1,2))</code>.</li>
<li><b>Procenty</b>: <code>200+10%</code> = 220, <code>50%</code> = 0,5.</li>
<li>Mnożenie można pomijać: <code>2π</code>, <code>3(4+1)</code>, <code>2sin(30)</code>.</li></ul></details>
<details><summary>Składnia: ściąga</summary>
<table><tr><th>Wpisz</th><th>Znaczenie</th></tr>
<tr><td><code>x^y</code>, <code>x²</code>, <code>x⁻¹</code></td><td>potęgi</td></tr><tr><td><code>√(x)</code>, <code>root(x, n)</code></td><td>pierwiastki</td></tr>
<tr><td><code>|x|</code>, <code>abs(x)</code></td><td>wartość bezwzględna</td></tr><tr><td><code>n!</code></td><td>silnia</td></tr><tr><td><code>1.5E3</code></td><td>1,5·10³ (klawisz EE)</td></tr>
<tr><td><code>log(x)</code>, <code>log(x, b)</code>, <code>ln(x)</code></td><td>logarytmy</td></tr><tr><td><code>der(x^3, 2)</code></td><td>pochodna w punkcie</td></tr><tr><td><code>int(x^2, 0, 3)</code></td><td>całka oznaczona</td></tr>
<tr><td><code>sum(1/k^2, 1, 100)</code></td><td>suma Σ (zmienna k)</td></tr><tr><td><code>lim(sin(x)/x, 0)</code></td><td>granica</td></tr><tr><td><code>math.sqrt(2)</code>, <code>np.mean(…)</code></td><td>nazwy jak w Pythonie</td></tr>
<tr><td><code>km_to_mi(10)</code></td><td>przeliczanie jednostek</td></tr><tr><td><code>norm_cdf(1.96)</code>, <code>t_ppf(0.975, 10)</code></td><td>rozkłady</td></tr></table>
<p>W kalkulatorze funkcje <code>sin</code>, <code>cos</code>… używają wybranej jednostki kąta. Funkcje <code>math.*</code>, wykresy i analiza zawsze liczą w radianach, tak jak w Pythonie.</p></details>
<details><summary>Wykresy</summary>
<ul><li>Wpisz funkcję z <code>x</code>, np. <code>sin(x)</code> albo <code>y = x^2 - 3</code>. Do 8 funkcji naraz.</li>
<li>Wykres biegunowy: <code>r = 2sin(3t)</code>. Parametryczny: <code>(cos(t), sin(2t))</code>. Zakres t ustawisz w „Okno wykresu”.</li>
<li><b>Krzywe uwikłane</b>: wpisz równanie z x i y, np. <code>x^2 + y^2 = 25</code> (okrąg), <code>x^2/9 + y^2/4 = 1</code> (elipsa), <code>y^2 = x^3 − x</code>. Okrąg wygląda okrągło po wybraniu „Skala 1:1” w oknie wykresu.</li>
<li><b>Nierówności</b>: <code>y > x^2</code>, <code>x^2 + y^2 <= 16</code> – obszar spełniający nierówność zostaje zacieniowany. Przy &lt; i &gt; brzeg jest przerywany, przy ≤ i ≥ ciągły.</li>
<li>Gesty: przeciągnij, by przesunąć; zsuń lub rozsuń dwa palce, by zmienić skalę (także osobno w poziomie i pionie); dwuklik przybliża.</li>
<li><b>Śledź</b>: przeciągaj palcem wzdłuż wybranej funkcji i odczytuj współrzędne. Dotknięcie krzywej wybiera funkcję.</li>
<li>Kolorowa kropka ukrywa funkcję, <b>f′</b> rysuje pochodną przerywaną linią.</li>
<li>Analiza: miejsca zerowe, ekstrema, przecięcia, punkt na osi Y, całka z zaznaczonym polem, tabela wartości.</li>
<li><b>Zrzut do raportu</b> zapisuje obraz wykresu w raporcie PDF.</li></ul></details>
<details><summary>Wykresy 3D</summary>
<ul><li>W zakładce Wykresy przełącz <b>2D / 3D</b> na górze.</li>
<li><b>Powierzchnia</b>: <code>z = sin(x)·cos(y)</code>, <code>z = x^2 − y^2</code> (siodło), <code>z = e^(−(x^2+y^2))</code>.</li>
<li><b>Krzywa w przestrzeni</b> (zmienna t): <code>(cos(t), sin(t), t/5)</code> – spirala.</li>
<li><b>Powierzchnia parametryczna</b> (zmienne u, v): sfera <code>(cos(u)sin(v), sin(u)sin(v), cos(v))</code>, torus <code>((2+cos(v))cos(u), (2+cos(v))sin(u), sin(v))</code> – ustaw v od 0 do 2π.</li>
<li>Przeciągnij palcem lub myszą, by obrócić; szczypnij lub użyj kółka myszy, by przybliżyć. <b>Obracaj</b> włącza automatyczny obrót, <b>Z góry</b> pokazuje rzut z góry. Na klawiaturze: strzałki obracają, + i − przybliżają.</li>
<li><b>Analiza powierzchni</b>: wartość i pochodne cząstkowe w punkcie, gradient, płaszczyzna styczna, rodzaj punktu krytycznego (minimum, maksimum, siodło), minimum i maksimum w zakresie oraz całka podwójna (objętość).</li>
<li>W „Okno wykresu 3D” ustawisz zakresy x, y, z, t, u, v, gęstość siatki, siatkę linii oraz kolory według wysokości lub kolor funkcji.</li></ul></details>
<details><summary>Python</summary>
<p>Prawdziwy Python 3 (Pyodide) działający w telefonie, jak w kalkulatorach NumWorks, TI-84 Plus CE Python i Casio fx-CG50.</p>
<ul><li>Za pierwszym razem potrzebny jest internet (ok. 10 MB). Potem Python działa offline. Wymaga aplikacji zainstalowanej z adresu www, nie z pliku.</li>
<li><b>Uruchom</b> wykonuje skrypt. <b>Zatrzymaj</b> przerywa nieskończoną pętlę.</li>
<li>Konsola poniżej działa jak REPL: wpisz <code>2**100</code> i Enter. Strzałki ↑ ↓ przywołują historię.</li>
<li><code>input()</code> czyta kolejne linie z pola „Dane wejściowe”.</li>
<li>Grafika: <code>turtle</code>, <code>matplotlib.pyplot</code> (plot, scatter, bar, hist, text, grid, axis, show), <code>kandinsky</code> (NumWorks), <code>casioplot</code> (Casio), <code>ti_plotlib</code> (TI).</li>
<li>Biblioteki naukowe: <code>numpy</code>, <code>sympy</code> (algebra symboliczna: całki, pochodne, równania), <code>scipy</code>. Pobierają się automatycznie przy pierwszym <code>import</code>.</li>
<li>Skrypty zapisują się automatycznie. Możesz je eksportować i importować jako pliki .py oraz dodać kod z wynikiem do raportu.</li>
<li>Pasek nad klawiaturą ekranową ma symbole Pythona: wcięcie ⇥, dwukropek, nawiasy, <code>def</code>, <code>for</code>, <code>range(</code>. Enter po dwukropku robi wcięcie automatycznie.</li></ul></details>
<details><summary>Funkcje (biblioteka)</summary>
<ul><li>Ponad 4000 funkcji w kategoriach. Wyszukaj po nazwie lub opisie (np. „bessel”, „loan”, „prime”) i dotknij, aby wstawić.</li>
<li>Nazwy w stylu Pythona: <code>math.*</code>, <code>statistics.*</code>, <code>random.*</code>, <code>np.*</code> (NumPy), <code>sp.*</code> (SciPy special), <code>cmath.*</code> (w zakładce Zespolone).</li>
<li>Rozkłady: <code>nazwa_pdf</code>, <code>_cdf</code>, <code>_sf</code>, <code>_ppf</code>, <code>_mean</code>, <code>_var</code>, <code>_std</code>, <code>_rvs</code>, <code>_interval</code> dla 28 rozkładów, np. <code>binom_cdf(5, 10, 0.5)</code>.</li>
<li>Przeliczniki: <code>jednostka_to_jednostka(x)</code>, np. <code>C_to_F(37)</code>, <code>kWh_to_J(1)</code>.</li>
<li>Stałe fizyczne jak w <code>scipy.constants</code>: <code>sc.c</code>, <code>sc.h</code>, <code>sc.N_A</code>. Masy molowe pierwiastków: <code>M_Fe()</code>.</li>
<li>Teoria liczb, kombinatoryka, funkcje specjalne (Γ, ζ, Bessel, Airy, Lambert W, eliptyczne), geometria, fizyka, chemia, finanse, daty, bity, wektory, statystyka.</li></ul></details>
<details><summary>Równania, macierze, statystyka, analiza</summary>
<ul><li><b>Wielomian</b>: podaj współczynniki od najwyższej potęgi, np. <code>1, -6, 11, -6</code>. Dostaniesz wszystkie pierwiastki, także zespolone.</li>
<li><b>Dowolne</b>: np. <code>cos(x) = x/4</code>. Pierwiastki są szukane numerycznie w podanym przedziale.</li>
<li><b>Układ liniowy</b>: do 6 niewiadomych, z wykrywaniem układów sprzecznych i nieoznaczonych.</li>
<li><b>Macierze</b> do 6×6: dodawanie, mnożenie, wyznacznik, odwrotność, transpozycja, potęga, rząd, ślad, postać schodkowa, wartości własne. „Wynik → A” pozwala liczyć dalej.</li>
<li><b>Statystyka</b>: ponad 20 miar i 6 modeli regresji z R². Zakładka Rozkłady liczy prawdopodobieństwa dla 6 popularnych rozkładów.</li>
<li><b>Analiza</b>: wartość, pierwsza i druga pochodna, styczna i normalna, granice jednostronne, całka, średnia wartość, długość łuku, suma i miejsca zerowe.</li></ul></details>
<details><summary>Zespolone, systemy liczbowe, jednostki, stałe</summary>
<ul><li><b>Zespolone</b>: pisz z <code>i</code>, np. <code>(3+4i)·(1−2i)</code>. Wynik pokazuje postać algebraiczną, trygonometryczną i wykładniczą.</li>
<li><b>Systemy</b>: BIN, OCT, DEC, HEX dla słów 8–64 bitów, ze znakiem lub bez. Operacje AND, OR, XOR, przesunięcia i rotacje. Dotknij bitu, by go przełączyć.</li>
<li><b>Jednostki</b>: 26 kategorii. Wpisz wartość i od razu zobacz ją we wszystkich jednostkach. Dotknij wyniku, by go skopiować lub wstawić do kalkulatora.</li>
<li><b>Stałe</b>: matematyczne i fizyczne (CODATA). Dotknięcie wstawia wartość do kalkulatora.</li></ul></details>
<details><summary>Raport, PDF i chmura</summary>
<ul><li><b>Zapisz PDF</b> tworzy raport ze wszystkich wpisów (wraz z wykresami) i zapisuje go w Pobranych.</li>
<li><b>Wyślij PDF do chmury</b> otwiera menu udostępniania Androida: wybierz Dysk Google, OneDrive, Dropbox, e-mail lub komunikator.</li>
<li><b>Kopia zapasowa</b> zapisuje historię, zmienne, wykresy i ustawienia do pliku .json. Wyślij go do chmury, a na innym urządzeniu użyj <b>Przywróć z pliku</b>.</li>
<li>Pojedynczy wpis usuniesz krzyżykiem, wszystkie przyciskiem <b>Wyczyść</b>.</li></ul></details>
<details><summary>Wygląd: skórki</summary>
<ul><li>W Ustawieniach wybierz jedną z 17 skórek, np. Grafit, Ocean, Las, Retro, Terminal, Noc albo Wysoki kontrast. Podgląd pokazuje tło, wyświetlacz i przyciski.</li>
<li><b>Losowa skórka</b> tworzy nowe, dopasowane do siebie kolory za każdym dotknięciem. Spodobała się? Dotknij <b>Zapisz bieżącą skórkę</b> – trafi na listę jako „Moja 1”, „Moja 2”… (do 12).</li>
<li><b>Własny kolor tła</b> i <b>Własny kolor akcentu</b>: wybierz kolory i dotknij <b>Użyj</b>. Aplikacja dobierze do nich resztę barw.</li>
<li>Motyw (Systemowy, Jasny, Ciemny) zmienia skórkę „Klasyczna”. Pozostałe skórki mają stałe kolory.</li></ul></details>
<details><summary>Układy przycisków</summary>
<ul><li><b>Standardowy</b> – funkcje naukowe nad cyframi, 2nd i hyp.</li>
<li><b>Rozszerzony</b> – 6 kolumn: dodatkowo pochodna d/dx, całka ∫, suma Σ, granica, log₂, |x|, mod, rand, nCr, gcd.</li>
<li><b>Prosty</b> – duże przyciski, podstawowe działania, nawiasy i pierwiastek.</li>
<li><b>Duże klawisze</b> – tylko cyfry i cztery działania.</li>
<li><b>Cyfry u góry</b> – klawiatura cyfrowa nad funkcjami.</li>
<li><b>Telefon (1-2-3 u góry)</b> – cyfry jak na klawiaturze telefonu.</li>
<li><b>Dla leworęcznych</b> – działania i „=” po lewej stronie.</li>
<li>Układ zmienisz w Ustawieniach → Układ przycisków. Podgląd pokazuje rozmieszczenie klawiszy.</li></ul></details>
<details><summary>Chromebook i komputer</summary>
<ul><li>Aplikacja dopasowuje się do okna: w małym oknie wygląda jak na telefonie, w szerokim pokazuje obok kalkulatora listę ostatnich wyników, a w trybie pełnoekranowym wykorzystuje cały ekran (np. 1366×768 lub 1920×1080).</li>
<li>Przycisk <b>⤢</b> w prawym górnym rogu włącza i wyłącza pełny ekran (działa też klawisz pełnego ekranu lub F11).</li>
<li><b>Ustawienia → Okno i praca w tle</b>: przyciski <i>Pełny ekran</i>, <i>Okno kompaktowe</i> (420×860, jak telefon), <i>Okno średnie</i> i <i>Okno szerokie</i> (1366×860). Zmiana rozmiaru działa w zainstalowanej aplikacji; w karcie przeglądarki przeciągnij krawędź okna lub użyj <span class="kbd">Alt</span>+<span class="kbd">[</span> / <span class="kbd">]</span> (przypięcie do połowy ekranu).</li>
<li>Instalacja na Chromebooku: otwórz adres aplikacji w Chrome → menu ⋮ → <b>Przesyłaj, zapisuj i udostępniaj</b> → <b>Zainstaluj stronę jako aplikację</b> (lub ikona instalacji na pasku adresu). Aplikacja pojawi się w programie uruchamiającym i na półce.</li></ul>
<table><tr><th>Skrót</th><th>Działanie</th></tr>
<tr><td><span class="kbd">Enter</span></td><td>oblicz</td></tr><tr><td><span class="kbd">Esc</span></td><td>wyczyść wyrażenie</td></tr>
<tr><td><span class="kbd">Alt</span>+<span class="kbd">1</span>…<span class="kbd">0</span></td><td>zakładki od Kalkulatora do Systemów</td></tr>
<tr><td><span class="kbd">Alt</span>+<span class="kbd">-</span> / <span class="kbd">=</span></td><td>Jednostki / Stałe</td></tr>
<tr><td><span class="kbd">Alt</span>+<span class="kbd">G</span>, <span class="kbd">Alt</span>+<span class="kbd">P</span></td><td>Wykresy, Python</td></tr>
<tr><td><span class="kbd">F1</span>, <span class="kbd">F2</span></td><td>Pomoc, Ustawienia</td></tr><tr><td><span class="kbd">Alt</span>+<span class="kbd">M</span></td><td>mini kalkulator</td></tr>
<tr><td>strzałki, <span class="kbd">+</span> <span class="kbd">−</span></td><td>na wykresie: przesuwanie (2D) lub obrót (3D), przybliżanie</td></tr>
<tr><td><span class="kbd">Tab</span></td><td>w edytorze Pythona: wcięcie 4 spacje</td></tr></table></details>
<details><summary>Dostępność: daltonizm i słaby wzrok</summary>
<ul><li><b>Ustawienia → Dostępność → Kolory dla daltonistów</b>: <i>Czerwień–zieleń</i> (protanopia, deuteranopia – paleta Okabe–Ito, akcenty niebieskie i pomarańczowe), <i>Niebieski–żółty</i> (tritanopia – czerwienie, magenty i turkusy) albo <i>Bez kolorów</i> (odcienie szarości, także na wykresach 3D).</li>
<li>W każdym trybie dla daltonistów funkcje na wykresie 2D różnią się też stylem linii: 1. ciągła, 2. kreskowana, 3. kropkowana, 4. kreska‑kropka… – rozróżnisz je bez patrzenia na kolor.</li>
<li><b>Powiększenie interfejsu</b> 115/130/150% powiększa cały ekran, <b>Grube linie</b> pogrubiają wykresy i ramki klawiszy, a <b>Wyraźny wskaźnik fokusu</b> pokazuje grubą ramkę wokół elementu wybranego klawiszem Tab.</li>
<li>Skórki <b>Wysoki kontrast</b> (czarne tło, żółty akcent) i <b>Kontrast jasny</b> (białe tło, czarny tekst, granatowy akcent) są przeznaczone dla osób słabo widzących. Przycisk <b>Duże przyciski</b> włącza układ z dużymi klawiszami i powiększenie 115%.</li></ul></details>
<details><summary>Mini kalkulator, minimalizowanie i praca w tle</summary>
<ul><li>Przycisk <b>▣</b> na górnym pasku (lub <span class="kbd">Alt</span>+<span class="kbd">M</span>) otwiera pływający <b>mini kalkulator</b> nad dowolną zakładką – np. licz coś na boku, patrząc na wykres. Przeciągnij go za pasek tytułu.</li>
<li><b>–</b> zwija go do okrągłego bąbelka 🧮 (dotknij, by rozwinąć; bąbelek też można przesuwać), <b>×</b> zamyka. Enter liczy wynik, wyniki trafiają do Raportu, <i>ans</i> to ostatni wynik.</li>
<li>Na Chromebooku i komputerze z Chrome przycisk <b>⧉</b> przenosi mini kalkulator do <b>osobnego małego okna zawsze na wierzchu</b> – zostaje widoczny, nawet gdy zminimalizujesz aplikację i pracujesz w innym programie.</li>
<li>Gdy zminimalizujesz aplikację lub przełączysz się na inną, programy Pythona liczą dalej. Włącz <b>Ustawienia → Okno i praca w tle → Powiadom…</b>, a po zakończeniu dostaniesz powiadomienie i plakietkę na ikonie. W tytule okna podczas pracy widać ⏳.</li>
<li>Wszystkie dane (wyrażenia, wykresy, skrypty, historia) zapisują się automatycznie przy minimalizacji i zamknięciu, więc po powrocie kontynuujesz od tego samego miejsca.</li></ul></details>
<details><summary>Wesprzyj projekt ☕</summary>
<p>KalkuGraf jest i pozostanie darmowy, bez reklam i bez kont, na otwartej licencji MIT. Jeśli aplikacja Ci pomaga, możesz dobrowolnie wesprzeć jej rozwój dowolną kwotą: <a href="https://paypal.me/pwrp543" data-donate>paypal.me/pwrp543</a> (także w Ustawieniach → Wesprzyj projekt). Wpłata nie odblokowuje żadnych funkcji – wszystko działa tak samo dla każdego.</p>
<p>Możesz też pomóc za darmo: zgłaszaj błędy, testuj na swoich urządzeniach i poleć KalkuGraf znajomym.</p></details>
<details><summary>Ustawienia, języki i aktualizacje</summary>
<ul><li>Język: automatyczny (jak w telefonie) lub jeden z 77 języków. Języki pisane od prawej do lewej są obsługiwane.</li>
<li>Format wyniku, liczba cyfr, przecinek lub kropka, grupowanie cyfr, motyw jasny lub ciemny, wibracja klawiszy.</li>
<li>Aplikacja sama sprawdza aktualizacje co 12 godzin. Przycisk <b>Sprawdź aktualizacje</b> robi to od razu. Gdy pojawi się pasek „Dostępna nowa wersja”, dotknij <b>Aktualizuj</b>.</li></ul></details>
<details><summary>Instalacja na Androidzie</summary>
<ol><li>Otwórz adres aplikacji w Chrome (np. Twoją stronę na GitHub Pages).</li><li>Menu ⋮ → <b>Zainstaluj aplikację</b> (albo „Dodaj do ekranu głównego”).</li><li>Ikona KalkuGraf pojawi się na ekranie głównym. Aplikacja działa offline.</li></ol>
<p>Gotowy plik <b>KalkuGraf.apk</b> pobierzesz z zakładki <i>Releases</i> repozytorium AmatorCode/KalkuGraf na GitHubie. Wersja APK sama sprawdza aktualizacje i otwiera pobieranie nowego pliku.</p><p><b>Od wersji 1.5.3 APK ma nowy klucz podpisu.</b> Jeśli masz APK 1.5.2 lub starszy, zrób kopię danych (zakładka Raport → Kopia zapasowa), odinstaluj go, zainstaluj nowy plik i przywróć dane (Raport → Przywróć z pliku).</p></details>
<details><summary>Instalacja na iPhonie i iPadzie</summary>
<ol><li>Otwórz adres aplikacji w <b>Safari</b> (np. Twoją stronę na GitHub Pages).</li><li>Dotknij <b>Udostępnij</b> (kwadrat ze strzałką) → <b>Do ekranu początkowego</b> → <b>Dodaj</b>.</li><li>Uruchamiaj KalkuGraf ikoną z ekranu początkowego: działa na pełnym ekranie i offline.</li></ol>
<p><b>Zapisz PDF</b> otwiera arkusz udostępniania: wybierz „Zachowaj w Plikach”, iCloud Drive, Mail albo inną aplikację. Wibracja klawiszy nie działa na iPhonie (iOS na to nie pozwala). Python wymaga iOS 16.4 lub nowszego.</p>
<p>Zalecany jest iOS 16.4 lub nowszy. Rób co jakiś czas <b>kopię zapasową</b> w zakładce Raport, bo dane są zapisane tylko w telefonie.</p></details>
<details><summary>iPad – wszystkie wersje systemu</summary>
<p>KalkuGraf sam rozpoznaje wersję systemu. Na starszych iPadach automatycznie otwiera się <b>wersja zgodna</b> (ten sam kalkulator, kod przetłumaczony dla starszego Safari) – nic nie trzeba wybierać.</p>
<table><tr><th>System</th><th>Przykładowe iPady</th><th>Co działa</th></tr>
<tr><td>iPadOS 16.4 – 26</td><td>iPad 5. gen. i nowsze, Air 3+, mini 5+, wszystkie iPady Pro</td><td>wszystko, także Python, powiadomienia i plakietka</td></tr>
<tr><td>iPadOS 13 – 16.3</td><td>iPad Air 2, mini 4 (do iPadOS 15) oraz nowsze iPady przed aktualizacją</td><td>wszystko oprócz Pythona i powiadomień</td></tr>
<tr><td>iOS 12</td><td>iPad Air (1), mini 2, mini 3</td><td>kalkulator, wykresy 2D/3D, raporty PDF, praca offline; bez Pythona</td></tr>
<tr><td>iOS 10.3 – 11</td><td>iPad 4. gen.</td><td>jak wyżej; praca offline od iOS 11.3</td></tr>
<tr><td>iOS 9 i starsze</td><td>iPad 2, 3, mini 1</td><td>nieobsługiwane (Safari nie ma potrzebnego układu CSS Grid)</td></tr></table>
<p>Poniżej iOS/iPadOS 14 zakładka Systemy liczbowe działa na słowach 8 i 16 bit (brak BigInt w starszym Safari).</p>
<ul><li><b>Instalacja:</b> Safari → <b>Udostępnij</b> (kwadrat ze strzałką, u góry ekranu) → <b>Do ekranu początkowego</b>. W iPadOS 26 zostaw włączone „Otwórz jako aplikację internetową”.</li>
<li><b>Wielozadaniowość:</b> aplikacja dopasowuje się do Split View, Slide Over i okien Stage Managera – w wąskim oknie wygląda jak na telefonie, w szerokim pokazuje dodatkowy panel.</li>
<li><b>Klawiatura:</b> skróty działają z klawiszem <span class="kbd">Option ⌥</span> zamiast Alt (np. ⌥1…⌥0 zakładki, ⌥M mini kalkulator). Gładzik i Apple Pencil obsługują wykresy jak palec.</li>
<li>Gdyby wersja zgodna otworzyła się niepotrzebnie, dopisz do adresu <code>?modern</code>.</li></ul></details>
<details><summary>Klawiatura fizyczna</summary>
<p>Pisz wyrażenie bezpośrednio. <b>Enter</b> liczy wynik, <b>Esc</b> czyści, strzałki przesuwają kursor. W edytorze Pythona <b>Tab</b> wstawia 4 spacje.</p></details>
<details><summary>Prywatność</summary>
<p>Aplikacja nie ma reklam ani śledzenia. Historia, skrypty i ustawienia są zapisane tylko w pamięci przeglądarki na tym urządzeniu. Dane opuszczają telefon tylko wtedy, gdy sam je udostępnisz.</p></details>`,
en:`<h2>User guide</h2>
<p>Graphing Calculator combines a scientific calculator, graphs, Python and over 4,000 functions. No ads; your data stays on your device. Tap a section header to expand it.</p>
<details open><summary>Getting started</summary>
<ol><li>Choose a module in the top bar (scroll it sideways).</li><li>Change the language with the language-code button (e.g. EN) in the top-right corner or in Settings.</li><li>Every calculation is added to the <b>Report</b> tab automatically. From there you can save a PDF or send it to the cloud.</li><li>The layout adapts to phones, tablets and landscape. Rotate the device to see the keypad in two columns.</li></ol></details>
<details><summary>Calculator</summary>
<ul><li><b>2nd</b> enables the functions printed in blue above each key (sin⁻¹, eˣ, x³, nCr…). <b>hyp</b> switches sin/cos/tan to hyperbolic functions. Both apply to one key press.</li>
<li>Tap <b>DEG/RAD/GRAD</b> on the display to change the angle unit.</li><li><b>=</b> evaluates. A live preview appears while you type.</li>
<li><b>⇄</b> cycles the result view: decimal, fraction, scientific, engineering, degrees-minutes-seconds. Forms with √ and π are shown below the result.</li>
<li><b>Ans</b> is the last result. Starting with an operator (e.g. ×) inserts Ans automatically.</li><li><b>MC MR M+ M−</b> control the memory (variable <code>M</code>).</li>
<li><b>Variables</b>: type <code>a = 5</code> and press =, or use <b>2nd → STO</b>. Then write e.g. <code>3a²</code>.</li>
<li><b>◀ ▶</b> move the cursor. You can also tap the expression. Long-press <b>⌫</b> to clear everything.</li><li><b>f(x)</b> opens the function library and <b>Hist</b> the report.</li>
<li><b>Lists</b>: <code>(1, 2, 3)</code> is a list. Operations work element-wise: <code>(1,2,3)·2</code>, <code>sin((0,30,90))</code>, <code>sum((1,2,3))</code>, <code>sorted((3,1,2))</code>.</li>
<li><b>Percent</b>: <code>200+10%</code> = 220, <code>50%</code> = 0.5. You can omit the multiplication sign: <code>2π</code>, <code>3(4+1)</code>.</li></ul></details>
<details><summary>Syntax cheat sheet</summary>
<table><tr><th>Type</th><th>Meaning</th></tr><tr><td><code>x^y</code>, <code>x²</code>, <code>x⁻¹</code></td><td>powers</td></tr><tr><td><code>√(x)</code>, <code>root(x, n)</code></td><td>roots</td></tr><tr><td><code>|x|</code>, <code>abs(x)</code></td><td>absolute value</td></tr><tr><td><code>n!</code></td><td>factorial</td></tr><tr><td><code>1.5E3</code></td><td>1.5·10³ (EE key)</td></tr>
<tr><td><code>der(x^3, 2)</code></td><td>derivative at a point</td></tr><tr><td><code>int(x^2, 0, 3)</code></td><td>definite integral</td></tr><tr><td><code>sum(1/k^2, 1, 100)</code></td><td>sum Σ (variable k)</td></tr><tr><td><code>lim(sin(x)/x, 0)</code></td><td>limit</td></tr>
<tr><td><code>math.sqrt(2)</code>, <code>np.mean(…)</code></td><td>Python-style names</td></tr><tr><td><code>km_to_mi(10)</code></td><td>unit conversion</td></tr><tr><td><code>norm_cdf(1.96)</code>, <code>t_ppf(0.975, 10)</code></td><td>distributions</td></tr></table>
<p>In the calculator, <code>sin</code>, <code>cos</code>… use the selected angle unit. <code>math.*</code> functions, graphs and calculus always use radians, as in Python.</p></details>
<details><summary>Graphs</summary>
<ul><li>Enter a function of <code>x</code>, e.g. <code>sin(x)</code> or <code>y = x^2 - 3</code>. Up to 8 functions.</li><li>Polar: <code>r = 2sin(3t)</code>. Parametric: <code>(cos(t), sin(2t))</code>. Set the t range in “Graph window”.</li>
<li><b>Implicit curves</b>: an equation in x and y, e.g. <code>x^2 + y^2 = 25</code>, <code>y^2 = x^3 − x</code>. Use “Scale 1:1” to see true circles.</li>
<li><b>Inequalities</b>: <code>y > x^2</code>, <code>x^2 + y^2 <= 16</code> shade the region; strict inequalities have a dashed boundary.</li>
<li>Gestures: drag to pan, pinch to zoom (also horizontally or vertically only), double-tap to zoom in.</li><li><b>Trace</b>: drag along the selected function to read coordinates. Tapping a curve selects it.</li>
<li>The coloured dot hides a function. <b>f′</b> draws its derivative as a dashed line.</li><li>Analysis: zeros, extrema, intersections, Y-intercept, integral with shaded area, table of values.</li><li><b>Snapshot to report</b> stores the graph image in the PDF report.</li></ul></details>
<details><summary>3D graphs</summary>
<ul><li>Switch <b>2D / 3D</b> at the top of the Graphs tab.</li><li>Surface: <code>z = sin(x)·cos(y)</code>. Space curve (t): <code>(cos(t), sin(t), t/5)</code>. Parametric surface (u, v): <code>(cos(u)sin(v), sin(u)sin(v), cos(v))</code>.</li>
<li>Drag to rotate, pinch or mouse wheel to zoom; <b>Rotate</b> spins automatically, <b>Top view</b> looks from above. Keyboard: arrows rotate, + and − zoom.</li>
<li>Surface analysis: value and partial derivatives at a point, gradient, tangent plane, critical point type, minimum and maximum, double integral (volume).</li></ul></details>
<details><summary>Python</summary>
<p>Real Python 3 (Pyodide) running on the phone, like on NumWorks, TI-84 Plus CE Python and Casio fx-CG50 calculators.</p>
<ul><li>The first start needs internet (about 10 MB). After that, Python works offline. It requires the app installed from a web address, not opened from a file.</li><li><b>Run</b> executes the script and <b>Stop</b> interrupts an endless loop.</li>
<li>The console works as a REPL: type <code>2**100</code> and press Enter. ↑ ↓ recall history.</li><li><code>input()</code> reads lines from the “Input” field.</li>
<li>Graphics: <code>turtle</code>, <code>matplotlib.pyplot</code> (plot, scatter, bar, hist, text, grid, axis, show), <code>kandinsky</code> (NumWorks), <code>casioplot</code> (Casio), <code>ti_plotlib</code> (TI).</li>
<li>Scientific libraries <code>numpy</code>, <code>sympy</code> (symbolic algebra) and <code>scipy</code> download automatically on the first <code>import</code>.</li>
<li>Scripts are saved automatically. You can export and import them as .py files and add the code with its output to the report.</li>
<li>The bar above the on-screen keyboard has Python symbols. Enter after a colon indents automatically.</li></ul></details>
<details><summary>Functions (library)</summary>
<ul><li>Over 4,000 functions by category. Search by name or description (e.g. “bessel”, “loan”, “prime”) and tap to insert.</li>
<li>Python-style names: <code>math.*</code>, <code>statistics.*</code>, <code>random.*</code>, <code>np.*</code> (NumPy), <code>sp.*</code> (SciPy special), <code>cmath.*</code> (Complex tab).</li>
<li>Distributions: <code>name_pdf</code>, <code>_cdf</code>, <code>_sf</code>, <code>_ppf</code>, <code>_mean</code>, <code>_var</code>, <code>_std</code>, <code>_rvs</code>, <code>_interval</code> for 28 distributions, e.g. <code>binom_cdf(5, 10, 0.5)</code>.</li>
<li>Converters: <code>unit_to_unit(x)</code>, e.g. <code>C_to_F(37)</code>. Physical constants as in <code>scipy.constants</code>: <code>sc.c</code>, <code>sc.h</code>. Molar masses: <code>M_Fe()</code>.</li></ul></details>
<details><summary>Equations, matrices, statistics, calculus</summary>
<ul><li><b>Polynomial</b>: coefficients from the highest power, e.g. <code>1, -6, 11, -6</code>. All roots, including complex ones.</li><li><b>Any equation</b>: e.g. <code>cos(x) = x/4</code>, solved numerically in a range.</li><li><b>Linear system</b>: up to 6 unknowns.</li>
<li><b>Matrices</b> up to 6×6: add, multiply, determinant, inverse, transpose, power, rank, trace, row echelon form, eigenvalues.</li><li><b>Statistics</b>: over 20 measures, 6 regression models with R², and 6 distributions.</li>
<li><b>Calculus</b>: value, first and second derivative, tangent and normal, one-sided limits, integral, mean value, arc length, sum and zeros.</li></ul></details>
<details><summary>Complex, bases, units, constants</summary>
<ul><li><b>Complex</b>: use <code>i</code>, e.g. <code>(3+4i)·(1−2i)</code>. Algebraic, trigonometric and exponential forms.</li><li><b>Bases</b>: BIN, OCT, DEC, HEX for 8–64-bit words. Bitwise operations, shifts and rotations. Tap a bit to toggle it.</li>
<li><b>Units</b>: 26 categories, all conversions at once. <b>Constants</b>: mathematical and physical (CODATA). Tap to insert.</li></ul></details>
<details><summary>Report, PDF and cloud</summary>
<ul><li><b>Save PDF</b> creates a report of all entries (with graphs) in Downloads.</li><li><b>Send PDF to cloud</b> opens the Android share menu: Google Drive, OneDrive, Dropbox, e-mail, messengers.</li>
<li><b>Backup</b> saves history, variables, graphs and settings as .json. On another device use <b>Restore from file</b>.</li></ul></details>
<details><summary>Appearance: skins and keypad layouts</summary>
<ul><li>Settings offer 17 skins with previews. <b>Random skin</b> generates matching colours each time; <b>Save current skin</b> keeps it (up to 12). <b>Custom background and accent colour</b> build a skin from your colours. Theme (System, Light, Dark) applies to the “Classic” skin.</li>
<li>Keypad layouts: Standard, Extended (6 columns with d/dx, ∫, Σ, lim…), Simple, Large keys, Digits on top, Phone (1-2-3 on top) and Left-handed.</li></ul></details>
<details><summary>Chromebook and computer</summary>
<ul><li>The layout adapts to the window: phone-like in a small window, with a recent-results panel in a wide window, and using the whole screen in full-screen mode. The <b>⤢</b> button toggles full screen.</li>
<li>Install on a Chromebook: open the app's address in Chrome → menu ⋮ → <b>Cast, save and share</b> → <b>Install page as app</b>.</li>
<li><b>Settings → Window and background work</b>: <i>Full screen</i>, <i>Compact window</i> (420×860, phone-like), <i>Medium</i> and <i>Wide window</i> (1366×860). Resizing works in the installed app; in a browser tab drag the window edge or use Alt+[ / Alt+] to snap to half the screen.</li>
<li>Shortcuts: Enter calculate, Esc clear, Alt+1…0 tabs, Alt+G graphs, Alt+P Python, Alt+M mini calculator, F1 help, F2 settings, arrows and +/− on graphs.</li></ul></details>
<details><summary>Accessibility: colour blindness and low vision</summary>
<ul><li><b>Settings → Accessibility → Colour-blind colours</b>: <i>Red–green</i> (protanopia, deuteranopia – Okabe–Ito palette with blue/orange accents), <i>Blue–yellow</i> (tritanopia – reds, magentas and teals) or <i>No colours</i> (greys, also in 3D graphs).</li>
<li>In every colour-blind mode 2D functions also differ by line style (solid, dashed, dotted, dash-dot…), so you can tell them apart without colour.</li>
<li><b>Interface zoom</b> 115/130/150% enlarges everything, <b>Thick lines</b> thickens graphs and key borders, <b>Clear focus indicator</b> draws a bold frame around the element selected with Tab.</li>
<li>The <b>High contrast</b> (black background, yellow accent) and <b>Light contrast</b> (white background, black text, navy accent) skins are made for low vision. <b>Large buttons</b> switches to the big-key layout with 115% zoom.</li></ul></details>
<details><summary>Mini calculator, minimising and background work</summary>
<ul><li>The <b>▣</b> button in the top bar (or <span class="kbd">Alt</span>+<span class="kbd">M</span>) opens a floating <b>mini calculator</b> over any tab. Drag it by its title bar.</li>
<li><b>–</b> collapses it to a round 🧮 bubble (tap to expand, drag to move), <b>×</b> closes it. Enter evaluates, results go to the Report, <i>ans</i> is the last result.</li>
<li>On a Chromebook or computer with Chrome, <b>⧉</b> moves the mini calculator into a <b>small always-on-top window</b> that stays visible even when you minimise the app.</li>
<li>Python programs keep running when you minimise the app. Turn on <b>Settings → Window and background work → Notify…</b> to get a notification and an icon badge when they finish. ⏳ in the window title shows a running program.</li>
<li>All data is saved automatically when you minimise or close the app.</li></ul></details>
<details><summary>Support the project ☕</summary>
<p>KalkuGraf is and will stay free, ad-free and account-free under the open MIT licence. If the app helps you, you can voluntarily support its development with any amount: <a href="https://paypal.me/pwrp543" data-donate>paypal.me/pwrp543</a> (also in Settings → Support the project). Donating does not unlock anything – every feature works the same for everyone.</p>
<p>You can also help for free: report bugs, test on your devices and recommend KalkuGraf to friends.</p></details>
<details><summary>Settings, languages and updates</summary>
<ul><li>Language: automatic (same as the phone) or one of 77 languages, including right-to-left scripts. Languages other than Polish and English translate the main interface; other texts appear in English.</li>
<li>The app checks for updates every 12 hours. <b>Check for updates</b> checks now. When “New version available” appears, tap <b>Update</b>.</li></ul></details>
<details><summary>Installing on Android</summary>
<ol><li>Open the app's address in Chrome (e.g. your GitHub Pages site).</li><li>Menu ⋮ → <b>Install app</b> (or “Add to Home screen”).</li><li>The KalkuGraf icon appears on the home screen. The app works offline.</li></ol><p>Download the ready <b>KalkuGraf.apk</b> from the <i>Releases</i> tab of the AmatorCode/KalkuGraf repository on GitHub. The APK checks for updates itself and opens the download of the new file.</p><p><b>From version 1.5.3 the APK has a new signing key.</b> If you have APK 1.5.2 or older, back up your data (Report tab → Backup), uninstall it, install the new file and restore your data (Report → Restore from file).</p></details>
<details><summary>Installing on iPhone and iPad</summary>
<ol><li>Open the app's address in <b>Safari</b>.</li><li>Tap <b>Share</b> → <b>Add to Home Screen</b> → <b>Add</b>.</li><li>Start KalkuGraf from the home-screen icon: full screen and offline.</li></ol>
<p><b>Save PDF</b> opens the share sheet: choose “Save to Files”, iCloud Drive, Mail or another app. Key vibration is not available on iPhone. Python needs iOS 16.4 or later. Make a <b>Backup</b> in the Report tab from time to time.</p></details>
<details><summary>iPad – every system version</summary>
<p>KalkuGraf detects the system version itself. Older iPads automatically get the <b>compatible version</b> (the same calculator, code translated for older Safari) – nothing to choose.</p>
<table><tr><th>System</th><th>Example iPads</th><th>What works</th></tr>
<tr><td>iPadOS 16.4 – 26</td><td>iPad 5th gen and later, Air 3+, mini 5+, all iPad Pro</td><td>everything, including Python, notifications and badge</td></tr>
<tr><td>iPadOS 13 – 16.3</td><td>iPad Air 2, mini 4 (up to iPadOS 15) and newer iPads not yet updated</td><td>everything except Python and notifications</td></tr>
<tr><td>iOS 12</td><td>iPad Air (1), mini 2, mini 3</td><td>calculator, 2D/3D graphs, PDF reports, offline; no Python</td></tr>
<tr><td>iOS 10.3 – 11</td><td>iPad 4th gen</td><td>as above; offline from iOS 11.3</td></tr>
<tr><td>iOS 9 and older</td><td>iPad 2, 3, mini 1</td><td>not supported (Safari lacks the required CSS Grid layout)</td></tr></table>
<p>Below iOS/iPadOS 14 the Number bases tab works with 8 and 16-bit words (older Safari has no BigInt).</p>
<ul><li><b>Install:</b> Safari → <b>Share</b> (square with arrow, top of the screen) → <b>Add to Home Screen</b>. On iPadOS 26 keep “Open as Web App” switched on.</li>
<li><b>Multitasking:</b> the app adapts to Split View, Slide Over and Stage Manager windows – phone layout in a narrow window, extra panel in a wide one.</li>
<li><b>Keyboard:</b> shortcuts use <span class="kbd">Option ⌥</span> instead of Alt (e.g. ⌥1…⌥0 tabs, ⌥M mini calculator). Trackpad and Apple Pencil work on graphs like a finger.</li>
<li>If the compatible version opens when it should not, add <code>?modern</code> to the address.</li></ul></details>
<details><summary>Privacy</summary><p>No ads or tracking. History, scripts and settings are stored only in this device's browser storage. Data leaves the phone only when you share it yourself.</p></details>`};
window.PYEX=[
['main.py',`# Hello! Run me with the Run button.
import math

for n in range(1, 6):
    print(n, n**2, math.sqrt(n))

print("π =", math.pi)
`],
['quadratic.py',`# Quadratic equation ax² + bx + c = 0
# Put a, b, c on separate lines in the "Input" field.
import cmath

a = float(input("a = "))
b = float(input("b = "))
c = float(input("c = "))
d = b*b - 4*a*c
x1 = (-b + cmath.sqrt(d)) / (2*a)
x2 = (-b - cmath.sqrt(d)) / (2*a)
print("Δ =", d)
print("x1 =", x1)
print("x2 =", x2)
`],
['turtle_star.py',`import turtle as t

t.bgcolor("white")
t.color("red", "gold")
t.begin_fill()
for i in range(5):
    t.forward(200)
    t.right(144)
t.end_fill()

t.penup(); t.goto(-150, -120); t.pendown()
t.color("blue")
for i in range(60):
    t.forward(i * 3)
    t.left(59)
t.done()
`],
['plot.py',`import matplotlib.pyplot as plt
import math

xs = [i / 10 for i in range(-63, 64)]
plt.plot(xs, [math.sin(x) for x in xs], "b-")
plt.plot(xs, [math.cos(x) for x in xs], "r-")
plt.scatter([0, math.pi/2], [0, 1])
plt.title("sin and cos")
plt.xlabel("x")
plt.grid(True)
plt.show()
`],
['monte_carlo_pi.py',`import random

n = 200000
inside = sum(1 for _ in range(n) if random.random()**2 + random.random()**2 <= 1)
print("π ≈", 4 * inside / n)
`],
['primes_fib.py',`def primes(limit):
    sieve = [True] * (limit + 1)
    sieve[0:2] = [False, False]
    for i in range(2, int(limit ** 0.5) + 1):
        if sieve[i]:
            sieve[i*i::i] = [False] * len(sieve[i*i::i])
    return [i for i, p in enumerate(sieve) if p]

print(primes(100))

a, b = 0, 1
for _ in range(20):
    print(a, end=" ")
    a, b = b, a + b
print()
`],
['sympy_cas.py',`# Symbolic algebra (downloads SymPy on first run)
from sympy import symbols, integrate, diff, solve, sin, exp, simplify, factor, limit, oo, series

x = symbols("x")
print(integrate(x**2 * exp(x), x))
print(diff(sin(x) * x**3, x))
print(solve(x**3 - 6*x**2 + 11*x - 6, x))
print(factor(x**4 - 1))
print(limit(sin(x) / x, x, 0))
print(series(exp(x), x, 0, 6))
`],
['numpy_stats.py',`import numpy as np

data = np.array([2, 4, 4, 4, 5, 5, 7, 9])
print("mean  ", data.mean())
print("std   ", data.std())
print("median", np.median(data))
A = np.array([[2, 1], [1, 3]])
print("eig   ", np.linalg.eigvals(A))
print("solve ", np.linalg.solve(A, [3, 5]))
`],
['kandinsky.py',`# NumWorks-style screen 320×222
from kandinsky import fill_rect, draw_string, color

for i in range(32):
    fill_rect(i * 10, 0, 10, 222, color(i * 8, 120, 255 - i * 8))
draw_string("Hello NumWorks!", 90, 100, color(255, 255, 255), color(0, 0, 0))
`],
['bar_hist.py',`import matplotlib.pyplot as plt
import random

data = [random.gauss(0, 1) for _ in range(1000)]
plt.hist(data, bins=20)
plt.title("Normal distribution, n = 1000")
plt.show()
`]];
