"""Buduje KalkuGraf.apk bez Android SDK: classes.dex, binarny AndroidManifest.xml, resources.arsc z ikoną, podpis v1 (jarsigner)."""
import os, sys, struct, zipfile, subprocess, shutil
sys.path.insert(0, os.path.dirname(__file__))
from dexasm import Dex

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
OUT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'build', 'KalkuGraf.apk'))
os.makedirs(os.path.dirname(OUT), exist_ok=True)
VERSION_NAME = sys.argv[2] if len(sys.argv) > 2 else '1.4.0'
VERSION_CODE = int(sys.argv[3]) if len(sys.argv) > 3 else 1
PKG = 'pl.kalkugraf.app'
# Klucz podpisu NIE jest w repozytorium. Podaj go przez zmienne środowiskowe:
#   KALKUGRAF_KEYSTORE=/ścieżka/do/klucza.jks  KALKUGRAF_KEY_PASS=hasło
# Bez nich skrypt utworzy lokalny klucz testowy (debug.jks, ignorowany przez git).
KS = os.environ.get('KALKUGRAF_KEYSTORE') or os.path.join(os.path.dirname(__file__), 'debug.jks')
KS_PASS = os.environ.get('KALKUGRAF_KEY_PASS') or 'android'
if 'KALKUGRAF_KEYSTORE' not in os.environ:
    print('UWAGA: brak KALKUGRAF_KEYSTORE – podpisuję kluczem testowym', KS)

# ---------------- classes.dex ----------------
d = Dex()
MAIN, CHROME, BRIDGE = 'Lpl/kalkugraf/app/MainActivity;', 'Lpl/kalkugraf/app/Chrome;', 'Lpl/kalkugraf/app/Bridge;'
ACT, OBJ, STR, V, Z, I = 'Landroid/app/Activity;', 'Ljava/lang/Object;', 'Ljava/lang/String;', 'V', 'Z', 'I'
WV, WS, WCC, VC = 'Landroid/webkit/WebView;', 'Landroid/webkit/WebSettings;', 'Landroid/webkit/WebChromeClient;', 'Landroid/webkit/ValueCallback;'
FCP, INTENT, BUNDLE, URI = 'Landroid/webkit/WebChromeClient$FileChooserParams;', 'Landroid/content/Intent;', 'Landroid/os/Bundle;', 'Landroid/net/Uri;'
CV, CR, OS_, JSI = 'Landroid/content/ContentValues;', 'Landroid/content/ContentResolver;', 'Ljava/io/OutputStream;', 'Landroid/webkit/JavascriptInterface;'
M = lambda *a: ('method', d.method(*a))
F = lambda *a: ('field', d.field(*a))
Ty = lambda t: ('type', d.ty(t))
S = lambda s: d.string(s)

f_cb = F(MAIN, 'cb', VC)
f_ca = F(CHROME, 'a', ACT)
f_ba = F(BRIDGE, 'a', ACT)

# MainActivity
m_main_init = d.method(MAIN, '<init>', V)
main_init = [('invoke-direct', [0], M(ACT, '<init>', V)), ('return-void',)]
m_oncreate = d.method(MAIN, 'onCreate', V, [BUNDLE])
oncreate = [
    ('invoke-super', [4, 5], M(ACT, 'onCreate', V, [BUNDLE])),
    ('const/4', 0, 1),
    ('invoke-virtual', [4, 0], M(ACT, 'requestWindowFeature', Z, [I])),
    ('new-instance', 0, Ty(WV)),
    ('invoke-direct', [0, 4], M(WV, '<init>', V, ['Landroid/content/Context;'])),
    ('invoke-virtual', [0], M(WV, 'getSettings', WS)),
    ('move-result-object', 1),
    ('const/4', 2, 1),
    ('invoke-virtual', [1, 2], M(WS, 'setJavaScriptEnabled', V, [Z])),
    ('invoke-virtual', [1, 2], M(WS, 'setDomStorageEnabled', V, [Z])),
    ('invoke-virtual', [1, 2], M(WS, 'setDatabaseEnabled', V, [Z])),
    ('invoke-virtual', [1, 2], M(WS, 'setAllowFileAccess', V, [Z])),
    ('invoke-virtual', [1, 2], M(WS, 'setAllowFileAccessFromFileURLs', V, [Z])),
    ('invoke-virtual', [1, 2], M(WS, 'setAllowUniversalAccessFromFileURLs', V, [Z])),
    ('new-instance', 2, Ty(CHROME)),
    ('invoke-direct', [2, 4], M(CHROME, '<init>', V, [ACT])),
    ('invoke-virtual', [0, 2], M(WV, 'setWebChromeClient', V, [WCC])),
    ('new-instance', 2, Ty(BRIDGE)),
    ('invoke-direct', [2, 4], M(BRIDGE, '<init>', V, [ACT])),
    ('const-string', 3, S('AndroidBridge')),
    ('invoke-virtual', [0, 2, 3], M(WV, 'addJavascriptInterface', V, [OBJ, STR])),
    ('const-string', 3, S('file:///android_asset/index.html')),
    ('invoke-virtual', [0, 3], M(WV, 'loadUrl', V, [STR])),
    ('invoke-virtual', [4, 0], M(ACT, 'setContentView', V, ['Landroid/view/View;'])),
    ('return-void',)]
