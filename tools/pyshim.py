# KalkuGraf: moduły kalkulatora graficznego dla Pythona (turtle, matplotlib.pyplot, kandinsky, casioplot, ion, ti_plotlib)
import sys, types, json, math, builtins
import js

_G = []
def _emit(cmd):
    _G.append(cmd)
    if len(_G) >= 4000:
        _flush()
def _flush():
    global _G
    if _G:
        js.postGfx(json.dumps(_G))
        _G = []

# ---------- input() z pola „Dane wejściowe” ----------
def _input(prompt=''):
    if prompt:
        print(prompt, end='')
    v = js.nextLine()
    if v is None:
        raise EOFError('Brak danych wejściowych / no input: wpisz je w polu „Dane wejściowe”')
    print(v)
    return str(v)
builtins.input = _input

_NAMED = {'black':'#000000','white':'#ffffff','red':'#e8452c','green':'#1a9e5b','blue':'#2f7de1','yellow':'#f2c200','orange':'#ff8a00','purple':'#9b4dd6','pink':'#ff6fa8','brown':'#8b5a2b','gray':'#808080','grey':'#808080','cyan':'#00b8d4','magenta':'#d6336c','lime':'#7ed321','navy':'#1f2d5c','teal':'#0a9396','gold':'#d4a017','silver':'#c0c0c0','darkgreen':'#0b6e3a','lightblue':'#9ecbff'}
def _col(c, default='#000000'):
    if c is None:
        return default
    if isinstance(c, (tuple, list)):
        vals = list(c)[:3]
        if all(isinstance(v, float) and v <= 1 for v in vals):
            vals = [int(v * 255) for v in vals]
        return '#%02x%02x%02x' % tuple(int(max(0, min(255, v))) for v in vals)
    s = str(c).strip()
    if s.startswith('#'):
        return s
    if len(s) == 1 and s in 'rgbkymcw':
        return {'r':'#e8452c','g':'#1a9e5b','b':'#2f7de1','k':'#000000','y':'#f2c200','m':'#d6336c','c':'#00b8d4','w':'#ffffff'}[s]
    return _NAMED.get(s.lower(), s)

# ---------- turtle ----------
class _Turtle:
    def __init__(self):
        self.reset_state()
    def reset_state(self):
        self.x = 0.0; self.y = 0.0; self.h = 0.0
        self.pen = True; self.pc = '#000000'; self.fillc = '#000000'; self.w = 1
        self.filling = False; self.poly = []; self.visible = True; self.deg = 360.0
    def _move(self, nx, ny):
        if self.pen:
            _emit({'k':'L','x1':self.x,'y1':self.y,'x2':nx,'y2':ny,'c':self.pc,'w':self.w})
        if self.filling:
            self.poly.append([nx, ny])
        self.x, self.y = nx, ny
    def forward(self, d):
        a = math.radians(self.h * 360.0 / self.deg)
        self._move(self.x + d * math.cos(a), self.y + d * math.sin(a))
    fd = forward
    def backward(self, d): self.forward(-d)
    bk = back = backward
    def left(self, a): self.h = (self.h + a) % self.deg
    lt = left
    def right(self, a): self.h = (self.h - a) % self.deg
    rt = right
    def goto(self, x, y=None):
        if y is None: x, y = x
        self._move(float(x), float(y))
    setpos = setposition = goto
    def setx(self, x): self.goto(x, self.y)
    def sety(self, y): self.goto(self.x, y)
    def setheading(self, a): self.h = a % self.deg
    seth = setheading
    def heading(self): return self.h
    def position(self): return (self.x, self.y)
    pos = position
    def xcor(self): return self.x
    def ycor(self): return self.y
    def home(self): self.goto(0, 0); self.h = 0
    def penup(self): self.pen = False
    pu = up = penup
    def pendown(self): self.pen = True
    pd = down = pendown
    def isdown(self): return self.pen
    def pensize(self, w=None):
        if w is None: return self.w
        self.w = w
    width = pensize
    def pencolor(self, *c):
        if not c: return self.pc
        self.pc = _col(c[0] if len(c) == 1 else c)
    def fillcolor(self, *c):
        if not c: return self.fillc
        self.fillc = _col(c[0] if len(c) == 1 else c)
    def color(self, *c):
        if not c: return (self.pc, self.fillc)
        if len(c) == 2 and not all(isinstance(v, (int, float)) for v in c):
            self.pc = _col(c[0]); self.fillc = _col(c[1])
        else:
            self.pc = self.fillc = _col(c[0] if len(c) == 1 else c)
    def begin_fill(self):
        self.filling = True; self.poly = [[self.x, self.y]]
    def end_fill(self):
        if self.filling and len(self.poly) > 2:
            _emit({'k':'F','p':self.poly,'c':self.fillc})
        self.filling = False; self.poly = []
    def circle(self, r, extent=None, steps=None):
        extent = self.deg if extent is None else extent
        n = steps or max(12, int(abs(extent) / self.deg * 72))
        step_a = extent / n
        seg = 2 * abs(r) * math.sin(math.radians(abs(step_a) * 360.0 / self.deg) / 2)
        sgn = 1 if r >= 0 else -1
        for _ in range(n):
            self.left(sgn * step_a / 2); self.forward(seg); self.left(sgn * step_a / 2)
    def dot(self, size=None, *c):
        _emit({'k':'D','x':self.x,'y':self.y,'r':(size or max(self.w + 4, self.w * 2)) / 2,'c':_col(c[0] if c else self.pc)})
    def write(self, text, move=False, align='left', font=None):
        size = 14
        if font and len(font) > 1: size = font[1]
        _emit({'k':'T','x':self.x,'y':self.y,'s':str(text),'c':self.pc,'z':size,'a':align})
    def stamp(self): self.dot(8)
    def speed(self, *a): pass
    def hideturtle(self): self.visible = False
    ht = hideturtle
    def showturtle(self): self.visible = True
    st = showturtle
    def isvisible(self): return self.visible
    def degrees(self, full=360.0): self.deg = full
    def radians(self): self.deg = 2 * math.pi
    def towards(self, x, y=None):
        if y is None: x, y = x
        return (math.degrees(math.atan2(y - self.y, x - self.x)) * self.deg / 360.0) % self.deg
    def distance(self, x, y=None):
        if y is None: x, y = x
        return math.hypot(x - self.x, y - self.y)
    def shape(self, *a): pass
    def clear(self): _emit({'k':'clr'})
    def reset(self): _emit({'k':'clr'}); self.reset_state()

