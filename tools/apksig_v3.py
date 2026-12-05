#!/usr/bin/env python3
"""APK Signature Scheme v3 z rotacją klucza (proof-of-rotation) – bez Android SDK.

Dzięki rotacji telefony z APK podpisanym STARYM kluczem przyjmują aktualizację podpisaną NOWYM kluczem
(Android 9+). Rodowód (lineage) to publiczny zapis: stary certyfikat → nowy certyfikat, podpisany starym
kluczem. Tworzy się go raz (potrzebne oba klucze prywatne) i można trzymać w repozytorium – nie zawiera
żadnego klucza prywatnego.

Użycie:
  # jednorazowo: rodowód starego i nowego klucza
  python3 tools/apksig_v3.py lineage STARY.jks STARE_HASLO NOWY.jks NOWE_HASLO tools/signing-lineage.bin
  # podpis v3 (dodawany przez build_apk.py automatycznie)
  python3 tools/apksig_v3.py sign APK KLUCZ.jks HASLO [tools/signing-lineage.bin]
  # weryfikacja (logika zgodna z ApkSignatureSchemeV3Verifier z Androida)
  python3 tools/apksig_v3.py verify APK [OCZEKIWANY_STARY_CERT_SHA256]

Format: https://source.android.com/docs/security/features/apksigning/v3
"""
import hashlib
import struct
import sys

from cryptography import x509
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding, rsa
from cryptography.hazmat.primitives.serialization import pkcs12

V2_ID = 0x7109871A
V3_ID = 0xF05368C0
POR_ATTR_ID = 0x3BA06F8C           # proof-of-rotation
SIG_RSA_PKCS1_SHA256 = 0x0103      # treść: CHUNKED_SHA256
SIG_RSA_PKCS1_SHA512 = 0x0104      # treść: CHUNKED_SHA512
MAGIC = b'APK Sig Block 42'
MIN_SDK, MAX_SDK = 28, 0x7FFFFFFF
# uprawnienia węzła rodowodu: dane aplikacji, wspólny UID, uprawnienia, uwierzytelnianie (bez „rollback”)
DEFAULT_FLAGS = 0x01 | 0x02 | 0x04 | 0x10
CHUNK = 1024 * 1024


# ---------------------------------------------------------------- kodowanie
def u32(v): return struct.pack('<I', v)
def lp(b): return u32(len(b)) + b
def seq(items): return b''.join(lp(i) for i in items)


class Reader:
    def __init__(self, b): self.b, self.p = b, 0
    def left(self): return len(self.b) - self.p
    def u32(self):
        if self.left() < 4: raise ValueError('za krótkie dane')
        v = struct.unpack_from('<I', self.b, self.p)[0]; self.p += 4; return v
    def lp(self):
        n = self.u32()
        if n > self.left(): raise ValueError('długość poza danymi')
        v = self.b[self.p:self.p + n]; self.p += n; return v
    def rest(self): v = self.b[self.p:]; self.p = len(self.b); return v


def load_jks(path, password):
    key, cert, _ = pkcs12.load_key_and_certificates(open(path, 'rb').read(), password.encode())
    if key is None or cert is None: raise ValueError('brak klucza lub certyfikatu w ' + path)
    return key, cert.public_bytes(serialization.Encoding.DER)


def alg_for(key_or_pub):
    return SIG_RSA_PKCS1_SHA256  # RSA PKCS#1 v1.5 + SHA-256 – obsługiwane przez każdy Android z v3


def rsa_sign(key, data, alg):
    h = hashes.SHA256() if alg == SIG_RSA_PKCS1_SHA256 else hashes.SHA512()
    return key.sign(data, padding.PKCS1v15(), h)


def rsa_verify(pub, sig, data, alg):
    if alg not in (SIG_RSA_PKCS1_SHA256, SIG_RSA_PKCS1_SHA512): raise ValueError('nieobsługiwany algorytm %#x' % alg)
    h = hashes.SHA256() if alg == SIG_RSA_PKCS1_SHA256 else hashes.SHA512()
    pub.verify(sig, data, padding.PKCS1v15(), h)  # rzuca wyjątek przy błędnym podpisie