m_onres = d.method(MAIN, 'onActivityResult', V, [I, I, INTENT])
onres = [
    ('sget-object', 0, f_cb),
    ('if-eqz', 0, 'end'),
    ('invoke-static', [4, 5], M(FCP, 'parseResult', '[Landroid/net/Uri;', [I, INTENT])),
    ('move-result-object', 1),
    ('invoke-interface', [0, 1], M(VC, 'onReceiveValue', V, [OBJ])),
    ('const/4', 1, 0),
    ('sput-object', 1, f_cb),
    ('label', 'end'),
    ('return-void',)]
d.add_class(MAIN, ACT, sfields=[(f_cb[1], 0x9)],
            dmethods=[(m_main_init, 0x10001, 1, 1, main_init, [])],
            vmethods=[(m_oncreate, 0x1, 6, 2, oncreate, []), (m_onres, 0x1, 6, 4, onres, [])])

# Chrome (WebChromeClient): wybór plików
m_ch_init = d.method(CHROME, '<init>', V, [ACT])
ch_init = [('invoke-direct', [0], M(WCC, '<init>', V)), ('iput-object', 1, 0, f_ca), ('return-void',)]
m_fc = d.method(CHROME, 'onShowFileChooser', Z, [WV, VC, FCP])
fc = [
    ('label', 'ts'),
    ('sget-object', 0, f_cb),
    ('if-eqz', 0, 'nocb'),
    ('const/4', 1, 0),
    ('invoke-interface', [0, 1], M(VC, 'onReceiveValue', V, [OBJ])),
    ('label', 'nocb'),
    ('sput-object', 4, f_cb),
    ('iget-object', 0, 2, f_ca),
    ('invoke-virtual', [5], M(FCP, 'createIntent', INTENT)),
    ('move-result-object', 1),
    ('const/4', 3, 1),
    ('invoke-virtual', [0, 1, 3], M(ACT, 'startActivityForResult', V, [INTENT, I])),
    ('const/4', 0, 1),
    ('label', 'te'),
    ('return', 0),
    ('label', 'h'),
    ('move-exception', 0),
    ('const/4', 0, 0),
    ('sput-object', 0, f_cb),
    ('return', 0)]
d.add_class(CHROME, WCC, ifields=[(f_ca[1], 0x1)],
            dmethods=[(m_ch_init, 0x10001, 2, 2, ch_init, [])],
            vmethods=[(m_fc, 0x1, 6, 4, fc, [('ts', 'te', 'h')])])

