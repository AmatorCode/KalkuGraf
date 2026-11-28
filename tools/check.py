"""Niezależny dekoder do kontroli: dex -> disasemblacja, AXML -> XML, ARSC -> zasoby."""
import struct, sys, zlib, hashlib
def u(fmt,b,o): return struct.unpack_from(fmt,b,o)
def uleb(b,o):
    r=0;s=0
    while True:
        x=b[o];o+=1;r|=(x&0x7f)<<s;s+=7
        if not x&0x80: return r,o
def sleb(b,o):
    r=0;s=0
    while True:
        x=b[o];o+=1;r|=(x&0x7f)<<s;s+=7
        if not x&0x80:
            if x&0x40: r-=1<<s
            return r,o
def dex(b):
    assert b[:8]==b'dex\n035\0'
    assert u('<I',b,8)[0]==zlib.adler32(b[12:])&0xffffffff,'checksum'
    assert b[12:32]==hashlib.sha1(b[32:]).digest(),'sha1'
    (fsize,hsize,endian,_,_,map_off,sn,so,tn,to,pn,po,fn,fo,mn,mo,cn,co,dsz,doff)=u('<20I',b,32)
    assert fsize==len(b) and hsize==0x70 and endian==0x12345678
    def sd(i):
        off=u('<I',b,so+4*i)[0];l,o=uleb(b,off);e=b.index(0,o);s=b[o:e].decode();assert len(s)==l;return s
    S=[sd(i) for i in range(sn)];assert S==sorted(S),'strings sorted'
    T=[S[u('<I',b,to+4*i)[0]] for i in range(tn)];assert [u('<I',b,to+4*i)[0] for i in range(tn)]==sorted(u('<I',b,to+4*i)[0] for i in range(tn))
    def tl(off):
        if not off: return []
        n=u('<I',b,off)[0];assert off%4==0;return [T[u('<H',b,off+4+2*k)[0]] for k in range(n)]
    P=[]
    for i in range(pn):
        sh,rt,pa=u('<III',b,po+12*i);P.append((S[sh],T[rt],tl(pa)))
        sc=''.join('L' if t[0] in 'L[' else t for t in [T[rt]]+tl(pa));assert S[sh]==sc,('shorty',S[sh],sc)
    Fl=[ (T[u('<H',b,fo+8*i)[0]],S[u('<I',b,fo+8*i+4)[0]],T[u('<H',b,fo+8*i+2)[0]]) for i in range(fn)]
    Ml=[]
    for i in range(mn):
        c,p,nm=u('<HHI',b,mo+8*i);Ml.append((T[c],S[nm],P[p]))
    keyf=[(T.index(f[0]),S.index(f[1]),T.index(f[2])) for f in Fl];assert keyf==sorted(keyf),'fields sorted'
    keym=[(T.index(m[0]),S.index(m[1]),P.index(m[2])) for m in Ml];assert keym==sorted(keym),'methods sorted'
    OPN={0x07:('move-object','12x'),0x0a:('move-result','11x'),0x0c:('move-result-object','11x'),0x0d:('move-exception','11x'),0x0e:('return-void','10x'),0x0f:('return','11x'),0x11:('return-object','11x'),0x12:('const/4','11n'),0x1a:('const-string','21c'),0x1f:('check-cast','21c'),0x22:('new-instance','21c'),0x38:('if-eqz','21t'),0x54:('iget-object','22c'),0x5b:('iput-object','22c'),0x62:('sget-object','21c'),0x69:('sput-object','21c'),0x6e:('invoke-virtual','35c'),0x6f:('invoke-super','35c'),0x70:('invoke-direct','35c'),0x71:('invoke-static','35c'),0x72:('invoke-interface','35c')}
    def mstr(m): return f"{m[0]}->{m[1]}({''.join(m[2][2])}){m[2][1]}"
    def code(off):
        regs,ins,outs,tries,dbg,n=u('<HHHHII',b,off);assert off%4==0
        U=[u('<H',b,off+16+2*k)[0] for k in range(n)];pc=0;out=[f'   regs={regs} ins={ins} outs={outs} tries={tries}']
        maxargs=0
        while pc<n:
            w=U[pc];op=w&0xff;hi=w>>8;name,fmt=OPN[op]
            if fmt=='10x':s='';ln=1
            elif fmt=='11x':s=f'v{hi}';ln=1;assert hi<regs
            elif fmt=='11n':s=f'v{hi&15}, #{(hi>>4)-16 if hi>>4>7 else hi>>4}';ln=1
            elif fmt=='12x':s=f'v{hi&15}, v{hi>>4}';ln=1
            elif fmt=='21c':
                i=U[pc+1];ref={0x1a:lambda:repr(S[i]),0x1f:lambda:T[i],0x22:lambda:T[i]}.get(op,lambda:'.'.join(Fl[i]))();s=f'v{hi}, {ref}';ln=2;assert hi<regs
            elif fmt=='22c':s=f'v{hi&15}, v{hi>>4}, {".".join(Fl[U[pc+1]])}';ln=2
            elif fmt=='21t':off_=U[pc+1]-(65536 if U[pc+1]>32767 else 0);s=f'v{hi}, -> {pc+off_}';ln=2;assert 0<=pc+off_<n
            else:
                A=hi>>4;G=hi&15;r=[U[pc+2]&15,(U[pc+2]>>4)&15,(U[pc+2]>>8)&15,U[pc+2]>>12,G][:A]
                assert all(x<regs for x in r);maxargs=max(maxargs,A)
                m=Ml[U[pc+1]];need=(0 if op==0x71 else 1)+len(m[2][2]);assert need==A,('argcount',mstr(m),A)
                s='{'+', '.join(f'v{x}' for x in r)+'} '+mstr(m);ln=3
            out.append(f'   {pc:3d}: {name} {s}');pc+=ln
        assert maxargs==outs,('outs',maxargs,outs)
        if tries:
            p=off+16+2*n+(2 if n%2 else 0)
            for t in range(tries):
                st,cnt,ho=u('<IHH',b,p+8*t);out.append(f'   try {st}..{st+cnt} handler@{ho}')
            hl=p+8*tries;sz,o=uleb(b,hl)
            for h in range(sz):
                s_,o=sleb(b,o);assert s_==0;addr,o=uleb(b,o);out.append(f'   catch-all -> {addr}');assert addr<n
        return '\n'.join(out)
    for i in range(cn):
        cls,acc,sup,itf,src,ann,cdo,sv=u('<8I',b,co+32*i)
        print(f'class {T[cls]} extends {T[sup]} access={acc:#x} annotations={ann}')
        o=cdo;sf,o=uleb(b,o);inf,o=uleb(b,o);dm,o=uleb(b,o);vm,o=uleb(b,o)
        for kind,cnt_ in (('static',sf),('field',inf)):
            idx=0
            for k in range(cnt_):
                d_,o=uleb(b,o);a,o=uleb(b,o);idx+=d_;print(f'  {kind} {Fl[idx]} acc={a:#x}')
        for kind,cnt_ in (('direct',dm),('virtual',vm)):
            idx=0
            for k in range(cnt_):
                d_,o=uleb(b,o);a,o=uleb(b,o);c,o=uleb(b,o);idx+=d_;print(f'  {kind} {mstr(Ml[idx])} acc={a:#x}');print(code(c))
        if ann:
            ca,fs,ms,ps=u('<4I',b,ann)
            for k in range(ms):
                mi_,so_=u('<II',b,ann+16+8*k);n_,=u('<I',b,so_);ai=u('<I',b,so_+4)[0];vis=b[ai];t_,_=uleb(b,ai+1)
                print(f'  @{T[t_]} vis={vis} on {mstr(Ml[mi_])}')
    n=u('<I',b,map_off)[0];items=[u('<HHII',b,map_off+4+12*k) for k in range(n)]
    offs=[x[3] for x in items];assert offs==sorted(offs);print('map',[(hex(t),c) for t,_,c,_ in items])