_t = _Turtle()
turtle = types.ModuleType('turtle')
for _n in dir(_Turtle):
    if not _n.startswith('_'):
        setattr(turtle, _n, getattr(_t, _n))
turtle.Turtle = lambda *a, **k: _t
turtle.Screen = lambda *a, **k: turtle
turtle.bgcolor = lambda *c: _emit({'k':'bg','c':_col(c[0] if len(c) == 1 else c)})
turtle.done = turtle.mainloop = turtle.exitonclick = turtle.update = lambda *a, **k: _flush()
turtle.tracer = turtle.setup = turtle.title = turtle.colormode = lambda *a, **k: None
sys.modules['turtle'] = turtle

# ---------- matplotlib.pyplot ----------
class _Plt:
    def __init__(self): self.clf()
    def clf(self):
        self.series = []; self.texts = []; self.title_ = ''; self.xl = ''; self.yl = ''; self.ax = None; self.grid_ = False; self.arrows = []
    def _l(self, v):
        try: return [float(a) for a in list(v)]
        except TypeError: return [float(v)]
    def plot(self, *args, color=None, label=None, linestyle=None, marker=None, **kw):
        a = list(args); fmt = None
        if a and isinstance(a[-1], str): fmt = a.pop()
        if len(a) == 1:
            y = self._l(a[0]); x = list(range(len(y)))
        else:
            x = self._l(a[0]); y = self._l(a[1])
        c = color
        if fmt:
            for ch in fmt:
                if ch in 'rgbkymcw' and not c: c = _col(ch)
        style = 'line'
        if fmt and any(m in fmt for m in 'o.sx+*^') and '-' not in fmt: style = 'point'
        if marker and not linestyle: style = 'both'
        self.series.append({'t':style,'x':x,'y':y,'c':_col(c, ''),'l':label or ''})
    def scatter(self, x, y, color=None, c=None, label=None, s=None, **kw):
        self.series.append({'t':'point','x':self._l(x),'y':self._l(y),'c':_col(color or c, ''),'l':label or ''})
    def bar(self, x, h, width=0.8, color=None, label=None, **kw):
        xs = list(x)
        num = all(isinstance(v, (int, float)) for v in xs)
        self.series.append({'t':'bar','x':[float(v) for v in xs] if num else list(range(len(xs))),'y':self._l(h),'w':width,'c':_col(color, ''),'l':label or '','lab':None if num else [str(v) for v in xs]})
    def hist(self, data, bins=10, color=None, **kw):
        d = self._l(data); lo, hi = min(d), max(d)
        if hi == lo: hi = lo + 1
        n = int(bins); w = (hi - lo) / n; cnt = [0] * n
        for v in d:
            i = min(n - 1, int((v - lo) / w)); cnt[i] += 1
        self.series.append({'t':'bar','x':[lo + w * (i + 0.5) for i in range(n)],'y':cnt,'w':w,'c':_col(color, ''),'l':''})
        return cnt
    def text(self, x, y, s, color=None, **kw): self.texts.append({'x':float(x),'y':float(y),'s':str(s),'c':_col(color, '')})
    def arrow(self, x, y, dx, dy, **kw): self.arrows.append([x, y, dx, dy])
    def title(self, s): self.title_ = str(s)
    def xlabel(self, s): self.xl = str(s)
    def ylabel(self, s): self.yl = str(s)
    def grid(self, b=True, **kw): self.grid_ = bool(b)
    def axis(self, a=None):
        if a == 'off': self.ax = 'off'
        elif a == 'on': self.ax = None
        elif a is not None: self.ax = [float(v) for v in a]
        return self.ax
    def xlim(self, a, b=None):
        if b is None: a, b = a
        cur = self.ax if isinstance(self.ax, list) else [None, None, None, None]
        self.ax = [a, b, cur[2], cur[3]]
    def ylim(self, a, b=None):
        if b is None: a, b = a
        cur = self.ax if isinstance(self.ax, list) else [None, None, None, None]
        self.ax = [cur[0], cur[1], a, b]
    def show(self, *a, **k):
        _emit({'k':'plot','s':self.series,'t':self.texts,'ti':self.title_,'xl':self.xl,'yl':self.yl,'ax':self.ax,'g':self.grid_,'ar':self.arrows})
        _flush(); self.clf()
    def legend(self, *a, **k): pass
    def figure(self, *a, **k): return self
    def subplots(self, *a, **k): return self, self
    def savefig(self, *a, **k): self.show()
    def tight_layout(self, *a, **k): pass
    def set_title(self, s): self.title(s)
    def set_xlabel(self, s): self.xlabel(s)
    def set_ylabel(self, s): self.ylabel(s)

