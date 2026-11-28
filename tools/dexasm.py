"""Minimalny asembler plików DEX (format 035) – tylko instrukcje potrzebne aplikacji KalkuGraf."""
import struct, hashlib, zlib

def uleb(n):
    out = bytearray()
    while True:
        b = n & 0x7f; n >>= 7
        if n: out.append(b | 0x80)
        else: out.append(b); return bytes(out)

def sleb(n):
    out = bytearray()
    while True:
        b = n & 0x7f; n >>= 7
        if (n == 0 and not b & 0x40) or (n == -1 and b & 0x40):
            out.append(b); return bytes(out)
        out.append(b | 0x80)

def shorty_char(t):
    return 'L' if t[0] in 'L[' else t[0]

OPS = {  # name: (opcode, format)
    'move-object': (0x07, '12x'), 'move-result': (0x0a, '11x'), 'move-result-object': (0x0c, '11x'),
    'move-exception': (0x0d, '11x'), 'return-void': (0x0e, '10x'), 'return': (0x0f, '11x'), 'return-object': (0x11, '11x'),
    'const/4': (0x12, '11n'), 'const-string': (0x1a, '21c'), 'check-cast': (0x1f, '21c'), 'new-instance': (0x22, '21c'),
    'if-eqz': (0x38, '21t'), 'iget-object': (0x54, '22c'), 'iput-object': (0x5b, '22c'),
    'sget-object': (0x62, '21c'), 'sput-object': (0x69, '21c'),
    'invoke-virtual': (0x6e, '35c'), 'invoke-super': (0x6f, '35c'), 'invoke-direct': (0x70, '35c'),
    'invoke-static': (0x71, '35c'), 'invoke-interface': (0x72, '35c'),
}
SIZE = {'10x': 1, '11x': 1, '11n': 1, '12x': 1, '21c': 2, '22c': 2, '21t': 2, '35c': 3}