def axml(b):
    t,h,size=u('<HHI',b,0);assert t==3 and size==len(b)
    o=8;S=[];res=[];out=[];depth=0
    while o<len(b):
        t,h,sz=u('<HHI',b,o)
        if t==1:
            n,st,fl,ss,sts=u('<IIIII',b,o+8);assert fl==0
            for k in range(n):
                so=o+ss+u('<I',b,o+28+4*k)[0];l=u('<H',b,so)[0];S.append(b[so+2:so+2+2*l].decode('utf-16-le'))
        elif t==0x180: res=[u('<I',b,o+8+4*k)[0] for k in range((sz-8)//4)]
        elif t==0x102:
            ns,name,ast,asz,ac=u('<IIHHH',b,o+16);attrs=[]
            for k in range(ac):
                a=o+16+ast+asz*k;ns_,nm,raw,vs,r0,dt,data=u('<IIIHBBI',b,a)
                v=S[data] if dt==3 else (hex(data) if dt in(1,0x11) else ('true' if data else 'false') if dt==0x12 else data)
                attrs.append(f'{"android:" if ns_!=0xffffffff else ""}{S[nm]}{"["+hex(res[nm])+"]" if nm<len(res) else ""}={v!r}')
            out.append('  '*depth+f'<{S[name]} '+' '.join(attrs)+'>');depth+=1
        elif t==0x103: depth-=1;out.append('  '*depth+f'</{S[u("<I",b,o+20)[0]]}>')
        o+=sz
    print('\n'.join(out))
if __name__=='__main__':
    import zipfile
    z=zipfile.ZipFile(sys.argv[1]);dex(z.read('classes.dex'));axml(z.read('AndroidManifest.xml'))
    r=z.read('resources.arsc');print('arsc',u('<HHII',r,0),len(r))