_plt = _Plt()
mpl = types.ModuleType('matplotlib'); pyplot = types.ModuleType('matplotlib.pyplot')
for _n in dir(_Plt):
    if not _n.startswith('_'):
        setattr(pyplot, _n, getattr(_plt, _n))
mpl.pyplot = pyplot; mpl.use = lambda *a, **k: None
sys.modules['matplotlib'] = mpl; sys.modules['matplotlib.pyplot'] = pyplot

# ---------- kandinsky (NumWorks, 320×222) ----------
kd = types.ModuleType('kandinsky')
def _kc(*c):
    if len(c) == 1: return _col(c[0])
    return _col(c)
kd.color = lambda r, g=None, b=None: (r, g, b) if g is not None else r
kd.fill_rect = lambda x, y, w, h, c: _emit({'k':'R','x':x,'y':y,'w':w,'h':h,'c':_kc(c),'scr':[320, 222]})
kd.set_pixel = lambda x, y, c: _emit({'k':'R','x':x,'y':y,'w':1,'h':1,'c':_kc(c),'scr':[320, 222]})
kd.get_pixel = lambda x, y: (255, 255, 255)
kd.draw_string = lambda s, x, y, c=(0, 0, 0), bg=(255, 255, 255), *a: _emit({'k':'S','x':x,'y':y,'s':str(s),'c':_kc(c),'bg':_kc(bg),'z':16,'scr':[320, 222]})
sys.modules['kandinsky'] = kd

# ---------- casioplot (Casio, 384×192) ----------
cp = types.ModuleType('casioplot')
cp.set_pixel = lambda x, y, c=(0, 0, 0): _emit({'k':'R','x':x,'y':y,'w':1,'h':1,'c':_kc(c),'scr':[384, 192]})
cp.get_pixel = lambda x, y: (255, 255, 255)
cp.draw_string = lambda x, y, s, c=(0, 0, 0), size='medium': _emit({'k':'S','x':x,'y':y,'s':str(s),'c':_kc(c),'bg':None,'z':{'small':10,'medium':14,'large':18}.get(size, 14),'scr':[384, 192]})
cp.clear_screen = lambda: _emit({'k':'clr'})
cp.show_screen = lambda: _flush()
sys.modules['casioplot'] = cp

# ---------- ti_plotlib (TI-84 Plus CE Python, uproszczony) ----------
ti = types.ModuleType('ti_plotlib')
ti.cls = lambda: _plt.clf()
ti.window = lambda a, b, c, d: _plt.axis([a, b, c, d])
ti.grid = lambda *a: _plt.grid(True)
ti.plot = lambda x, y, m='o': _plt.plot(x, y, 'o' if m != '-' else '-')
ti.line = lambda x1, y1, x2, y2, *a: _plt.plot([x1, x2], [y1, y2])
ti.scatter = lambda x, y, m='o': _plt.scatter(x, y)
ti.title = _plt.title
ti.labels = lambda x='', y='', *a: (_plt.xlabel(x), _plt.ylabel(y))
ti.text_at = lambda row, s, *a: _plt.text(0, 0, s)
ti.show_plot = lambda: _plt.show()
ti.color = lambda *a: None
ti.axes = lambda *a: None
sys.modules['ti_plotlib'] = ti

# ---------- ion (klawiatura NumWorks) ----------
ion = types.ModuleType('ion')
ion.keydown = lambda k: False
for _i, _k in enumerate(['KEY_LEFT','KEY_UP','KEY_DOWN','KEY_RIGHT','KEY_OK','KEY_BACK','KEY_HOME','KEY_EXE','KEY_SHIFT','KEY_ALPHA']):
    setattr(ion, _k, _i)
sys.modules['ion'] = ion

# ---------- REPL ----------
def _repl(src):
    try:
        code = compile(src, '<stdin>', 'eval')
    except SyntaxError:
        exec(compile(src, '<stdin>', 'exec'), globals())
    else:
        r = eval(code, globals())
        if r is not None:
            print(repr(r))
    _flush()

def _run(src):
    exec(compile(src, '<skrypt>', 'exec'), globals())
    _flush()