class Dex:
    def __init__(self):
        self.strings = set(); self.types = set(); self.protos = set(); self.fields = set(); self.methods = set()
        self.classes = []

    def ty(self, d):
        self.types.add(d); self.strings.add(d); return d
    def proto(self, ret, params):
        self.ty(ret); [self.ty(p) for p in params]
        self.strings.add(shorty_char(ret) + ''.join(shorty_char(p) for p in params))
        k = (ret, tuple(params)); self.protos.add(k); return k
    def field(self, cls, name, typ):
        self.ty(cls); self.ty(typ); self.strings.add(name); k = (cls, name, typ); self.fields.add(k); return k
    def method(self, cls, name, ret, params=()):
        self.ty(cls); self.strings.add(name); p = self.proto(ret, list(params)); k = (cls, name, p); self.methods.add(k); return k
    def string(self, s):
        self.strings.add(s); return ('str', s)

    def add_class(self, name, sup, access=0x1, sfields=(), ifields=(), dmethods=(), vmethods=(), method_annos=()):
        """methods: (methodkey, access, registers, ins, code_list, tries)  tries: [(start_label,end_label,handler_label)] catch-all"""
        self.ty(name); self.ty(sup)
        for m in method_annos: self.ty(m[1])
        self.classes.append(dict(name=name, sup=sup, access=access, sfields=list(sfields), ifields=list(ifields),
                                 dmethods=list(dmethods), vmethods=list(vmethods), annos=list(method_annos)))

    # ---------- build ----------
    def build(self):
        S = sorted(self.strings); si = {s: i for i, s in enumerate(S)}
        TY = sorted(self.types, key=lambda t: si[t]); ti = {t: i for i, t in enumerate(TY)}
        PR = sorted(self.protos, key=lambda p: (ti[p[0]], [ti[x] for x in p[1]])); pi = {p: i for i, p in enumerate(PR)}
        FI = sorted(self.fields, key=lambda f: (ti[f[0]], si[f[1]], ti[f[2]])); fi = {f: i for i, f in enumerate(FI)}
        ME = sorted(self.methods, key=lambda m: (ti[m[0]], si[m[1]], pi[m[2]])); mi = {m: i for i, m in enumerate(ME)}
        self.idx = dict(si=si, ti=ti, pi=pi, fi=fi, mi=mi, S=S, TY=TY, PR=PR, FI=FI, ME=ME)

        hdr = 0x70
        off = hdr
        string_ids_off = off; off += 4 * len(S)
        type_ids_off = off; off += 4 * len(TY)
        proto_ids_off = off; off += 12 * len(PR)
        field_ids_off = off; off += 8 * len(FI)
        method_ids_off = off; off += 8 * len(ME)
        class_defs_off = off; off += 32 * len(self.classes)
        data_off = off
        data = bytearray()
        def here(): return data_off + len(data)
        def align(n=4):
            while here() % n: data.append(0)
        mapitems = []

        # code items
        code_offs = {}
        align(); first = here(); cnt = 0
        for c in self.classes:
            for (mk, acc, regs, ins, code, tries) in c['dmethods'] + c['vmethods']:
                align(); code_offs[mk] = here(); data += self.code_item(regs, ins, code, tries); cnt += 1
        mapitems.append((0x2001, cnt, first))
        # type lists
        align(); first = here(); tl_offs = {}
        for p in PR:
            if p[1] and p[1] not in tl_offs:
                align(); tl_offs[p[1]] = here()
                data += struct.pack('<I', len(p[1])) + b''.join(struct.pack('<H', ti[t]) for t in p[1])
        if tl_offs: mapitems.append((0x1001, len(tl_offs), first))
        # string data
        first = here(); sd_offs = []
        for s in S:
            sd_offs.append(here()); b = s.encode('utf-8')
            data += uleb(len(s)) + b + b'\0'
        mapitems.append((0x2002, len(S), first))
        # annotations
        anno_item_offs = {}; first = here(); n = 0
        for c in self.classes:
            for (mk, atype) in c['annos']:
                if atype not in anno_item_offs:
                    anno_item_offs[atype] = here(); data += bytes([1]) + uleb(ti[atype]) + uleb(0); n += 1
        if n: mapitems.append((0x2004, n, first))
        align(); first = here(); aset_offs = {}
        for atype in anno_item_offs:
            align(); aset_offs[atype] = here(); data += struct.pack('<II', 1, anno_item_offs[atype])
        if aset_offs: mapitems.append((0x1003, len(aset_offs), first))
        align(); first = here(); adir_offs = {}; n = 0
        for c in self.classes:
            if c['annos']:
                align(); adir_offs[c['name']] = here()
                lst = sorted(c['annos'], key=lambda a: mi[a[0]])
                data += struct.pack('<IIII', 0, 0, len(lst), 0)
                for mk, atype in lst: data += struct.pack('<II', mi[mk], aset_offs[atype])
                n += 1
        if n: mapitems.append((0x2006, n, first))
        # class data
        first = here(); cd_offs = {}
        for c in self.classes:
            cd_offs[c['name']] = here()
            data += uleb(len(c['sfields'])) + uleb(len(c['ifields'])) + uleb(len(c['dmethods'])) + uleb(len(c['vmethods']))
            for flist in (c['sfields'], c['ifields']):
                prev = 0
                for fk, acc in sorted(flist, key=lambda x: fi[x[0]]):
                    data += uleb(fi[fk] - prev) + uleb(acc); prev = fi[fk]
            for mlist in (c['dmethods'], c['vmethods']):
                prev = 0
                for m in sorted(mlist, key=lambda x: mi[x[0]]):
                    data += uleb(mi[m[0]] - prev) + uleb(m[1]) + uleb(code_offs[m[0]]); prev = mi[m[0]]
        mapitems.append((0x2000, len(self.classes), first))
        # map list
        align(); map_off = here()
        allmap = [(0x0000, 1, 0), (0x0001, len(S), string_ids_off), (0x0002, len(TY), type_ids_off), (0x0003, len(PR), proto_ids_off)]
        if FI: allmap.append((0x0004, len(FI), field_ids_off))
        allmap += [(0x0005, len(ME), method_ids_off), (0x0006, len(self.classes), class_defs_off)] + mapitems + [(0x1000, 1, map_off)]
        allmap.sort(key=lambda x: x[2])
        data += struct.pack('<I', len(allmap)) + b''.join(struct.pack('<HHII', t, 0, n, o) for t, n, o in allmap)

        body = bytearray()
        for o in sd_offs: body += struct.pack('<I', o)
        for t in TY: body += struct.pack('<I', si[t])
        for p in PR:
            shorty = shorty_char(p[0]) + ''.join(shorty_char(x) for x in p[1])
            body += struct.pack('<III', si[shorty], ti[p[0]], tl_offs.get(p[1], 0) if p[1] else 0)
        for f in FI: body += struct.pack('<HHI', ti[f[0]], ti[f[2]], si[f[1]])
        for m in ME: body += struct.pack('<HHI', ti[m[0]], pi[m[2]], si[m[1]])
        for c in self.classes:
            body += struct.pack('<IIIIIIII', ti[c['name']], c['access'], ti[c['sup']], 0, 0xffffffff,
                                adir_offs.get(c['name'], 0), cd_offs[c['name']], 0)
        assert hdr + len(body) == data_off
        file_size = data_off + len(data)
        header = bytearray(b'dex\n035\0' + b'\0' * 4 + b'\0' * 20)
        header += struct.pack('<IIIIII', file_size, 0x70, 0x12345678, 0, 0, map_off)
        header += struct.pack('<II', len(S), string_ids_off) + struct.pack('<II', len(TY), type_ids_off)
        header += struct.pack('<II', len(PR), proto_ids_off) + struct.pack('<II', len(FI), field_ids_off if FI else 0)
        header += struct.pack('<II', len(ME), method_ids_off) + struct.pack('<II', len(self.classes), class_defs_off)
        header += struct.pack('<II', len(data), data_off)
        assert len(header) == 0x70
        out = bytearray(header + body + data)
        out[12:32] = hashlib.sha1(bytes(out[32:])).digest()
        out[8:12] = struct.pack('<I', zlib.adler32(bytes(out[12:])) & 0xffffffff)
        return bytes(out)

    def code_item(self, regs, ins, code, tries):
        ix = self.idx
        labels = {}; pc = 0
        for it in code:
            if it[0] == 'label': labels[it[1]] = pc
            else: pc += SIZE[OPS[it[0]][1]]
        units = []; outs = 0; pc = 0
        def ref(r):
            k, v = r if isinstance(r, tuple) and r and r[0] in ('str', 'type', 'field', 'method') else (None, r)
            if k == 'str': return ix['si'][v]
            if k == 'type': return ix['ti'][v]
            if k == 'field': return ix['fi'][v]
            if k == 'method': return ix['mi'][v]
            raise ValueError(r)
        for it in code:
            if it[0] == 'label': continue
            op, fmt = OPS[it[0]]; a = it[1:]
            if fmt == '10x': units += [op]
            elif fmt == '11x': units += [op | (a[0] << 8)]
            elif fmt == '11n':
                assert a[0] < 16 and -8 <= a[1] < 8; units += [op | (((a[1] & 0xf) << 4 | a[0]) << 8)]
            elif fmt == '12x': units += [op | ((a[1] << 4 | a[0]) << 8)]
            elif fmt == '21c': units += [op | (a[0] << 8), ref(a[1])]
            elif fmt == '22c': units += [op | ((a[1] << 4 | a[0]) << 8), ref(a[2])]
            elif fmt == '21t':
                off = labels[a[1]] - pc; units += [op | (a[0] << 8), off & 0xffff]
            elif fmt == '35c':
                regsl = a[0]; assert len(regsl) <= 5 and all(r < 16 for r in regsl)
                outs = max(outs, len(regsl)); r = list(regsl) + [0] * (5 - len(regsl))
                units += [op | ((len(regsl) << 4 | r[4]) << 8), ref(a[1]), r[0] | r[1] << 4 | r[2] << 8 | r[3] << 12]
            pc += SIZE[fmt]
        assert pc == len(units)
        b = bytearray(struct.pack('<HHHHII', regs, ins, outs, len(tries), 0, len(units)))
        b += b''.join(struct.pack('<H', u & 0xffff) for u in units)
        if tries:
            if len(units) % 2: b += b'\0\0'
            handlers = bytearray(uleb(len(tries))); hoffs = []
            for (s, e, h) in tries:
                hoffs.append(len(handlers)); handlers += sleb(0) + uleb(labels[h])
            for (s, e, h), ho in zip(tries, hoffs):
                b += struct.pack('<IHH', labels[s], labels[e] - labels[s], ho)
            b += handlers
        return bytes(b)