# Bridge: zapis/udostępnianie plików i schowek (wywoływane z JavaScript)
m_br_init = d.method(BRIDGE, '<init>', V, [ACT])
br_init = [('invoke-direct', [0], M(OBJ, '<init>', V)), ('iput-object', 1, 0, f_ba), ('return-void',)]
m_save = d.method(BRIDGE, 'save', STR, [STR, STR, STR, Z])
save = [
    ('label', 'ts'),
    ('const/4', 0, 0),
    ('invoke-static', [7, 0], M('Landroid/util/Base64;', 'decode', '[B', [STR, I])),
    ('move-result-object', 1),
    ('new-instance', 2, Ty(CV)),
    ('invoke-direct', [2], M(CV, '<init>', V)),
    ('const-string', 3, S('_display_name')),
    ('invoke-virtual', [2, 3, 8], M(CV, 'put', V, [STR, STR])),
    ('const-string', 3, S('mime_type')),
    ('invoke-virtual', [2, 3, 9], M(CV, 'put', V, [STR, STR])),
    ('iget-object', 3, 6, f_ba),
    ('invoke-virtual', [3], M(ACT, 'getContentResolver', CR)),
    ('move-result-object', 3),
    ('sget-object', 4, F('Landroid/provider/MediaStore$Downloads;', 'EXTERNAL_CONTENT_URI', URI)),
    ('invoke-virtual', [3, 4, 2], M(CR, 'insert', URI, [URI, CV])),
    ('move-result-object', 4),
    ('invoke-virtual', [3, 4], M(CR, 'openOutputStream', OS_, [URI])),
    ('move-result-object', 5),
    ('invoke-virtual', [5, 1], M(OS_, 'write', V, ['[B'])),
    ('invoke-virtual', [5], M(OS_, 'close', V)),
    ('if-eqz', 10, 'done'),
    ('new-instance', 0, Ty(INTENT)),
    ('const-string', 1, S('android.intent.action.SEND')),
    ('invoke-direct', [0, 1], M(INTENT, '<init>', V, [STR])),
    ('invoke-virtual', [0, 9], M(INTENT, 'setType', INTENT, [STR])),
    ('const-string', 1, S('android.intent.extra.STREAM')),
    ('invoke-virtual', [0, 1, 4], M(INTENT, 'putExtra', INTENT, [STR, 'Landroid/os/Parcelable;'])),
    ('const/4', 1, 1),
    ('invoke-virtual', [0, 1], M(INTENT, 'addFlags', INTENT, [I])),
    ('const/4', 1, 0),
    ('invoke-static', [0, 1], M(INTENT, 'createChooser', INTENT, [INTENT, 'Ljava/lang/CharSequence;'])),
    ('move-result-object', 0),
    ('iget-object', 1, 6, f_ba),
    ('invoke-virtual', [1, 0], M(ACT, 'startActivity', V, [INTENT])),
    ('label', 'done'),
    ('const-string', 0, S('ok')),
    ('label', 'te'),
    ('return-object', 0),
    ('label', 'h'),
    ('move-exception', 0),
    ('invoke-virtual', [0], M('Ljava/lang/Throwable;', 'toString', STR)),
    ('move-result-object', 0),
    ('return-object', 0)]
m_copy = d.method(BRIDGE, 'copy', V, [STR])
copy = [
    ('label', 'ts'),
    ('iget-object', 0, 3, f_ba),
    ('const-string', 1, S('clipboard')),
    ('invoke-virtual', [0, 1], M(ACT, 'getSystemService', OBJ, [STR])),
    ('move-result-object', 0),
    ('check-cast', 0, Ty('Landroid/content/ClipboardManager;')),
    ('const-string', 1, S('KalkuGraf')),
    ('invoke-static', [1, 4], M('Landroid/content/ClipData;', 'newPlainText', 'Landroid/content/ClipData;', ['Ljava/lang/CharSequence;', 'Ljava/lang/CharSequence;'])),
    ('move-result-object', 1),
    ('invoke-virtual', [0, 1], M('Landroid/content/ClipboardManager;', 'setPrimaryClip', V, ['Landroid/content/ClipData;'])),
    ('label', 'te'),
    ('return-void',),
    ('label', 'h'),
    ('move-exception', 0),
    ('return-void',)]
d.add_class(BRIDGE, OBJ, ifields=[(f_ba[1], 0x1)],
            dmethods=[(m_br_init, 0x10001, 2, 2, br_init, [])],
            vmethods=[(m_save, 0x1, 11, 5, save, [('ts', 'te', 'h')]), (m_copy, 0x1, 5, 2, copy, [('ts', 'te', 'h')])],
            method_annos=[(m_save, JSI), (m_copy, JSI)])
DEX = d.build()

# ---------------- binarny AndroidManifest.xml ----------------
ANDROID_NS = 'http://schemas.android.com/apk/res/android'
RES = {'label': 0x01010001, 'icon': 0x01010002, 'name': 0x01010003, 'exported': 0x01010010, 'configChanges': 0x0101001f,
       'minSdkVersion': 0x0101020c, 'versionCode': 0x0101021b, 'versionName': 0x0101021c, 'windowSoftInputMode': 0x0101022b,
       'targetSdkVersion': 0x01010270, 'hardwareAccelerated': 0x010102d3}
T_REF, T_STR, T_DEC, T_HEX, T_BOOL = 0x01, 0x03, 0x10, 0x11, 0x12
A = lambda n, t, v: ('android', n, t, v)
TREE = ('manifest', [('', 'package', T_STR, PKG), A('versionCode', T_DEC, VERSION_CODE), A('versionName', T_STR, VERSION_NAME)], [
    ('uses-sdk', [A('minSdkVersion', T_DEC, 29), A('targetSdkVersion', T_DEC, 29)], []),
    ('uses-permission', [A('name', T_STR, 'android.permission.INTERNET')], []),
    ('uses-permission', [A('name', T_STR, 'android.permission.VIBRATE')], []),
    ('application', [A('label', T_STR, 'KalkuGraf'), A('icon', T_REF, 0x7f010000), A('hardwareAccelerated', T_BOOL, True)], [
        ('activity', [A('name', T_STR, PKG + '.MainActivity'), A('label', T_STR, 'KalkuGraf'), A('exported', T_BOOL, True),
                      A('configChanges', T_HEX, 0xfb0), A('windowSoftInputMode', T_HEX, 0x10)], [
            ('intent-filter', [], [
                ('action', [A('name', T_STR, 'android.intent.action.MAIN')], []),
                ('category', [A('name', T_STR, 'android.intent.category.LAUNCHER')], [])])])])])

