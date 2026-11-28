/* KalkuGraf – uzupełnienia dla starszych przeglądarek (głównie Safari na starszych iPadach i iPhone'ach).
   Napisane w ES5, ładowane przed aplikacją. Na nowych systemach nic nie zmienia – każda łatka
   jest dodawana tylko wtedy, gdy danej funkcji brakuje. */
(function (w) {
  'use strict';
  var d = w.document, AP = Array.prototype, SP = String.prototype, OP = Object;
  function def(o, k, v) { if (o && !(k in o)) try { OP.defineProperty(o, k, { value: v, writable: true, configurable: true }); } catch (e) { o[k] = v; } }

  /* ---------- obiekty globalne i proste metody ---------- */
  if (typeof w.globalThis === 'undefined') w.globalThis = w;
  def(OP, 'entries', function (o) { return OP.keys(o).map(function (k) { return [k, o[k]]; }); });
  def(OP, 'values', function (o) { return OP.keys(o).map(function (k) { return o[k]; }); });
  def(OP, 'fromEntries', function (it) { var r = {}; Array.from(it).forEach(function (p) { r[p[0]] = p[1]; }); return r; });
  def(OP, 'hasOwn', function (o, k) { return OP.prototype.hasOwnProperty.call(o, k); });
  def(AP, 'flat', function flat(depth) {
    depth = depth === undefined ? 1 : Math.floor(depth);
    return depth < 1 ? AP.slice.call(this) : AP.reduce.call(this, function (a, v) {
      return a.concat(Array.isArray(v) ? flat.call(v, depth - 1) : v); }, []);
  });
  def(AP, 'flatMap', function (f, t) { return AP.map.call(this, f, t).flat(); });
  def(AP, 'at', function (i) { i = Math.trunc(i) || 0; if (i < 0) i += this.length; return this[i]; });
  def(AP, 'findLast', function (f, t) { for (var i = this.length - 1; i >= 0; i--) if (f.call(t, this[i], i, this)) return this[i]; });
  def(AP, 'findLastIndex', function (f, t) { for (var i = this.length - 1; i >= 0; i--) if (f.call(t, this[i], i, this)) return i; return -1; });
  def(SP, 'padStart', function (n, s) { var t = String(this); s = s === undefined ? ' ' : String(s); if (!s || t.length >= n) return t; while (s.length < n - t.length) s += s; return s.slice(0, n - t.length) + t; });
  def(SP, 'padEnd', function (n, s) { var t = String(this); s = s === undefined ? ' ' : String(s); if (!s || t.length >= n) return t; while (s.length < n - t.length) s += s; return t + s.slice(0, n - t.length); });
  def(SP, 'trimStart', function () { return String(this).replace(/^\s+/, ''); });
  def(SP, 'trimEnd', function () { return String(this).replace(/\s+$/, ''); });
  def(SP, 'replaceAll', function (a, b) { return a instanceof RegExp ? this.replace(a, b) : String(this).split(a).join(b); });
  def(SP, 'at', function (i) { i = Math.trunc(i) || 0; if (i < 0) i += this.length; return this.charAt(i) || undefined; });

  /* ---------- Promise, mikrozadania, kopiowanie ---------- */
  if (w.Promise) {
    def(Promise.prototype, 'finally', function (f) { var P = this.constructor || Promise;
      return this.then(function (v) { return P.resolve(f()).then(function () { return v; }); },
        function (e) { return P.resolve(f()).then(function () { throw e; }); }); });
    def(Promise, 'allSettled', function (a) { return Promise.all(Array.from(a).map(function (p) {
      return Promise.resolve(p).then(function (v) { return { status: 'fulfilled', value: v }; },
        function (e) { return { status: 'rejected', reason: e }; }); })); });
  }
  if (!w.queueMicrotask) w.queueMicrotask = function (f) { Promise.resolve().then(f); };
  if (!w.structuredClone) w.structuredClone = function (v) { return v === undefined ? v : JSON.parse(JSON.stringify(v)); };

  /* ---------- BigInt (iOS/iPadOS < 14) – tryb ograniczony: zwykłe liczby ---------- */
  if (typeof w.BigInt === 'undefined') {
    w.BigInt = function (x) { var n = Number(x); if (!isFinite(n)) throw new RangeError('BigInt'); return n < 0 ? Math.ceil(n) : Math.floor(n); };
    w.BigInt.__poly = true;
  }

  /* ---------- matchMedia: addEventListener w Safari < 14 ---------- */
  if (w.MediaQueryList && !MediaQueryList.prototype.addEventListener) {
    MediaQueryList.prototype.addEventListener = function (t, f) { if (t === 'change') this.addListener(f); };
    MediaQueryList.prototype.removeEventListener = function (t, f) { if (t === 'change') this.removeListener(f); };
  }

  /* ---------- ResizeObserver (Safari < 13.1) ---------- */
  if (!w.ResizeObserver) {
    w.ResizeObserver = function (cb) { this.cb = cb; this.els = []; var self = this;
      this.h = function () { if (self.els.length) cb(self.els.map(function (el) {
        return { target: el, contentRect: el.getBoundingClientRect() }; }), self); };
      w.addEventListener('resize', this.h); w.addEventListener('orientationchange', this.h); };
    w.ResizeObserver.prototype.observe = function (el) { if (this.els.indexOf(el) < 0) this.els.push(el); var h = this.h; setTimeout(h, 0); };
    w.ResizeObserver.prototype.unobserve = function (el) { var i = this.els.indexOf(el); if (i >= 0) this.els.splice(i, 1); };
    w.ResizeObserver.prototype.disconnect = function () { this.els = []; w.removeEventListener('resize', this.h); w.removeEventListener('orientationchange', this.h); };
  }

  /* ---------- canvas.toBlob (Safari < 11) ---------- */
  if (w.HTMLCanvasElement && !HTMLCanvasElement.prototype.toBlob) {
    HTMLCanvasElement.prototype.toBlob = function (cb, type, q) { var c = this; setTimeout(function () {
      var b = atob(c.toDataURL(type, q).split(',')[1]), a = new Uint8Array(b.length);
      for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
      cb(new Blob([a], { type: type || 'image/png' })); }, 0); };
  }

  /* ---------- schowek bez navigator.clipboard (Safari < 13.1) ---------- */
  if (!w.navigator.clipboard) {
    try { OP.defineProperty(w.navigator, 'clipboard', { configurable: true, value: { writeText: function (t) {
      return new Promise(function (ok, no) { var a = d.createElement('textarea'); a.value = t; a.setAttribute('readonly', '');
        a.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px'; d.body.appendChild(a);
        var r = d.createRange(); r.selectNodeContents(a); var s = w.getSelection(); s.removeAllRanges(); s.addRange(r);
        a.setSelectionRange(0, t.length); var res = false; try { res = d.execCommand('copy'); } catch (e) {}
        d.body.removeChild(a); res ? ok() : no(new Error('copy')); }); } } }); } catch (e) {}
  }

  /* ---------- Pointer Events z dotyku i myszy (iOS/iPadOS < 13) ---------- */
  if (!w.PointerEvent && w.EventTarget) {
    var MAP = { pointerdown: ['touchstart', 'mousedown'], pointermove: ['touchmove', 'mousemove'],
      pointerup: ['touchend', 'mouseup'], pointercancel: ['touchcancel'] };
    var add = EventTarget.prototype.addEventListener, rem = EventTarget.prototype.removeEventListener;
    var store = typeof WeakMap === 'function' ? new WeakMap() : null, lastTouch = 0;
    var NOSCROLL = '.fig,.mini.bub,.mini .mh';
    function mk(ev, type, src, id, kind, primary) {
      var el = ev.currentTarget && ev.currentTarget.getBoundingClientRect ? ev.currentTarget : ev.target, r = el && el.getBoundingClientRect ? el.getBoundingClientRect() : { left: 0, top: 0 };
      return { type: type, offsetX: src.clientX - r.left, offsetY: src.clientY - r.top, target: ev.target, currentTarget: ev.currentTarget, timeStamp: ev.timeStamp,
        clientX: src.clientX, clientY: src.clientY, pageX: src.pageX, pageY: src.pageY, screenX: src.screenX, screenY: src.screenY,
        pointerId: id, pointerType: kind, isPrimary: primary, button: kind === 'mouse' ? ev.button : 0,
        buttons: type === 'pointerup' ? 0 : 1, width: 1, height: 1, pressure: type === 'pointerup' ? 0 : 0.5,
        altKey: ev.altKey, ctrlKey: ev.ctrlKey, shiftKey: ev.shiftKey, metaKey: ev.metaKey, detail: ev.detail,
        get defaultPrevented() { return ev.defaultPrevented; },
        preventDefault: function () { ev.preventDefault(); }, stopPropagation: function () { ev.stopPropagation(); },
        stopImmediatePropagation: function () { ev.stopImmediatePropagation(); }, composedPath: function () { return ev.composedPath ? ev.composedPath() : []; } };
    }
    function wrap(type, fn) {
      return function (ev) {
        var ctx = this, call = function (e) { return typeof fn === 'function' ? fn.call(ctx, e) : fn.handleEvent(e); };
        if (ev.type.indexOf('touch') === 0) {
          lastTouch = Date.now();
          var el = ev.target && ev.target.closest ? ev.target.closest(NOSCROLL) : null;
          if (el && ev.type === 'touchmove' && ev.cancelable) ev.preventDefault();
          for (var i = 0; i < ev.changedTouches.length; i++) { var t = ev.changedTouches[i];
            call(mk(ev, type, t, t.identifier + 2, 'touch', i === 0 && ev.touches.length <= 1)); }
        } else {
          if (Date.now() - lastTouch < 800) return;
          call(mk(ev, type, ev, 1, 'mouse', true));
        }
      };
    }
    function opts(o) { return o && typeof o === 'object' ? { capture: !!o.capture, once: !!o.once, passive: false } : { capture: !!o, passive: false }; }
    EventTarget.prototype.addEventListener = function (type, fn, o) {
      if (!MAP[type] || !fn) return add.call(this, type, fn, o);
      var w2 = wrap(type, fn), self = this;
      if (store) { var m = store.get(fn) || {}; m[type] = w2; store.set(fn, m); }
      MAP[type].forEach(function (t) { add.call(self, t, w2, opts(o)); });
    };
    EventTarget.prototype.removeEventListener = function (type, fn, o) {
      if (!MAP[type] || !fn) return rem.call(this, type, fn, o);
      var m = store && store.get(fn), w2 = m && m[type], self = this;
      if (w2) MAP[type].forEach(function (t) { rem.call(self, t, w2, opts(o)); });
    };
    /* przy zdarzeniach z dotyku przechwytywanie wskaźnika nie jest potrzebne */
    if (w.Element) { Element.prototype.setPointerCapture = function () {}; Element.prototype.releasePointerCapture = function () {}; Element.prototype.hasPointerCapture = function () { return false; }; }
  }
  if (w.Element) {
    def(Element.prototype, 'setPointerCapture', function () {});
    def(Element.prototype, 'releasePointerCapture', function () {});
    def(Element.prototype, 'hasPointerCapture', function () { return false; });
  }

  /* ---------- flex gap (Safari < 14.1) → klasa .nfg i zastępcze marginesy z compat.css ---------- */
  try {
    var f = d.createElement('div'); f.style.cssText = 'display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden';
    f.appendChild(d.createElement('div')); f.appendChild(d.createElement('div'));
    d.documentElement.appendChild(f); var ok = f.scrollHeight === 1; d.documentElement.removeChild(f);
    if (!ok) d.documentElement.className += ' nfg';
  } catch (e) {}

  /* ---------- znaczniki systemu dla CSS ---------- */
  var ua = navigator.userAgent, ipad = /iPad/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (ipad) d.documentElement.className += ' ipad';
  if (w.BigInt.__poly) d.documentElement.className += ' nobigint';
})(window);
