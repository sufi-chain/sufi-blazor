import { V as ye, E as v, D as L, S as ve, s as be, h as Ve, F as Se, c as ke, R as we, a as P, b as f, W as _e, l as ze, g as Ce, d as w, e as Ke, f as je, P as He, i as Qe, j as Je, k as ee, m as Ge, r as Ue, C as E, n as Me, o as Ye, p as Ze, q as Xe, t as et, u as tt, v as it, w as nt, x as st, y as ue, z as rt, A as lt, B as ot, G as at, H as ct } from "../chunks/index-DrKr9VzA.js";
class fe {
  constructor(e, i, n) {
    this.from = e, this.to = i, this.diagnostic = n;
  }
}
class A {
  constructor(e, i, n) {
    this.diagnostics = e, this.panel = i, this.selected = n;
  }
  static init(e, i, n) {
    let s = n.facet(M).markerFilter;
    s && (e = s(e, n));
    let r = e.slice().sort((x, m) => x.from - m.from || x.to - m.to), l = new we(), o = [], a = 0, c = n.doc.iter(), h = 0, d = n.doc.length;
    for (let x = 0; ; ) {
      let m = x == r.length ? null : r[x];
      if (!m && !o.length)
        break;
      let y, p;
      if (o.length)
        y = a, p = o.reduce((u, C) => Math.min(u, C.to), m && m.from > y ? m.from : 1e8);
      else {
        if (y = m.from, y > d)
          break;
        p = m.to, o.push(m), x++;
      }
      for (; x < r.length; ) {
        let u = r[x];
        if (u.from == y && (u.to > u.from || u.to == y))
          o.push(u), x++, p = Math.min(u.to, p);
        else {
          p = Math.min(u.from, p);
          break;
        }
      }
      p = Math.min(p, d);
      let T = !1;
      if (o.some((u) => u.from == y && (u.to == p || p == d)) && (T = y == p, !T && p - y < 10)) {
        let u = y - (h + c.value.length);
        u > 0 && (c.next(u), h = y);
        for (let C = y; ; ) {
          if (C >= p) {
            T = !0;
            break;
          }
          if (!c.lineBreak && h + c.value.length > C)
            break;
          C = h + c.value.length, h += c.value.length, c.next();
        }
      }
      let ce = wt(o);
      if (T)
        l.add(y, y, L.widget({
          widget: new vt(ce),
          diagnostics: o.slice()
        }));
      else {
        let u = o.reduce((C, he) => he.markClass ? C + " " + he.markClass : C, "");
        l.add(y, p, L.mark({
          class: "cm-lintRange cm-lintRange-" + ce + u,
          diagnostics: o.slice(),
          inclusiveEnd: o.some((C) => C.to > p)
        }));
      }
      if (a = p, a == d)
        break;
      for (let u = 0; u < o.length; u++)
        o[u].to <= a && o.splice(u--, 1);
    }
    let g = l.finish();
    return new A(g, i, O(g));
  }
}
function O(t, e = null, i = 0) {
  let n = null;
  return t.between(i, 1e9, (s, r, { spec: l }) => {
    if (!(e && l.diagnostics.indexOf(e) < 0))
      if (!n)
        n = new fe(s, r, e || l.diagnostics[0]);
      else {
        if (l.diagnostics.indexOf(n.diagnostic) < 0)
          return !1;
        n = new fe(n.from, r, n.diagnostic);
      }
  }), n;
}
function ht(t, e) {
  let i = e.pos, n = e.end || i, s = t.state.facet(M).hideOn(t, i, n);
  if (s != null)
    return s;
  let r = t.startState.doc.lineAt(e.pos);
  return !!(t.effects.some((l) => l.is(ne)) || t.changes.touchesRange(r.from, Math.max(r.to, n)));
}
function ut(t, e) {
  return t.field(k, !1) ? e : e.concat(P.appendConfig.of(Ae));
}
function ft(t, e) {
  return {
    effects: ut(t, [ne.of(e)])
  };
}
const ne = /* @__PURE__ */ P.define(), Le = /* @__PURE__ */ P.define(), Te = /* @__PURE__ */ P.define(), k = /* @__PURE__ */ ve.define({
  create() {
    return new A(L.none, null, null);
  },
  update(t, e) {
    if (e.docChanged && t.diagnostics.size) {
      let i = t.diagnostics.map(e.changes), n = null, s = t.panel;
      if (t.selected) {
        let r = e.changes.mapPos(t.selected.from, 1);
        n = O(i, t.selected.diagnostic, r) || O(i, null, r);
      }
      !i.size && s && e.state.facet(M).autoPanel && (s = null), t = new A(i, s, n);
    }
    for (let i of e.effects)
      if (i.is(ne)) {
        let n = e.state.facet(M).autoPanel ? i.value.length ? j.open : null : t.panel;
        t = A.init(i.value, n, e.state);
      } else i.is(Le) ? t = new A(t.diagnostics, i.value ? j.open : null, t.selected) : i.is(Te) && (t = new A(t.diagnostics, t.panel, i.value));
    return t;
  },
  provide: (t) => [
    be.from(t, (e) => e.panel),
    v.decorations.from(t, (e) => e.diagnostics)
  ]
}), dt = /* @__PURE__ */ L.mark({ class: "cm-lintRange cm-lintRange-active" });
function mt(t, e, i) {
  let { diagnostics: n } = t.state.field(k), s, r = -1, l = -1;
  n.between(e - (i < 0 ? 1 : 0), e + (i > 0 ? 1 : 0), (a, c, { spec: h }) => {
    if (e >= a && e <= c && (a == c || (e > a || i > 0) && (e < c || i < 0)))
      return s = h.diagnostics, r = a, l = c, !1;
  });
  let o = t.state.facet(M).tooltipFilter;
  return s && o && (s = o(s, t.state)), s ? {
    pos: r,
    end: l,
    above: !0,
    create() {
      return { dom: gt(t, s) };
    }
  } : null;
}
function gt(t, e) {
  return f("ul", { class: "cm-tooltip-lint" }, e.map((i) => Re(t, i, !1)));
}
const de = (t) => {
  let e = t.state.field(k, !1);
  return !e || !e.panel ? !1 : (t.dispatch({ effects: Le.of(!1) }), !0);
}, pt = /* @__PURE__ */ ye.fromClass(class {
  constructor(t) {
    this.view = t, this.timeout = -1, this.set = !0;
    let { delay: e } = t.state.facet(M);
    this.lintTime = Date.now() + e, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, e);
  }
  run() {
    clearTimeout(this.timeout);
    let t = Date.now();
    if (t < this.lintTime - 10)
      this.timeout = setTimeout(this.run, this.lintTime - t);
    else {
      this.set = !1;
      let { state: e } = this.view, { sources: i } = e.facet(M);
      i.length && xt(i.map((n) => Promise.resolve(n(this.view))), (n) => {
        this.view.state.doc == e.doc && this.view.dispatch(ft(this.view.state, n.reduce((s, r) => s.concat(r))));
      }, (n) => {
        ze(this.view.state, n);
      });
    }
  }
  update(t) {
    let e = t.state.facet(M);
    (t.docChanged || e != t.startState.facet(M) || e.needsRefresh && e.needsRefresh(t)) && (this.lintTime = Date.now() + e.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, e.delay)));
  }
  force() {
    this.set && (this.lintTime = Date.now(), this.run());
  }
  destroy() {
    clearTimeout(this.timeout);
  }
});
function xt(t, e, i) {
  let n = [], s = -1;
  for (let r of t)
    r.then((l) => {
      n.push(l), clearTimeout(s), n.length == t.length ? e(n) : s = setTimeout(() => e(n), 200);
    }, i);
}
const M = /* @__PURE__ */ Se.define({
  combine(t) {
    return {
      sources: t.map((e) => e.source).filter((e) => e != null),
      ...ke(t.map((e) => e.config), {
        delay: 750,
        markerFilter: null,
        tooltipFilter: null,
        needsRefresh: null,
        hideOn: () => null
      }, {
        delay: Math.max,
        markerFilter: me,
        tooltipFilter: me,
        needsRefresh: (e, i) => e ? i ? (n) => e(n) || i(n) : e : i,
        hideOn: (e, i) => e ? i ? (n, s, r) => e(n, s, r) || i(n, s, r) : e : i,
        autoPanel: (e, i) => e || i
      })
    };
  }
});
function me(t, e) {
  return t ? e ? (i, n) => e(t(i, n), n) : t : e;
}
function yt(t, e = {}) {
  return [
    M.of({ source: t, config: e }),
    pt,
    Ae
  ];
}
function Ee(t) {
  let e = [];
  if (t)
    e: for (let { name: i } of t) {
      for (let n = 0; n < i.length; n++) {
        let s = i[n];
        if (/[a-zA-Z]/.test(s) && !e.some((r) => r.toLowerCase() == s.toLowerCase())) {
          e.push(s);
          continue e;
        }
      }
      e.push("");
    }
  return e;
}
function Re(t, e, i) {
  var n;
  let s = i ? Ee(e.actions) : [];
  return f("li", { class: "cm-diagnostic cm-diagnostic-" + e.severity }, f("span", { class: "cm-diagnosticText" }, e.renderMessage ? e.renderMessage(t) : e.message), (n = e.actions) === null || n === void 0 ? void 0 : n.map((r, l) => {
    let o = !1, a = (x) => {
      if (x.preventDefault(), o)
        return;
      o = !0;
      let m = O(t.state.field(k).diagnostics, e);
      m && r.apply(t, m.from, m.to);
    }, { name: c } = r, h = s[l] ? c.indexOf(s[l]) : -1, d = h < 0 ? c : [
      c.slice(0, h),
      f("u", c.slice(h, h + 1)),
      c.slice(h + 1)
    ], g = r.markClass ? " " + r.markClass : "";
    return f("button", {
      type: "button",
      class: "cm-diagnosticAction" + g,
      onclick: a,
      onmousedown: a,
      "aria-label": ` Action: ${c}${h < 0 ? "" : ` (access key "${s[l]})"`}.`
    }, d);
  }), e.source && f("div", { class: "cm-diagnosticSource" }, e.source));
}
class vt extends _e {
  constructor(e) {
    super(), this.sev = e;
  }
  eq(e) {
    return e.sev == this.sev;
  }
  toDOM() {
    return f("span", { class: "cm-lintPoint cm-lintPoint-" + this.sev });
  }
}
class ge {
  constructor(e, i) {
    this.diagnostic = i, this.id = "item_" + Math.floor(Math.random() * 4294967295).toString(16), this.dom = Re(e, i, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option");
  }
}
class j {
  constructor(e) {
    this.view = e, this.items = [];
    let i = (s) => {
      if (!(s.ctrlKey || s.altKey || s.metaKey)) {
        if (s.keyCode == 27)
          de(this.view), this.view.focus();
        else if (s.keyCode == 38 || s.keyCode == 33)
          this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
        else if (s.keyCode == 40 || s.keyCode == 34)
          this.moveSelection((this.selectedIndex + 1) % this.items.length);
        else if (s.keyCode == 36)
          this.moveSelection(0);
        else if (s.keyCode == 35)
          this.moveSelection(this.items.length - 1);
        else if (s.keyCode == 13)
          this.view.focus();
        else if (s.keyCode >= 65 && s.keyCode <= 90 && this.selectedIndex >= 0) {
          let { diagnostic: r } = this.items[this.selectedIndex], l = Ee(r.actions);
          for (let o = 0; o < l.length; o++)
            if (l[o].toUpperCase().charCodeAt(0) == s.keyCode) {
              let a = O(this.view.state.field(k).diagnostics, r);
              a && r.actions[o].apply(e, a.from, a.to);
            }
        } else
          return;
        s.preventDefault();
      }
    }, n = (s) => {
      for (let r = 0; r < this.items.length; r++)
        this.items[r].dom.contains(s.target) && this.moveSelection(r);
    };
    this.list = f("ul", {
      tabIndex: 0,
      role: "listbox",
      "aria-label": this.view.state.phrase("Diagnostics"),
      onkeydown: i,
      onclick: n
    }), this.dom = f("div", { class: "cm-panel-lint" }, this.list, f("button", {
      type: "button",
      name: "close",
      "aria-label": this.view.state.phrase("close"),
      onclick: () => de(this.view)
    }, "×")), this.update();
  }
  get selectedIndex() {
    let e = this.view.state.field(k).selected;
    if (!e)
      return -1;
    for (let i = 0; i < this.items.length; i++)
      if (this.items[i].diagnostic == e.diagnostic)
        return i;
    return -1;
  }
  update() {
    let { diagnostics: e, selected: i } = this.view.state.field(k), n = 0, s = !1, r = null, l = /* @__PURE__ */ new Set();
    for (e.between(0, this.view.state.doc.length, (o, a, { spec: c }) => {
      for (let h of c.diagnostics) {
        if (l.has(h))
          continue;
        l.add(h);
        let d = -1, g;
        for (let x = n; x < this.items.length; x++)
          if (this.items[x].diagnostic == h) {
            d = x;
            break;
          }
        d < 0 ? (g = new ge(this.view, h), this.items.splice(n, 0, g), s = !0) : (g = this.items[d], d > n && (this.items.splice(n, d - n), s = !0)), i && g.diagnostic == i.diagnostic ? g.dom.hasAttribute("aria-selected") || (g.dom.setAttribute("aria-selected", "true"), r = g) : g.dom.hasAttribute("aria-selected") && g.dom.removeAttribute("aria-selected"), n++;
      }
    }); n < this.items.length && !(this.items.length == 1 && this.items[0].diagnostic.from < 0); )
      s = !0, this.items.pop();
    this.items.length == 0 && (this.items.push(new ge(this.view, {
      from: -1,
      to: -1,
      severity: "info",
      message: this.view.state.phrase("No diagnostics")
    })), s = !0), r ? (this.list.setAttribute("aria-activedescendant", r.id), this.view.requestMeasure({
      key: this,
      read: () => ({ sel: r.dom.getBoundingClientRect(), panel: this.list.getBoundingClientRect() }),
      write: ({ sel: o, panel: a }) => {
        let c = a.height / this.list.offsetHeight;
        o.top < a.top ? this.list.scrollTop -= (a.top - o.top) / c : o.bottom > a.bottom && (this.list.scrollTop += (o.bottom - a.bottom) / c);
      }
    })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), s && this.sync();
  }
  sync() {
    let e = this.list.firstChild;
    function i() {
      let n = e;
      e = n.nextSibling, n.remove();
    }
    for (let n of this.items)
      if (n.dom.parentNode == this.list) {
        for (; e != n.dom; )
          i();
        e = n.dom.nextSibling;
      } else
        this.list.insertBefore(n.dom, e);
    for (; e; )
      i();
  }
  moveSelection(e) {
    if (this.selectedIndex < 0)
      return;
    let i = this.view.state.field(k), n = O(i.diagnostics, this.items[e].diagnostic);
    n && this.view.dispatch({
      selection: { anchor: n.from, head: n.to },
      scrollIntoView: !0,
      effects: Te.of(n)
    });
  }
  static open(e) {
    return new j(e);
  }
}
function bt(t, e = 'viewBox="0 0 40 40"') {
  return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${e}>${encodeURIComponent(t)}</svg>')`;
}
function _(t) {
  return bt(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${t}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"');
}
const St = /* @__PURE__ */ v.baseTheme({
  ".cm-diagnostic": {
    padding: "3px 6px 3px 8px",
    marginLeft: "-1px",
    display: "block",
    whiteSpace: "pre-wrap"
  },
  ".cm-diagnostic-error": { borderLeft: "5px solid #d11" },
  ".cm-diagnostic-warning": { borderLeft: "5px solid orange" },
  ".cm-diagnostic-info": { borderLeft: "5px solid #999" },
  ".cm-diagnostic-hint": { borderLeft: "5px solid #66d" },
  ".cm-diagnosticAction": {
    font: "inherit",
    border: "none",
    padding: "2px 4px",
    backgroundColor: "#444",
    color: "white",
    borderRadius: "3px",
    marginLeft: "8px",
    cursor: "pointer"
  },
  ".cm-diagnosticSource": {
    fontSize: "70%",
    opacity: 0.7
  },
  ".cm-lintRange": {
    backgroundPosition: "left bottom",
    backgroundRepeat: "repeat-x",
    paddingBottom: "0.7px"
  },
  ".cm-lintRange-error": { backgroundImage: /* @__PURE__ */ _("#f11") },
  ".cm-lintRange-warning": { backgroundImage: /* @__PURE__ */ _("orange") },
  ".cm-lintRange-info": { backgroundImage: /* @__PURE__ */ _("#999") },
  ".cm-lintRange-hint": { backgroundImage: /* @__PURE__ */ _("#66d") },
  ".cm-lintRange-active": { backgroundColor: "#ffdd9980" },
  ".cm-tooltip-lint": {
    padding: 0,
    margin: 0
  },
  ".cm-lintPoint": {
    position: "relative",
    "&:after": {
      content: '""',
      position: "absolute",
      bottom: 0,
      left: "-2px",
      borderLeft: "3px solid transparent",
      borderRight: "3px solid transparent",
      borderBottom: "4px solid #d11"
    }
  },
  ".cm-lintPoint-warning": {
    "&:after": { borderBottomColor: "orange" }
  },
  ".cm-lintPoint-info": {
    "&:after": { borderBottomColor: "#999" }
  },
  ".cm-lintPoint-hint": {
    "&:after": { borderBottomColor: "#66d" }
  },
  ".cm-panel.cm-panel-lint": {
    position: "relative",
    "& ul": {
      maxHeight: "100px",
      overflowY: "auto",
      "& [aria-selected]": {
        backgroundColor: "#ddd",
        "& u": { textDecoration: "underline" }
      },
      "&:focus [aria-selected]": {
        background_fallback: "#bdf",
        backgroundColor: "Highlight",
        color_fallback: "white",
        color: "HighlightText"
      },
      "& u": { textDecoration: "none" },
      padding: 0,
      margin: 0
    },
    "& [name=close]": {
      position: "absolute",
      top: "0",
      right: "2px",
      background: "inherit",
      border: "none",
      font: "inherit",
      padding: 0,
      margin: 0
    }
  },
  "&dark .cm-lintRange-active": { backgroundColor: "#86714a80" },
  "&dark .cm-panel.cm-panel-lint ul": {
    "& [aria-selected]": {
      backgroundColor: "#2e343e"
    }
  }
});
function kt(t) {
  return t == "error" ? 4 : t == "warning" ? 3 : t == "info" ? 2 : 1;
}
function wt(t) {
  let e = "hint", i = 1;
  for (let n of t) {
    let s = kt(n.severity);
    s > i && (i = s, e = n.severity);
  }
  return e;
}
const Ct = /* @__PURE__ */ Ve(mt, { hideOn: ht }), Ae = [
  k,
  /* @__PURE__ */ v.decorations.compute([k], (t) => {
    let { selected: e, panel: i } = t.field(k);
    return !e || !i || e.from == e.to ? L.none : L.set([
      dt.range(e.from, e.to)
    ]);
  }),
  Ct,
  St
], pe = typeof String.prototype.normalize == "function" ? (t) => t.normalize("NFKD") : (t) => t;
class I {
  /**
  Create a text cursor. The query is the search string, `from` to
  `to` provides the region to search.
  
  When `normalize` is given, it will be called, on both the query
  string and the content it is matched against, before comparing.
  You can, for example, create a case-insensitive search by
  passing `s => s.toLowerCase()`.
  
  Text is always normalized with
  [`.normalize("NFKD")`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/normalize)
  (when supported).
  */
  constructor(e, i, n = 0, s = e.length, r, l) {
    this.test = l, this.value = { from: 0, to: 0, precise: !1 }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = e.iterRange(n, s), this.bufferStart = n, this.normalize = r ? (o) => r(pe(o)) : pe, this.query = this.normalize(i);
  }
  peek() {
    if (this.bufferPos == this.buffer.length) {
      if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done)
        return -1;
      this.bufferPos = 0, this.buffer = this.iter.value;
    }
    return Qe(this.buffer, this.bufferPos);
  }
  /**
  Look for the next match. Updates the iterator's
  [`value`](https://codemirror.net/6/docs/ref/#search.SearchCursor.value) and
  [`done`](https://codemirror.net/6/docs/ref/#search.SearchCursor.done) properties. Should be called
  at least once before using the cursor.
  */
  next() {
    for (; this.matches.length; )
      this.matches.pop();
    return this.nextOverlapping();
  }
  /**
  The `next` method will ignore matches that partially overlap a
  previous match. This method behaves like `next`, but includes
  such matches.
  */
  nextOverlapping() {
    for (; ; ) {
      let e = this.peek();
      if (e < 0)
        return this.done = !0, this;
      let i = Ge(e), n = this.bufferStart + this.bufferPos;
      this.bufferPos += Je(e);
      let s = this.normalize(i);
      if (s.length)
        for (let r = 0, l = n, o = !0; ; r++) {
          let a = s.charCodeAt(r), c = this.match(a, l, o, this.bufferPos + this.bufferStart, r == s.length - 1);
          if (c)
            return this.value = c, this;
          if (r == s.length - 1)
            break;
          o && r < i.length && i.charCodeAt(r) == a ? l++ : o = !1;
        }
    }
  }
  match(e, i, n, s, r) {
    let l = null;
    for (let o = 0; o < this.matches.length; ) {
      let a = this.matches[o], c = !1;
      this.query.charCodeAt(a.index) == e && (a.index == this.query.length - 1 ? l = { from: a.from, to: s, precise: r && a.precise } : (a.index++, c = !0)), c ? o++ : this.matches.splice(o, 1);
    }
    return this.query.charCodeAt(0) == e && (this.query.length == 1 ? l = { from: i, to: s, precise: n && r } : this.matches.push({ from: i, index: 1, precise: n })), l && this.test && !this.test(l.from, l.to, this.buffer, this.bufferStart) && (l = null), l;
  }
}
typeof Symbol < "u" && (I.prototype[Symbol.iterator] = function() {
  return this;
});
const Pe = { from: -1, to: -1, match: /* @__PURE__ */ /.*/.exec(""), precise: !0 }, se = "gm" + (/x/.unicode == null ? "" : "u");
class Fe {
  /**
  Create a cursor that will search the given range in the given
  document. `query` should be the raw pattern (as you'd pass it to
  `new RegExp`).
  */
  constructor(e, i, n, s = 0, r = e.length) {
    if (this.text = e, this.to = r, this.curLine = "", this.done = !1, this.value = Pe, /\\[sWDnr]|\n|\r|\[\^/.test(i))
      return new De(e, i, n, s, r);
    this.re = new RegExp(i, se + (n?.ignoreCase ? "i" : "")), this.test = n?.test, this.iter = e.iter();
    let l = e.lineAt(s);
    this.curLineStart = l.from, this.matchPos = H(e, s), this.getLine(this.curLineStart);
  }
  getLine(e) {
    this.iter.next(e), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next());
  }
  nextLine() {
    this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0);
  }
  /**
  Move to the next match, if there is one.
  */
  next() {
    for (let e = this.matchPos - this.curLineStart; ; ) {
      this.re.lastIndex = e;
      let i = this.matchPos <= this.to && this.re.exec(this.curLine);
      if (i) {
        let n = this.curLineStart + i.index, s = n + i[0].length;
        if (this.matchPos = H(this.text, s + (n == s ? 1 : 0)), n == this.curLineStart + this.curLine.length && this.nextLine(), (n < s || n > this.value.to) && (!this.test || this.test(n, s, i)))
          return this.value = { from: n, to: s, precise: !0, match: i }, this;
        e = this.matchPos - this.curLineStart;
      } else if (this.curLineStart + this.curLine.length < this.to)
        this.nextLine(), e = 0;
      else
        return this.done = !0, this;
    }
  }
}
const Z = /* @__PURE__ */ new WeakMap();
class W {
  constructor(e, i) {
    this.from = e, this.text = i;
  }
  get to() {
    return this.from + this.text.length;
  }
  static get(e, i, n) {
    let s = Z.get(e);
    if (!s || s.from >= n || s.to <= i) {
      let o = new W(i, e.sliceString(i, n));
      return Z.set(e, o), o;
    }
    if (s.from == i && s.to == n)
      return s;
    let { text: r, from: l } = s;
    return l > i && (r = e.sliceString(i, l) + r, l = i), s.to < n && (r += e.sliceString(s.to, n)), Z.set(e, new W(l, r)), new W(i, r.slice(i - l, n - l));
  }
}
class De {
  constructor(e, i, n, s, r) {
    this.text = e, this.to = r, this.done = !1, this.value = Pe, this.matchPos = H(e, s), this.re = new RegExp(i, se + (n?.ignoreCase ? "i" : "")), this.test = n?.test, this.flat = W.get(e, s, this.chunkEnd(
      s + 5e3
      /* Chunk.Base */
    ));
  }
  chunkEnd(e) {
    return e >= this.to ? this.to : this.text.lineAt(e).to;
  }
  next() {
    for (; ; ) {
      let e = this.re.lastIndex = this.matchPos - this.flat.from, i = this.re.exec(this.flat.text);
      if (i && !i[0] && i.index == e && (this.re.lastIndex = e + 1, i = this.re.exec(this.flat.text)), i) {
        let n = this.flat.from + i.index, s = n + i[0].length;
        if ((this.flat.to >= this.to || i.index + i[0].length <= this.flat.text.length - 10) && (!this.test || this.test(n, s, i)))
          return this.value = { from: n, to: s, precise: !0, match: i }, this.matchPos = H(this.text, s + (n == s ? 1 : 0)), this;
      }
      if (this.flat.to == this.to)
        return this.done = !0, this;
      this.flat = W.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + this.flat.text.length * 2));
    }
  }
}
typeof Symbol < "u" && (Fe.prototype[Symbol.iterator] = De.prototype[Symbol.iterator] = function() {
  return this;
});
function Mt(t) {
  try {
    return new RegExp(t, se), !0;
  } catch {
    return !1;
  }
}
function H(t, e) {
  if (e >= t.length)
    return e;
  let i = t.lineAt(e), n;
  for (; e < i.to && (n = i.text.charCodeAt(e - i.from)) >= 56320 && n < 57344; )
    e++;
  return e;
}
const Lt = (t) => {
  let e = Ke(t, "cm-goto-line");
  if (e) {
    let l = e.dom.querySelector("input[type=text]");
    return l && l.select(), !0;
  }
  let { state: i } = t, n = String(i.doc.lineAt(t.state.selection.main.head).number), { close: s, result: r } = je(t, {
    class: "cm-goto-line",
    label: i.phrase("Go to line"),
    input: { type: "text", name: "line", value: n },
    focus: !0,
    submitLabel: i.phrase("go")
  });
  return r.then((l) => {
    let o = l && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(l.elements.line.value);
    if (!o) {
      t.dispatch({ effects: s });
      return;
    }
    let a = i.doc.lineAt(i.selection.main.head), [, c, h, d, g] = o, x = d ? +d.slice(1) : 0, m = h ? +h : a.number;
    if (h && g) {
      let T = m / 100;
      c && (T = T * (c == "-" ? -1 : 1) + a.number / i.doc.lines), m = Math.round(i.doc.lines * T);
    } else h && c && (m = m * (c == "-" ? -1 : 1) + a.number);
    let y = i.doc.line(Math.max(1, Math.min(i.doc.lines, m))), p = w.cursor(y.from + Math.max(0, Math.min(x, y.length)));
    t.dispatch({
      effects: [s, v.scrollIntoView(p.from, { y: "center" })],
      selection: p
    });
  }), !0;
}, Tt = ({ state: t, dispatch: e }) => {
  let { selection: i } = t, n = w.create(i.ranges.map((s) => t.wordAt(s.head) || w.cursor(s.head)), i.mainIndex);
  return n.eq(i) ? !1 : (e(t.update({ selection: n })), !0);
};
function Et(t, e) {
  let { main: i, ranges: n } = t.selection, s = t.wordAt(i.head), r = s && s.from == i.from && s.to == i.to;
  for (let l = !1, o = new I(t.doc, e, n[n.length - 1].to); ; )
    if (o.next(), o.done) {
      if (l)
        return null;
      o = new I(t.doc, e, 0, Math.max(0, n[n.length - 1].from - 1)), l = !0;
    } else {
      if (l && n.some((a) => a.from == o.value.from))
        continue;
      if (r) {
        let a = t.wordAt(o.value.from);
        if (!a || a.from != o.value.from || a.to != o.value.to)
          continue;
      }
      return o.value;
    }
}
const Rt = ({ state: t, dispatch: e }) => {
  let { ranges: i } = t.selection;
  if (i.some((r) => r.from === r.to))
    return Tt({ state: t, dispatch: e });
  let n = t.sliceDoc(i[0].from, i[0].to);
  if (t.selection.ranges.some((r) => t.sliceDoc(r.from, r.to) != n))
    return !1;
  let s = Et(t, n);
  return s ? (e(t.update({
    selection: t.selection.addRange(w.range(s.from, s.to), !1),
    effects: v.scrollIntoView(s.to)
  })), !0) : !1;
}, q = /* @__PURE__ */ Se.define({
  combine(t) {
    return ke(t, {
      top: !1,
      caseSensitive: !1,
      literal: !1,
      regexp: !1,
      wholeWord: !1,
      createPanel: (e) => new zt(e),
      scrollToMatch: (e) => v.scrollIntoView(e)
    });
  }
});
class We {
  /**
  Create a query object.
  */
  constructor(e) {
    this.search = e.search, this.caseSensitive = !!e.caseSensitive, this.literal = !!e.literal, this.regexp = !!e.regexp, this.replace = e.replace || "", this.valid = !!this.search && (!this.regexp || Mt(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!e.wholeWord, this.test = e.test;
  }
  /**
  @internal
  */
  unquote(e) {
    return this.literal ? e : e.replace(/\\([nrt\\])/g, (i, n) => n == "n" ? `
` : n == "r" ? "\r" : n == "t" ? "	" : "\\");
  }
  /**
  Compare this query to another query.
  */
  eq(e) {
    return this.search == e.search && this.replace == e.replace && this.caseSensitive == e.caseSensitive && this.regexp == e.regexp && this.wholeWord == e.wholeWord && this.test == e.test;
  }
  /**
  @internal
  */
  create() {
    return this.regexp ? new Ot(this) : new Ft(this);
  }
  /**
  Get a search cursor for this query, searching through the given
  range in the given state.
  */
  getCursor(e, i = 0, n) {
    let s = e.doc ? e : ee.create({ doc: e });
    return n == null && (n = s.doc.length), this.regexp ? D(this, s, i, n) : F(this, s, i, n);
  }
}
class Oe {
  constructor(e) {
    this.spec = e;
  }
}
function At(t, e, i) {
  return (n, s, r, l) => {
    if (i && !i(n, s, r, l))
      return !1;
    let o = n >= l && s <= l + r.length ? r.slice(n - l, s - l) : e.doc.sliceString(n, s);
    return t(o, e, n, s);
  };
}
function F(t, e, i, n) {
  let s;
  return t.wholeWord && (s = Pt(e.doc, e.charCategorizer(e.selection.main.head))), t.test && (s = At(t.test, e, s)), new I(e.doc, t.unquoted, i, n, t.caseSensitive ? void 0 : (r) => r.toLowerCase(), s);
}
function Pt(t, e) {
  return (i, n, s, r) => ((r > i || r + s.length < n) && (r = Math.max(0, i - 2), s = t.sliceString(r, Math.min(t.length, n + 2))), (e(Q(s, i - r)) != E.Word || e(J(s, i - r)) != E.Word) && (e(J(s, n - r)) != E.Word || e(Q(s, n - r)) != E.Word));
}
class Ft extends Oe {
  constructor(e) {
    super(e);
  }
  nextMatch(e, i, n) {
    let s = F(this.spec, e, n, e.doc.length).nextOverlapping();
    if (s.done) {
      let r = Math.min(e.doc.length, i + this.spec.unquoted.length);
      s = F(this.spec, e, 0, r).nextOverlapping();
    }
    return s.done || s.value.from == i && s.value.to == n ? null : s.value;
  }
  // Searching in reverse is, rather than implementing an inverted search
  // cursor, done by scanning chunk after chunk forward.
  prevMatchInRange(e, i, n) {
    for (let s = n; ; ) {
      let r = Math.max(i, s - 1e4 - this.spec.unquoted.length), l = F(this.spec, e, r, s), o = null;
      for (; !l.nextOverlapping().done; )
        o = l.value;
      if (o)
        return o;
      if (r == i)
        return null;
      s -= 1e4;
    }
  }
  prevMatch(e, i, n) {
    let s = this.prevMatchInRange(e, 0, i);
    return s || (s = this.prevMatchInRange(e, Math.max(0, n - this.spec.unquoted.length), e.doc.length)), s && (s.from != i || s.to != n) ? s : null;
  }
  getReplacement(e) {
    return this.spec.unquote(this.spec.replace);
  }
  matchAll(e, i) {
    let n = F(this.spec, e, 0, e.doc.length), s = [];
    for (; !n.next().done; ) {
      if (s.length >= i)
        return null;
      s.push(n.value);
    }
    return s;
  }
  highlight(e, i, n, s) {
    let r = F(this.spec, e, Math.max(0, i - this.spec.unquoted.length), Math.min(n + this.spec.unquoted.length, e.doc.length));
    for (; !r.next().done; )
      s(r.value.from, r.value.to);
  }
}
function Dt(t, e, i) {
  return (n, s, r) => (!i || i(n, s, r)) && t(r[0], e, n, s);
}
function D(t, e, i, n) {
  let s;
  return t.wholeWord && (s = Wt(e.charCategorizer(e.selection.main.head))), t.test && (s = Dt(t.test, e, s)), new Fe(e.doc, t.search, { ignoreCase: !t.caseSensitive, test: s }, i, n);
}
function Q(t, e) {
  return t.slice(Me(t, e, !1), e);
}
function J(t, e) {
  return t.slice(e, Me(t, e));
}
function Wt(t) {
  return (e, i, n) => !n[0].length || (t(Q(n.input, n.index)) != E.Word || t(J(n.input, n.index)) != E.Word) && (t(J(n.input, n.index + n[0].length)) != E.Word || t(Q(n.input, n.index + n[0].length)) != E.Word);
}
class Ot extends Oe {
  nextMatch(e, i, n) {
    let s = D(this.spec, e, n, e.doc.length).next();
    return s.done && (s = D(this.spec, e, 0, i).next()), s.done ? null : s.value;
  }
  prevMatchInRange(e, i, n) {
    for (let s = 1; ; s++) {
      let r = Math.max(
        i,
        n - s * 1e4
        /* FindPrev.ChunkSize */
      ), l = D(this.spec, e, r, n), o = null;
      for (; !l.next().done; )
        o = l.value;
      if (o && (r == i || o.from > r + 10))
        return o;
      if (r == i)
        return null;
    }
  }
  prevMatch(e, i, n) {
    return this.prevMatchInRange(e, 0, i) || this.prevMatchInRange(e, n, e.doc.length);
  }
  getReplacement(e) {
    return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, (i, n) => {
      if (n == "&")
        return e.match[0];
      if (n == "$")
        return "$";
      for (let s = n.length; s > 0; s--) {
        let r = +n.slice(0, s);
        if (r > 0 && r < e.match.length)
          return e.match[r] + n.slice(s);
      }
      return i;
    });
  }
  matchAll(e, i) {
    let n = D(this.spec, e, 0, e.doc.length), s = [];
    for (; !n.next().done; ) {
      if (s.length >= i)
        return null;
      s.push(n.value);
    }
    return s;
  }
  highlight(e, i, n, s) {
    let r = D(this.spec, e, Math.max(
      0,
      i - 250
      /* RegExp.HighlightMargin */
    ), Math.min(n + 250, e.doc.length));
    for (; !r.next().done; )
      s(r.value.from, r.value.to);
  }
}
const B = /* @__PURE__ */ P.define(), re = /* @__PURE__ */ P.define(), R = /* @__PURE__ */ ve.define({
  create(t) {
    return new X(te(t).create(), null);
  },
  update(t, e) {
    for (let i of e.effects)
      i.is(B) ? t = new X(i.value.create(), t.panel) : i.is(re) && (t = new X(t.query, i.value ? le : null));
    return t;
  },
  provide: (t) => be.from(t, (e) => e.panel)
});
class X {
  constructor(e, i) {
    this.query = e, this.panel = i;
  }
}
const qt = /* @__PURE__ */ L.mark({ class: "cm-searchMatch" }), $t = /* @__PURE__ */ L.mark({ class: "cm-searchMatch cm-searchMatch-selected" }), It = /* @__PURE__ */ ye.fromClass(class {
  constructor(t) {
    this.view = t, this.decorations = this.highlight(t.state.field(R));
  }
  update(t) {
    let e = t.state.field(R);
    (e != t.startState.field(R) || t.docChanged || t.selectionSet || t.viewportChanged) && (this.decorations = this.highlight(e));
  }
  highlight({ query: t, panel: e }) {
    if (!e || !t.spec.valid)
      return L.none;
    let { view: i } = this, n = new we();
    for (let s = 0, r = i.visibleRanges, l = r.length; s < l; s++) {
      let { from: o, to: a } = r[s];
      for (; s < l - 1 && a > r[s + 1].from - 500; )
        a = r[++s].to;
      t.highlight(i.state, o, a, (c, h) => {
        let d = i.state.selection.ranges.some((g) => g.from == c && g.to == h);
        n.add(c, h, d ? $t : qt);
      });
    }
    return n.finish();
  }
}, {
  decorations: (t) => t.decorations
});
function V(t) {
  return (e) => {
    let i = e.state.field(R, !1);
    return i && i.query.spec.valid ? t(e, i) : Ie(e);
  };
}
const G = /* @__PURE__ */ V((t, { query: e }) => {
  let { to: i } = t.state.selection.main, n = e.nextMatch(t.state, i, i);
  if (!n)
    return !1;
  let s = w.single(n.from, n.to), r = t.state.facet(q);
  return t.dispatch({
    selection: s,
    effects: [oe(t, n), r.scrollToMatch(s.main, t)],
    userEvent: "select.search"
  }), $e(t), !0;
}), U = /* @__PURE__ */ V((t, { query: e }) => {
  let { state: i } = t, { from: n } = i.selection.main, s = e.prevMatch(i, n, n);
  if (!s)
    return !1;
  let r = w.single(s.from, s.to), l = t.state.facet(q);
  return t.dispatch({
    selection: r,
    effects: [oe(t, s), l.scrollToMatch(r.main, t)],
    userEvent: "select.search"
  }), $e(t), !0;
}), Bt = /* @__PURE__ */ V((t, { query: e }) => {
  let i = e.matchAll(t.state, 1e3);
  return !i || !i.length ? !1 : (t.dispatch({
    selection: w.create(i.map((n) => w.range(n.from, n.to))),
    userEvent: "select.search.matches"
  }), !0);
}), Nt = ({ state: t, dispatch: e }) => {
  let i = t.selection;
  if (i.ranges.length > 1 || i.main.empty)
    return !1;
  let { from: n, to: s } = i.main, r = [], l = 0;
  for (let o = new I(t.doc, t.sliceDoc(n, s)); !o.next().done; ) {
    if (r.length > 1e3)
      return !1;
    o.value.from == n && (l = r.length), r.push(w.range(o.value.from, o.value.to));
  }
  return e(t.update({
    selection: w.create(r, l),
    userEvent: "select.search.matches"
  })), !0;
}, xe = /* @__PURE__ */ V((t, { query: e }) => {
  let { state: i } = t, { from: n, to: s } = i.selection.main;
  if (i.readOnly)
    return !1;
  let r = e.nextMatch(i, n, n);
  if (!r)
    return !1;
  let l = r, o = [], a, c, h = [];
  l.precise ? l.from == n && l.to == s && (c = i.toText(e.getReplacement(l)), o.push({ from: l.from, to: l.to, insert: c }), l = e.nextMatch(i, l.from, l.to), h.push(v.announce.of(i.phrase("replaced match on line $", i.doc.lineAt(n).number) + "."))) : l = e.nextMatch(i, l.from, l.to);
  let d = t.state.changes(o);
  return l && (a = w.single(l.from, l.to).map(d), h.push(oe(t, l)), h.push(i.facet(q).scrollToMatch(a.main, t))), t.dispatch({
    changes: d,
    selection: a,
    effects: h,
    userEvent: "input.replace"
  }), !0;
}), Vt = /* @__PURE__ */ V((t, { query: e }) => {
  if (t.state.readOnly)
    return !1;
  let i = [];
  for (let s of e.matchAll(t.state, 1e9)) {
    let { from: r, to: l, precise: o } = s;
    o && i.push({ from: r, to: l, insert: e.getReplacement(s) });
  }
  if (!i.length)
    return !1;
  let n = t.state.phrase("replaced $ matches", i.length) + ".";
  return t.dispatch({
    changes: i,
    effects: v.announce.of(n),
    userEvent: "input.replace.all"
  }), !0;
});
function le(t) {
  return t.state.facet(q).createPanel(t);
}
function te(t, e) {
  var i, n, s, r, l;
  let o = t.selection.main, a = o.empty || o.to > o.from + 100 ? "" : t.sliceDoc(o.from, o.to);
  if (e && !a)
    return e;
  let c = t.facet(q);
  return new We({
    search: ((i = e?.literal) !== null && i !== void 0 ? i : c.literal) ? a : a.replace(/\n/g, "\\n"),
    caseSensitive: (n = e?.caseSensitive) !== null && n !== void 0 ? n : c.caseSensitive,
    literal: (s = e?.literal) !== null && s !== void 0 ? s : c.literal,
    regexp: (r = e?.regexp) !== null && r !== void 0 ? r : c.regexp,
    wholeWord: (l = e?.wholeWord) !== null && l !== void 0 ? l : c.wholeWord
  });
}
function qe(t) {
  let e = Ce(t, le);
  return e && e.dom.querySelector("[main-field]");
}
function $e(t) {
  let e = qe(t);
  e && e == t.root.activeElement && e.select();
}
const Ie = (t) => {
  let e = t.state.field(R, !1);
  if (e && e.panel) {
    let i = qe(t);
    if (i && i != t.root.activeElement) {
      let n = te(t.state, e.query.spec);
      n.valid && t.dispatch({ effects: B.of(n) }), i.focus(), i.select();
    }
  } else
    t.dispatch({ effects: [
      re.of(!0),
      e ? B.of(te(t.state, e.query.spec)) : P.appendConfig.of(jt)
    ] });
  return !0;
}, Be = (t) => {
  let e = t.state.field(R, !1);
  if (!e || !e.panel)
    return !1;
  let i = Ce(t, le);
  return i && i.dom.contains(t.root.activeElement) && t.focus(), t.dispatch({ effects: re.of(!1) }), !0;
}, _t = [
  { key: "Mod-f", run: Ie, scope: "editor search-panel" },
  { key: "F3", run: G, shift: U, scope: "editor search-panel", preventDefault: !0 },
  { key: "Mod-g", run: G, shift: U, scope: "editor search-panel", preventDefault: !0 },
  { key: "Escape", run: Be, scope: "editor search-panel" },
  { key: "Mod-Shift-l", run: Nt },
  { key: "Mod-Alt-g", run: Lt },
  { key: "Mod-d", run: Rt, preventDefault: !0 }
];
class zt {
  constructor(e) {
    this.view = e;
    let i = this.query = e.state.field(R).query.spec;
    this.commit = this.commit.bind(this), this.searchField = f("input", {
      value: i.search,
      placeholder: S(e, "Find"),
      "aria-label": S(e, "Find"),
      class: "cm-textfield",
      name: "search",
      form: "",
      "main-field": "true",
      onchange: this.commit,
      onkeyup: this.commit
    }), this.replaceField = f("input", {
      value: i.replace,
      placeholder: S(e, "Replace"),
      "aria-label": S(e, "Replace"),
      class: "cm-textfield",
      name: "replace",
      form: "",
      onchange: this.commit,
      onkeyup: this.commit
    }), this.caseField = f("input", {
      type: "checkbox",
      name: "case",
      form: "",
      checked: i.caseSensitive,
      onchange: this.commit
    }), this.reField = f("input", {
      type: "checkbox",
      name: "re",
      form: "",
      checked: i.regexp,
      onchange: this.commit
    }), this.wordField = f("input", {
      type: "checkbox",
      name: "word",
      form: "",
      checked: i.wholeWord,
      onchange: this.commit
    });
    function n(s, r, l) {
      return f("button", { class: "cm-button", name: s, onclick: r, type: "button" }, l);
    }
    this.dom = f("div", { onkeydown: (s) => this.keydown(s), class: "cm-search" }, [
      this.searchField,
      n("next", () => G(e), [S(e, "next")]),
      n("prev", () => U(e), [S(e, "previous")]),
      n("select", () => Bt(e), [S(e, "all")]),
      f("label", null, [this.caseField, S(e, "match case")]),
      f("label", null, [this.reField, S(e, "regexp")]),
      f("label", null, [this.wordField, S(e, "by word")]),
      ...e.state.readOnly ? [] : [
        f("br"),
        this.replaceField,
        n("replace", () => xe(e), [S(e, "replace")]),
        n("replaceAll", () => Vt(e), [S(e, "replace all")])
      ],
      f("button", {
        name: "close",
        onclick: () => Be(e),
        "aria-label": S(e, "close"),
        type: "button"
      }, ["×"])
    ]);
  }
  commit() {
    let e = new We({
      search: this.searchField.value,
      caseSensitive: this.caseField.checked,
      regexp: this.reField.checked,
      wholeWord: this.wordField.checked,
      replace: this.replaceField.value
    });
    e.eq(this.query) || (this.query = e, this.view.dispatch({ effects: B.of(e) }));
  }
  keydown(e) {
    Ue(this.view, e, "search-panel") ? e.preventDefault() : e.keyCode == 13 && e.target == this.searchField ? (e.preventDefault(), (e.shiftKey ? U : G)(this.view)) : e.keyCode == 13 && e.target == this.replaceField && (e.preventDefault(), xe(this.view));
  }
  update(e) {
    for (let i of e.transactions)
      for (let n of i.effects)
        n.is(B) && !n.value.eq(this.query) && this.setQuery(n.value);
  }
  setQuery(e) {
    this.query = e, this.searchField.value = e.search, this.replaceField.value = e.replace, this.caseField.checked = e.caseSensitive, this.reField.checked = e.regexp, this.wordField.checked = e.wholeWord;
  }
  mount() {
    this.searchField.select();
  }
  get pos() {
    return 80;
  }
  get top() {
    return this.view.state.facet(q).top;
  }
}
function S(t, e) {
  return t.state.phrase(e);
}
const z = 30, K = /[\s\.,:;?!]/;
function oe(t, { from: e, to: i }) {
  let n = t.state.doc.lineAt(e), s = t.state.doc.lineAt(i).to, r = Math.max(n.from, e - z), l = Math.min(s, i + z), o = t.state.sliceDoc(r, l);
  if (r != n.from) {
    for (let a = 0; a < z; a++)
      if (!K.test(o[a + 1]) && K.test(o[a])) {
        o = o.slice(a);
        break;
      }
  }
  if (l != s) {
    for (let a = o.length - 1; a > o.length - z; a--)
      if (!K.test(o[a - 1]) && K.test(o[a])) {
        o = o.slice(0, a);
        break;
      }
  }
  return v.announce.of(`${t.state.phrase("current match")}. ${o} ${t.state.phrase("on line")} ${n.number}.`);
}
const Kt = /* @__PURE__ */ v.baseTheme({
  ".cm-panel.cm-search": {
    padding: "2px 6px 4px",
    position: "relative",
    "& [name=close]": {
      position: "absolute",
      top: "0",
      right: "4px",
      backgroundColor: "inherit",
      border: "none",
      font: "inherit",
      padding: 0,
      margin: 0
    },
    "& input, & button, & label": {
      margin: ".2em .6em .2em 0"
    },
    "& input[type=checkbox]": {
      marginRight: ".2em"
    },
    "& label": {
      fontSize: "80%",
      whiteSpace: "pre"
    }
  },
  "&light .cm-searchMatch": { backgroundColor: "#ffff0054" },
  "&dark .cm-searchMatch": { backgroundColor: "#00ffff8a" },
  "&light .cm-searchMatch-selected": { backgroundColor: "#ff6a0054" },
  "&dark .cm-searchMatch-selected": { backgroundColor: "#ff00ff8a" }
}), jt = [
  R,
  /* @__PURE__ */ He.low(It),
  Kt
];
function Ht(t) {
  return { autoCloseTags: t !== !1 };
}
function Qt(t, e, i) {
  const n = e ?? "";
  return i ? n : (t ?? "") + n;
}
function Ne(t) {
  let e = 2166136261;
  const i = t ?? "";
  for (let n = 0; n < i.length; n++)
    e ^= i.charCodeAt(n), e = Math.imul(e, 16777619);
  return e >>> 0;
}
function Jt(t) {
  const e = t ?? "";
  return { length: e.length, hash: Ne(e) };
}
function Gt(t, e) {
  const i = e ?? "";
  return t ? t.length !== i.length || t.hash !== Ne(i) : i.length > 0;
}
const b = /* @__PURE__ */ new Map(), ae = /* @__PURE__ */ new Map(), N = /* @__PURE__ */ new Set(), $ = /* @__PURE__ */ new Map(), Ut = 300;
let Yt = 1;
function Y(t, e) {
  ae.set(t, Jt(e));
}
async function ie(t, e, ...i) {
  try {
    await t.invokeMethodAsync(e, ...i);
  } catch {
    try {
      await t.invokeMethodAsync("OnEditorTransferFailed", e);
    } catch {
    }
  }
}
function Zt(t, e, i) {
  if (N.has(t))
    return;
  const n = $.get(t);
  n && clearTimeout(n), $.set(t, setTimeout(() => {
    $.delete(t);
    const s = b.get(t);
    if (!s)
      return;
    const r = s.state.doc.toString(), l = Gt(ae.get(t), r);
    ie(e, "OnEditorDirtyChanged", l, r.length);
  }, Ut));
}
function Xt(t, e) {
  switch ((t ?? "plaintext").toLowerCase()) {
    case "json":
      return at();
    case "html":
    case "scriban":
      return ot(Ht(e));
    case "markdown":
      return lt();
    case "css":
      return rt();
    case "javascript":
      return ue();
    case "typescript":
      return ue({ typescript: !0 });
    case "xml":
      return st();
    default:
      return [];
  }
}
function ii(t, e, i = {}) {
  const n = `sb-code-${Yt++}`, s = [
    Ye(),
    Ze.of([
      ...Xe,
      ...et,
      tt,
      ..._t,
      {
        key: "Mod-s",
        run: () => (ie(e, "OnEditorShortcut", "save"), !0)
      },
      {
        key: "Mod-p",
        run: () => (ie(e, "OnEditorShortcut", "preview"), !0)
      }
    ]),
    Xt(i.language, i.autoCloseTags),
    v.updateListener.of((l) => {
      l.docChanged && Zt(n, e, l.view);
    }),
    v.editable.of(!(i.readOnly || i.disabled)),
    ee.readOnly.of(!!i.readOnly)
  ];
  i.lineNumbers !== !1 && s.push(it()), i.wordWrap && s.push(v.lineWrapping), i.placeholder && s.push(nt(i.placeholder)), i.validateJson && (i.language ?? "").toLowerCase() === "json" && s.push(yt(ct()));
  const r = new v({
    parent: t,
    state: ee.create({
      doc: i.value ?? "",
      extensions: s
    })
  });
  return t.setAttribute("dir", "ltr"), b.set(n, r), Y(n, i.value ?? ""), n;
}
function ni(t) {
  const e = $.get(t);
  e && (clearTimeout(e), $.delete(t)), b.get(t)?.destroy(), b.delete(t), ae.delete(t);
}
function si(t) {
  const e = b.get(t);
  e && Y(t, e.state.doc.toString());
}
function ei(t) {
  return b.get(t)?.state.doc.toString() ?? "";
}
function ri(t) {
  return b.get(t)?.state.doc.length ?? 0;
}
function li(t, e, i) {
  const n = b.get(t)?.state.doc;
  if (!n)
    return "";
  const s = Math.max(0, e), r = Math.min(n.length, s + Math.max(0, i));
  return n.sliceString(s, r);
}
function oi(t, e) {
  const i = b.get(t);
  if (i) {
    N.add(t);
    try {
      i.dispatch({
        changes: { from: 0, to: i.state.doc.length, insert: e ?? "" }
      });
    } finally {
      N.delete(t), Y(t, i.state.doc.toString());
    }
  }
}
function ai(t, e, i) {
  const n = b.get(t);
  if (n) {
    N.add(t);
    try {
      const s = Qt(i ? "" : n.state.doc.toString(), e ?? "", i);
      n.dispatch({
        changes: { from: 0, to: n.state.doc.length, insert: s }
      });
    } finally {
      N.delete(t), Y(t, n.state.doc.toString());
    }
  }
}
function ci(t, e) {
  const i = b.get(t);
  if (!i)
    return;
  const { from: n, to: s } = i.state.selection.main;
  i.dispatch({ changes: { from: n, to: s, insert: e ?? "" } });
}
function hi(t) {
  const e = b.get(t);
  if (!e)
    return "";
  const { from: i, to: n } = e.state.selection.main;
  return e.state.doc.sliceString(i, n);
}
function ui(t) {
  b.get(t)?.focus();
}
function fi(t) {
  const e = b.get(t);
  if (!e)
    return !1;
  try {
    const i = JSON.parse(e.state.doc.toString()), n = JSON.stringify(i, null, 2);
    return e.dispatch({ changes: { from: 0, to: e.state.doc.length, insert: n } }), !0;
  } catch {
    return !1;
  }
}
function di(t) {
  const e = ei(t);
  if (!e.trim())
    return !0;
  try {
    return JSON.parse(e), !0;
  } catch {
    return !1;
  }
}
export {
  Qt as applyValueChunk,
  Jt as baselineOf,
  ni as destroyEditor,
  ui as focusEditor,
  fi as formatJson,
  hi as getSelection,
  ei as getValue,
  ri as getValueLength,
  Ht as htmlLanguageConfig,
  ii as initEditor,
  ci as insertText,
  Gt as isTextDirty,
  si as markSaved,
  li as readValueChunk,
  oi as setValue,
  ai as setValueChunk,
  di as validateJson
};