def strpool_utf16(strings):
    offs = []; body = bytearray()
    for s in strings:
        offs.append(len(body)); e = s.encode('utf-16-le'); body += struct.pack('<H', len(s)) + e + b'\0\0'
    while len(body) % 4: body += b'\0'
    hsz = 28; start = hsz + 4 * len(strings)
    return struct.pack('<HHIIIIII', 0x0001, hsz, start + len(body), len(strings), 0, 0, start, 0) + b''.join(struct.pack('<I', o) for o in offs) + bytes(body)

def axml(tree):
    attrnames = []
    def walk(n):
        for a in n[1]:
            if a[0] == 'android' and a[1] not in attrnames: attrnames.append(a[1])
        for c in n[2]: walk(c)
    walk(tree)
    attrnames.sort(key=lambda x: RES[x])
    strings = list(attrnames)
    def sidx(s):
        if s not in strings: strings.append(s)
        return strings.index(s)
    for s in ['android', ANDROID_NS]: sidx(s)
    def collect(n):
        sidx(n[0])
        for a in n[1]:
            if a[0] != 'android': sidx(a[1])
            if a[2] == T_STR: sidx(a[3])
        for c in n[2]: collect(c)
    collect(tree)
    nodes = bytearray()
    def node(typ, ext): return struct.pack('<HHIII', typ, 16, 16 + len(ext), 1, 0xffffffff) + ext
    nodes += node(0x0100, struct.pack('<II', sidx('android'), sidx(ANDROID_NS)))
    def emit(n):
        attrs = sorted(n[1], key=lambda a: RES.get(a[1], 0) if a[0] == 'android' else -1)
        ab = bytearray()
        for ns, name, t, v in attrs:
            nsi = sidx(ANDROID_NS) if ns == 'android' else 0xffffffff
            raw = sidx(v) if t == T_STR else 0xffffffff
            data = sidx(v) if t == T_STR else (0xffffffff if (t == T_BOOL and v) else (0 if t == T_BOOL else v))
            ab += struct.pack('<IIIHBBI', nsi, sidx(name), raw, 8, 0, t, data)
        ext = struct.pack('<IIHHHHHH', 0xffffffff, sidx(n[0]), 20, 20, len(attrs), 0, 0, 0) + ab
        nonlocal nodes
        nodes += node(0x0102, ext)
        for c in n[2]: emit(c)
        nodes += node(0x0103, struct.pack('<II', 0xffffffff, sidx(n[0])))
    emit(tree)
    nodes += node(0x0101, struct.pack('<II', sidx('android'), sidx(ANDROID_NS)))
    pool = strpool_utf16(strings)
    resmap = struct.pack('<HHI', 0x0180, 8, 8 + 4 * len(attrnames)) + b''.join(struct.pack('<I', RES[a]) for a in attrnames)
    body = pool + resmap + bytes(nodes)
    return struct.pack('<HHI', 0x0003, 8, 8 + len(body)) + body
MANIFEST = axml(TREE)

# ---------------- resources.arsc (drawable/icon) ----------------
def strpool_utf8(strings):
    offs = []; body = bytearray()
    for s in strings:
        offs.append(len(body)); b = s.encode('utf-8'); assert len(s) < 128 and len(b) < 128
        body += bytes([len(s), len(b)]) + b + b'\0'
    while len(body) % 4: body += b'\0'
    hsz = 28; start = hsz + 4 * len(strings)
    return struct.pack('<HHIIIIII', 0x0001, hsz, start + len(body), len(strings), 0, 0x100, start, 0) + b''.join(struct.pack('<I', o) for o in offs) + bytes(body)