# ---------------------------------------------------------------- ZIP / blok podpisu
def zip_sections(apk):
    """Zwraca (początek bloku podpisu lub CD, offset CD, offset EOCD, ma_blok)."""
    eocd = apk.rfind(b'PK\x05\x06', max(0, len(apk) - 65557))
    if eocd < 0: raise ValueError('brak EOCD – to nie jest plik ZIP')
    cd_off = struct.unpack_from('<I', apk, eocd + 16)[0]
    cd_size = struct.unpack_from('<I', apk, eocd + 12)[0]
    if cd_off + cd_size != eocd: raise ValueError('dodatkowe dane między katalogiem centralnym a EOCD')
    start, has_block = cd_off, False
    if cd_off >= 32 and apk[cd_off - 16:cd_off] == MAGIC:
        size = struct.unpack_from('<Q', apk, cd_off - 24)[0]
        start = cd_off - size - 8
        if start < 0 or struct.unpack_from('<Q', apk, start)[0] != size: raise ValueError('uszkodzony blok podpisu')
        has_block = True
    return start, cd_off, eocd, has_block


def block_pairs(apk):
    start, cd_off, _, has = zip_sections(apk)
    if not has: return {}
    r, out = start + 8, {}
    end = cd_off - 24
    while r < end:
        n = struct.unpack_from('<Q', apk, r)[0]
        if n < 4 or r + 8 + n > end: raise ValueError('uszkodzona para w bloku podpisu')
        pid = struct.unpack_from('<I', apk, r + 8)[0]
        out[pid] = apk[r + 12:r + 8 + n]
        r += 8 + n
    return out


def content_digest(apk, alg):
    """CHUNKED_SHA256/512 po wpisach, katalogu centralnym i EOCD (z offsetem CD = początek bloku podpisu)."""
    start, cd_off, eocd, _ = zip_sections(apk)
    eocd_b = bytearray(apk[eocd:])
    struct.pack_into('<I', eocd_b, 16, start)
    H = hashlib.sha256 if alg == SIG_RSA_PKCS1_SHA256 else hashlib.sha512
    chunks = []
    for sec in (apk[:start], apk[cd_off:eocd], bytes(eocd_b)):
        for i in range(0, len(sec), CHUNK):
            c = sec[i:i + CHUNK]
            chunks.append(H(b'\xa5' + u32(len(c)) + c).digest())
    return H(b'\x5a' + u32(len(chunks)) + b''.join(chunks)).digest()


# ---------------------------------------------------------------- rodowód
def make_lineage(old_key, old_cert, new_key, new_cert, flags=DEFAULT_FLAGS):
    a_old, a_new = alg_for(old_key), alg_for(new_key)
    n1_signed = lp(old_cert) + u32(0)                   # korzeń: brak poprzednika
    n1 = lp(n1_signed) + u32(flags) + u32(a_old) + lp(b'')
    n2_signed = lp(new_cert) + u32(a_old)               # nowy certyfikat poświadczony starym kluczem
    n2 = lp(n2_signed) + u32(flags) + u32(a_new) + lp(rsa_sign(old_key, n2_signed, a_old))
    return u32(1) + seq([n1, n2])


def read_lineage(b):
    """Jak ApkSignatureSchemeV3Verifier.readSigningCertificateLineage: zwraca [(cert_der, flags)]."""
    r = Reader(b)
    if r.u32() != 1: raise ValueError('nieobsługiwana wersja rodowodu')
    out, last_cert, last_alg, seen = [], None, None, set()
    while r.left():
        node = Reader(r.lp())
        signed = node.lp(); flags = node.u32(); alg = node.u32(); sig = node.lp()
        if last_cert is not None:
            rsa_verify(x509.load_der_x509_certificate(last_cert).public_key(), sig, signed, last_alg)
        s = Reader(signed); cert = s.lp(); signed_alg = s.u32()
        if last_cert is not None and signed_alg != last_alg: raise ValueError('niezgodny algorytm w rodowodzie')
        x509.load_der_x509_certificate(cert)
        if cert in seen: raise ValueError('powtórzony certyfikat w rodowodzie')
        seen.add(cert); out.append((cert, flags)); last_cert, last_alg = cert, alg
    if not out: raise ValueError('pusty rodowód')
    return out


# ---------------------------------------------------------------- podpis v3
def sign_v3(apk, key, cert, lineage=None):
    if block_pairs(apk): raise ValueError('APK ma już blok podpisu v2/v3')
    alg = alg_for(key)
    attrs = [u32(POR_ATTR_ID) + lineage] if lineage else []
    signed = (lp(seq([u32(alg) + lp(content_digest(apk, alg))])) + lp(seq([cert])) +
              u32(MIN_SDK) + u32(MAX_SDK) + lp(seq(attrs)))
    pub = key.public_key().public_bytes(serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo)
    signer = lp(signed) + u32(MIN_SDK) + u32(MAX_SDK) + lp(seq([u32(alg) + lp(rsa_sign(key, signed, alg))])) + lp(pub)
    value = lp(seq([signer]))
    pair = struct.pack('<Q', 4 + len(value)) + u32(V3_ID) + value
    size = len(pair) + 8 + 16
    block = struct.pack('<Q', size) + pair + struct.pack('<Q', size) + MAGIC
    start, cd_off, eocd, _ = zip_sections(apk)
    eocd_b = bytearray(apk[eocd:])
    struct.pack_into('<I', eocd_b, 16, cd_off + len(block))
    return apk[:cd_off] + block + apk[cd_off:eocd] + bytes(eocd_b)


