import { r as Mt, k as wt, s as vt, l as Rt, m as Ke, n as kt, o as En, q as xt, S as It, f as Lt, M as Ct } from "./schema-BC-lZYXa.js";
function Dt(e, t, r) {
  const i = e.attrs;
  return i ? t.filter((o) => o.type !== (typeof e.type == "string" ? e.type : e.type.name) ? !1 : o.attribute.rendered).map((o) => o.attribute.renderHTML ? o.attribute.renderHTML(i) || { [o.name]: o.name in i ? i[o.name] : o.attribute.default } : { [o.name]: o.name in i ? i[o.name] : o.attribute.default }).reduce((o, s) => xt(o, s), {}) : {};
}
function mn(e, t) {
  return Dt(e, t);
}
function Bt(e, t) {
  return t?.textDirection ? [Rt.TextDirection.configure({ direction: t.textDirection }), ...e] : e;
}
function $t(e, t, r, i) {
  const o = {
    name: t.name,
    options: t.options,
    storage: t.storage,
    parent: t.parent
  }, s = En(t, "renderHTML", o);
  return s ? [t.name, ({ node: u, children: g }) => {
    try {
      return e(s({
        node: u,
        HTMLAttributes: mn(u, r)
      }))(g);
    } catch (m) {
      throw new Error(`[tiptap error]: Node ${t.name} cannot be rendered, it's "renderToHTML" method threw an error: ${m.message}`, { cause: m });
    }
  }] : i?.unhandledNode ? [t.name, i.unhandledNode] : [t.name, () => {
    throw new Error(`[tiptap error]: Node ${t.name} cannot be rendered, it is missing a "renderToHTML" method, please implement it or override the corresponding "nodeMapping" method to have a custom rendering`);
  }];
}
function Ut(e, t, r, i) {
  const o = {
    name: t.name,
    options: t.options,
    storage: t.storage,
    parent: t.parent
  }, s = En(t, "renderHTML", o);
  return s ? [t.name, ({ mark: u, children: g }) => {
    try {
      return e(s({
        mark: u,
        HTMLAttributes: mn(u, r)
      }))(g);
    } catch (m) {
      throw new Error(`[tiptap error]: Mark ${t.name} cannot be rendered, it's "renderToHTML" method threw an error: ${m.message}`, { cause: m });
    }
  }] : i?.unhandledMark ? [t.name, i.unhandledMark] : [t.name, () => {
    throw new Error(`Node ${t.name} cannot be rendered, it is missing a "renderToHTML" method`);
  }];
}
const De = "__tiptapUnhandledNode__", Be = "__tiptapUnhandledMark__", Ae = "__originalType", Oe = "__originalAttrs", dn = {
  [Ae]: { default: "" },
  [Oe]: { default: {} }
};
function Pt(e, t) {
  let r = !1;
  const i = (o) => {
    var s, u;
    r || (o.type && !(o.type in t.nodes) && (r = !0), (s = o.marks) === null || s === void 0 || s.forEach((g) => {
      g.type && !(g.type in t.marks) && (r = !0);
    }), (u = o.content) === null || u === void 0 || u.forEach(i));
  };
  return i(e), r;
}
function Ht(e, t, r) {
  const i = !!r?.unhandledNode, o = !!r?.unhandledMark, s = (b) => {
    var N;
    return o && !(b.type in t.marks) ? {
      type: Be,
      attrs: {
        [Ae]: b.type,
        [Oe]: (N = b.attrs) !== null && N !== void 0 ? N : {}
      }
    } : b;
  }, u = (b) => i && b.type != null && !(b.type in t.nodes), g = (b, N) => {
    var S;
    return {
      ...N,
      type: De,
      attrs: {
        [Ae]: b.type,
        [Oe]: (S = b.attrs) !== null && S !== void 0 ? S : {}
      }
    };
  }, m = (b) => {
    var N, S;
    const O = {
      ...b,
      marks: (N = b.marks) === null || N === void 0 ? void 0 : N.map(s),
      content: (S = b.content) === null || S === void 0 ? void 0 : S.map(m)
    };
    return u(b) ? g(b, O) : O;
  };
  return m(e);
}
function zt(e) {
  return new It({
    topNode: e.spec.topNode,
    nodes: e.spec.nodes.addToEnd(De, { attrs: dn }),
    marks: e.spec.marks.addToEnd(Be, { attrs: dn })
  });
}
function Gt(e, t, r) {
  if (e instanceof Ke) return e;
  const i = kt(t);
  return Pt(e, i) ? Ke.fromJSON(zt(i), Ht(e, i, r)) : Ke.fromJSON(i, e);
}
function gn(e) {
  return e.type === De || e.type === Be ? {
    ...e,
    type: e.attrs[Ae],
    attrs: e.attrs[Oe]
  } : e;
}
function _n(e) {
  var t, r;
  const i = gn(e);
  return {
    ...i,
    marks: (t = i.marks) === null || t === void 0 ? void 0 : t.map((o) => gn(o)),
    content: (r = i.content) === null || r === void 0 ? void 0 : r.map(_n)
  };
}
function Nn(e) {
  const t = Object.assign(/* @__PURE__ */ Object.create(null), {
    type: { name: e.attrs[Ae] },
    attrs: e.attrs[Oe],
    toJSON: () => _n(e.toJSON())
  });
  return new Proxy(e, { get(r, i) {
    const o = t[i];
    if (o !== void 0) return o;
    const s = r[i];
    return typeof s == "function" ? s.bind(r) : s;
  } });
}
function Ft(e) {
  return (t) => e({
    ...t,
    node: Nn(t.node)
  });
}
function Kt(e) {
  return (t) => e({
    ...t,
    mark: Nn(t.mark)
  });
}
function Zt({ renderer: e, domOutputSpecToElement: t, mapDefinedTypes: r, content: i, extensions: o, options: s }) {
  o = Mt(o);
  const u = wt(o), { nodeExtensions: g, markExtensions: m } = vt(o), { unhandledNode: b, unhandledMark: N, nodeMapping: S, markMapping: O } = s ?? {};
  return i = Gt(i, o, s), e({
    ...s,
    nodeMapping: {
      ...Object.fromEntries(g.filter((M) => M.name in r ? !1 : S ? !(M.name in S) : !0).map((M) => $t(t, M, u, s))),
      ...r,
      ...S,
      ...b ? { [De]: Ft(b) } : {}
    },
    markMapping: {
      ...Object.fromEntries(m.filter((M) => O ? !(M.name in O) : !0).map((M) => Ut(t, M, u, s))),
      ...O,
      ...N ? { [Be]: Kt(N) } : {}
    }
  })({ content: i });
}
function Wt(e, { nodeMapping: t, markMapping: r, unhandledNode: i, unhandledMark: o }) {
  return function s({ content: u, parent: g }) {
    var m, b, N;
    const S = typeof u.type == "string" ? u.type : (m = (b = u.type) === null || b === void 0 ? void 0 : b.name) !== null && m !== void 0 ? m : "", O = (N = t[S]) !== null && N !== void 0 ? N : i;
    if (!O) throw new Error(`missing handler for node type ${S}`);
    const M = e({
      component: O,
      props: {
        node: u,
        parent: g,
        renderElement: s,
        get children() {
          const P = [];
          return u.content && u.content.forEach((v) => {
            P.push(s({
              content: v,
              parent: u
            }));
          }), P;
        }
      }
    });
    return u.marks ? u.marks.reduce((P, v) => {
      var B;
      const $ = typeof v.type == "string" ? v.type : v.type.name, L = (B = r[$]) !== null && B !== void 0 ? B : o;
      if (!L) throw new Error(`missing handler for mark type ${$}`);
      return e({
        component: L,
        props: {
          mark: v,
          parent: g,
          node: u,
          children: P
        }
      });
    }, M) : M;
  };
}
function Xt(e) {
  return Wt((t) => t.component(t.props), e);
}
function Xe(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function Yt(e) {
  return Xe(e).replace(/"/g, "&quot;");
}
function Le(e) {
  const t = Object.entries(e || {}).filter(([, r]) => r != null).map(([r, i]) => `${r.split(" ").at(-1)}="${Yt(String(i))}"`).join(" ");
  return t ? ` ${t}` : "";
}
function We(e) {
  return [].concat(e || "").filter(Boolean).join("");
}
const qt = /* @__PURE__ */ new Set([
  "iframe",
  "script",
  "style",
  "title",
  "textarea",
  "div",
  "span",
  "a",
  "button"
]);
function me(e) {
  if (typeof e == "string") return () => Xe(e);
  if (typeof e == "object" && "length" in e) {
    const [t, r, i, ...o] = e;
    let s = t;
    const u = s.split(" ");
    if (u.length > 1 && (s = `${u[1]} xmlns="${u[0]}"`), r === void 0) return () => `<${s}/>`;
    if (r === 0) return (g) => `<${s}>${We(g)}</${s}>`;
    if (typeof r == "object")
      return Array.isArray(r) ? i === void 0 ? (g) => `<${s}>${me(r)(g)}</${s}>` : i === 0 ? (g) => `<${s}>${me(r)(g)}</${s}>` : (g) => `<${s}>${me(r)(g)}${[i].concat(o).map((m) => me(m)(g))}</${s}>` : i === void 0 ? qt.has(s) ? () => `<${s}${Le(r)}></${s}>` : () => `<${s}${Le(r)}/>` : i === 0 ? (g) => `<${s}${Le(r)}>${We(g)}</${s}>` : (g) => `<${s}${Le(r)}>${[i].concat(o).map((m) => me(m)(g)).join("")}</${s}>`;
  }
  throw new Error("[tiptap error]: Unsupported DomOutputSpec type, check the `renderHTML` method output or implement a node mapping", { cause: e });
}
function Jt({ content: e, extensions: t, staticEditorOptions: r, options: i }) {
  return Zt({
    renderer: Xt,
    domOutputSpecToElement: me,
    mapDefinedTypes: {
      doc: ({ children: o }) => We(o),
      text: ({ node: o }) => {
        var s;
        return Xe((s = o.text) !== null && s !== void 0 ? s : "");
      }
    },
    content: e,
    extensions: Bt(t, r),
    options: i
  });
}
var Br = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Qt(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Ze, fn;
function Vt() {
  if (fn) return Ze;
  fn = 1;
  function e(n) {
    return n instanceof Map ? n.clear = n.delete = n.set = function() {
      throw new Error("map is read-only");
    } : n instanceof Set && (n.add = n.clear = n.delete = function() {
      throw new Error("set is read-only");
    }), Object.freeze(n), Object.getOwnPropertyNames(n).forEach((a) => {
      const l = n[a], T = typeof l;
      (T === "object" || T === "function") && !Object.isFrozen(l) && e(l);
    }), n;
  }
  class t {
    /**
     * @param {CompiledMode} mode
     */
    constructor(a) {
      a.data === void 0 && (a.data = {}), this.data = a.data, this.isMatchIgnored = !1;
    }
    ignoreMatch() {
      this.isMatchIgnored = !0;
    }
  }
  function r(n) {
    return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
  }
  function i(n, ...a) {
    const l = /* @__PURE__ */ Object.create(null);
    for (const T in n)
      l[T] = n[T];
    return a.forEach(function(T) {
      for (const C in T)
        l[C] = T[C];
    }), /** @type {T} */
    l;
  }
  const o = "</span>", s = (n) => !!n.scope, u = (n, { prefix: a }) => {
    if (n.startsWith("language:"))
      return n.replace("language:", "language-");
    if (n.includes(".")) {
      const l = n.split(".");
      return [
        `${a}${l.shift()}`,
        ...l.map((T, C) => `${T}${"_".repeat(C + 1)}`)
      ].join(" ");
    }
    return `${a}${n}`;
  };
  class g {
    /**
     * Creates a new HTMLRenderer
     *
     * @param {Tree} parseTree - the parse tree (must support `walk` API)
     * @param {{classPrefix: string}} options
     */
    constructor(a, l) {
      this.buffer = "", this.classPrefix = l.classPrefix, a.walk(this);
    }
    /**
     * Adds texts to the output stream
     *
     * @param {string} text */
    addText(a) {
      this.buffer += r(a);
    }
    /**
     * Adds a node open to the output stream (if needed)
     *
     * @param {Node} node */
    openNode(a) {
      if (!s(a)) return;
      const l = u(
        a.scope,
        { prefix: this.classPrefix }
      );
      this.span(l);
    }
    /**
     * Adds a node close to the output stream (if needed)
     *
     * @param {Node} node */
    closeNode(a) {
      s(a) && (this.buffer += o);
    }
    /**
     * returns the accumulated buffer
    */
    value() {
      return this.buffer;
    }
    // helpers
    /**
     * Builds a span element
     *
     * @param {string} className */
    span(a) {
      this.buffer += `<span class="${a}">`;
    }
  }
  const m = (n = {}) => {
    const a = { children: [] };
    return Object.assign(a, n), a;
  };
  class b {
    constructor() {
      this.rootNode = m(), this.stack = [this.rootNode];
    }
    get top() {
      return this.stack[this.stack.length - 1];
    }
    get root() {
      return this.rootNode;
    }
    /** @param {Node} node */
    add(a) {
      this.top.children.push(a);
    }
    /** @param {string} scope */
    openNode(a) {
      const l = m({ scope: a });
      this.add(l), this.stack.push(l);
    }
    closeNode() {
      if (this.stack.length > 1)
        return this.stack.pop();
    }
    closeAllNodes() {
      for (; this.closeNode(); ) ;
    }
    toJSON() {
      return JSON.stringify(this.rootNode, null, 4);
    }
    /**
     * @typedef { import("./html_renderer").Renderer } Renderer
     * @param {Renderer} builder
     */
    walk(a) {
      return this.constructor._walk(a, this.rootNode);
    }
    /**
     * @param {Renderer} builder
     * @param {Node} node
     */
    static _walk(a, l) {
      return typeof l == "string" ? a.addText(l) : l.children && (a.openNode(l), l.children.forEach((T) => this._walk(a, T)), a.closeNode(l)), a;
    }
    /**
     * @param {Node} node
     */
    static _collapse(a) {
      typeof a != "string" && a.children && (a.children.every((l) => typeof l == "string") ? a.children = [a.children.join("")] : a.children.forEach((l) => {
        b._collapse(l);
      }));
    }
  }
  class N extends b {
    /**
     * @param {*} options
     */
    constructor(a) {
      super(), this.options = a;
    }
    /**
     * @param {string} text
     */
    addText(a) {
      a !== "" && this.add(a);
    }
    /** @param {string} scope */
    startScope(a) {
      this.openNode(a);
    }
    endScope() {
      this.closeNode();
    }
    /**
     * @param {Emitter & {root: DataNode}} emitter
     * @param {string} name
     */
    __addSublanguage(a, l) {
      const T = a.root;
      l && (T.scope = `language:${l}`), this.add(T);
    }
    toHTML() {
      return new g(this, this.options).value();
    }
    finalize() {
      return this.closeAllNodes(), !0;
    }
  }
  function S(n) {
    return n ? typeof n == "string" ? n : n.source : null;
  }
  function O(n) {
    return v("(?=", n, ")");
  }
  function M(n) {
    return v("(?:", n, ")*");
  }
  function P(n) {
    return v("(?:", n, ")?");
  }
  function v(...n) {
    return n.map((l) => S(l)).join("");
  }
  function B(n) {
    const a = n[n.length - 1];
    return typeof a == "object" && a.constructor === Object ? (n.splice(n.length - 1, 1), a) : {};
  }
  function $(...n) {
    return "(" + (B(n).capture ? "" : "?:") + n.map((T) => S(T)).join("|") + ")";
  }
  function L(n) {
    return new RegExp(n.toString() + "|").exec("").length - 1;
  }
  function X(n, a) {
    const l = n && n.exec(a);
    return l && l.index === 0;
  }
  const J = new RegExp($(
    /\[(?:[^\\\]]|\\.)*\]/,
    // a character class, inside which ( and \ lose their meaning
    /\(\?<(?![=!])[^>]+>/,
    // a named capture group `(?<name>` (not a lookbehind `(?<=` / `(?<!`)
    /\(\?'[^']+'/,
    // a named capture group `(?'name'`
    /\(\??/,
    // an opening parenthesis, capturing or non-capturing / lookahead
    /\\([1-9][0-9]*)/,
    // a backreference like `\1`
    /\\./
    // any other escape sequence
  ));
  function G(n, { joinWith: a }) {
    let l = 0;
    return n.map((T) => {
      l += 1;
      const C = l;
      let D = S(T), p = "";
      for (; D.length > 0; ) {
        const f = J.exec(D);
        if (!f) {
          p += D;
          break;
        }
        p += D.substring(0, f.index), D = D.substring(f.index + f[0].length), f[0][0] === "\\" && f[1] ? p += "\\" + String(Number(f[1]) + C) : (p += f[0], (f[0] === "(" || /^\(\?[<']/.test(f[0])) && l++);
      }
      return p;
    }).map((T) => `(${T})`).join(a);
  }
  const Z = /\b\B/, se = "[a-zA-Z]\\w*", te = "[a-zA-Z_]\\w*", fe = "\\b\\d+(\\.\\d+)?", pe = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)", be = "\\b(0b[01]+)", _e = "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~", Ne = (n = {}) => {
    const a = /^#![ ]*\//;
    return n.binary && (n.begin = v(
      a,
      /.*\b/,
      n.binary,
      /\b.*/
    )), i({
      scope: "meta",
      begin: a,
      end: /$/,
      relevance: 0,
      /** @type {ModeCallback} */
      "on:begin": (l, T) => {
        l.index !== 0 && T.ignoreMatch();
      }
    }, n);
  }, re = {
    begin: "\\\\[\\s\\S]",
    relevance: 0
  }, Te = {
    scope: "string",
    begin: "'",
    end: "'",
    illegal: "\\n",
    contains: [re]
  }, le = {
    scope: "string",
    begin: '"',
    end: '"',
    illegal: "\\n",
    contains: [re]
  }, ye = {
    begin: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
  }, R = function(n, a, l = {}) {
    const T = i(
      {
        scope: "comment",
        begin: n,
        end: a,
        contains: []
      },
      l
    );
    T.contains.push({
      scope: "doctag",
      // hack to avoid the space from being included. the space is necessary to
      // match here to prevent the plain text rule below from gobbling up doctags
      begin: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
      end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
      excludeBegin: !0,
      relevance: 0
    });
    const C = $(
      // list of common 1 and 2 letter words in English
      "I",
      "a",
      "is",
      "so",
      "us",
      "to",
      "at",
      "if",
      "in",
      "it",
      "on",
      // note: this is not an exhaustive list of contractions, just popular ones
      /[A-Za-z]+['](d|ve|re|ll|t|s|n)/,
      // contractions - can't we'd they're let's, etc
      /[A-Za-z]+[-][a-z]+/,
      // `no-way`, etc.
      /[A-Za-z][a-z]{2,}/
      // allow capitalized words at beginning of sentences
    );
    return T.contains.push(
      {
        // TODO: how to include ", (, ) without breaking grammars that use these for
        // comment delimiters?
        // begin: /[ ]+([()"]?([A-Za-z'-]{3,}|is|a|I|so|us|[tT][oO]|at|if|in|it|on)[.]?[()":]?([.][ ]|[ ]|\))){3}/
        // ---
        // this tries to find sequences of 3 english words in a row (without any
        // "programming" type syntax) this gives us a strong signal that we've
        // TRULY found a comment - vs perhaps scanning with the wrong language.
        // It's possible to find something that LOOKS like the start of the
        // comment - but then if there is no readable text - good chance it is a
        // false match and not a comment.
        //
        // for a visual example please see:
        // https://github.com/highlightjs/highlight.js/issues/2827
        begin: v(
          /[ ]+/,
          // necessary to prevent us gobbling up doctags like /* @author Bob Mcgill */
          "(",
          C,
          /[.]?[:]?([.][ ]|[ ])/,
          "){3}"
        )
        // look for 3 words in a row
      }
    ), T;
  }, W = R("//", "$"), Y = R("/\\*", "\\*/"), Q = R("#", "$"), ie = {
    scope: "number",
    begin: fe,
    relevance: 0
  }, ue = {
    scope: "number",
    begin: pe,
    relevance: 0
  }, $n = {
    scope: "number",
    begin: be,
    relevance: 0
  }, Un = {
    scope: "regexp",
    begin: /\/(?=[^/\n]*\/)/,
    end: /\/[gimuy]*/,
    contains: [
      re,
      {
        begin: /\[/,
        end: /\]/,
        relevance: 0,
        contains: [re]
      }
    ]
  }, Pn = {
    scope: "title",
    begin: se,
    relevance: 0
  }, Hn = {
    scope: "title",
    begin: te,
    relevance: 0
  }, zn = {
    // excludes method names from keyword processing
    begin: "\\.\\s*" + te,
    relevance: 0
  };
  var Me = /* @__PURE__ */ Object.freeze({
    __proto__: null,
    APOS_STRING_MODE: Te,
    BACKSLASH_ESCAPE: re,
    BINARY_NUMBER_MODE: $n,
    BINARY_NUMBER_RE: be,
    COMMENT: R,
    C_BLOCK_COMMENT_MODE: Y,
    C_LINE_COMMENT_MODE: W,
    C_NUMBER_MODE: ue,
    C_NUMBER_RE: pe,
    END_SAME_AS_BEGIN: function(n) {
      return Object.assign(
        n,
        {
          /** @type {ModeCallback} */
          "on:begin": (a, l) => {
            l.data._beginMatch = a[1];
          },
          /** @type {ModeCallback} */
          "on:end": (a, l) => {
            l.data._beginMatch !== a[1] && l.ignoreMatch();
          }
        }
      );
    },
    HASH_COMMENT_MODE: Q,
    IDENT_RE: se,
    MATCH_NOTHING_RE: Z,
    METHOD_GUARD: zn,
    NUMBER_MODE: ie,
    NUMBER_RE: fe,
    PHRASAL_WORDS_MODE: ye,
    QUOTE_STRING_MODE: le,
    REGEXP_MODE: Un,
    RE_STARTERS_RE: _e,
    SHEBANG: Ne,
    TITLE_MODE: Pn,
    UNDERSCORE_IDENT_RE: te,
    UNDERSCORE_TITLE_MODE: Hn
  });
  function Gn(n, a) {
    n.input[n.index - 1] === "." && a.ignoreMatch();
  }
  function Fn(n, a) {
    n.className !== void 0 && (n.scope = n.className, delete n.className);
  }
  function Kn(n, a) {
    a && n.beginKeywords && (n.begin = "\\b(" + n.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", n.__beforeBegin = Gn, n.keywords = n.keywords || n.beginKeywords, delete n.beginKeywords, n.relevance === void 0 && (n.relevance = 0));
  }
  function Zn(n, a) {
    Array.isArray(n.illegal) && (n.illegal = $(...n.illegal));
  }
  function Wn(n, a) {
    if (n.match) {
      if (n.begin || n.end) throw new Error("begin & end are not supported with match");
      n.begin = n.match, delete n.match;
    }
  }
  function Xn(n, a) {
    n.relevance === void 0 && (n.relevance = 1);
  }
  const Yn = (n, a) => {
    if (!n.beforeMatch) return;
    if (n.starts) throw new Error("beforeMatch cannot be used with starts");
    const l = Object.assign({}, n);
    Object.keys(n).forEach((T) => {
      delete n[T];
    }), n.keywords = l.keywords, n.begin = v(l.beforeMatch, O(l.begin)), n.starts = {
      relevance: 0,
      contains: [
        Object.assign(l, { endsParent: !0 })
      ]
    }, n.relevance = 0, delete l.beforeMatch;
  }, qn = [
    "of",
    "and",
    "for",
    "in",
    "not",
    "or",
    "if",
    "then",
    "parent",
    // common variable name
    "list",
    // common variable name
    "value"
    // common variable name
  ], Jn = "keyword";
  function Ye(n, a, l = Jn) {
    const T = /* @__PURE__ */ Object.create(null);
    return typeof n == "string" ? C(l, n.split(" ")) : Array.isArray(n) ? C(l, n) : Object.keys(n).forEach(function(D) {
      Object.assign(
        T,
        Ye(n[D], a, D)
      );
    }), T;
    function C(D, p) {
      a && (p = p.map((f) => f.toLowerCase())), p.forEach(function(f) {
        const _ = f.split("|");
        T[_[0]] = [D, Qn(_[0], _[1])];
      });
    }
  }
  function Qn(n, a) {
    return a ? Number(a) : Vn(n) ? 0 : 1;
  }
  function Vn(n) {
    return qn.includes(n.toLowerCase());
  }
  const qe = {}, de = (n) => {
    console.error(n);
  }, Je = (n, ...a) => {
    console.log(`WARN: ${n}`, ...a);
  }, he = (n, a) => {
    qe[`${n}/${a}`] || (console.log(`Deprecated as of ${n}. ${a}`), qe[`${n}/${a}`] = !0);
  }, we = new Error();
  function Qe(n, a, { key: l }) {
    let T = 0;
    const C = n[l], D = {}, p = {};
    for (let f = 1; f <= a.length; f++)
      p[f + T] = C[f], D[f + T] = !0, T += L(a[f - 1]);
    n[l] = p, n[l]._emit = D, n[l]._multi = !0;
  }
  function jn(n) {
    if (Array.isArray(n.begin)) {
      if (n.skip || n.excludeBegin || n.returnBegin)
        throw de("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), we;
      if (typeof n.beginScope != "object" || n.beginScope === null)
        throw de("beginScope must be object"), we;
      Qe(n, n.begin, { key: "beginScope" }), n.begin = G(n.begin, { joinWith: "" });
    }
  }
  function et(n) {
    if (Array.isArray(n.end)) {
      if (n.skip || n.excludeEnd || n.returnEnd)
        throw de("skip, excludeEnd, returnEnd not compatible with endScope: {}"), we;
      if (typeof n.endScope != "object" || n.endScope === null)
        throw de("endScope must be object"), we;
      Qe(n, n.end, { key: "endScope" }), n.end = G(n.end, { joinWith: "" });
    }
  }
  function nt(n) {
    n.scope && typeof n.scope == "object" && n.scope !== null && (n.beginScope = n.scope, delete n.scope);
  }
  function tt(n) {
    nt(n), typeof n.beginScope == "string" && (n.beginScope = { _wrap: n.beginScope }), typeof n.endScope == "string" && (n.endScope = { _wrap: n.endScope }), jn(n), et(n);
  }
  function rt(n) {
    function a(p, f) {
      return new RegExp(
        S(p),
        "m" + (n.case_insensitive ? "i" : "") + (n.unicodeRegex ? "u" : "") + (f ? "g" : "")
      );
    }
    class l {
      constructor() {
        this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0;
      }
      // @ts-ignore
      addRule(f, _) {
        _.position = this.position++, this.matchIndexes[this.matchAt] = _, this.regexes.push([_, f]), this.matchAt += L(f) + 1;
      }
      compile() {
        this.regexes.length === 0 && (this.exec = () => null);
        const f = this.regexes.map((_) => _[1]);
        this.matcherRe = a(G(f, { joinWith: "|" }), !0), this.lastIndex = 0;
      }
      /** @param {string} s */
      exec(f) {
        this.matcherRe.lastIndex = this.lastIndex;
        const _ = this.matcherRe.exec(f);
        if (!_)
          return null;
        const z = _.findIndex((Se, Ue) => Ue > 0 && Se !== void 0), U = this.matchIndexes[z];
        return _.splice(0, z), Object.assign(_, U);
      }
    }
    class T {
      constructor() {
        this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0;
      }
      // @ts-ignore
      getMatcher(f) {
        if (this.multiRegexes[f]) return this.multiRegexes[f];
        const _ = new l();
        return this.rules.slice(f).forEach(([z, U]) => _.addRule(z, U)), _.compile(), this.multiRegexes[f] = _, _;
      }
      resumingScanAtSamePosition() {
        return this.regexIndex !== 0;
      }
      considerAll() {
        this.regexIndex = 0;
      }
      // @ts-ignore
      addRule(f, _) {
        this.rules.push([f, _]), _.type === "begin" && this.count++;
      }
      /** @param {string} s */
      exec(f) {
        const _ = this.getMatcher(this.regexIndex);
        _.lastIndex = this.lastIndex;
        let z = _.exec(f);
        if (this.resumingScanAtSamePosition() && !(z && z.index === this.lastIndex)) {
          const U = this.getMatcher(0);
          U.lastIndex = this.lastIndex + 1, z = U.exec(f);
        }
        return z && (this.regexIndex += z.position + 1, this.regexIndex === this.count && this.considerAll()), z;
      }
    }
    function C(p) {
      const f = new T();
      return p.contains.forEach((_) => f.addRule(_.begin, { rule: _, type: "begin" })), p.terminatorEnd && f.addRule(p.terminatorEnd, { type: "end" }), p.illegal && f.addRule(p.illegal, { type: "illegal" }), f;
    }
    function D(p, f) {
      const _ = (
        /** @type CompiledMode */
        p
      );
      if (p.isCompiled) return _;
      [
        Fn,
        // do this early so compiler extensions generally don't have to worry about
        // the distinction between match/begin
        Wn,
        tt,
        Yn
      ].forEach((U) => U(p, f)), n.compilerExtensions.forEach((U) => U(p, f)), p.__beforeBegin = null, [
        Kn,
        // do this later so compiler extensions that come earlier have access to the
        // raw array if they wanted to perhaps manipulate it, etc.
        Zn,
        // default to 1 relevance if not specified
        Xn
      ].forEach((U) => U(p, f)), p.isCompiled = !0;
      let z = null;
      return typeof p.keywords == "object" && p.keywords.$pattern && (p.keywords = Object.assign({}, p.keywords), z = p.keywords.$pattern, delete p.keywords.$pattern), z = z || /\w+/, p.keywords && (p.keywords = Ye(p.keywords, n.case_insensitive)), _.keywordPatternRe = a(z, !0), f && (p.begin || (p.begin = /\B|\b/), _.beginRe = a(_.begin), !p.end && !p.endsWithParent && (p.end = /\B|\b/), p.end && (_.endRe = a(_.end)), _.terminatorEnd = S(_.end) || "", p.endsWithParent && f.terminatorEnd && (_.terminatorEnd += (p.end ? "|" : "") + f.terminatorEnd)), p.illegal && (_.illegalRe = a(
        /** @type {RegExp | string} */
        p.illegal
      )), p.contains || (p.contains = []), p.contains = [].concat(...p.contains.map(function(U) {
        return it(U === "self" ? p : U);
      })), p.contains.forEach(function(U) {
        D(
          /** @type Mode */
          U,
          _
        );
      }), p.starts && D(p.starts, f), _.matcher = C(_), _;
    }
    if (n.compilerExtensions || (n.compilerExtensions = []), n.contains && n.contains.includes("self"))
      throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
    return n.classNameAliases = i(n.classNameAliases || {}), D(
      /** @type Mode */
      n
    );
  }
  function Ve(n) {
    return n ? n.endsWithParent || Ve(n.starts) : !1;
  }
  function it(n) {
    return n.variants && !n.cachedVariants && (n.cachedVariants = n.variants.map(function(a) {
      return i(n, { variants: null }, a);
    })), n.cachedVariants ? n.cachedVariants : Ve(n) ? i(n, { starts: n.starts ? i(n.starts) : null }) : Object.isFrozen(n) ? i(n) : n;
  }
  var at = "11.12.0";
  class st extends Error {
    constructor(a, l) {
      super(a), this.name = "HTMLInjectionError", this.html = l;
    }
  }
  const $e = r, je = i, en = /* @__PURE__ */ Symbol("nomatch"), ot = 7, nn = function(n) {
    const a = /* @__PURE__ */ Object.create(null), l = /* @__PURE__ */ Object.create(null), T = [];
    let C = !0;
    const D = "Could not find the language '{}', did you forget to load/include a language module?", p = { disableAutodetect: !0, name: "Plain text", contains: [] };
    let f = {
      ignoreUnescapedHTML: !1,
      throwUnescapedHTML: !1,
      noHighlightRe: /^(no-?highlight)$/i,
      languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
      classPrefix: "hljs-",
      cssSelector: "pre code",
      languages: null,
      // beta configuration options, subject to change, welcome to discuss
      // https://github.com/highlightjs/highlight.js/issues/1086
      __emitter: N
    };
    function _(c) {
      return f.noHighlightRe.test(c);
    }
    function z(c) {
      let E = c.className + " ";
      E += c.parentNode ? c.parentNode.className : "";
      const w = f.languageDetectRe.exec(E);
      if (w) {
        const x = oe(w[1]);
        return x || (Je(D.replace("{}", w[1])), Je("Falling back to no-highlight mode for this block.", c)), x ? w[1] : "no-highlight";
      }
      return E.split(/\s+/).find((x) => _(x) || oe(x));
    }
    function U(c, E, w) {
      let x = "", H = "";
      typeof E == "object" ? (x = c, w = E.ignoreIllegals, H = E.language) : (he("10.7.0", "highlight(lang, code, ...args) has been deprecated."), he("10.7.0", `Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`), H = c, x = E), w === void 0 && (w = !0);
      const V = {
        code: x,
        language: H
      };
      Re("before:highlight", V);
      const ce = V.result ? V.result : Se(V.language, V.code, w);
      return ce.code = V.code, Re("after:highlight", ce), ce;
    }
    function Se(c, E, w, x) {
      const H = /* @__PURE__ */ Object.create(null);
      function V(d, h) {
        return d.keywords[h];
      }
      function ce() {
        if (!y.keywords) {
          F.addText(I);
          return;
        }
        let d = 0;
        y.keywordPatternRe.lastIndex = 0;
        let h = y.keywordPatternRe.exec(I), A = "";
        for (; h; ) {
          A += I.substring(d, h.index);
          const k = ee.case_insensitive ? h[0].toLowerCase() : h[0], K = V(y, k);
          if (K) {
            const [ae, At] = K;
            if (F.addText(A), A = "", H[k] = (H[k] || 0) + 1, H[k] <= ot && (Ie += At), ae.startsWith("_"))
              A += h[0];
            else {
              const Ot = ee.classNameAliases[ae] || ae;
              j(h[0], Ot);
            }
          } else
            A += h[0];
          d = y.keywordPatternRe.lastIndex, h = y.keywordPatternRe.exec(I);
        }
        A += I.substring(d), F.addText(A);
      }
      function ke() {
        if (I === "") return;
        let d = null;
        if (typeof y.subLanguage == "string") {
          if (!a[y.subLanguage]) {
            F.addText(I);
            return;
          }
          d = Se(y.subLanguage, I, !0, un[y.subLanguage]), un[y.subLanguage] = /** @type {CompiledMode} */
          d._top;
        } else
          d = Pe(I, y.subLanguage.length ? y.subLanguage : null);
        y.relevance > 0 && (Ie += d.relevance), F.__addSublanguage(d._emitter, d.language);
      }
      function q() {
        y.subLanguage != null ? ke() : ce(), I = "";
      }
      function j(d, h) {
        d !== "" && (F.startScope(h), F.addText(d), F.endScope());
      }
      function sn(d, h) {
        let A = 1;
        const k = h.length - 1;
        for (; A <= k; ) {
          if (!d._emit[A]) {
            A++;
            continue;
          }
          const K = ee.classNameAliases[d[A]] || d[A], ae = h[A];
          K ? j(ae, K) : (I = ae, ce(), I = ""), A++;
        }
      }
      function on(d, h) {
        return d.scope && typeof d.scope == "string" && F.openNode(ee.classNameAliases[d.scope] || d.scope), d.beginScope && (d.beginScope._wrap ? (j(I, ee.classNameAliases[d.beginScope._wrap] || d.beginScope._wrap), I = "") : d.beginScope._multi && (sn(d.beginScope, h), I = "")), y = Object.create(d, { parent: { value: y } }), y;
      }
      function cn(d, h, A) {
        let k = X(d.endRe, A);
        if (k) {
          if (d["on:end"]) {
            const K = new t(d);
            d["on:end"](h, K), K.isMatchIgnored && (k = !1);
          }
          if (k) {
            for (; d.endsParent && d.parent; )
              d = d.parent;
            return d;
          }
        }
        if (d.endsWithParent)
          return cn(d.parent, h, A);
      }
      function _t(d) {
        return y.matcher.regexIndex === 0 ? (I += d[0], 1) : (Fe = !0, 0);
      }
      function Nt(d) {
        const h = d[0], A = d.rule, k = new t(A), K = [A.__beforeBegin, A["on:begin"]];
        for (const ae of K)
          if (ae && (ae(d, k), k.isMatchIgnored))
            return _t(h);
        return A.skip ? I += h : (A.excludeBegin && (I += h), q(), !A.returnBegin && !A.excludeBegin && (I = h)), on(A, d), A.returnBegin ? 0 : h.length;
      }
      function Tt(d) {
        const h = d[0], A = E.substring(d.index), k = cn(y, d, A);
        if (!k)
          return en;
        const K = y;
        y.endScope && y.endScope._wrap ? (q(), j(h, y.endScope._wrap)) : y.endScope && y.endScope._multi ? (q(), sn(y.endScope, d)) : K.skip ? I += h : (K.returnEnd || K.excludeEnd || (I += h), q(), K.excludeEnd && (I = h));
        do
          y.scope && F.closeNode(), !y.skip && !y.subLanguage && (Ie += y.relevance), y = y.parent;
        while (y !== k.parent);
        return k.starts && on(k.starts, d), K.returnEnd ? 0 : h.length;
      }
      function yt() {
        const d = [];
        for (let h = y; h !== ee; h = h.parent)
          h.scope && d.unshift(h.scope);
        d.forEach((h) => F.openNode(h));
      }
      let xe = {};
      function ln(d, h) {
        const A = h && h[0];
        if (I += d, A == null)
          return q(), 0;
        if (xe.type === "begin" && h.type === "end" && xe.index === h.index && A === "") {
          if (I += E.slice(h.index, h.index + 1), !C) {
            const k = new Error(`0 width match regex (${c})`);
            throw k.languageName = c, k.badRule = xe.rule, k;
          }
          return 1;
        }
        if (xe = h, h.type === "begin")
          return Nt(h);
        if (h.type === "illegal" && !w) {
          const k = new Error('Illegal lexeme "' + A + '" for mode "' + (y.scope || "<unnamed>") + '"');
          throw k.mode = y, k;
        } else if (h.type === "end") {
          const k = Tt(h);
          if (k !== en)
            return k;
        }
        if (h.type === "illegal" && A === "")
          return h.index === E.length || (I += `
`), 1;
        if (Ge > 1e5 && Ge > h.index * 3)
          throw new Error("potential infinite loop, way more iterations than matches");
        return I += A, A.length;
      }
      const ee = oe(c);
      if (!ee)
        throw de(D.replace("{}", c)), new Error('Unknown language: "' + c + '"');
      const St = rt(ee);
      let ze = "", y = x || St;
      const un = {}, F = new f.__emitter(f);
      yt();
      let I = "", Ie = 0, ge = 0, Ge = 0, Fe = !1;
      try {
        if (ee.__emitTokens)
          ee.__emitTokens(E, F);
        else {
          for (y.matcher.considerAll(); ; ) {
            Ge++, Fe ? Fe = !1 : y.matcher.considerAll(), y.matcher.lastIndex = ge;
            const d = y.matcher.exec(E);
            if (!d) break;
            const h = E.substring(ge, d.index), A = ln(h, d);
            ge = d.index + A;
          }
          ln(E.substring(ge));
        }
        return F.finalize(), ze = F.toHTML(), {
          language: c,
          value: ze,
          relevance: Ie,
          illegal: !1,
          _emitter: F,
          _top: y
        };
      } catch (d) {
        if (d.message && d.message.includes("Illegal"))
          return {
            language: c,
            value: $e(E),
            illegal: !0,
            relevance: 0,
            _illegalBy: {
              message: d.message,
              index: ge,
              context: E.slice(ge - 100, ge + 100),
              mode: d.mode,
              resultSoFar: ze
            },
            _emitter: F
          };
        if (C)
          return {
            language: c,
            value: $e(E),
            illegal: !1,
            relevance: 0,
            errorRaised: d,
            _emitter: F,
            _top: y
          };
        throw d;
      }
    }
    function Ue(c) {
      const E = {
        value: $e(c),
        illegal: !1,
        relevance: 0,
        _top: p,
        _emitter: new f.__emitter(f)
      };
      return E._emitter.addText(c), E;
    }
    function Pe(c, E) {
      E = E || f.languages || Object.keys(a);
      const w = Ue(c), x = E.filter(oe).filter(an).map(
        (q) => Se(q, c, !1)
      );
      x.unshift(w);
      const H = x.sort((q, j) => {
        if (q.relevance !== j.relevance) return j.relevance - q.relevance;
        if (q.language && j.language) {
          if (oe(q.language).supersetOf === j.language)
            return 1;
          if (oe(j.language).supersetOf === q.language)
            return -1;
        }
        return 0;
      }), [V, ce] = H, ke = V;
      return ke.secondBest = ce, ke;
    }
    function ct(c, E, w) {
      const x = E && l[E] || w;
      c.classList.add("hljs"), c.classList.add(`language-${x}`);
    }
    function He(c) {
      let E = null;
      const w = z(c);
      if (_(w)) return;
      if (Re(
        "before:highlightElement",
        { el: c, language: w }
      ), c.dataset.highlighted) {
        console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", c);
        return;
      }
      if (c.children.length > 0 && (f.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(c)), f.throwUnescapedHTML))
        throw new st(
          "One of your code blocks includes unescaped HTML.",
          c.innerHTML
        );
      E = c;
      const x = E.textContent, H = w ? U(x, { language: w, ignoreIllegals: !0 }) : Pe(x);
      c.innerHTML = H.value, c.dataset.highlighted = "yes", ct(c, w, H.language), c.result = {
        language: H.language,
        // TODO: remove with version 11.0
        re: H.relevance,
        relevance: H.relevance
      }, H.secondBest && (c.secondBest = {
        language: H.secondBest.language,
        relevance: H.secondBest.relevance
      }), Re("after:highlightElement", { el: c, result: H, text: x });
    }
    function lt(c) {
      f = je(f, c);
    }
    const ut = () => {
      ve(), he("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.");
    };
    function dt() {
      ve(), he("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.");
    }
    let tn = !1;
    function ve() {
      function c() {
        ve();
      }
      if (document.readyState === "loading") {
        tn || window.addEventListener("DOMContentLoaded", c, !1), tn = !0;
        return;
      }
      document.querySelectorAll(f.cssSelector).forEach(He);
    }
    function gt(c, E) {
      let w = null;
      try {
        w = E(n);
      } catch (x) {
        if (de("Language definition for '{}' could not be registered.".replace("{}", c)), C)
          de(x);
        else
          throw x;
        w = p;
      }
      w.name || (w.name = c), a[c] = w, w.rawDefinition = E.bind(null, n), w.aliases && rn(w.aliases, { languageName: c });
    }
    function ft(c) {
      delete a[c];
      for (const E of Object.keys(l))
        l[E] === c && delete l[E];
    }
    function pt() {
      return Object.keys(a);
    }
    function oe(c) {
      return c = (c || "").toLowerCase(), a[c] || a[l[c]];
    }
    function rn(c, { languageName: E }) {
      typeof c == "string" && (c = [c]), c.forEach((w) => {
        l[w.toLowerCase()] = E;
      });
    }
    function an(c) {
      const E = oe(c);
      return E && !E.disableAutodetect;
    }
    function bt(c) {
      c["before:highlightBlock"] && !c["before:highlightElement"] && (c["before:highlightElement"] = (E) => {
        c["before:highlightBlock"](
          Object.assign({ block: E.el }, E)
        );
      }), c["after:highlightBlock"] && !c["after:highlightElement"] && (c["after:highlightElement"] = (E) => {
        c["after:highlightBlock"](
          Object.assign({ block: E.el }, E)
        );
      });
    }
    function ht(c) {
      bt(c), T.push(c);
    }
    function Et(c) {
      const E = T.indexOf(c);
      E !== -1 && T.splice(E, 1);
    }
    function Re(c, E) {
      const w = c;
      T.forEach(function(x) {
        x[w] && x[w](E);
      });
    }
    function mt(c) {
      return he("10.7.0", "highlightBlock will be removed entirely in v12.0"), he("10.7.0", "Please use highlightElement now."), He(c);
    }
    Object.assign(n, {
      highlight: U,
      highlightAuto: Pe,
      highlightAll: ve,
      highlightElement: He,
      // TODO: Remove with v12 API
      highlightBlock: mt,
      configure: lt,
      initHighlighting: ut,
      initHighlightingOnLoad: dt,
      registerLanguage: gt,
      unregisterLanguage: ft,
      listLanguages: pt,
      getLanguage: oe,
      registerAliases: rn,
      autoDetection: an,
      inherit: je,
      addPlugin: ht,
      removePlugin: Et
    }), n.debugMode = function() {
      C = !1;
    }, n.safeMode = function() {
      C = !0;
    }, n.versionString = at, n.regex = {
      concat: v,
      lookahead: O,
      either: $,
      optional: P,
      anyNumberOfTimes: M
    };
    for (const c in Me)
      typeof Me[c] == "object" && e(Me[c]);
    return Object.assign(n, Me), n;
  }, Ee = nn({});
  return Ee.newInstance = () => nn({}), Ze = Ee, Ee.HighlightJS = Ee, Ee.default = Ee, Ze;
}
var jt = /* @__PURE__ */ Vt();
const ne = /* @__PURE__ */ Qt(jt), pn = "[A-Za-z$_][0-9A-Za-z$_]*", er = [
  "as",
  // for exports
  "in",
  "of",
  "if",
  "for",
  "while",
  "finally",
  "var",
  "new",
  "function",
  "do",
  "return",
  "void",
  "else",
  "break",
  "catch",
  "instanceof",
  "with",
  "throw",
  "case",
  "default",
  "try",
  "switch",
  "continue",
  "typeof",
  "delete",
  "let",
  "yield",
  "const",
  "class",
  // JS handles these with a special rule
  // "get",
  // "set",
  "debugger",
  "async",
  "await",
  "static",
  "import",
  "from",
  "export",
  "extends",
  // It's reached stage 3, which is "recommended for implementation":
  "using"
], nr = [
  "true",
  "false",
  "null",
  "undefined",
  "NaN",
  "Infinity"
], Tn = [
  // Fundamental objects
  "Object",
  "Function",
  "Boolean",
  "Symbol",
  // numbers and dates
  "Math",
  "Date",
  "Number",
  "BigInt",
  // text
  "String",
  "RegExp",
  // Indexed collections
  "Array",
  "Float32Array",
  "Float64Array",
  "Int8Array",
  "Uint8Array",
  "Uint8ClampedArray",
  "Int16Array",
  "Int32Array",
  "Uint16Array",
  "Uint32Array",
  "BigInt64Array",
  "BigUint64Array",
  // Keyed collections
  "Set",
  "Map",
  "WeakSet",
  "WeakMap",
  // Structured data
  "ArrayBuffer",
  "SharedArrayBuffer",
  "Atomics",
  "DataView",
  "JSON",
  // Control abstraction objects
  "Promise",
  "Generator",
  "GeneratorFunction",
  "AsyncFunction",
  // Reflection
  "Reflect",
  "Proxy",
  // Internationalization
  "Intl",
  // WebAssembly
  "WebAssembly"
], yn = [
  "Error",
  "EvalError",
  "InternalError",
  "RangeError",
  "ReferenceError",
  "SyntaxError",
  "TypeError",
  "URIError"
], Sn = [
  "setInterval",
  "setTimeout",
  "clearInterval",
  "clearTimeout",
  "require",
  "exports",
  "eval",
  "isFinite",
  "isNaN",
  "parseFloat",
  "parseInt",
  "decodeURI",
  "decodeURIComponent",
  "encodeURI",
  "encodeURIComponent",
  "escape",
  "unescape"
], tr = [
  "arguments",
  "this",
  "super",
  "console",
  "window",
  "document",
  "localStorage",
  "sessionStorage",
  "module",
  "self",
  "global"
  // Node.js
], rr = [].concat(
  Sn,
  Tn,
  yn
);
function ir(e) {
  const t = e.regex, r = (R, { after: W }) => {
    const Y = "</" + R[0].slice(1);
    return R.input.indexOf(Y, W) !== -1;
  }, i = pn, o = {
    begin: "<>",
    end: "</>"
  }, s = /<[A-Za-z0-9\\._:-]+\s*\/>/, u = {
    begin: /<[A-Za-z0-9\\._:-]+/,
    end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
    /**
     * @param {RegExpMatchArray} match
     * @param {CallbackResponse} response
     */
    isTrulyOpeningTag: (R, W) => {
      const Y = R[0].length + R.index, Q = R.input[Y];
      if (
        // HTML should not include another raw `<` inside a tag
        // nested type?
        // `<Array<Array<number>>`, etc.
        Q === "<" || // the , gives away that this is not HTML
        // `<T, A extends keyof T, V>`
        Q === ","
      ) {
        W.ignoreMatch();
        return;
      }
      Q === ">" && (r(R, { after: Y }) || W.ignoreMatch());
      let ie;
      const ue = R.input.substring(Y);
      if (ie = ue.match(/^\s*=/)) {
        W.ignoreMatch();
        return;
      }
      if ((ie = ue.match(/^\s+extends\s+/)) && ie.index === 0) {
        W.ignoreMatch();
        return;
      }
    }
  }, g = {
    $pattern: pn,
    keyword: er,
    literal: nr,
    built_in: rr,
    "variable.language": tr
  }, m = "[0-9](_?[0-9])*", b = `\\.(${m})`, N = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*", S = {
    className: "number",
    variants: [
      // DecimalLiteral
      { begin: `(\\b(${N})((${b})|\\.)?|(${b}))[eE][+-]?(${m})\\b` },
      { begin: `\\b(${N})\\b((${b})\\b|\\.)?|(${b})\\b` },
      // DecimalBigIntegerLiteral
      { begin: "\\b(0|[1-9](_?[0-9])*)n\\b" },
      // NonDecimalIntegerLiteral
      { begin: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b" },
      { begin: "\\b0[bB][0-1](_?[0-1])*n?\\b" },
      { begin: "\\b0[oO][0-7](_?[0-7])*n?\\b" },
      // LegacyOctalIntegerLiteral (does not include underscore separators)
      // https://tc39.es/ecma262/#sec-additional-syntax-numeric-literals
      { begin: "\\b0[0-7]+n?\\b" }
    ],
    relevance: 0
  }, O = {
    className: "subst",
    begin: "\\$\\{",
    end: "\\}",
    keywords: g,
    contains: []
    // defined later
  }, M = {
    begin: ".?html`",
    end: "",
    starts: {
      end: "`",
      returnEnd: !1,
      contains: [
        e.BACKSLASH_ESCAPE,
        O
      ],
      subLanguage: "xml"
    }
  }, P = {
    begin: ".?css`",
    end: "",
    starts: {
      end: "`",
      returnEnd: !1,
      contains: [
        e.BACKSLASH_ESCAPE,
        O
      ],
      subLanguage: "css"
    }
  }, v = {
    begin: ".?gql`",
    end: "",
    starts: {
      end: "`",
      returnEnd: !1,
      contains: [
        e.BACKSLASH_ESCAPE,
        O
      ],
      subLanguage: "graphql"
    }
  }, B = {
    className: "string",
    begin: "`",
    end: "`",
    contains: [
      e.BACKSLASH_ESCAPE,
      O
    ]
  }, L = {
    className: "comment",
    variants: [
      e.COMMENT(
        /\/\*\*(?!\/)/,
        "\\*/",
        {
          relevance: 0,
          contains: [
            {
              begin: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [
                {
                  className: "doctag",
                  begin: "@[A-Za-z]+"
                },
                {
                  className: "type",
                  begin: "\\{",
                  end: "\\}",
                  excludeEnd: !0,
                  excludeBegin: !0,
                  relevance: 0
                },
                {
                  className: "variable",
                  begin: i + "(?=\\s*(-)|$)",
                  endsParent: !0,
                  relevance: 0
                },
                // eat spaces (not newlines) so we can find
                // types or variables
                {
                  begin: /(?=[^\n])\s/,
                  relevance: 0
                }
              ]
            }
          ]
        }
      ),
      e.C_BLOCK_COMMENT_MODE,
      e.C_LINE_COMMENT_MODE
    ]
  }, X = [
    e.APOS_STRING_MODE,
    e.QUOTE_STRING_MODE,
    M,
    P,
    v,
    B,
    // Skip numbers when they are part of a variable name
    { match: /\$\d+/ },
    S
    // This is intentional:
    // See https://github.com/highlightjs/highlight.js/issues/3288
    // hljs.REGEXP_MODE
  ];
  O.contains = X.concat({
    // we need to pair up {} inside our subst to prevent
    // it from ending too early by matching another }
    begin: /\{/,
    end: /\}/,
    keywords: g,
    contains: [
      "self"
    ].concat(X)
  });
  const J = [].concat(L, O.contains), G = J.concat([
    // eat recursive parens in sub expressions
    {
      begin: /(\s*)\(/,
      end: /\)/,
      keywords: g,
      contains: ["self"].concat(J)
    }
  ]), Z = {
    className: "params",
    // convert this to negative lookbehind in v12
    begin: /(\s*)\(/,
    // to match the parms with
    end: /\)/,
    excludeBegin: !0,
    excludeEnd: !0,
    keywords: g,
    contains: G
  }, se = {
    variants: [
      // class Car extends vehicle
      {
        match: [
          /class/,
          /\s+/,
          i,
          /\s+/,
          /extends/,
          /\s+/,
          t.concat(i, "(", t.concat(/\./, i), ")*")
        ],
        scope: {
          1: "keyword",
          3: "title.class",
          5: "keyword",
          7: "title.class.inherited"
        }
      },
      // class Car
      {
        match: [
          /class/,
          /\s+/,
          i
        ],
        scope: {
          1: "keyword",
          3: "title.class"
        }
      }
    ]
  }, te = {
    relevance: 0,
    match: t.either(
      // Hard coded exceptions
      /\bJSON/,
      // Float32Array, OutT
      /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,
      // CSSFactory, CSSFactoryT
      /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,
      // FPs, FPsT
      /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/
      // P
      // single letters are not highlighted
      // BLAH
      // this will be flagged as a UPPER_CASE_CONSTANT instead
    ),
    className: "title.class",
    keywords: {
      _: [
        // se we still get relevance credit for JS library classes
        ...Tn,
        ...yn
      ]
    }
  }, fe = {
    label: "use_strict",
    className: "meta",
    relevance: 10,
    begin: /^\s*['"]use (strict|asm)['"]/
  }, pe = {
    variants: [
      {
        match: [
          /function/,
          /\s+/,
          i,
          /(?=\s*\()/
        ]
      },
      // anonymous function
      {
        match: [
          /function/,
          /\s*(?=\()/
        ]
      }
    ],
    className: {
      1: "keyword",
      3: "title.function"
    },
    label: "func.def",
    contains: [Z],
    illegal: /%/
  }, be = {
    relevance: 0,
    match: /\b[A-Z][A-Z_0-9]+\b/,
    className: "variable.constant"
  };
  function _e(R) {
    return t.concat("(?!", R.join("|"), ")");
  }
  const Ne = {
    match: t.concat(
      /\b/,
      _e([
        ...Sn,
        "super",
        "import",
        "await"
      ].map((R) => `${R}\\s*\\(`)),
      i,
      t.lookahead(/\s*\(/)
    ),
    className: "title.function",
    relevance: 0
  }, re = {
    begin: t.concat(/\./, t.lookahead(
      t.concat(i, /(?![0-9A-Za-z$_(])/)
    )),
    end: i,
    excludeBegin: !0,
    keywords: "prototype",
    className: "property",
    relevance: 0
  }, Te = {
    match: [
      /get|set/,
      /\s+/,
      i,
      /(?=\()/
    ],
    className: {
      1: "keyword",
      3: "title.function"
    },
    contains: [
      {
        // eat to avoid empty params
        begin: /\(\)/
      },
      Z
    ]
  }, le = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + e.UNDERSCORE_IDENT_RE + ")\\s*=>", ye = {
    match: [
      /const|var|let/,
      /\s+/,
      i,
      /\s*/,
      /=\s*/,
      /(async\s*)?/,
      // async is optional
      t.lookahead(le)
    ],
    keywords: "async",
    className: {
      1: "keyword",
      3: "title.function"
    },
    contains: [
      Z
    ]
  };
  return {
    name: "JavaScript",
    aliases: ["js", "jsx", "mjs", "cjs"],
    keywords: g,
    // this will be extended by TypeScript
    exports: { PARAMS_CONTAINS: G, CLASS_REFERENCE: te },
    illegal: /#(?![$_A-Za-z])/,
    contains: [
      e.SHEBANG({
        label: "shebang",
        binary: "node",
        relevance: 5
      }),
      fe,
      e.APOS_STRING_MODE,
      e.QUOTE_STRING_MODE,
      M,
      P,
      v,
      B,
      L,
      // Skip numbers when they are part of a variable name
      { match: /\$\d+/ },
      S,
      te,
      {
        scope: "attr",
        match: i + t.lookahead(":"),
        relevance: 0
      },
      ye,
      {
        // "value" container
        begin: "(" + e.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
        keywords: "return throw case",
        relevance: 0,
        contains: [
          L,
          e.REGEXP_MODE,
          {
            className: "function",
            // we have to count the parens to make sure we actually have the
            // correct bounding ( ) before the =>.  There could be any number of
            // sub-expressions inside also surrounded by parens.
            begin: le,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [
              {
                className: "params",
                variants: [
                  {
                    begin: e.UNDERSCORE_IDENT_RE,
                    relevance: 0
                  },
                  {
                    className: null,
                    begin: /\(\s*\)/,
                    skip: !0
                  },
                  {
                    begin: /(\s*)\(/,
                    end: /\)/,
                    excludeBegin: !0,
                    excludeEnd: !0,
                    keywords: g,
                    contains: G
                  }
                ]
              }
            ]
          },
          {
            // could be a comma delimited list of params to a function call
            begin: /,/,
            relevance: 0
          },
          {
            match: /\s+/,
            relevance: 0
          },
          {
            // JSX
            variants: [
              { begin: o.begin, end: o.end },
              { match: s },
              {
                begin: u.begin,
                // we carefully check the opening tag to see if it truly
                // is a tag and not a false positive
                "on:begin": u.isTrulyOpeningTag,
                end: u.end
              }
            ],
            subLanguage: "xml",
            contains: [
              {
                begin: u.begin,
                end: u.end,
                skip: !0,
                contains: ["self"]
              }
            ]
          }
        ]
      },
      pe,
      {
        // prevent this from getting swallowed up by function
        // since they appear "function like"
        beginKeywords: "while if switch catch for"
      },
      {
        // we have to count the parens to make sure we actually have the correct
        // bounding ( ).  There could be any number of sub-expressions inside
        // also surrounded by parens.
        begin: "\\b(?!function)" + e.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
        // end parens
        returnBegin: !0,
        label: "func.def",
        contains: [
          Z,
          e.inherit(e.TITLE_MODE, { begin: i, className: "title.function" })
        ]
      },
      // catch ... so it won't trigger the property rule below
      {
        match: /\.\.\./,
        relevance: 0
      },
      re,
      // hack: prevents detection of keywords in some circumstances
      // .keyword()
      // $keyword = x
      {
        match: "\\$" + i,
        relevance: 0
      },
      {
        match: [/\bconstructor(?=\s*\()/],
        className: { 1: "title.function" },
        contains: [Z]
      },
      Ne,
      be,
      se,
      Te,
      {
        match: /\$[(.]/
        // relevance booster for a pattern common to JS libs: `$(something)` and `$.something`
      }
    ]
  };
}
const Ce = "[A-Za-z$_][0-9A-Za-z$_]*", An = [
  "as",
  // for exports
  "in",
  "of",
  "if",
  "for",
  "while",
  "finally",
  "var",
  "new",
  "function",
  "do",
  "return",
  "void",
  "else",
  "break",
  "catch",
  "instanceof",
  "with",
  "throw",
  "case",
  "default",
  "try",
  "switch",
  "continue",
  "typeof",
  "delete",
  "let",
  "yield",
  "const",
  "class",
  // JS handles these with a special rule
  // "get",
  // "set",
  "debugger",
  "async",
  "await",
  "static",
  "import",
  "from",
  "export",
  "extends",
  // It's reached stage 3, which is "recommended for implementation":
  "using"
], On = [
  "true",
  "false",
  "null",
  "undefined",
  "NaN",
  "Infinity"
], Mn = [
  // Fundamental objects
  "Object",
  "Function",
  "Boolean",
  "Symbol",
  // numbers and dates
  "Math",
  "Date",
  "Number",
  "BigInt",
  // text
  "String",
  "RegExp",
  // Indexed collections
  "Array",
  "Float32Array",
  "Float64Array",
  "Int8Array",
  "Uint8Array",
  "Uint8ClampedArray",
  "Int16Array",
  "Int32Array",
  "Uint16Array",
  "Uint32Array",
  "BigInt64Array",
  "BigUint64Array",
  // Keyed collections
  "Set",
  "Map",
  "WeakSet",
  "WeakMap",
  // Structured data
  "ArrayBuffer",
  "SharedArrayBuffer",
  "Atomics",
  "DataView",
  "JSON",
  // Control abstraction objects
  "Promise",
  "Generator",
  "GeneratorFunction",
  "AsyncFunction",
  // Reflection
  "Reflect",
  "Proxy",
  // Internationalization
  "Intl",
  // WebAssembly
  "WebAssembly"
], wn = [
  "Error",
  "EvalError",
  "InternalError",
  "RangeError",
  "ReferenceError",
  "SyntaxError",
  "TypeError",
  "URIError"
], vn = [
  "setInterval",
  "setTimeout",
  "clearInterval",
  "clearTimeout",
  "require",
  "exports",
  "eval",
  "isFinite",
  "isNaN",
  "parseFloat",
  "parseInt",
  "decodeURI",
  "decodeURIComponent",
  "encodeURI",
  "encodeURIComponent",
  "escape",
  "unescape"
], Rn = [
  "arguments",
  "this",
  "super",
  "console",
  "window",
  "document",
  "localStorage",
  "sessionStorage",
  "module",
  "self",
  "global"
  // Node.js
], kn = [].concat(
  vn,
  Mn,
  wn
);
function ar(e) {
  const t = e.regex, r = (R, { after: W }) => {
    const Y = "</" + R[0].slice(1);
    return R.input.indexOf(Y, W) !== -1;
  }, i = Ce, o = {
    begin: "<>",
    end: "</>"
  }, s = /<[A-Za-z0-9\\._:-]+\s*\/>/, u = {
    begin: /<[A-Za-z0-9\\._:-]+/,
    end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
    /**
     * @param {RegExpMatchArray} match
     * @param {CallbackResponse} response
     */
    isTrulyOpeningTag: (R, W) => {
      const Y = R[0].length + R.index, Q = R.input[Y];
      if (
        // HTML should not include another raw `<` inside a tag
        // nested type?
        // `<Array<Array<number>>`, etc.
        Q === "<" || // the , gives away that this is not HTML
        // `<T, A extends keyof T, V>`
        Q === ","
      ) {
        W.ignoreMatch();
        return;
      }
      Q === ">" && (r(R, { after: Y }) || W.ignoreMatch());
      let ie;
      const ue = R.input.substring(Y);
      if (ie = ue.match(/^\s*=/)) {
        W.ignoreMatch();
        return;
      }
      if ((ie = ue.match(/^\s+extends\s+/)) && ie.index === 0) {
        W.ignoreMatch();
        return;
      }
    }
  }, g = {
    $pattern: Ce,
    keyword: An,
    literal: On,
    built_in: kn,
    "variable.language": Rn
  }, m = "[0-9](_?[0-9])*", b = `\\.(${m})`, N = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*", S = {
    className: "number",
    variants: [
      // DecimalLiteral
      { begin: `(\\b(${N})((${b})|\\.)?|(${b}))[eE][+-]?(${m})\\b` },
      { begin: `\\b(${N})\\b((${b})\\b|\\.)?|(${b})\\b` },
      // DecimalBigIntegerLiteral
      { begin: "\\b(0|[1-9](_?[0-9])*)n\\b" },
      // NonDecimalIntegerLiteral
      { begin: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b" },
      { begin: "\\b0[bB][0-1](_?[0-1])*n?\\b" },
      { begin: "\\b0[oO][0-7](_?[0-7])*n?\\b" },
      // LegacyOctalIntegerLiteral (does not include underscore separators)
      // https://tc39.es/ecma262/#sec-additional-syntax-numeric-literals
      { begin: "\\b0[0-7]+n?\\b" }
    ],
    relevance: 0
  }, O = {
    className: "subst",
    begin: "\\$\\{",
    end: "\\}",
    keywords: g,
    contains: []
    // defined later
  }, M = {
    begin: ".?html`",
    end: "",
    starts: {
      end: "`",
      returnEnd: !1,
      contains: [
        e.BACKSLASH_ESCAPE,
        O
      ],
      subLanguage: "xml"
    }
  }, P = {
    begin: ".?css`",
    end: "",
    starts: {
      end: "`",
      returnEnd: !1,
      contains: [
        e.BACKSLASH_ESCAPE,
        O
      ],
      subLanguage: "css"
    }
  }, v = {
    begin: ".?gql`",
    end: "",
    starts: {
      end: "`",
      returnEnd: !1,
      contains: [
        e.BACKSLASH_ESCAPE,
        O
      ],
      subLanguage: "graphql"
    }
  }, B = {
    className: "string",
    begin: "`",
    end: "`",
    contains: [
      e.BACKSLASH_ESCAPE,
      O
    ]
  }, L = {
    className: "comment",
    variants: [
      e.COMMENT(
        /\/\*\*(?!\/)/,
        "\\*/",
        {
          relevance: 0,
          contains: [
            {
              begin: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [
                {
                  className: "doctag",
                  begin: "@[A-Za-z]+"
                },
                {
                  className: "type",
                  begin: "\\{",
                  end: "\\}",
                  excludeEnd: !0,
                  excludeBegin: !0,
                  relevance: 0
                },
                {
                  className: "variable",
                  begin: i + "(?=\\s*(-)|$)",
                  endsParent: !0,
                  relevance: 0
                },
                // eat spaces (not newlines) so we can find
                // types or variables
                {
                  begin: /(?=[^\n])\s/,
                  relevance: 0
                }
              ]
            }
          ]
        }
      ),
      e.C_BLOCK_COMMENT_MODE,
      e.C_LINE_COMMENT_MODE
    ]
  }, X = [
    e.APOS_STRING_MODE,
    e.QUOTE_STRING_MODE,
    M,
    P,
    v,
    B,
    // Skip numbers when they are part of a variable name
    { match: /\$\d+/ },
    S
    // This is intentional:
    // See https://github.com/highlightjs/highlight.js/issues/3288
    // hljs.REGEXP_MODE
  ];
  O.contains = X.concat({
    // we need to pair up {} inside our subst to prevent
    // it from ending too early by matching another }
    begin: /\{/,
    end: /\}/,
    keywords: g,
    contains: [
      "self"
    ].concat(X)
  });
  const J = [].concat(L, O.contains), G = J.concat([
    // eat recursive parens in sub expressions
    {
      begin: /(\s*)\(/,
      end: /\)/,
      keywords: g,
      contains: ["self"].concat(J)
    }
  ]), Z = {
    className: "params",
    // convert this to negative lookbehind in v12
    begin: /(\s*)\(/,
    // to match the parms with
    end: /\)/,
    excludeBegin: !0,
    excludeEnd: !0,
    keywords: g,
    contains: G
  }, se = {
    variants: [
      // class Car extends vehicle
      {
        match: [
          /class/,
          /\s+/,
          i,
          /\s+/,
          /extends/,
          /\s+/,
          t.concat(i, "(", t.concat(/\./, i), ")*")
        ],
        scope: {
          1: "keyword",
          3: "title.class",
          5: "keyword",
          7: "title.class.inherited"
        }
      },
      // class Car
      {
        match: [
          /class/,
          /\s+/,
          i
        ],
        scope: {
          1: "keyword",
          3: "title.class"
        }
      }
    ]
  }, te = {
    relevance: 0,
    match: t.either(
      // Hard coded exceptions
      /\bJSON/,
      // Float32Array, OutT
      /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,
      // CSSFactory, CSSFactoryT
      /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,
      // FPs, FPsT
      /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/
      // P
      // single letters are not highlighted
      // BLAH
      // this will be flagged as a UPPER_CASE_CONSTANT instead
    ),
    className: "title.class",
    keywords: {
      _: [
        // se we still get relevance credit for JS library classes
        ...Mn,
        ...wn
      ]
    }
  }, fe = {
    label: "use_strict",
    className: "meta",
    relevance: 10,
    begin: /^\s*['"]use (strict|asm)['"]/
  }, pe = {
    variants: [
      {
        match: [
          /function/,
          /\s+/,
          i,
          /(?=\s*\()/
        ]
      },
      // anonymous function
      {
        match: [
          /function/,
          /\s*(?=\()/
        ]
      }
    ],
    className: {
      1: "keyword",
      3: "title.function"
    },
    label: "func.def",
    contains: [Z],
    illegal: /%/
  }, be = {
    relevance: 0,
    match: /\b[A-Z][A-Z_0-9]+\b/,
    className: "variable.constant"
  };
  function _e(R) {
    return t.concat("(?!", R.join("|"), ")");
  }
  const Ne = {
    match: t.concat(
      /\b/,
      _e([
        ...vn,
        "super",
        "import",
        "await"
      ].map((R) => `${R}\\s*\\(`)),
      i,
      t.lookahead(/\s*\(/)
    ),
    className: "title.function",
    relevance: 0
  }, re = {
    begin: t.concat(/\./, t.lookahead(
      t.concat(i, /(?![0-9A-Za-z$_(])/)
    )),
    end: i,
    excludeBegin: !0,
    keywords: "prototype",
    className: "property",
    relevance: 0
  }, Te = {
    match: [
      /get|set/,
      /\s+/,
      i,
      /(?=\()/
    ],
    className: {
      1: "keyword",
      3: "title.function"
    },
    contains: [
      {
        // eat to avoid empty params
        begin: /\(\)/
      },
      Z
    ]
  }, le = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + e.UNDERSCORE_IDENT_RE + ")\\s*=>", ye = {
    match: [
      /const|var|let/,
      /\s+/,
      i,
      /\s*/,
      /=\s*/,
      /(async\s*)?/,
      // async is optional
      t.lookahead(le)
    ],
    keywords: "async",
    className: {
      1: "keyword",
      3: "title.function"
    },
    contains: [
      Z
    ]
  };
  return {
    name: "JavaScript",
    aliases: ["js", "jsx", "mjs", "cjs"],
    keywords: g,
    // this will be extended by TypeScript
    exports: { PARAMS_CONTAINS: G, CLASS_REFERENCE: te },
    illegal: /#(?![$_A-Za-z])/,
    contains: [
      e.SHEBANG({
        label: "shebang",
        binary: "node",
        relevance: 5
      }),
      fe,
      e.APOS_STRING_MODE,
      e.QUOTE_STRING_MODE,
      M,
      P,
      v,
      B,
      L,
      // Skip numbers when they are part of a variable name
      { match: /\$\d+/ },
      S,
      te,
      {
        scope: "attr",
        match: i + t.lookahead(":"),
        relevance: 0
      },
      ye,
      {
        // "value" container
        begin: "(" + e.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
        keywords: "return throw case",
        relevance: 0,
        contains: [
          L,
          e.REGEXP_MODE,
          {
            className: "function",
            // we have to count the parens to make sure we actually have the
            // correct bounding ( ) before the =>.  There could be any number of
            // sub-expressions inside also surrounded by parens.
            begin: le,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [
              {
                className: "params",
                variants: [
                  {
                    begin: e.UNDERSCORE_IDENT_RE,
                    relevance: 0
                  },
                  {
                    className: null,
                    begin: /\(\s*\)/,
                    skip: !0
                  },
                  {
                    begin: /(\s*)\(/,
                    end: /\)/,
                    excludeBegin: !0,
                    excludeEnd: !0,
                    keywords: g,
                    contains: G
                  }
                ]
              }
            ]
          },
          {
            // could be a comma delimited list of params to a function call
            begin: /,/,
            relevance: 0
          },
          {
            match: /\s+/,
            relevance: 0
          },
          {
            // JSX
            variants: [
              { begin: o.begin, end: o.end },
              { match: s },
              {
                begin: u.begin,
                // we carefully check the opening tag to see if it truly
                // is a tag and not a false positive
                "on:begin": u.isTrulyOpeningTag,
                end: u.end
              }
            ],
            subLanguage: "xml",
            contains: [
              {
                begin: u.begin,
                end: u.end,
                skip: !0,
                contains: ["self"]
              }
            ]
          }
        ]
      },
      pe,
      {
        // prevent this from getting swallowed up by function
        // since they appear "function like"
        beginKeywords: "while if switch catch for"
      },
      {
        // we have to count the parens to make sure we actually have the correct
        // bounding ( ).  There could be any number of sub-expressions inside
        // also surrounded by parens.
        begin: "\\b(?!function)" + e.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
        // end parens
        returnBegin: !0,
        label: "func.def",
        contains: [
          Z,
          e.inherit(e.TITLE_MODE, { begin: i, className: "title.function" })
        ]
      },
      // catch ... so it won't trigger the property rule below
      {
        match: /\.\.\./,
        relevance: 0
      },
      re,
      // hack: prevents detection of keywords in some circumstances
      // .keyword()
      // $keyword = x
      {
        match: "\\$" + i,
        relevance: 0
      },
      {
        match: [/\bconstructor(?=\s*\()/],
        className: { 1: "title.function" },
        contains: [Z]
      },
      Ne,
      be,
      se,
      Te,
      {
        match: /\$[(.]/
        // relevance booster for a pattern common to JS libs: `$(something)` and `$.something`
      }
    ]
  };
}
function sr(e) {
  const t = e.regex, r = ar(e), i = Ce, o = [
    "any",
    "void",
    "number",
    "boolean",
    "string",
    "object",
    "never",
    "symbol",
    "bigint",
    "unknown"
  ], s = {
    begin: [
      /namespace/,
      /\s+/,
      e.IDENT_RE
    ],
    beginScope: {
      1: "keyword",
      3: "title.class"
    }
  }, u = {
    beginKeywords: "interface",
    end: /\{/,
    excludeEnd: !0,
    keywords: {
      keyword: "interface extends",
      built_in: o
    },
    contains: [r.exports.CLASS_REFERENCE]
  }, g = {
    className: "meta",
    relevance: 10,
    begin: /^\s*['"]use strict['"]/
  }, m = [
    "type",
    // "namespace",
    "interface",
    "public",
    "private",
    "protected",
    "implements",
    "declare",
    "abstract",
    "readonly",
    "enum",
    "override",
    "satisfies"
  ], b = {
    $pattern: Ce,
    keyword: An.concat(m),
    literal: On,
    built_in: kn.concat(o),
    "variable.language": Rn
  }, N = {
    className: "meta",
    begin: "@" + i
  }, S = (v, B, $) => {
    const L = v.contains.findIndex((X) => X.label === B);
    if (L === -1)
      throw new Error("can not find mode to replace");
    v.contains.splice(L, 1, $);
  };
  Object.assign(r.keywords, b), r.exports.PARAMS_CONTAINS.push(N);
  const O = r.contains.find((v) => v.scope === "attr"), M = Object.assign(
    {},
    O,
    { match: t.concat(i, t.lookahead(/\s*\?:/)) }
  );
  r.exports.PARAMS_CONTAINS.push([
    r.exports.CLASS_REFERENCE,
    // class reference for highlighting the params types
    O,
    // highlight the params key
    M
    // Added for optional property assignment highlighting
  ]), r.contains = r.contains.concat([
    N,
    s,
    u,
    M
    // Added for optional property assignment highlighting
  ]), S(r, "shebang", e.SHEBANG()), S(r, "use_strict", g);
  const P = r.contains.find((v) => v.label === "func.def");
  return P.relevance = 0, Object.assign(r, {
    name: "TypeScript",
    aliases: [
      "ts",
      "tsx",
      "mts",
      "cts"
    ]
  }), r;
}
function xn(e) {
  const t = e.regex, r = t.concat(/[\p{L}_]/u, t.optional(/[\p{L}0-9_.-]*:/u), /[\p{L}0-9_.-]*/u), i = /[\p{L}0-9._:-]+/u, o = {
    className: "symbol",
    begin: /&[a-z]+;|&#[0-9]+;|&#x[a-f0-9]+;/
  }, s = {
    begin: /\s/,
    contains: [
      {
        className: "keyword",
        begin: /#?[a-z_][a-z1-9_-]+/,
        illegal: /\n/
      }
    ]
  }, u = e.inherit(s, {
    begin: /\(/,
    end: /\)/
  }), g = e.inherit(e.APOS_STRING_MODE, { className: "string" }), m = e.inherit(e.QUOTE_STRING_MODE, { className: "string" }), b = {
    endsWithParent: !0,
    illegal: /</,
    relevance: 0,
    contains: [
      {
        className: "attr",
        begin: i,
        relevance: 0
      },
      {
        begin: /=\s*/,
        relevance: 0,
        contains: [
          {
            className: "string",
            endsParent: !0,
            variants: [
              {
                begin: /"/,
                end: /"/,
                contains: [o]
              },
              {
                begin: /'/,
                end: /'/,
                contains: [o]
              },
              { begin: /[^\s"'=<>`]+/ }
            ]
          }
        ]
      }
    ]
  };
  return {
    name: "HTML, XML",
    aliases: [
      "html",
      "xhtml",
      "rss",
      "atom",
      "xjb",
      "xsd",
      "xsl",
      "plist",
      "wsf",
      "svg"
    ],
    case_insensitive: !0,
    unicodeRegex: !0,
    contains: [
      {
        className: "meta",
        begin: /<![a-z]/,
        end: />/,
        relevance: 10,
        contains: [
          s,
          m,
          g,
          u,
          {
            begin: /\[/,
            end: /\]/,
            contains: [
              {
                className: "meta",
                begin: /<![a-z]/,
                end: />/,
                contains: [
                  s,
                  u,
                  m,
                  g
                ]
              }
            ]
          }
        ]
      },
      e.COMMENT(
        /<!--/,
        /-->/,
        { relevance: 10 }
      ),
      {
        begin: /<!\[CDATA\[/,
        end: /\]\]>/,
        relevance: 10
      },
      o,
      // xml processing instructions
      {
        className: "meta",
        end: /\?>/,
        variants: [
          {
            begin: /<\?xml/,
            relevance: 10,
            contains: [
              m
            ]
          },
          {
            begin: /<\?[a-z][a-z0-9]+/
          }
        ]
      },
      {
        className: "tag",
        /*
        The lookahead pattern (?=...) ensures that 'begin' only matches
        '<style' as a single word, followed by a whitespace or an
        ending bracket.
        */
        begin: /<style(?=\s|>)/,
        end: />/,
        keywords: { name: "style" },
        contains: [b],
        starts: {
          end: /<\/style>/,
          returnEnd: !0,
          subLanguage: "css"
        }
      },
      {
        className: "tag",
        // See the comment in the <style tag about the lookahead pattern
        begin: /<script(?=\s|>)/,
        end: />/,
        keywords: { name: "script" },
        contains: [b],
        starts: {
          end: /<\/script>/,
          returnEnd: !0,
          subLanguage: "javascript"
        }
      },
      // we need this for now for jSX
      {
        className: "tag",
        begin: /<>|<\/>/
      },
      // open tag
      {
        className: "tag",
        begin: t.concat(
          /</,
          t.lookahead(t.concat(
            r,
            // <tag/>
            // <tag>
            // <tag ...
            t.either(/\/>/, />/, /\s/)
          ))
        ),
        end: /\/?>/,
        contains: [
          {
            className: "name",
            begin: r,
            relevance: 0,
            starts: b
          }
        ]
      },
      // close tag
      {
        className: "tag",
        begin: t.concat(
          /<\//,
          t.lookahead(t.concat(
            r,
            />/
          ))
        ),
        contains: [
          {
            className: "name",
            begin: r,
            relevance: 0
          },
          {
            begin: />/,
            relevance: 0,
            endsParent: !0
          }
        ]
      }
    ]
  };
}
const or = "([-+]?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)|NaN|[-+]?Infinity", cr = {
  scope: "number",
  match: or,
  relevance: 0
};
function lr(e) {
  const t = {
    className: "attr",
    begin: /(("(\\.|[^\\"\r\n])*")|('(\\.|[^\\'\r\n])*'))(?=\s*:)/,
    relevance: 1.01
  }, r = {
    match: /[{}[\],:]/,
    className: "punctuation",
    relevance: 0
  }, i = [
    "true",
    "false",
    "null"
  ], o = {
    scope: "literal",
    beginKeywords: i.join(" ")
  };
  return {
    name: "JSON",
    aliases: ["jsonc", "json5"],
    keywords: {
      literal: i
    },
    contains: [
      t,
      r,
      e.APOS_STRING_MODE,
      e.QUOTE_STRING_MODE,
      o,
      cr,
      e.C_LINE_COMMENT_MODE,
      e.C_BLOCK_COMMENT_MODE
    ],
    illegal: "\\S"
  };
}
const ur = (e) => ({
  IMPORTANT: {
    scope: "meta",
    begin: "!important"
  },
  BLOCK_COMMENT: e.C_BLOCK_COMMENT_MODE,
  HEXCOLOR: {
    scope: "number",
    begin: /#(([0-9a-fA-F]{3,4})|(([0-9a-fA-F]{2}){3,4}))\b/
  },
  UNICODE_RANGE: {
    scope: "number",
    begin: /\b[Uu]\+[0-9A-Fa-f][0-9A-Fa-f?]{0,5}(-[0-9A-Fa-f][0-9A-Fa-f]{0,5})?/
  },
  FUNCTION_DISPATCH: {
    className: "built_in",
    begin: /[\w-]+(?=\()/
  },
  ATTRIBUTE_SELECTOR_MODE: {
    scope: "selector-attr",
    begin: /\[/,
    end: /\]/,
    illegal: "$",
    contains: [
      e.APOS_STRING_MODE,
      e.QUOTE_STRING_MODE
    ]
  },
  CSS_NUMBER_MODE: {
    scope: "number",
    begin: e.NUMBER_RE + "(%|em|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc|px|deg|grad|rad|turn|s|ms|Hz|kHz|dpi|dpcm|dppx)?",
    relevance: 0
  },
  CSS_VARIABLE: {
    className: "attr",
    begin: /--[A-Za-z_][A-Za-z0-9_-]*/
  }
}), dr = [
  "a",
  "abbr",
  "address",
  "article",
  "aside",
  "audio",
  "b",
  "blockquote",
  "body",
  "button",
  "canvas",
  "caption",
  "cite",
  "code",
  "dd",
  "del",
  "details",
  "dfn",
  "div",
  "dl",
  "dt",
  "em",
  "fieldset",
  "figcaption",
  "figure",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "header",
  "hgroup",
  "html",
  "i",
  "iframe",
  "img",
  "input",
  "ins",
  "kbd",
  "label",
  "legend",
  "li",
  "main",
  "mark",
  "menu",
  "nav",
  "object",
  "ol",
  "optgroup",
  "option",
  "p",
  "picture",
  "q",
  "quote",
  "samp",
  "section",
  "select",
  "source",
  "span",
  "strong",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "tr",
  "ul",
  "var",
  "video"
], gr = [
  "defs",
  "g",
  "marker",
  "mask",
  "pattern",
  "svg",
  "switch",
  "symbol",
  "feBlend",
  "feColorMatrix",
  "feComponentTransfer",
  "feComposite",
  "feConvolveMatrix",
  "feDiffuseLighting",
  "feDisplacementMap",
  "feFlood",
  "feGaussianBlur",
  "feImage",
  "feMerge",
  "feMorphology",
  "feOffset",
  "feSpecularLighting",
  "feTile",
  "feTurbulence",
  "linearGradient",
  "radialGradient",
  "stop",
  "circle",
  "ellipse",
  "image",
  "line",
  "path",
  "polygon",
  "polyline",
  "rect",
  "text",
  "use",
  "textPath",
  "tspan",
  "foreignObject",
  "clipPath"
], fr = [
  ...dr,
  ...gr
], pr = [
  "any-hover",
  "any-pointer",
  "aspect-ratio",
  "color",
  "color-gamut",
  "color-index",
  "device-aspect-ratio",
  "device-height",
  "device-width",
  "display-mode",
  "forced-colors",
  "grid",
  "height",
  "hover",
  "inverted-colors",
  "monochrome",
  "orientation",
  "overflow-block",
  "overflow-inline",
  "pointer",
  "prefers-color-scheme",
  "prefers-contrast",
  "prefers-reduced-motion",
  "prefers-reduced-transparency",
  "resolution",
  "scan",
  "scripting",
  "update",
  "width",
  // TODO: find a better solution?
  "min-width",
  "max-width",
  "min-height",
  "max-height"
].sort().reverse(), br = [
  "active",
  "any-link",
  "blank",
  "checked",
  "current",
  "default",
  "defined",
  "dir",
  // dir()
  "disabled",
  "drop",
  "empty",
  "enabled",
  "first",
  "first-child",
  "first-of-type",
  "fullscreen",
  "future",
  "focus",
  "focus-visible",
  "focus-within",
  "has",
  // has()
  "host",
  // host or host()
  "host-context",
  // host-context()
  "hover",
  "indeterminate",
  "in-range",
  "invalid",
  "is",
  // is()
  "lang",
  // lang()
  "last-child",
  "last-of-type",
  "left",
  "link",
  "local-link",
  "not",
  // not()
  "nth-child",
  // nth-child()
  "nth-col",
  // nth-col()
  "nth-last-child",
  // nth-last-child()
  "nth-last-col",
  // nth-last-col()
  "nth-last-of-type",
  //nth-last-of-type()
  "nth-of-type",
  //nth-of-type()
  "only-child",
  "only-of-type",
  "optional",
  "out-of-range",
  "past",
  "placeholder-shown",
  "read-only",
  "read-write",
  "required",
  "right",
  "root",
  "scope",
  "target",
  "target-within",
  "user-invalid",
  "valid",
  "visited",
  "where"
  // where()
].sort().reverse(), hr = [
  "after",
  "backdrop",
  "before",
  "cue",
  "cue-region",
  "first-letter",
  "first-line",
  "grammar-error",
  "marker",
  "part",
  "placeholder",
  "selection",
  "slotted",
  "spelling-error"
].sort().reverse(), Er = [
  "accent-color",
  "align-content",
  "align-items",
  "align-self",
  "alignment-baseline",
  "all",
  "anchor-name",
  "animation",
  "animation-composition",
  "animation-delay",
  "animation-direction",
  "animation-duration",
  "animation-fill-mode",
  "animation-iteration-count",
  "animation-name",
  "animation-play-state",
  "animation-range",
  "animation-range-end",
  "animation-range-start",
  "animation-timeline",
  "animation-timing-function",
  "appearance",
  "aspect-ratio",
  "backdrop-filter",
  "backface-visibility",
  "background",
  "background-attachment",
  "background-blend-mode",
  "background-clip",
  "background-color",
  "background-image",
  "background-origin",
  "background-position",
  "background-position-x",
  "background-position-y",
  "background-repeat",
  "background-size",
  "baseline-shift",
  "block-size",
  "border",
  "border-block",
  "border-block-color",
  "border-block-end",
  "border-block-end-color",
  "border-block-end-style",
  "border-block-end-width",
  "border-block-start",
  "border-block-start-color",
  "border-block-start-style",
  "border-block-start-width",
  "border-block-style",
  "border-block-width",
  "border-bottom",
  "border-bottom-color",
  "border-bottom-left-radius",
  "border-bottom-right-radius",
  "border-bottom-style",
  "border-bottom-width",
  "border-collapse",
  "border-color",
  "border-end-end-radius",
  "border-end-start-radius",
  "border-image",
  "border-image-outset",
  "border-image-repeat",
  "border-image-slice",
  "border-image-source",
  "border-image-width",
  "border-inline",
  "border-inline-color",
  "border-inline-end",
  "border-inline-end-color",
  "border-inline-end-style",
  "border-inline-end-width",
  "border-inline-start",
  "border-inline-start-color",
  "border-inline-start-style",
  "border-inline-start-width",
  "border-inline-style",
  "border-inline-width",
  "border-left",
  "border-left-color",
  "border-left-style",
  "border-left-width",
  "border-radius",
  "border-right",
  "border-right-color",
  "border-right-style",
  "border-right-width",
  "border-spacing",
  "border-start-end-radius",
  "border-start-start-radius",
  "border-style",
  "border-top",
  "border-top-color",
  "border-top-left-radius",
  "border-top-right-radius",
  "border-top-style",
  "border-top-width",
  "border-width",
  "bottom",
  "box-align",
  "box-decoration-break",
  "box-direction",
  "box-flex",
  "box-flex-group",
  "box-lines",
  "box-ordinal-group",
  "box-orient",
  "box-pack",
  "box-shadow",
  "box-sizing",
  "break-after",
  "break-before",
  "break-inside",
  "caption-side",
  "caret-color",
  "clear",
  "clip",
  "clip-path",
  "clip-rule",
  "color",
  "color-interpolation",
  "color-interpolation-filters",
  "color-profile",
  "color-rendering",
  "color-scheme",
  "column-count",
  "column-fill",
  "column-gap",
  "column-rule",
  "column-rule-color",
  "column-rule-style",
  "column-rule-width",
  "column-span",
  "column-width",
  "columns",
  "contain",
  "contain-intrinsic-block-size",
  "contain-intrinsic-height",
  "contain-intrinsic-inline-size",
  "contain-intrinsic-size",
  "contain-intrinsic-width",
  "container",
  "container-name",
  "container-type",
  "content",
  "content-visibility",
  "corner-bottom-left-shape",
  "corner-bottom-right-shape",
  "corner-shape",
  "corner-top-left-shape",
  "corner-top-right-shape",
  "counter-increment",
  "counter-reset",
  "counter-set",
  "cue",
  "cue-after",
  "cue-before",
  "cursor",
  "cx",
  "cy",
  "direction",
  "display",
  "dominant-baseline",
  "empty-cells",
  "enable-background",
  "field-sizing",
  "fill",
  "fill-opacity",
  "fill-rule",
  "filter",
  "flex",
  "flex-basis",
  "flex-direction",
  "flex-flow",
  "flex-grow",
  "flex-shrink",
  "flex-wrap",
  "float",
  "flood-color",
  "flood-opacity",
  "flow",
  "font",
  "font-display",
  "font-family",
  "font-feature-settings",
  "font-kerning",
  "font-language-override",
  "font-optical-sizing",
  "font-palette",
  "font-size",
  "font-size-adjust",
  "font-smooth",
  "font-smoothing",
  "font-stretch",
  "font-style",
  "font-synthesis",
  "font-synthesis-position",
  "font-synthesis-small-caps",
  "font-synthesis-style",
  "font-synthesis-weight",
  "font-variant",
  "font-variant-alternates",
  "font-variant-caps",
  "font-variant-east-asian",
  "font-variant-emoji",
  "font-variant-ligatures",
  "font-variant-numeric",
  "font-variant-position",
  "font-variation-settings",
  "font-weight",
  "forced-color-adjust",
  "gap",
  "glyph-orientation-horizontal",
  "glyph-orientation-vertical",
  "grid",
  "grid-area",
  "grid-auto-columns",
  "grid-auto-flow",
  "grid-auto-rows",
  "grid-column",
  "grid-column-end",
  "grid-column-start",
  "grid-gap",
  "grid-row",
  "grid-row-end",
  "grid-row-start",
  "grid-template",
  "grid-template-areas",
  "grid-template-columns",
  "grid-template-rows",
  "hanging-punctuation",
  "height",
  "hyphenate-character",
  "hyphenate-limit-chars",
  "hyphens",
  "icon",
  "image-orientation",
  "image-rendering",
  "image-resolution",
  "ime-mode",
  "initial-letter",
  "initial-letter-align",
  "inline-size",
  "inset",
  "inset-area",
  "inset-block",
  "inset-block-end",
  "inset-block-start",
  "inset-inline",
  "inset-inline-end",
  "inset-inline-start",
  "isolation",
  "justify-content",
  "justify-items",
  "justify-self",
  "kerning",
  "left",
  "letter-spacing",
  "lighting-color",
  "line-break",
  "line-height",
  "line-height-step",
  "list-style",
  "list-style-image",
  "list-style-position",
  "list-style-type",
  "margin",
  "margin-block",
  "margin-block-end",
  "margin-block-start",
  "margin-bottom",
  "margin-inline",
  "margin-inline-end",
  "margin-inline-start",
  "margin-left",
  "margin-right",
  "margin-top",
  "margin-trim",
  "marker",
  "marker-end",
  "marker-mid",
  "marker-start",
  "marks",
  "mask",
  "mask-border",
  "mask-border-mode",
  "mask-border-outset",
  "mask-border-repeat",
  "mask-border-slice",
  "mask-border-source",
  "mask-border-width",
  "mask-clip",
  "mask-composite",
  "mask-image",
  "mask-mode",
  "mask-origin",
  "mask-position",
  "mask-repeat",
  "mask-size",
  "mask-type",
  "masonry-auto-flow",
  "math-depth",
  "math-shift",
  "math-style",
  "max-block-size",
  "max-height",
  "max-inline-size",
  "max-width",
  "min-block-size",
  "min-height",
  "min-inline-size",
  "min-width",
  "mix-blend-mode",
  "nav-down",
  "nav-index",
  "nav-left",
  "nav-right",
  "nav-up",
  "none",
  "normal",
  "object-fit",
  "object-position",
  "offset",
  "offset-anchor",
  "offset-distance",
  "offset-path",
  "offset-position",
  "offset-rotate",
  "opacity",
  "order",
  "orphans",
  "outline",
  "outline-color",
  "outline-offset",
  "outline-style",
  "outline-width",
  "overflow",
  "overflow-anchor",
  "overflow-block",
  "overflow-clip-margin",
  "overflow-inline",
  "overflow-wrap",
  "overflow-x",
  "overflow-y",
  "overlay",
  "overscroll-behavior",
  "overscroll-behavior-block",
  "overscroll-behavior-inline",
  "overscroll-behavior-x",
  "overscroll-behavior-y",
  "padding",
  "padding-block",
  "padding-block-end",
  "padding-block-start",
  "padding-bottom",
  "padding-inline",
  "padding-inline-end",
  "padding-inline-start",
  "padding-left",
  "padding-right",
  "padding-top",
  "page",
  "page-break-after",
  "page-break-before",
  "page-break-inside",
  "paint-order",
  "pause",
  "pause-after",
  "pause-before",
  "perspective",
  "perspective-origin",
  "place-content",
  "place-items",
  "place-self",
  "pointer-events",
  "position",
  "position-anchor",
  "position-visibility",
  "print-color-adjust",
  "quotes",
  "r",
  "resize",
  "rest",
  "rest-after",
  "rest-before",
  "right",
  "rotate",
  "row-gap",
  "ruby-align",
  "ruby-position",
  "scale",
  "scroll-behavior",
  "scroll-margin",
  "scroll-margin-block",
  "scroll-margin-block-end",
  "scroll-margin-block-start",
  "scroll-margin-bottom",
  "scroll-margin-inline",
  "scroll-margin-inline-end",
  "scroll-margin-inline-start",
  "scroll-margin-left",
  "scroll-margin-right",
  "scroll-margin-top",
  "scroll-padding",
  "scroll-padding-block",
  "scroll-padding-block-end",
  "scroll-padding-block-start",
  "scroll-padding-bottom",
  "scroll-padding-inline",
  "scroll-padding-inline-end",
  "scroll-padding-inline-start",
  "scroll-padding-left",
  "scroll-padding-right",
  "scroll-padding-top",
  "scroll-snap-align",
  "scroll-snap-stop",
  "scroll-snap-type",
  "scroll-timeline",
  "scroll-timeline-axis",
  "scroll-timeline-name",
  "scrollbar-color",
  "scrollbar-gutter",
  "scrollbar-width",
  "shape-image-threshold",
  "shape-margin",
  "shape-outside",
  "shape-rendering",
  "speak",
  "speak-as",
  "src",
  // @font-face
  "stop-color",
  "stop-opacity",
  "stroke",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-opacity",
  "stroke-width",
  "tab-size",
  "table-layout",
  "text-align",
  "text-align-all",
  "text-align-last",
  "text-anchor",
  "text-combine-upright",
  "text-decoration",
  "text-decoration-color",
  "text-decoration-line",
  "text-decoration-skip",
  "text-decoration-skip-ink",
  "text-decoration-style",
  "text-decoration-thickness",
  "text-emphasis",
  "text-emphasis-color",
  "text-emphasis-position",
  "text-emphasis-style",
  "text-indent",
  "text-justify",
  "text-orientation",
  "text-overflow",
  "text-rendering",
  "text-shadow",
  "text-size-adjust",
  "text-transform",
  "text-underline-offset",
  "text-underline-position",
  "text-wrap",
  "text-wrap-mode",
  "text-wrap-style",
  "timeline-scope",
  "top",
  "touch-action",
  "transform",
  "transform-box",
  "transform-origin",
  "transform-style",
  "transition",
  "transition-behavior",
  "transition-delay",
  "transition-duration",
  "transition-property",
  "transition-timing-function",
  "translate",
  "unicode-bidi",
  "unicode-range",
  "user-modify",
  "user-select",
  "vector-effect",
  "vertical-align",
  "view-timeline",
  "view-timeline-axis",
  "view-timeline-inset",
  "view-timeline-name",
  "view-transition-name",
  "visibility",
  "voice-balance",
  "voice-duration",
  "voice-family",
  "voice-pitch",
  "voice-range",
  "voice-rate",
  "voice-stress",
  "voice-volume",
  "white-space",
  "white-space-collapse",
  "widows",
  "width",
  "will-change",
  "word-break",
  "word-spacing",
  "word-wrap",
  "writing-mode",
  "x",
  "y",
  "z-index",
  "zoom"
].sort().reverse();
function mr(e) {
  const t = e.regex, r = ur(e), i = { begin: /-(webkit|moz|ms|o)-(?=[a-z])/ }, o = "and or not only", s = /@-?\w[\w]*(-\w+)*/, u = "[a-zA-Z-][a-zA-Z0-9_-]*", g = [
    e.APOS_STRING_MODE,
    e.QUOTE_STRING_MODE
  ];
  return {
    name: "CSS",
    case_insensitive: !0,
    illegal: /[=|'\$]/,
    keywords: { keyframePosition: "from to" },
    classNameAliases: {
      // for visual continuity with `tag {}` and because we
      // don't have a great class for this?
      keyframePosition: "selector-tag"
    },
    contains: [
      r.BLOCK_COMMENT,
      i,
      // to recognize keyframe 40% etc which are outside the scope of our
      // attribute value mode
      r.CSS_NUMBER_MODE,
      {
        className: "selector-id",
        begin: /#[A-Za-z0-9_-]+/,
        relevance: 0
      },
      {
        className: "selector-class",
        begin: "\\." + u,
        relevance: 0
      },
      r.ATTRIBUTE_SELECTOR_MODE,
      {
        className: "selector-pseudo",
        variants: [
          { begin: ":(" + br.join("|") + ")" },
          { begin: ":(:)?(" + hr.join("|") + ")" }
        ]
      },
      // we may actually need this (12/2020)
      // { // pseudo-selector params
      //   begin: /\(/,
      //   end: /\)/,
      //   contains: [ hljs.CSS_NUMBER_MODE ]
      // },
      r.CSS_VARIABLE,
      {
        className: "attribute",
        begin: "\\b(" + Er.join("|") + ")\\b"
      },
      // attribute values
      {
        begin: /:/,
        end: /[;}{]/,
        contains: [
          r.BLOCK_COMMENT,
          r.HEXCOLOR,
          r.IMPORTANT,
          r.CSS_NUMBER_MODE,
          r.UNICODE_RANGE,
          ...g,
          // needed to highlight these as strings and to avoid issues with
          // illegal characters that might be inside urls that would trigger the
          // languages illegal stack
          {
            begin: /(url|data-uri)\(/,
            end: /\)/,
            relevance: 0,
            // from keywords
            keywords: { built_in: "url data-uri" },
            contains: [
              ...g,
              {
                className: "string",
                // any character other than `)` as in `url()` will be the start
                // of a string, which ends with `)` (from the parent mode)
                begin: /[^)]/,
                endsWithParent: !0,
                excludeEnd: !0
              }
            ]
          },
          r.FUNCTION_DISPATCH
        ]
      },
      {
        begin: t.lookahead(/@/),
        end: "[{;]",
        relevance: 0,
        illegal: /:/,
        // break on Less variables @var: ...
        contains: [
          {
            className: "keyword",
            begin: s
          },
          {
            begin: /\s/,
            endsWithParent: !0,
            excludeEnd: !0,
            relevance: 0,
            keywords: {
              $pattern: /[a-z-]+/,
              keyword: o,
              attribute: pr.join(" ")
            },
            contains: [
              {
                begin: /[a-z-]+(?=:)/,
                className: "attribute"
              },
              ...g,
              r.CSS_NUMBER_MODE
            ]
          }
        ]
      },
      {
        className: "selector-tag",
        begin: "\\b(" + fr.join("|") + ")\\b"
      }
    ]
  };
}
function _r(e) {
  const t = e.regex, r = {
    begin: /<\/?[A-Za-z_]/,
    end: ">",
    subLanguage: "xml",
    relevance: 0
  }, i = { match: /^ {0,3}([-*_])[ \t]*(?:\1[ \t]*){2,}$/ }, o = {
    className: "code",
    variants: [
      // TODO: fix to allow these to work with sublanguage also
      { begin: "(`{3,})[^`](.|\\n)*?\\1`*[ ]*" },
      { begin: "(~{3,})[^~](.|\\n)*?\\1~*[ ]*" },
      // needed to allow markdown as a sublanguage to work
      {
        begin: "```",
        end: "```+[ ]*$"
      },
      {
        begin: "~~~",
        end: "~~~+[ ]*$"
      },
      { begin: "`.+?`" },
      {
        begin: "(?=^( {4}|\\t))",
        // use contains to gobble up multiple lines to allow the block to be whatever size
        // but only have a single open/close tag vs one per line
        contains: [
          {
            begin: "^( {4}|\\t)",
            end: "(\\n)$"
          }
        ],
        relevance: 0
      }
    ]
  }, s = {
    className: "bullet",
    begin: "^[ 	]*([*+-]|(\\d+\\.))(?=\\s+)",
    end: "\\s+",
    excludeEnd: !0
  }, u = {
    begin: /^\[[^\n]+\]:/,
    returnBegin: !0,
    contains: [
      {
        className: "symbol",
        begin: /\[/,
        end: /\]/,
        excludeBegin: !0,
        excludeEnd: !0
      },
      {
        className: "link",
        begin: /:\s*/,
        end: /$/,
        excludeBegin: !0
      }
    ]
  }, g = /[A-Za-z][A-Za-z0-9+.-]*/, m = {
    variants: [
      // too much like nested array access in so many languages
      // to have any real relevance
      {
        begin: /\[.+?\]\[.*?\]/,
        relevance: 0
      },
      // popular internet URLs
      {
        begin: /\[.+?\]\(((data|javascript|mailto):|(?:http|ftp)s?:\/\/).*?\)/,
        relevance: 2
      },
      {
        begin: t.concat(/\[.+?\]\(/, g, /:\/\/.*?\)/),
        relevance: 2
      },
      // relative urls
      {
        begin: /\[.+?\]\([./?&#].*?\)/,
        relevance: 1
      },
      // whatever else, lower relevance (might not be a link at all)
      {
        begin: /\[.*?\]\(.*?\)/,
        relevance: 0
      }
    ],
    returnBegin: !0,
    contains: [
      {
        // empty strings for alt or link text
        match: /\[(?=\])/
      },
      {
        className: "string",
        relevance: 0,
        begin: "\\[",
        end: "\\]",
        excludeBegin: !0,
        returnEnd: !0
      },
      {
        className: "link",
        relevance: 0,
        begin: "\\]\\(",
        end: "\\)",
        excludeBegin: !0,
        excludeEnd: !0
      },
      {
        className: "symbol",
        relevance: 0,
        begin: "\\]\\[",
        end: "\\]",
        excludeBegin: !0,
        excludeEnd: !0
      }
    ]
  }, b = {
    className: "strong",
    contains: [],
    // defined later
    variants: [
      {
        begin: /_{2}(?!\s)/,
        end: /_{2}/
      },
      {
        begin: /\*{2}(?!\s)/,
        end: /\*{2}/
      }
    ]
  }, N = {
    className: "emphasis",
    contains: [],
    // defined later
    variants: [
      {
        begin: /\*(?![*\s])/,
        end: /\*/
      },
      {
        begin: /_(?![_\s])/,
        end: /_/,
        relevance: 0
      }
    ]
  }, S = e.inherit(b, { contains: [] }), O = e.inherit(N, { contains: [] });
  b.contains.push(O), N.contains.push(S);
  let M = [
    r,
    m
  ];
  return [
    b,
    N,
    S,
    O
  ].forEach(($) => {
    $.contains = $.contains.concat(M);
  }), M = M.concat(b, N), {
    name: "Markdown",
    aliases: [
      "md",
      "mkdown",
      "mkd"
    ],
    contains: [
      {
        className: "section",
        variants: [
          {
            begin: "^#{1,6}",
            end: "$",
            contains: M
          },
          {
            begin: "(?=^.+?\\n[=-]{2,}$)",
            contains: [
              { begin: "^[=-]*$" },
              {
                begin: "^",
                end: "\\n",
                contains: M
              }
            ]
          }
        ]
      },
      r,
      s,
      // must come before BOLD/ITALIC so that a `***` or `___` thematic break
      // isn't mistaken for the start of bold text
      i,
      b,
      N,
      {
        className: "quote",
        begin: "^>\\s+",
        contains: M,
        end: "$"
      },
      o,
      m,
      u,
      {
        //https://spec.commonmark.org/0.31.2/#entity-references
        scope: "literal",
        match: /&([a-zA-Z0-9]+|#[0-9]{1,7}|#[Xx][0-9a-fA-F]{1,6});/
      }
    ]
  };
}
function Nr(e) {
  const t = [
    "bool",
    "byte",
    "char",
    "decimal",
    "delegate",
    "double",
    "dynamic",
    "enum",
    "float",
    "int",
    "long",
    "nint",
    "nuint",
    "object",
    "sbyte",
    "short",
    "string",
    "ulong",
    "uint",
    "ushort"
  ], r = [
    "public",
    "private",
    "protected",
    "static",
    "internal",
    "protected",
    "abstract",
    "async",
    "extern",
    "override",
    "unsafe",
    "virtual",
    "new",
    "sealed",
    "partial"
  ], i = [
    "default",
    "false",
    "null",
    "true"
  ], o = [
    "abstract",
    "as",
    "base",
    "break",
    "case",
    "catch",
    "class",
    "const",
    "continue",
    "do",
    "else",
    "event",
    "explicit",
    "extern",
    "finally",
    "fixed",
    "for",
    "foreach",
    "goto",
    "if",
    "implicit",
    "in",
    "interface",
    "internal",
    "is",
    "lock",
    "namespace",
    "new",
    "operator",
    "out",
    "override",
    "params",
    "private",
    "protected",
    "public",
    "readonly",
    "record",
    "ref",
    "return",
    "scoped",
    "sealed",
    "sizeof",
    "stackalloc",
    "static",
    "struct",
    "switch",
    "this",
    "throw",
    "try",
    "typeof",
    "unchecked",
    "unsafe",
    "using",
    "virtual",
    "void",
    "volatile",
    "while"
  ], s = [
    "add",
    "alias",
    "and",
    "ascending",
    "args",
    "async",
    "await",
    "by",
    "descending",
    "dynamic",
    "equals",
    "file",
    "from",
    "get",
    "global",
    "group",
    "init",
    "into",
    "join",
    "let",
    "nameof",
    "not",
    "notnull",
    "on",
    "or",
    "orderby",
    "partial",
    "record",
    "remove",
    "required",
    "scoped",
    "select",
    "set",
    "unmanaged",
    "value|0",
    "var",
    "when",
    "where",
    "with",
    "yield"
  ], u = {
    keyword: o.concat(s),
    built_in: t,
    literal: i
  }, g = e.inherit(e.TITLE_MODE, { begin: "[a-zA-Z](\\.?\\w)*" }), m = "\\d(_*\\d)*", b = "([uU][lL]?|[lL][uU]?)?", S = {
    className: "number",
    variants: [
      { begin: "\\b0[bB]_*[01](_*[01])*" + b },
      { begin: "(-?)\\b0[xX]_*[a-fA-F0-9](_*[a-fA-F0-9])*" + b },
      { begin: "(-?)(\\b" + m + "(\\.(" + m + ")?)?|\\." + m + ")([eE][-+]?" + m + ")?" + "([fFdDmM]|[uU][lL]?|[lL][uU]?)?" }
    ],
    relevance: 0
  }, O = {
    className: "string",
    begin: /"""("*)(?!")(.|\n)*?"""\1/,
    relevance: 1
  }, M = {
    className: "string",
    begin: '@"',
    end: '"',
    contains: [{ begin: '""' }]
  }, P = e.inherit(M, { illegal: /\n/ }), v = {
    className: "subst",
    begin: /\{/,
    end: /\}/,
    keywords: u
  }, B = e.inherit(v, { illegal: /\n/ }), $ = {
    className: "string",
    begin: /\$"/,
    end: '"',
    illegal: /\n/,
    contains: [
      { begin: /\{\{/ },
      { begin: /\}\}/ },
      e.BACKSLASH_ESCAPE,
      B
    ]
  }, L = {
    className: "string",
    begin: /\$@"/,
    end: '"',
    contains: [
      { begin: /\{\{/ },
      { begin: /\}\}/ },
      { begin: '""' },
      v
    ]
  }, X = e.inherit(L, {
    illegal: /\n/,
    contains: [
      { begin: /\{\{/ },
      { begin: /\}\}/ },
      { begin: '""' },
      B
    ]
  });
  v.contains = [
    L,
    $,
    M,
    e.APOS_STRING_MODE,
    e.QUOTE_STRING_MODE,
    S,
    e.C_BLOCK_COMMENT_MODE
  ], B.contains = [
    X,
    $,
    P,
    e.APOS_STRING_MODE,
    e.QUOTE_STRING_MODE,
    S,
    e.inherit(e.C_BLOCK_COMMENT_MODE, { illegal: /\n/ })
  ];
  const J = { variants: [
    O,
    L,
    $,
    M,
    e.APOS_STRING_MODE,
    e.QUOTE_STRING_MODE
  ] }, G = {
    begin: "<",
    end: ">",
    contains: [
      { beginKeywords: "in out" },
      g
    ]
  }, Z = e.IDENT_RE + "(<" + e.IDENT_RE + "(\\s*,\\s*" + e.IDENT_RE + ")*>)?(\\[\\])?", se = {
    // prevents expressions like `@class` from incorrect flagging
    // `class` as a keyword
    begin: "@" + e.IDENT_RE,
    relevance: 0
  };
  return {
    name: "C#",
    aliases: [
      "cs",
      "c#"
    ],
    keywords: u,
    illegal: /::/,
    contains: [
      e.COMMENT(
        "///",
        "$",
        {
          returnBegin: !0,
          contains: [
            {
              className: "doctag",
              variants: [
                {
                  begin: "///",
                  relevance: 0
                },
                { begin: "<!--|-->" },
                {
                  begin: "</?",
                  end: ">"
                }
              ]
            }
          ]
        }
      ),
      e.C_LINE_COMMENT_MODE,
      e.C_BLOCK_COMMENT_MODE,
      {
        className: "meta",
        begin: "#",
        end: "$",
        keywords: { keyword: "if else elif endif define undef warning error line region endregion pragma checksum" }
      },
      J,
      S,
      {
        beginKeywords: "class interface",
        relevance: 0,
        end: /[{;=]/,
        illegal: /[^\s:,]/,
        contains: [
          { beginKeywords: "where class" },
          g,
          G,
          e.C_LINE_COMMENT_MODE,
          e.C_BLOCK_COMMENT_MODE
        ]
      },
      {
        beginKeywords: "namespace",
        relevance: 0,
        end: /[{;=]/,
        illegal: /[^\s:]/,
        contains: [
          g,
          e.C_LINE_COMMENT_MODE,
          e.C_BLOCK_COMMENT_MODE
        ]
      },
      {
        beginKeywords: "record",
        relevance: 0,
        end: /[{;=]/,
        illegal: /[^\s:]/,
        contains: [
          g,
          G,
          e.C_LINE_COMMENT_MODE,
          e.C_BLOCK_COMMENT_MODE
        ]
      },
      {
        // [Attributes("")]
        className: "meta",
        begin: "^\\s*\\[(?=[\\w])",
        excludeBegin: !0,
        end: "\\]",
        excludeEnd: !0,
        contains: [
          {
            className: "string",
            begin: /"/,
            end: /"/
          }
        ]
      },
      {
        // Expression keywords prevent 'keyword Name(...)' from being
        // recognized as a function definition
        beginKeywords: "new return throw await else",
        relevance: 0
      },
      {
        className: "function",
        begin: "(" + Z + "\\s+)+" + e.IDENT_RE + "\\s*(<[^=]+>\\s*)?\\(",
        returnBegin: !0,
        end: /\s*[{;=]/,
        excludeEnd: !0,
        keywords: u,
        contains: [
          // prevents these from being highlighted `title`
          {
            beginKeywords: r.join(" "),
            relevance: 0
          },
          {
            begin: e.IDENT_RE + "\\s*(<[^=]+>\\s*)?\\(",
            returnBegin: !0,
            contains: [
              e.TITLE_MODE,
              G
            ],
            relevance: 0
          },
          { match: /\(\)/ },
          {
            className: "params",
            begin: /\(/,
            end: /\)/,
            excludeBegin: !0,
            excludeEnd: !0,
            keywords: u,
            relevance: 0,
            contains: [
              J,
              S,
              e.C_BLOCK_COMMENT_MODE
            ]
          },
          e.C_LINE_COMMENT_MODE,
          e.C_BLOCK_COMMENT_MODE
        ]
      },
      se
    ]
  };
}
function Tr(e) {
  const t = e.regex, r = {}, i = {
    begin: /\$\{/,
    end: /\}/,
    contains: [
      "self",
      {
        begin: /:-/,
        contains: [r]
      }
      // default values
    ]
  };
  Object.assign(r, {
    className: "variable",
    variants: [
      { begin: t.concat(
        /\$[\w\d#@][\w\d_]*/,
        // negative look-ahead tries to avoid matching patterns that are not
        // Perl at all like $ident$, @ident@, etc.
        "(?![\\w\\d])(?![$])"
      ) },
      i
    ]
  });
  const o = {
    className: "subst",
    begin: /\$\(/,
    end: /\)/,
    contains: [e.BACKSLASH_ESCAPE]
  }, s = e.inherit(
    e.COMMENT(),
    {
      match: [
        /(^|\s)/,
        /#.*$/
      ],
      scope: {
        2: "comment"
      }
    }
  ), u = {
    begin: /<<-?\s*(?=\w+)/,
    starts: { contains: [
      e.END_SAME_AS_BEGIN({
        begin: /(\w+)/,
        end: /(\w+)/,
        className: "string"
      })
    ] }
  }, g = {
    className: "string",
    begin: /"/,
    end: /"/,
    contains: [
      e.BACKSLASH_ESCAPE,
      r,
      o
    ]
  };
  o.contains.push(g);
  const m = {
    match: /\\"/
  }, b = {
    className: "string",
    begin: /'/,
    end: /'/
  }, N = {
    match: /\\'/
  }, S = {
    begin: /\$?\(\(/,
    end: /\)\)/,
    contains: [
      {
        begin: /\d+#[0-9a-f]+/,
        className: "number"
      },
      e.NUMBER_MODE,
      r
    ]
  }, O = [
    "fish",
    "bash",
    "zsh",
    "sh",
    "csh",
    "ksh",
    "tcsh",
    "dash",
    "scsh"
  ], M = e.SHEBANG({
    binary: `(${O.join("|")})`,
    relevance: 10
  }), P = {
    className: "function",
    begin: /\w[\w\d_]*\s*\(\s*\)\s*\{/,
    returnBegin: !0,
    contains: [e.inherit(e.TITLE_MODE, { begin: /\w[\w\d_]*/ })],
    relevance: 0
  }, v = [
    "if",
    "then",
    "else",
    "elif",
    "fi",
    "time",
    "for",
    "while",
    "until",
    "in",
    "do",
    "done",
    "case",
    "esac",
    "coproc",
    "function",
    "select"
  ], B = [
    "true",
    "false"
  ], $ = { match: /(\/[a-z._-]+)+/ }, L = [
    "break",
    "cd",
    "continue",
    "eval",
    "exec",
    "exit",
    "export",
    "getopts",
    "hash",
    "pwd",
    "readonly",
    "return",
    "shift",
    "test",
    "times",
    "trap",
    "umask",
    "unset"
  ], X = [
    "alias",
    "bind",
    "builtin",
    "caller",
    "command",
    "declare",
    "echo",
    "enable",
    "help",
    "let",
    "local",
    "logout",
    "mapfile",
    "printf",
    "read",
    "readarray",
    "source",
    "sudo",
    "type",
    "typeset",
    "ulimit",
    "unalias"
  ], J = [
    "autoload",
    "bg",
    "bindkey",
    "bye",
    "cap",
    "chdir",
    "clone",
    "comparguments",
    "compcall",
    "compctl",
    "compdescribe",
    "compfiles",
    "compgroups",
    "compquote",
    "comptags",
    "comptry",
    "compvalues",
    "dirs",
    "disable",
    "disown",
    "echotc",
    "echoti",
    "emulate",
    "fc",
    "fg",
    "float",
    "functions",
    "getcap",
    "getln",
    "history",
    "integer",
    "jobs",
    "kill",
    "limit",
    "log",
    "noglob",
    "popd",
    "print",
    "pushd",
    "pushln",
    "rehash",
    "sched",
    "setcap",
    "setopt",
    "stat",
    "suspend",
    "ttyctl",
    "unfunction",
    "unhash",
    "unlimit",
    "unsetopt",
    "vared",
    "wait",
    "whence",
    "where",
    "which",
    "zcompile",
    "zformat",
    "zftp",
    "zle",
    "zmodload",
    "zparseopts",
    "zprof",
    "zpty",
    "zregexparse",
    "zsocket",
    "zstyle",
    "ztcp"
  ], G = [
    "chcon",
    "chgrp",
    "chown",
    "chmod",
    "cp",
    "dd",
    "df",
    "dir",
    "dircolors",
    "ln",
    "ls",
    "mkdir",
    "mkfifo",
    "mknod",
    "mktemp",
    "mv",
    "realpath",
    "rm",
    "rmdir",
    "shred",
    "sync",
    "touch",
    "truncate",
    "vdir",
    "b2sum",
    "base32",
    "base64",
    "cat",
    "cksum",
    "comm",
    "csplit",
    "cut",
    "expand",
    "fmt",
    "fold",
    "head",
    "join",
    "md5sum",
    "nl",
    "numfmt",
    "od",
    "paste",
    "ptx",
    "pr",
    "sha1sum",
    "sha224sum",
    "sha256sum",
    "sha384sum",
    "sha512sum",
    "shuf",
    "sort",
    "split",
    "sum",
    "tac",
    "tail",
    "tr",
    "tsort",
    "unexpand",
    "uniq",
    "wc",
    "arch",
    "basename",
    "chroot",
    "date",
    "dirname",
    "du",
    "echo",
    "env",
    "expr",
    "factor",
    // "false", // keyword literal already
    "groups",
    "hostid",
    "id",
    "link",
    "logname",
    "nice",
    "nohup",
    "nproc",
    "pathchk",
    "pinky",
    "printenv",
    "printf",
    "pwd",
    "readlink",
    "runcon",
    "seq",
    "sleep",
    "stat",
    "stdbuf",
    "stty",
    "tee",
    "test",
    "timeout",
    // "true", // keyword literal already
    "tty",
    "uname",
    "unlink",
    "uptime",
    "users",
    "who",
    "whoami",
    "yes"
  ];
  return {
    name: "Bash",
    aliases: [
      "sh",
      "zsh"
    ],
    keywords: {
      $pattern: /\b[a-z][a-z0-9._-]+\b/,
      keyword: v,
      literal: B,
      built_in: [
        ...L,
        ...X,
        // Shell modifiers
        "set",
        "shopt",
        ...J,
        ...G
      ]
    },
    contains: [
      M,
      // to catch known shells and boost relevancy
      e.SHEBANG(),
      // to catch unknown shells but still highlight the shebang
      P,
      S,
      s,
      u,
      $,
      g,
      m,
      b,
      N,
      r
    ]
  };
}
const bn = /* @__PURE__ */ new Set(["p", "li", "h1", "h2", "h3", "h4", "h5", "h6", "blockquote", "td", "th", "ul", "ol"]), yr = /* @__PURE__ */ new Set(["code", "pre", "a", "bdi", "script", "style"]), Sr = /* @__PURE__ */ new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]), In = /[\u0590-\u05FF\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/, Ar = /[A-Za-z0-9](?:[A-Za-z0-9:/_~?#&=%@.+-]| (?=[A-Za-z0-9]))*/g;
function Or(e) {
  e && (e.innerHTML = Mr(e.innerHTML));
}
function Mr(e) {
  const t = wr(e || "");
  return Ln(t, !1), Dn(t);
}
function wr(e) {
  const t = { tag: "#root", attrs: "", children: [], selfClosing: !1 }, r = [t];
  let i = 0;
  for (; i < e.length; ) {
    if (e[i] !== "<") {
      const b = e.indexOf("<", i), N = b === -1 ? e.length : b;
      r[r.length - 1].children.push({ text: e.slice(i, N) }), i = N;
      continue;
    }
    const o = e.indexOf(">", i);
    if (o === -1) {
      r[r.length - 1].children.push({ text: e.slice(i) });
      break;
    }
    const s = e.slice(i, o + 1);
    if (i = o + 1, s.startsWith("<!--") || s.startsWith("<!") || s.startsWith("<?")) {
      r[r.length - 1].children.push({ text: s });
      continue;
    }
    if (s.startsWith("</")) {
      const b = hn(s);
      for (let N = r.length - 1; N > 0; N--)
        if (r[N].tag === b) {
          r.length = N;
          break;
        }
      continue;
    }
    const u = hn(s), g = s.endsWith("/>") || Sr.has(u), m = {
      tag: u,
      attrs: s.slice(s.indexOf(u) + u.length, s.endsWith("/>") ? s.length - 2 : s.length - 1),
      children: [],
      selfClosing: g
    };
    r[r.length - 1].children.push(m), g || r.push(m);
  }
  return t;
}
function hn(e) {
  const t = /^<\/?\s*([A-Za-z0-9]+)/.exec(e);
  return t ? t[1].toLowerCase() : "";
}
function Ln(e, t) {
  if (e.text !== void 0)
    return;
  const r = t || yr.has(e.tag);
  bn.has(e.tag) && !vr(e.attrs) && (e.attrs = ` dir="auto"${e.attrs}`);
  const i = !r && bn.has(e.tag) && Rr(e);
  for (const o of e.children)
    o.text !== void 0 ? i && !r && (o.text = kr(o.text)) : Ln(o, r);
}
function vr(e) {
  return /(?:^|\s)dir\s*=/i.test(e || "");
}
function Rr(e) {
  const t = Cn(e);
  for (const r of t) {
    if (In.test(r))
      return !0;
    if (/[A-Za-z]/.test(r))
      return !1;
  }
  return !1;
}
function Cn(e) {
  if (e.text !== void 0)
    return e.text;
  let t = "";
  for (const r of e.children)
    t += Cn(r);
  return t;
}
function kr(e) {
  return !In.test(e) || !/[A-Za-z0-9]/.test(e) ? e : e.replace(Ar, (t) => `<bdi>${t}</bdi>`);
}
function Dn(e) {
  if (e.text !== void 0)
    return e.text;
  let t = "";
  for (const r of e.children) {
    if (r.text !== void 0) {
      t += r.text;
      continue;
    }
    const i = r.selfClosing ? " /" : "";
    t += `<${r.tag}${r.attrs}${i}>`, r.selfClosing || (t += Dn(r), t += `</${r.tag}>`);
  }
  return t;
}
ne.registerLanguage("javascript", ir);
ne.registerLanguage("typescript", sr);
ne.registerLanguage("xml", xn);
ne.registerLanguage("html", xn);
ne.registerLanguage("json", lr);
ne.registerLanguage("css", mr);
ne.registerLanguage("markdown", _r);
ne.registerLanguage("csharp", Nr);
ne.registerLanguage("bash", Tr);
const Bn = Lt(), xr = new Ct({
  extensions: Bn,
  markedOptions: {
    gfm: !0,
    breaks: !1
  }
});
async function $r(e, t, r, i) {
  const o = (r ?? "markdown").toLowerCase(), s = Ir(i?.direction);
  let u;
  if (o === "html")
    u = t ?? "";
  else {
    const m = o === "json" ? JSON.parse(t || '{"type":"doc","content":[]}') : xr.parse(t ?? "");
    u = Jt({
      extensions: Bn,
      content: m,
      staticEditorOptions: { textDirection: s }
    });
  }
  e.innerHTML = u, i?.perBlockDirection && Or(e);
  const g = e.parentElement;
  g && (u ? g.dataset.rendered = "true" : delete g.dataset.rendered), i?.enableHighlight !== !1 && e.querySelectorAll("pre code").forEach((m) => {
    ne.highlightElement(m);
  }), i?.enableMermaid !== !1 && e.querySelector("code.language-mermaid, .language-mermaid") && await Lr(e);
}
function Ir(e) {
  const t = (e ?? "ltr").toLowerCase();
  return t === "rtl" || t === "auto" ? t : "ltr";
}
async function Lr(e) {
  const t = Array.from(e.querySelectorAll("code.language-mermaid, .language-mermaid"));
  if (t.length === 0)
    return;
  const r = await import("./mermaid.min-BSczKcG-.js").then((o) => o.m);
  r.default.initialize({ startOnLoad: !1, securityLevel: "strict" });
  let i = 0;
  for (const o of t) {
    const s = o.textContent ?? "", u = document.createElement("div");
    u.className = "sb-mermaid";
    const g = `sb-mermaid-${i++}`;
    try {
      const { svg: m } = await r.default.render(g, s);
      u.innerHTML = m, (o.closest("pre") ?? o).replaceWith(u);
    } catch {
    }
  }
}
export {
  Ir as a,
  Br as c,
  Qt as g,
  $r as r
};