def arsc():
    gpool = strpool_utf8(['res/drawable/icon.png'])
    tstr = strpool_utf8(['drawable']); kstr = strpool_utf8(['icon'])
    spec = struct.pack('<HHIBBHI', 0x0202, 16, 16 + 4, 1, 0, 0, 1) + struct.pack('<I', 0)
    config = struct.pack('<I', 64) + b'\0' * 10 + struct.pack('<H', 640) + b'\0' * 48
    hsz = 20 + 64
    entries = struct.pack('<HHI', 8, 0, 0) + struct.pack('<HBBI', 8, 0, 0x03, 0)
    typ = struct.pack('<HHIBBHII', 0x0201, hsz, hsz + 4 + len(entries), 1, 0, 0, 1, hsz + 4) + config + struct.pack('<I', 0) + entries
    name = PKG.encode('utf-16-le').ljust(256, b'\0')
    phs = 288
    pkg_body = tstr + kstr + spec + typ
    pkg = struct.pack('<HHII', 0x0200, phs, phs + len(pkg_body), 0x7f) + name + struct.pack('<IIIII', phs, 1, phs + len(tstr), 1, 0) + pkg_body
    assert len(pkg) - len(pkg_body) == phs
    body = gpool + pkg
    return struct.pack('<HHII', 0x0002, 12, 12 + len(body), 1) + body
ARSC = arsc()

# ---------------- pakowanie i podpis ----------------
ASSETS = ['index.html', 'polyfills.js', 'compat.css', 'logo-amatorcode.png', 'lib.js', 'i18n.js', 'help.js', 'pyworker-src.js', 'manifest.webmanifest', 'version.json', 'icon-192.png']
os.makedirs(os.path.dirname(OUT), exist_ok=True)
tmp = OUT + '.unsigned'
with zipfile.ZipFile(tmp, 'w') as z:
    def add(name, data, store=False):
        zi = zipfile.ZipInfo(name, date_time=(2026, 11, 26, 0, 0, 0)); zi.compress_type = zipfile.ZIP_STORED if store else zipfile.ZIP_DEFLATED
        zi.external_attr = 0o644 << 16; z.writestr(zi, data)
    add('AndroidManifest.xml', MANIFEST)
    add('classes.dex', DEX)
    add('resources.arsc', ARSC, store=True)
    add('res/drawable/icon.png', open(os.path.join(ROOT, 'icon-512.png'), 'rb').read(), store=True)
    for a in ASSETS: add('assets/' + a, open(os.path.join(ROOT, a), 'rb').read())
    for f in sorted(os.listdir(ROOT)):
        if f.startswith('lang-') and f.endswith('.js'): add('assets/' + f, open(os.path.join(ROOT, f), 'rb').read())
if not os.path.exists(KS):
    subprocess.run(['keytool', '-genkeypair', '-keystore', KS, '-storepass', KS_PASS, '-keypass', KS_PASS, '-alias', 'kalkugraf',
                    '-keyalg', 'RSA', '-keysize', '2048', '-validity', '12000', '-dname', 'CN=KalkuGraf, O=KalkuGraf, C=PL'], check=True, capture_output=True)
shutil.copy(tmp, OUT); os.remove(tmp)
subprocess.run(['jarsigner', '-keystore', KS, '-storepass', KS_PASS, '-sigalg', 'SHA256withRSA', '-digestalg', 'SHA-256',
                '-sigfile', 'CERT', OUT, 'kalkugraf'], check=True, capture_output=True)
# Podpis v3 (Android 9+). Gdy klucz jest końcem rodowodu tools/signing-lineage.bin, APK zawiera dowód rotacji
# klucza – telefony z wersją podpisaną poprzednim kluczem przyjmą tę wersję jako zwykłą aktualizację.
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import apksig_v3
_key, _cert = apksig_v3.load_jks(KS, KS_PASS)
_lin_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'signing-lineage.bin')
_lin = open(_lin_path, 'rb').read() if os.path.exists(_lin_path) else None
if _lin and apksig_v3.read_lineage(_lin)[-1][0] != _cert:
    print('UWAGA: klucz nie jest końcem rodowodu – podpis v3 bez rotacji (to nie jest klucz wydania)')
    _lin = None
_apk = open(OUT, 'rb').read()
open(OUT, 'wb').write(apksig_v3.sign_v3(_apk, _key, _cert, _lin))
apksig_v3.verify_v3(open(OUT, 'rb').read())
print('podpis v1 + v3' + (' z rotacją klucza' if _lin else ''))
if os.environ.get('KALKUGRAF_DUMP'):  # pliki pośrednie dla tools/apk/check.py
    open(OUT.replace('.apk', '-classes.dex'), 'wb').write(DEX)
    open(OUT.replace('.apk', '-AndroidManifest.xml'), 'wb').write(MANIFEST)
    open(OUT.replace('.apk', '-resources.arsc'), 'wb').write(ARSC)
print('APK', OUT, os.path.getsize(OUT), 'dex', len(DEX), 'manifest', len(MANIFEST), 'arsc', len(ARSC))