def verify_v3(apk):
    """Weryfikacja jak w Androidzie 9+. Zwraca (cert_der podpisującego, rodowód lub None)."""
    pairs = block_pairs(apk)
    if V3_ID not in pairs: raise ValueError('brak podpisu v3')
    signers = Reader(Reader(pairs[V3_ID]).lp())
    found = None
    while signers.left():
        s = Reader(signers.lp())
        signed = s.lp(); smin = s.u32(); smax = s.u32(); sigs = Reader(s.lp()); pub_der = s.lp()
        if s.left(): raise ValueError('nadmiarowe dane w podpisującym')
        if not (smin <= 29 <= smax): continue   # minSdk aplikacji = 29
        pub = serialization.load_der_public_key(pub_der)
        best = None
        while sigs.left():
            e = Reader(sigs.lp()); alg = e.u32(); sig = e.lp()
            if alg in (SIG_RSA_PKCS1_SHA256, SIG_RSA_PKCS1_SHA512): best = (alg, sig)
        if not best: raise ValueError('brak obsługiwanego podpisu')
        rsa_verify(pub, best[1], signed, best[0])
        d = Reader(signed); digests = Reader(d.lp()); certs = Reader(d.lp()); dmin = d.u32(); dmax = d.u32(); attrs = Reader(d.lp())
        if (dmin, dmax) != (smin, smax): raise ValueError('minSdk/maxSdk różne w podpisie i danych')
        dg = {}
        while digests.left():
            e = Reader(digests.lp()); k = e.u32(); dg[k] = e.lp()
        if best[0] not in dg: raise ValueError('brak skrótu dla algorytmu podpisu')
        cert = Reader(certs.lp()).rest() if certs.left() else None
        if cert is None: raise ValueError('brak certyfikatu')
        cpub = x509.load_der_x509_certificate(cert).public_key().public_bytes(serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo)
        if cpub != pub_der: raise ValueError('klucz publiczny różny od certyfikatu')
        lineage = None
        while attrs.left():
            a = Reader(attrs.lp()); aid = a.u32()
            if aid == POR_ATTR_ID:
                lineage = read_lineage(a.rest())
                if lineage[-1][0] != cert: raise ValueError('ostatni certyfikat rodowodu różny od podpisującego')
        if content_digest(apk, best[0]) != dg[best[0]]: raise ValueError('skrót treści APK się nie zgadza')
        found = (cert, lineage)
    if not found: raise ValueError('brak podpisującego dla Androida 10+')
    return found


def fp(der): return hashlib.sha256(der).hexdigest().upper()


def main(a):
    if a[:1] == ['lineage'] and len(a) == 6:
        ok, oc = load_jks(a[1], a[2]); nk, nc = load_jks(a[3], a[4])
        lin = make_lineage(ok, oc, nk, nc); read_lineage(lin)
        open(a[5], 'wb').write(lin)
        print('rodowód zapisany:', a[5]); print('  stary', fp(oc)); print('  nowy ', fp(nc))
    elif a[:1] == ['sign'] and len(a) in (4, 5):
        key, cert = load_jks(a[2], a[3]); lin = open(a[4], 'rb').read() if len(a) == 5 else None
        if lin and read_lineage(lin)[-1][0] != cert: raise SystemExit('rodowód nie kończy się certyfikatem tego klucza')
        apk = open(a[1], 'rb').read(); open(a[1], 'wb').write(sign_v3(apk, key, cert, lin))
        print('podpis v3 dodany' + (' z rotacją klucza' if lin else ''))
    elif a[:1] == ['verify'] and len(a) in (2, 3):
        cert, lin = verify_v3(open(a[1], 'rb').read())
        print('v3 OK, certyfikat', fp(cert))
        if lin:
            for i, (c, f) in enumerate(lin): print('  rodowód %d: %s flagi=%#x' % (i, fp(c), f))
        if len(a) == 3:
            want = a[2].replace(':', '').upper()
            if not lin or not any(fp(c) == want and f & 1 for c, f in lin):
                raise SystemExit('BŁĄD: stary certyfikat %s nie jest w rodowodzie – aktualizacja się nie zainstaluje' % a[2])
            print('  aktualizacja przyjmie się na APK podpisanym certyfikatem', a[2])
    else:
        print(__doc__); sys.exit(2)


if __name__ == '__main__':
    main(sys.argv[1:])
