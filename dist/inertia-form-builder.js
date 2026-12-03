import { useForm as Nr } from "@inertiajs/vue3";
import { ref as Dn, reactive as Zo, toRaw as Yo, watchEffect as Qo, defineComponent as Xe, openBlock as D, createElementBlock as X, Fragment as _t, renderList as Ot, createVNode as ct, unref as de, withCtx as xe, createTextVNode as qe, toDisplayString as he, computed as I, isRef as Dr, watch as es, createBlock as pe, createCommentVNode as ye, resolveDynamicComponent as ts, mergeProps as Lr, toHandlers as ns, renderSlot as Ft, createElementVNode as Vt, normalizeClass as rs } from "vue";
import { Checkbox as os, Label as Ur, Alert as ss, AlertDescription as is, Button as Ir, FieldError as as } from "@codinglabsau/gooey";
function Br(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: ls } = Object.prototype, { getPrototypeOf: Ce } = Object, { iterator: Ze, toStringTag: Mr } = Symbol, ft = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), ke = (e, t) => {
  let n = e;
  const r = [];
  for (; n != null && n !== Object.prototype; ) {
    if (r.indexOf(n) !== -1)
      return !1;
    if (r.push(n), ft(n, t))
      return !0;
    n = Ce(n);
  }
  return !1;
}, us = (e, t) => e != null && ke(e, t) ? e[t] : void 0, sn = /* @__PURE__ */ ((e) => (t) => {
  const n = ls.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), ee = (e) => (e = e.toLowerCase(), (t) => sn(t) === e), vt = (e) => (t) => typeof t === e, { isArray: Ee } = Array, $e = vt("undefined");
function Fe(e) {
  return e !== null && !$e(e) && e.constructor !== null && !$e(e.constructor) && z(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const Hr = ee("ArrayBuffer");
function cs(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && Hr(e.buffer), t;
}
const fs = vt("string"), z = vt("function"), qr = vt("number"), Ne = (e) => e !== null && typeof e == "object", ds = (e) => e === !0 || e === !1, it = (e) => {
  if (!Ne(e))
    return !1;
  const t = Ce(e);
  return (t === null || t === Object.prototype || Ce(t) === null) && // Treat any genuine (non-Object.prototype-polluted) Symbol.toStringTag or
  // Symbol.iterator as evidence the value is a tagged/iterable type rather
  // than a plain object, while ignoring keys injected onto Object.prototype.
  !ke(e, Mr) && !ke(e, Ze);
}, ps = (e) => {
  if (!Ne(e) || Fe(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, hs = ee("Date"), ms = ee("File"), gs = (e) => !!(e && typeof e.uri < "u"), ys = (e) => e && typeof e.getParts < "u", bs = ee("Blob"), ws = ee("FileList"), Es = (e) => Ne(e) && z(e.pipe);
function _s() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const Ln = _s(), Un = typeof Ln.FormData < "u" ? Ln.FormData : void 0, Os = (e) => {
  if (!e) return !1;
  if (Un && e instanceof Un) return !0;
  const t = Ce(e);
  if (!t || t === Object.prototype || !z(e.append)) return !1;
  const n = sn(e);
  return n === "formdata" || // detect form-data instance
  n === "object" && z(e.toString) && e.toString() === "[object FormData]";
}, vs = ee("URLSearchParams"), [Ss, Ts, As, Rs] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(ee), Ps = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function Ye(e, t, { allOwnKeys: n = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let r, o;
  if (typeof e != "object" && (e = [e]), Ee(e))
    for (r = 0, o = e.length; r < o; r++)
      t.call(null, e[r], r, e);
  else {
    if (Fe(e))
      return;
    const s = n ? Object.getOwnPropertyNames(e) : Object.keys(e), i = s.length;
    let a;
    for (r = 0; r < i; r++)
      a = s[r], t.call(null, e[a], a, e);
  }
}
function zr(e, t) {
  if (Fe(e))
    return null;
  t = t.toLowerCase();
  const n = Object.keys(e);
  let r = n.length, o;
  for (; r-- > 0; )
    if (o = n[r], t === o.toLowerCase())
      return o;
  return null;
}
const be = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, Vr = (e) => !$e(e) && e !== be;
function kt(...e) {
  const { caseless: t, skipUndefined: n } = Vr(this) && this || {}, r = {}, o = (s, i) => {
    if (i === "__proto__" || i === "constructor" || i === "prototype")
      return;
    const a = t && typeof i == "string" && zr(r, i) || i, l = ft(r, a) ? r[a] : void 0;
    it(l) && it(s) ? r[a] = kt(l, s) : it(s) ? r[a] = kt({}, s) : Ee(s) ? r[a] = s.slice() : (!n || !$e(s)) && (r[a] = s);
  };
  for (let s = 0, i = e.length; s < i; s++) {
    const a = e[s];
    if (!a || Fe(a) || (Ye(a, o), typeof a != "object" || Ee(a)))
      continue;
    const l = Object.getOwnPropertySymbols(a);
    for (let d = 0; d < l.length; d++) {
      const f = l[d];
      Ms.call(a, f) && o(a[f], f);
    }
  }
  return r;
}
const xs = (e, t, n, { allOwnKeys: r } = {}) => (Ye(
  t,
  (o, s) => {
    n && z(o) ? Object.defineProperty(e, s, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot
      // hijack defineProperty's accessor-vs-data resolution.
      __proto__: null,
      value: Br(o, n),
      writable: !0,
      enumerable: !0,
      configurable: !0
    }) : Object.defineProperty(e, s, {
      __proto__: null,
      value: o,
      writable: !0,
      enumerable: !0,
      configurable: !0
    });
  },
  { allOwnKeys: r }
), e), Cs = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), $s = (e, t, n, r) => {
  e.prototype = Object.create(t.prototype, r), Object.defineProperty(e.prototype, "constructor", {
    __proto__: null,
    value: e,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(e, "super", {
    __proto__: null,
    value: t.prototype
  }), n && Object.assign(e.prototype, n);
}, js = (e, t, n, r) => {
  let o, s, i;
  const a = {};
  if (t = t || {}, e == null) return t;
  do {
    for (o = Object.getOwnPropertyNames(e), s = o.length; s-- > 0; )
      i = o[s], (!r || r(i, e, t)) && !a[i] && (t[i] = e[i], a[i] = !0);
    e = n !== !1 && Ce(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, Fs = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, Ns = (e) => {
  if (!e) return null;
  if (Ee(e)) return e;
  let t = e.length;
  if (!qr(t)) return null;
  const n = new Array(t);
  for (; t-- > 0; )
    n[t] = e[t];
  return n;
}, Ds = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && Ce(Uint8Array)), Ls = (e, t) => {
  const r = (e && e[Ze]).call(e);
  let o;
  for (; (o = r.next()) && !o.done; ) {
    const s = o.value;
    t.call(e, s[0], s[1]);
  }
}, Us = (e, t) => {
  let n;
  const r = [];
  for (; (n = e.exec(t)) !== null; )
    r.push(n);
  return r;
}, Is = ee("HTMLFormElement"), Bs = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, o) {
  return r.toUpperCase() + o;
}), { propertyIsEnumerable: Ms } = Object.prototype, Hs = ee("RegExp"), kr = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  Ye(n, (o, s) => {
    let i;
    (i = t(o, s, e)) !== !1 && (r[s] = i || o);
  }), Object.defineProperties(e, r);
}, qs = (e) => {
  kr(e, (t, n) => {
    if (z(e) && ["arguments", "caller", "callee"].includes(n))
      return !1;
    const r = e[n];
    if (z(r)) {
      if (t.enumerable = !1, "writable" in t) {
        t.writable = !1;
        return;
      }
      t.set || (t.set = () => {
        throw Error("Can not rewrite read-only method '" + n + "'");
      });
    }
  });
}, zs = (e, t) => {
  const n = {}, r = (o) => {
    o.forEach((s) => {
      n[s] = !0;
    });
  };
  return Ee(e) ? r(e) : r(String(e).split(t)), n;
}, Vs = () => {
}, ks = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function Gs(e) {
  return !!(e && z(e.append) && e[Mr] === "FormData" && e[Ze]);
}
const Ws = (e) => {
  const t = /* @__PURE__ */ new WeakSet(), n = (r) => {
    if (Ne(r)) {
      if (t.has(r))
        return;
      if (Fe(r))
        return r;
      if (!("toJSON" in r)) {
        t.add(r);
        const o = Ee(r) ? [] : {};
        return Ye(r, (s, i) => {
          const a = n(s);
          !$e(a) && (o[i] = a);
        }), t.delete(r), o;
      }
    }
    return r;
  };
  return n(e);
}, Ks = ee("AsyncFunction"), Js = (e) => e && (Ne(e) || z(e)) && z(e.then) && z(e.catch), Gr = ((e, t) => e ? setImmediate : t ? ((n, r) => (be.addEventListener(
  "message",
  ({ source: o, data: s }) => {
    o === be && s === n && r.length && r.shift()();
  },
  !1
), (o) => {
  r.push(o), be.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", z(be.postMessage)), Xs = typeof queueMicrotask < "u" ? queueMicrotask.bind(be) : typeof process < "u" && process.nextTick || Gr, Wr = (e) => e != null && z(e[Ze]), Zs = (e) => e != null && ke(e, Ze) && Wr(e), u = {
  isArray: Ee,
  isArrayBuffer: Hr,
  isBuffer: Fe,
  isFormData: Os,
  isArrayBufferView: cs,
  isString: fs,
  isNumber: qr,
  isBoolean: ds,
  isObject: Ne,
  isPlainObject: it,
  isEmptyObject: ps,
  isReadableStream: Ss,
  isRequest: Ts,
  isResponse: As,
  isHeaders: Rs,
  isUndefined: $e,
  isDate: hs,
  isFile: ms,
  isReactNativeBlob: gs,
  isReactNative: ys,
  isBlob: bs,
  isRegExp: Hs,
  isFunction: z,
  isStream: Es,
  isURLSearchParams: vs,
  isTypedArray: Ds,
  isFileList: ws,
  forEach: Ye,
  merge: kt,
  extend: xs,
  trim: Ps,
  stripBOM: Cs,
  inherits: $s,
  toFlatObject: js,
  kindOf: sn,
  kindOfTest: ee,
  endsWith: Fs,
  toArray: Ns,
  forEachEntry: Ls,
  matchAll: Us,
  isHTMLForm: Is,
  hasOwnProperty: ft,
  hasOwnProp: ft,
  // an alias to avoid ESLint no-prototype-builtins detection
  hasOwnInPrototypeChain: ke,
  getSafeProp: us,
  reduceDescriptors: kr,
  freezeMethods: qs,
  toObjectSet: zs,
  toCamelCase: Bs,
  noop: Vs,
  toFiniteNumber: ks,
  findKey: zr,
  global: be,
  isContextDefined: Vr,
  isSpecCompliantForm: Gs,
  toJSONObject: Ws,
  isAsyncFn: Ks,
  isThenable: Js,
  setImmediate: Gr,
  asap: Xs,
  isIterable: Wr,
  isSafeIterable: Zs
}, Ys = u.toObjectSet([
  "age",
  "authorization",
  "content-length",
  "content-type",
  "etag",
  "expires",
  "from",
  "host",
  "if-modified-since",
  "if-unmodified-since",
  "last-modified",
  "location",
  "max-forwards",
  "proxy-authorization",
  "referer",
  "retry-after",
  "user-agent"
]), Qs = (e) => {
  const t = {};
  let n, r, o;
  return e && e.split(`
`).forEach(function(i) {
    o = i.indexOf(":"), n = i.substring(0, o).trim().toLowerCase(), r = i.substring(o + 1).trim(), !(!n || t[n] && Ys[n]) && (n === "set-cookie" ? t[n] ? t[n].push(r) : t[n] = [r] : t[n] = t[n] ? t[n] + ", " + r : r);
  }), t;
};
function ei(e) {
  let t = 0, n = e.length;
  for (; t < n; ) {
    const r = e.charCodeAt(t);
    if (r !== 9 && r !== 32)
      break;
    t += 1;
  }
  for (; n > t; ) {
    const r = e.charCodeAt(n - 1);
    if (r !== 9 && r !== 32)
      break;
    n -= 1;
  }
  return t === 0 && n === e.length ? e : e.slice(t, n);
}
const ti = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), ni = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function an(e, t) {
  return u.isArray(e) ? e.map((n) => an(n, t)) : ei(String(e).replace(t, ""));
}
const ri = (e) => an(e, ti), oi = (e) => an(e, ni);
function Kr(e) {
  const t = /* @__PURE__ */ Object.create(null);
  return u.forEach(e.toJSON(), (n, r) => {
    t[r] = oi(n);
  }), t;
}
const In = /* @__PURE__ */ Symbol("internals");
function Ie(e) {
  return e && String(e).trim().toLowerCase();
}
function at(e) {
  return e === !1 || e == null ? e : u.isArray(e) ? e.map(at) : ri(String(e));
}
function si(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); )
    t[r[1]] = r[2];
  return t;
}
const ii = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function Nt(e, t, n, r, o) {
  if (u.isFunction(r))
    return r.call(this, t, n);
  if (o && (t = n), !!u.isString(t)) {
    if (u.isString(r))
      return t.indexOf(r) !== -1;
    if (u.isRegExp(r))
      return r.test(t);
  }
}
function ai(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function li(e, t) {
  const n = u.toCamelCase(" " + t);
  ["get", "set", "has"].forEach((r) => {
    Object.defineProperty(e, r + n, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: function(o, s, i) {
        return this[r].call(this, t, o, s, i);
      },
      configurable: !0
    });
  });
}
let q = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, n, r) {
    const o = this;
    function s(a, l, d) {
      const f = Ie(l);
      if (!f)
        return;
      const c = u.findKey(o, f);
      (!c || o[c] === void 0 || d === !0 || d === void 0 && o[c] !== !1) && (o[c || l] = at(a));
    }
    const i = (a, l) => u.forEach(a, (d, f) => s(d, f, l));
    if (u.isPlainObject(t) || t instanceof this.constructor)
      i(t, n);
    else if (u.isString(t) && (t = t.trim()) && !ii(t))
      i(Qs(t), n);
    else if (u.isObject(t) && u.isSafeIterable(t)) {
      let a = /* @__PURE__ */ Object.create(null), l, d;
      for (const f of t) {
        if (!u.isArray(f))
          throw new TypeError("Object iterator must return a key-value pair");
        d = f[0], u.hasOwnProp(a, d) ? (l = a[d], a[d] = u.isArray(l) ? [...l, f[1]] : [l, f[1]]) : a[d] = f[1];
      }
      i(a, n);
    } else
      t != null && s(n, t, r);
    return this;
  }
  get(t, n) {
    if (t = Ie(t), t) {
      const r = u.findKey(this, t);
      if (r) {
        const o = this[r];
        if (!n)
          return o;
        if (n === !0)
          return si(o);
        if (u.isFunction(n))
          return n.call(this, o, r);
        if (u.isRegExp(n))
          return n.exec(o);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, n) {
    if (t = Ie(t), t) {
      const r = u.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || Nt(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let o = !1;
    function s(i) {
      if (i = Ie(i), i) {
        const a = u.findKey(r, i);
        a && (!n || Nt(r, r[a], a, n)) && (delete r[a], o = !0);
      }
    }
    return u.isArray(t) ? t.forEach(s) : s(t), o;
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length, o = !1;
    for (; r--; ) {
      const s = n[r];
      (!t || Nt(this, this[s], s, t, !0)) && (delete this[s], o = !0);
    }
    return o;
  }
  normalize(t) {
    const n = this, r = {};
    return u.forEach(this, (o, s) => {
      const i = u.findKey(r, s);
      if (i) {
        n[i] = at(o), delete n[s];
        return;
      }
      const a = t ? ai(s) : String(s).trim();
      a !== s && delete n[s], n[a] = at(o), r[a] = !0;
    }), this;
  }
  concat(...t) {
    return this.constructor.concat(this, ...t);
  }
  toJSON(t) {
    const n = /* @__PURE__ */ Object.create(null);
    return u.forEach(this, (r, o) => {
      r != null && r !== !1 && (n[o] = t && u.isArray(r) ? r.join(", ") : r);
    }), n;
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([t, n]) => t + ": " + n).join(`
`);
  }
  getSetCookie() {
    return this.get("set-cookie") || [];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(t) {
    return t instanceof this ? t : new this(t);
  }
  static concat(t, ...n) {
    const r = new this(t);
    return n.forEach((o) => r.set(o)), r;
  }
  static accessor(t) {
    const r = (this[In] = this[In] = {
      accessors: {}
    }).accessors, o = this.prototype;
    function s(i) {
      const a = Ie(i);
      r[a] || (li(o, i), r[a] = !0);
    }
    return u.isArray(t) ? t.forEach(s) : s(t), this;
  }
};
q.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
u.reduceDescriptors(q.prototype, ({ value: e }, t) => {
  let n = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(r) {
      this[n] = r;
    }
  };
});
u.freezeMethods(q);
const ui = "[REDACTED ****]";
function ci(e) {
  if (u.hasOwnProp(e, "toJSON"))
    return !0;
  let t = Object.getPrototypeOf(e);
  for (; t && t !== Object.prototype; ) {
    if (u.hasOwnProp(t, "toJSON"))
      return !0;
    t = Object.getPrototypeOf(t);
  }
  return !1;
}
function fi(e, t) {
  const n = new Set(t.map((s) => String(s).toLowerCase())), r = [], o = (s) => {
    if (s === null || typeof s != "object" || u.isBuffer(s)) return s;
    if (r.indexOf(s) !== -1) return;
    s instanceof q && (s = s.toJSON()), r.push(s);
    let i;
    if (u.isArray(s))
      i = [], s.forEach((a, l) => {
        const d = o(a);
        u.isUndefined(d) || (i[l] = d);
      });
    else {
      if (!u.isPlainObject(s) && ci(s))
        return r.pop(), s;
      i = /* @__PURE__ */ Object.create(null);
      for (const [a, l] of Object.entries(s)) {
        const d = n.has(a.toLowerCase()) ? ui : o(l);
        u.isUndefined(d) || (i[a] = d);
      }
    }
    return r.pop(), i;
  };
  return o(e);
}
let w = class Jr extends Error {
  static from(t, n, r, o, s, i) {
    const a = new Jr(t.message, n || t.code, r, o, s);
    return Object.defineProperty(a, "cause", {
      __proto__: null,
      value: t,
      writable: !0,
      enumerable: !1,
      configurable: !0
    }), a.name = t.name, t.status != null && a.status == null && (a.status = t.status), i && Object.assign(a, i), a;
  }
  /**
   * Create an Error with the specified message, config, error code, request and response.
   *
   * @param {string} message The error message.
   * @param {string} [code] The error code (for example, 'ECONNABORTED').
   * @param {Object} [config] The config.
   * @param {Object} [request] The request.
   * @param {Object} [response] The response.
   *
   * @returns {Error} The created error.
   */
  constructor(t, n, r, o, s) {
    super(t), Object.defineProperty(this, "message", {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: t,
      enumerable: !0,
      writable: !0,
      configurable: !0
    }), this.name = "AxiosError", this.isAxiosError = !0, n && (this.code = n), r && (this.config = r), o && (this.request = o), s && (this.response = s, this.status = s.status);
  }
  toJSON() {
    const t = this.config, n = t && u.hasOwnProp(t, "redact") ? t.redact : void 0, r = u.isArray(n) && n.length > 0 ? fi(t, n) : u.toJSONObject(t);
    return {
      // Standard
      message: this.message,
      name: this.name,
      // Microsoft
      description: this.description,
      number: this.number,
      // Mozilla
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      // Axios
      config: r,
      code: this.code,
      status: this.status
    };
  }
};
w.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
w.ERR_BAD_OPTION = "ERR_BAD_OPTION";
w.ECONNABORTED = "ECONNABORTED";
w.ETIMEDOUT = "ETIMEDOUT";
w.ECONNREFUSED = "ECONNREFUSED";
w.ERR_NETWORK = "ERR_NETWORK";
w.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
w.ERR_DEPRECATED = "ERR_DEPRECATED";
w.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
w.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
w.ERR_CANCELED = "ERR_CANCELED";
w.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
w.ERR_INVALID_URL = "ERR_INVALID_URL";
w.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
const di = null, Xr = 100;
function Gt(e) {
  return u.isPlainObject(e) || u.isArray(e);
}
function Zr(e) {
  return u.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function Dt(e, t, n) {
  return e ? e.concat(t).map(function(o, s) {
    return o = Zr(o), !n && s ? "[" + o + "]" : o;
  }).join(n ? "." : "") : t;
}
function pi(e) {
  return u.isArray(e) && !e.some(Gt);
}
const hi = u.toFlatObject(u, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function St(e, t, n) {
  if (!u.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData(), n = u.toFlatObject(
    n,
    {
      metaTokens: !0,
      dots: !1,
      indexes: !1
    },
    !1,
    function(g, _) {
      return !u.isUndefined(_[g]);
    }
  );
  const r = n.metaTokens, o = n.visitor || b, s = n.dots, i = n.indexes, a = n.Blob || typeof Blob < "u" && Blob, l = n.maxDepth === void 0 ? Xr : n.maxDepth, d = a && u.isSpecCompliantForm(t), f = [];
  if (!u.isFunction(o))
    throw new TypeError("visitor must be a function");
  function c(p) {
    if (p === null) return "";
    if (u.isDate(p))
      return p.toISOString();
    if (u.isBoolean(p))
      return p.toString();
    if (!d && u.isBlob(p))
      throw new w("Blob is not supported. Use a Buffer instead.");
    if (u.isArrayBuffer(p) || u.isTypedArray(p)) {
      if (d && typeof a == "function")
        return new a([p]);
      if (typeof Buffer < "u")
        return Buffer.from(p);
      throw new w("Blob is not supported. Use a Buffer instead.", w.ERR_NOT_SUPPORT);
    }
    return p;
  }
  function m(p) {
    if (p > l)
      throw new w(
        "Object is too deeply nested (" + p + " levels). Max depth: " + l,
        w.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
  }
  function h(p, g) {
    if (l === 1 / 0)
      return JSON.stringify(p);
    const _ = [];
    return JSON.stringify(p, function(T, S) {
      if (!u.isObject(S))
        return S;
      for (; _.length && _[_.length - 1] !== this; )
        _.pop();
      return _.push(S), m(g + _.length - 1), S;
    });
  }
  function b(p, g, _) {
    let v = p;
    if (u.isReactNative(t) && u.isReactNativeBlob(p))
      return t.append(Dt(_, g, s), c(p)), !1;
    if (p && !_ && typeof p == "object") {
      if (u.endsWith(g, "{}"))
        g = r ? g : g.slice(0, -2), p = h(p, 1);
      else if (u.isArray(p) && pi(p) || (u.isFileList(p) || u.endsWith(g, "[]")) && (v = u.toArray(p)))
        return g = Zr(g), v.forEach(function(S, C) {
          !(u.isUndefined(S) || S === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            i === !0 ? Dt([g], C, s) : i === null ? g : g + "[]",
            c(S)
          );
        }), !1;
    }
    return Gt(p) ? !0 : (t.append(Dt(_, g, s), c(p)), !1);
  }
  const E = Object.assign(hi, {
    defaultVisitor: b,
    convertValue: c,
    isVisitable: Gt
  });
  function y(p, g, _ = 0) {
    if (!u.isUndefined(p)) {
      if (m(_), f.indexOf(p) !== -1)
        throw new Error("Circular reference detected in " + g.join("."));
      f.push(p), u.forEach(p, function(T, S) {
        (!(u.isUndefined(T) || T === null) && o.call(t, T, u.isString(S) ? S.trim() : S, g, E)) === !0 && y(T, g ? g.concat(S) : [S], _ + 1);
      }), f.pop();
    }
  }
  if (!u.isObject(e))
    throw new TypeError("data must be an object");
  return y(e), t;
}
function Bn(e) {
  const t = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+"
  };
  return encodeURIComponent(e).replace(/[!'()~]|%20/g, function(r) {
    return t[r];
  });
}
function ln(e, t) {
  this._pairs = [], e && St(e, this, t);
}
const Yr = ln.prototype;
Yr.append = function(t, n) {
  this._pairs.push([t, n]);
};
Yr.toString = function(t) {
  const n = t ? (r) => t.call(this, r, Bn) : Bn;
  return this._pairs.map(function(o) {
    return n(o[0]) + "=" + n(o[1]);
  }, "").join("&");
};
function mi(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function Qr(e, t, n) {
  if (!t)
    return e;
  e = e || "";
  const r = u.isFunction(n) ? {
    serialize: n
  } : n, o = u.getSafeProp(r, "encode") || mi, s = u.getSafeProp(r, "serialize");
  let i;
  if (s ? i = s(t, r) : i = u.isURLSearchParams(t) ? t.toString() : new ln(t, r).toString(o), i) {
    const a = e.indexOf("#");
    a !== -1 && (e = e.slice(0, a)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return e;
}
class Mn {
  constructor() {
    this.handlers = [];
  }
  /**
   * Add a new interceptor to the stack
   *
   * @param {Function} fulfilled The function to handle `then` for a `Promise`
   * @param {Function} rejected The function to handle `reject` for a `Promise`
   * @param {Object} options The options for the interceptor, synchronous and runWhen
   *
   * @return {Number} An ID used to remove interceptor later
   */
  use(t, n, r) {
    return this.handlers.push({
      fulfilled: t,
      rejected: n,
      synchronous: r ? r.synchronous : !1,
      runWhen: r ? r.runWhen : null
    }), this.handlers.length - 1;
  }
  /**
   * Remove an interceptor from the stack
   *
   * @param {Number} id The ID that was returned by `use`
   *
   * @returns {void}
   */
  eject(t) {
    this.handlers[t] && (this.handlers[t] = null);
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = []);
  }
  /**
   * Iterate over all the registered interceptors
   *
   * This method is particularly useful for skipping over any
   * interceptors that may have become `null` calling `eject`.
   *
   * @param {Function} fn The function to call for each interceptor
   *
   * @returns {void}
   */
  forEach(t) {
    u.forEach(this.handlers, function(r) {
      r !== null && t(r);
    });
  }
}
const un = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0,
  advertiseZstdAcceptEncoding: !1,
  validateStatusUndefinedResolves: !0
}, gi = typeof URLSearchParams < "u" ? URLSearchParams : ln, yi = typeof FormData < "u" ? FormData : null, bi = typeof Blob < "u" ? Blob : null, wi = {
  isBrowser: !0,
  classes: {
    URLSearchParams: gi,
    FormData: yi,
    Blob: bi
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, cn = typeof window < "u" && typeof document < "u", Wt = typeof navigator == "object" && navigator || void 0, Ei = cn && (!Wt || ["ReactNative", "NativeScript", "NS"].indexOf(Wt.product) < 0), _i = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Oi = cn && window.location.href || "http://localhost", vi = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: cn,
  hasStandardBrowserEnv: Ei,
  hasStandardBrowserWebWorkerEnv: _i,
  navigator: Wt,
  origin: Oi
}, Symbol.toStringTag, { value: "Module" })), M = {
  ...vi,
  ...wi
};
function Si(e, t) {
  return St(e, new M.classes.URLSearchParams(), {
    visitor: function(n, r, o, s) {
      return M.isNode && u.isBuffer(n) ? (this.append(r, n.toString("base64")), !1) : s.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
const Hn = Xr;
function eo(e) {
  if (e > Hn)
    throw new w(
      "FormData field is too deeply nested (" + e + " levels). Max depth: " + Hn,
      w.ERR_FORM_DATA_DEPTH_EXCEEDED
    );
}
function Ti(e) {
  const t = [], n = /\w+|\[(\w*)]/g;
  let r;
  for (; (r = n.exec(e)) !== null; )
    eo(t.length), t.push(r[0] === "[]" ? "" : r[1] || r[0]);
  return t;
}
function Ai(e) {
  const t = {}, n = Object.keys(e);
  let r;
  const o = n.length;
  let s;
  for (r = 0; r < o; r++)
    s = n[r], t[s] = e[s];
  return t;
}
function to(e) {
  function t(n, r, o, s) {
    eo(s);
    let i = n[s++];
    if (i === "__proto__") return !0;
    const a = Number.isFinite(+i), l = s >= n.length;
    return i = !i && u.isArray(o) ? o.length : i, l ? (u.hasOwnProp(o, i) ? o[i] = u.isArray(o[i]) ? o[i].concat(r) : [o[i], r] : o[i] = r, !a) : ((!u.hasOwnProp(o, i) || !u.isObject(o[i])) && (o[i] = []), t(n, r, o[i], s) && u.isArray(o[i]) && (o[i] = Ai(o[i])), !a);
  }
  if (u.isFormData(e) && u.isFunction(e.entries)) {
    const n = {};
    return u.forEachEntry(e, (r, o) => {
      t(Ti(r), o, n, 0);
    }), n;
  }
  return null;
}
const Re = (e, t) => e != null && u.hasOwnProp(e, t) ? e[t] : void 0;
function Ri(e, t, n) {
  if (u.isString(e))
    try {
      return (t || JSON.parse)(e), u.trim(e);
    } catch (r) {
      if (r.name !== "SyntaxError")
        throw r;
    }
  return (n || JSON.stringify)(e);
}
const Qe = {
  transitional: un,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(t, n) {
      const r = n.getContentType() || "", o = r.indexOf("application/json") > -1, s = u.isObject(t);
      if (s && u.isHTMLForm(t) && (t = new FormData(t)), u.isFormData(t))
        return o ? JSON.stringify(to(t)) : t;
      if (u.isArrayBuffer(t) || u.isBuffer(t) || u.isStream(t) || u.isFile(t) || u.isBlob(t) || u.isReadableStream(t))
        return t;
      if (u.isArrayBufferView(t))
        return t.buffer;
      if (u.isURLSearchParams(t))
        return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
      let a;
      if (s) {
        const l = Re(this, "formSerializer");
        if (r.indexOf("application/x-www-form-urlencoded") > -1)
          return Si(t, l).toString();
        if ((a = u.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const d = Re(this, "env"), f = d && d.FormData;
          return St(
            a ? { "files[]": t } : t,
            f && new f(),
            l
          );
        }
      }
      return s || o ? (n.setContentType("application/json", !1), Ri(t)) : t;
    }
  ],
  transformResponse: [
    function(t) {
      const n = Re(this, "transitional") || Qe.transitional, r = n && n.forcedJSONParsing, o = Re(this, "responseType"), s = o === "json";
      if (u.isResponse(t) || u.isReadableStream(t))
        return t;
      if (t && u.isString(t) && (r && !o || s)) {
        const a = !(n && n.silentJSONParsing) && s;
        try {
          return JSON.parse(t, Re(this, "parseReviver"));
        } catch (l) {
          if (a)
            throw l.name === "SyntaxError" ? w.from(l, w.ERR_BAD_RESPONSE, this, null, Re(this, "response")) : l;
        }
      }
      return t;
    }
  ],
  /**
   * A timeout in milliseconds to abort a request. If set to 0 (default) a
   * timeout is not created.
   */
  timeout: 0,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  maxContentLength: -1,
  maxBodyLength: -1,
  env: {
    FormData: M.classes.FormData,
    Blob: M.classes.Blob
  },
  validateStatus: function(t) {
    return t >= 200 && t < 300;
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0
    }
  }
};
u.forEach(["delete", "get", "head", "post", "put", "patch", "query"], (e) => {
  Qe.headers[e] = {};
});
function Lt(e, t) {
  const n = this || Qe, r = t || n, o = q.from(r.headers);
  let s = r.data;
  return u.forEach(e, function(a) {
    s = a.call(n, s, o.normalize(), t ? t.status : void 0);
  }), o.normalize(), s;
}
function no(e) {
  return !!(e && e.__CANCEL__);
}
let et = class extends w {
  /**
   * A `CanceledError` is an object that is thrown when an operation is canceled.
   *
   * @param {string=} message The message.
   * @param {Object=} config The config.
   * @param {Object=} request The request.
   *
   * @returns {CanceledError} The created error.
   */
  constructor(t, n, r) {
    super(t ?? "canceled", w.ERR_CANCELED, n, r), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function ro(e, t, n) {
  const r = n.config.validateStatus;
  !n.status || !r || r(n.status) ? e(n) : t(new w(
    "Request failed with status code " + n.status,
    n.status >= 400 && n.status < 500 ? w.ERR_BAD_REQUEST : w.ERR_BAD_RESPONSE,
    n.config,
    n.request,
    n
  ));
}
function Pi(e) {
  const t = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
  return t && t[1] || "";
}
function xi(e, t) {
  e = e || 10;
  const n = new Array(e), r = new Array(e);
  let o = 0, s = 0, i;
  return t = t !== void 0 ? t : 1e3, function(l) {
    const d = Date.now(), f = r[s];
    i || (i = d), n[o] = l, r[o] = d;
    let c = s, m = 0;
    for (; c !== o; )
      m += n[c++], c = c % e;
    if (o = (o + 1) % e, o === s && (s = (s + 1) % e), d - i < t)
      return;
    const h = f && d - f;
    return h ? Math.round(m * 1e3 / h) : void 0;
  };
}
function Ci(e, t) {
  let n = 0, r = 1e3 / t, o, s;
  const i = (d, f = Date.now()) => {
    n = f, o = null, s && (clearTimeout(s), s = null), e(...d);
  };
  return [(...d) => {
    const f = Date.now(), c = f - n;
    c >= r ? i(d, f) : (o = d, s || (s = setTimeout(() => {
      s = null, i(o);
    }, r - c)));
  }, () => o && i(o)];
}
const dt = (e, t, n = 3) => {
  let r = 0;
  const o = xi(50, 250);
  return Ci((s) => {
    if (!s || typeof s.loaded != "number")
      return;
    const i = s.loaded, a = s.lengthComputable ? s.total : void 0, l = a != null ? Math.min(i, a) : i, d = Math.max(0, l - r), f = o(d);
    r = Math.max(r, l);
    const c = {
      loaded: l,
      total: a,
      progress: a ? l / a : void 0,
      bytes: d,
      rate: f || void 0,
      estimated: f && a ? (a - l) / f : void 0,
      event: s,
      lengthComputable: a != null,
      [t ? "download" : "upload"]: !0
    };
    e(c);
  }, n);
}, qn = (e, t) => {
  const n = e != null;
  return [
    (r) => t[0]({
      lengthComputable: n,
      total: e,
      loaded: r
    }),
    t[1]
  ];
}, zn = (e) => (...t) => u.asap(() => e(...t)), $i = M.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (n) => (n = new URL(n, M.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(
  new URL(M.origin),
  M.navigator && /(msie|trident)/i.test(M.navigator.userAgent)
) : () => !0, ji = M.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(e, t, n, r, o, s, i) {
      if (typeof document > "u") return;
      const a = [`${e}=${encodeURIComponent(t)}`];
      u.isNumber(n) && a.push(`expires=${new Date(n).toUTCString()}`), u.isString(r) && a.push(`path=${r}`), u.isString(o) && a.push(`domain=${o}`), s === !0 && a.push("secure"), u.isString(i) && a.push(`SameSite=${i}`), document.cookie = a.join("; ");
    },
    read(e) {
      if (typeof document > "u") return null;
      const t = document.cookie.split(";");
      for (let n = 0; n < t.length; n++) {
        const r = t[n].replace(/^\s+/, ""), o = r.indexOf("=");
        if (o !== -1 && r.slice(0, o) === e)
          try {
            return decodeURIComponent(r.slice(o + 1));
          } catch {
            return r.slice(o + 1);
          }
      }
      return null;
    },
    remove(e) {
      this.write(e, "", Date.now() - 864e5, "/");
    }
  }
) : (
  // Non-standard browser env (web workers, react-native) lack needed support.
  {
    write() {
    },
    read() {
      return null;
    },
    remove() {
    }
  }
);
function Fi(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function Ni(e, t) {
  return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
const Di = /^https?:(?!\/\/)/i, Li = /[\t\n\r]/g;
function Ui(e) {
  let t = 0;
  for (; t < e.length && e.charCodeAt(t) <= 32; )
    t++;
  return e.slice(t);
}
function Ii(e) {
  return Ui(e).replace(Li, "");
}
function Vn(e, t) {
  if (typeof e == "string" && Di.test(Ii(e)))
    throw new w(
      'Invalid URL: missing "//" after protocol',
      w.ERR_INVALID_URL,
      t
    );
}
function oo(e, t, n, r) {
  Vn(t, r);
  let o = !Fi(t);
  return e && (o || n === !1) ? (Vn(e, r), Ni(e, t)) : t;
}
const kn = (e) => e instanceof q ? { ...e } : e;
function _e(e, t) {
  e = e || {}, t = t || {};
  const n = /* @__PURE__ */ Object.create(null);
  Object.defineProperty(n, "hasOwnProperty", {
    // Null-proto descriptor so a polluted Object.prototype.get cannot turn
    // this data descriptor into an accessor descriptor on the way in.
    __proto__: null,
    value: Object.prototype.hasOwnProperty,
    enumerable: !1,
    writable: !0,
    configurable: !0
  });
  function r(f, c, m, h) {
    return u.isPlainObject(f) && u.isPlainObject(c) ? u.merge.call({ caseless: h }, f, c) : u.isPlainObject(c) ? u.merge({}, c) : u.isArray(c) ? c.slice() : c;
  }
  function o(f, c, m, h) {
    if (u.isUndefined(c)) {
      if (!u.isUndefined(f))
        return r(void 0, f, m, h);
    } else return r(f, c, m, h);
  }
  function s(f, c) {
    if (!u.isUndefined(c))
      return r(void 0, c);
  }
  function i(f, c) {
    if (u.isUndefined(c)) {
      if (!u.isUndefined(f))
        return r(void 0, f);
    } else return r(void 0, c);
  }
  function a(f) {
    const c = u.hasOwnProp(t, "transitional") ? t.transitional : void 0;
    if (!u.isUndefined(c))
      if (u.isPlainObject(c)) {
        if (u.hasOwnProp(c, f))
          return c[f];
      } else
        return;
    const m = u.hasOwnProp(e, "transitional") ? e.transitional : void 0;
    if (u.isPlainObject(m) && u.hasOwnProp(m, f))
      return m[f];
  }
  function l(f, c, m) {
    if (u.hasOwnProp(t, m))
      return r(f, c);
    if (u.hasOwnProp(e, m))
      return r(void 0, f);
  }
  const d = {
    url: s,
    method: s,
    data: s,
    baseURL: i,
    transformRequest: i,
    transformResponse: i,
    paramsSerializer: i,
    timeout: i,
    timeoutMessage: i,
    withCredentials: i,
    withXSRFToken: i,
    adapter: i,
    responseType: i,
    xsrfCookieName: i,
    xsrfHeaderName: i,
    onUploadProgress: i,
    onDownloadProgress: i,
    decompress: i,
    maxContentLength: i,
    maxBodyLength: i,
    beforeRedirect: i,
    transport: i,
    httpAgent: i,
    httpsAgent: i,
    cancelToken: i,
    socketPath: i,
    allowedSocketPaths: i,
    responseEncoding: i,
    validateStatus: l,
    headers: (f, c, m) => o(kn(f), kn(c), m, !0)
  };
  return u.forEach(Object.keys({ ...e, ...t }), function(c) {
    if (c === "__proto__" || c === "constructor" || c === "prototype") return;
    const m = u.hasOwnProp(d, c) ? d[c] : o, h = u.hasOwnProp(e, c) ? e[c] : void 0, b = u.hasOwnProp(t, c) ? t[c] : void 0, E = m(h, b, c);
    u.isUndefined(E) && m !== l || (n[c] = E);
  }), u.hasOwnProp(t, "validateStatus") && u.isUndefined(t.validateStatus) && a("validateStatusUndefinedResolves") === !1 && (u.hasOwnProp(e, "validateStatus") ? n.validateStatus = r(void 0, e.validateStatus) : delete n.validateStatus), n;
}
const Bi = ["content-type", "content-length"];
function Mi(e, t, n) {
  if (n !== "content-only") {
    e.set(t);
    return;
  }
  Object.entries(t || {}).forEach(([r, o]) => {
    Bi.includes(r.toLowerCase()) && e.set(r, o);
  });
}
const Hi = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (t, n) => String.fromCharCode(parseInt(n, 16))
);
function so(e) {
  const t = _e({}, e), n = (m) => u.hasOwnProp(t, m) ? t[m] : void 0, r = n("data");
  let o = n("withXSRFToken");
  const s = n("xsrfHeaderName"), i = n("xsrfCookieName");
  let a = n("headers");
  const l = n("auth"), d = n("baseURL"), f = n("allowAbsoluteUrls"), c = n("url");
  if (t.headers = a = q.from(a), t.url = Qr(
    oo(d, c, f, t),
    n("params"),
    n("paramsSerializer")
  ), l) {
    const m = u.getSafeProp(l, "username") || "", h = u.getSafeProp(l, "password") || "";
    try {
      a.set(
        "Authorization",
        "Basic " + btoa(m + ":" + (h ? Hi(h) : ""))
      );
    } catch (b) {
      throw w.from(b, w.ERR_BAD_OPTION_VALUE, e);
    }
  }
  if (u.isFormData(r) && (M.hasStandardBrowserEnv || M.hasStandardBrowserWebWorkerEnv || u.isReactNative(r) ? a.setContentType(void 0) : u.isFunction(r.getHeaders) && Mi(a, r.getHeaders(), n("formDataHeaderPolicy"))), M.hasStandardBrowserEnv && (u.isFunction(o) && (o = o(t)), o === !0 || o == null && $i(t.url))) {
    const h = s && i && ji.read(i);
    h && a.set(s, h);
  }
  return t;
}
const qi = typeof XMLHttpRequest < "u", zi = qi && function(e) {
  return new Promise(function(n, r) {
    const o = so(e);
    let s = o.data;
    const i = q.from(o.headers).normalize();
    let { responseType: a, onUploadProgress: l, onDownloadProgress: d } = o, f, c, m, h, b;
    function E() {
      h && h(), b && b(), o.cancelToken && o.cancelToken.unsubscribe(f), o.signal && o.signal.removeEventListener("abort", f);
    }
    let y = new XMLHttpRequest();
    y.open(o.method.toUpperCase(), o.url, !0), y.timeout = o.timeout;
    function p() {
      if (!y)
        return;
      const _ = q.from(
        "getAllResponseHeaders" in y && y.getAllResponseHeaders()
      ), T = {
        data: !a || a === "text" || a === "json" ? y.responseText : y.response,
        status: y.status,
        statusText: y.statusText,
        headers: _,
        config: e,
        request: y
      };
      ro(
        function(C) {
          n(C), E();
        },
        function(C) {
          r(C), E();
        },
        T
      ), y = null;
    }
    "onloadend" in y ? y.onloadend = p : y.onreadystatechange = function() {
      !y || y.readyState !== 4 || y.status === 0 && !(y.responseURL && y.responseURL.startsWith("file:")) || setTimeout(p);
    }, y.onabort = function() {
      y && (r(new w("Request aborted", w.ECONNABORTED, e, y)), E(), y = null);
    }, y.onerror = function(v) {
      const T = v && v.message ? v.message : "Network Error", S = new w(T, w.ERR_NETWORK, e, y);
      S.event = v || null, r(S), E(), y = null;
    }, y.ontimeout = function() {
      let v = o.timeout ? "timeout of " + o.timeout + "ms exceeded" : "timeout exceeded";
      const T = o.transitional || un;
      o.timeoutErrorMessage && (v = o.timeoutErrorMessage), r(
        new w(
          v,
          T.clarifyTimeoutError ? w.ETIMEDOUT : w.ECONNABORTED,
          e,
          y
        )
      ), E(), y = null;
    }, s === void 0 && i.setContentType(null), "setRequestHeader" in y && u.forEach(Kr(i), function(v, T) {
      y.setRequestHeader(T, v);
    }), u.isUndefined(o.withCredentials) || (y.withCredentials = !!o.withCredentials), a && a !== "json" && (y.responseType = o.responseType), d && ([m, b] = dt(d, !0), y.addEventListener("progress", m)), l && y.upload && ([c, h] = dt(l), y.upload.addEventListener("progress", c), y.upload.addEventListener("loadend", h)), (o.cancelToken || o.signal) && (f = (_) => {
      y && (r(!_ || _.type ? new et(null, e, y) : _), y.abort(), E(), y = null);
    }, o.cancelToken && o.cancelToken.subscribe(f), o.signal && (o.signal.aborted ? f() : o.signal.addEventListener("abort", f)));
    const g = Pi(o.url);
    if (g && !M.protocols.includes(g)) {
      r(
        new w(
          "Unsupported protocol " + g + ":",
          w.ERR_BAD_REQUEST,
          e
        )
      ), E();
      return;
    }
    y.send(s || null);
  });
}, Vi = (e, t) => {
  if (e = e ? e.filter(Boolean) : [], !t && !e.length)
    return;
  const n = new AbortController();
  let r = !1;
  const o = function(l) {
    if (!r) {
      r = !0, i();
      const d = l instanceof Error ? l : this.reason;
      n.abort(
        d instanceof w ? d : new et(d instanceof Error ? d.message : d)
      );
    }
  };
  let s = t && setTimeout(() => {
    s = null, o(new w(`timeout of ${t}ms exceeded`, w.ETIMEDOUT));
  }, t);
  const i = () => {
    e && (s && clearTimeout(s), s = null, e.forEach((l) => {
      l.unsubscribe ? l.unsubscribe(o) : l.removeEventListener("abort", o);
    }), e = null);
  };
  e.forEach((l) => l.addEventListener("abort", o, { once: !0 }));
  const { signal: a } = n;
  return a.unsubscribe = () => u.asap(i), a;
}, ki = function* (e, t) {
  let n = e.byteLength;
  if (n < t) {
    yield e;
    return;
  }
  let r = 0, o;
  for (; r < n; )
    o = r + t, yield e.slice(r, o), r = o;
}, Gi = async function* (e, t) {
  for await (const n of Wi(e))
    yield* ki(n, t);
}, Wi = async function* (e) {
  if (e[Symbol.asyncIterator]) {
    yield* e;
    return;
  }
  const t = e.getReader();
  try {
    for (; ; ) {
      const { done: n, value: r } = await t.read();
      if (n)
        break;
      yield r;
    }
  } finally {
    await t.cancel();
  }
}, Gn = (e, t, n, r) => {
  const o = Gi(e, t);
  let s = 0, i, a = (l) => {
    i || (i = !0, r && r(l));
  };
  return new ReadableStream(
    {
      async pull(l) {
        try {
          const { done: d, value: f } = await o.next();
          if (d) {
            a(), l.close();
            return;
          }
          let c = f.byteLength;
          if (n) {
            let m = s += c;
            n(m);
          }
          l.enqueue(new Uint8Array(f));
        } catch (d) {
          throw a(d), d;
        }
      },
      cancel(l) {
        return a(l), o.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
}, pt = (e) => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102, Ki = (e, t, n) => t + 2 < n && pt(e.charCodeAt(t + 1)) && pt(e.charCodeAt(t + 2));
function Ji(e) {
  if (!e || typeof e != "string" || !e.startsWith("data:")) return 0;
  const t = e.indexOf(",");
  if (t < 0) return 0;
  const n = e.slice(5, t), r = e.slice(t + 1);
  if (/;base64/i.test(n)) {
    let i = r.length;
    const a = r.length;
    for (let h = 0; h < a; h++)
      if (r.charCodeAt(h) === 37 && h + 2 < a) {
        const b = r.charCodeAt(h + 1), E = r.charCodeAt(h + 2);
        pt(b) && pt(E) && (i -= 2, h += 2);
      }
    let l = 0, d = a - 1;
    const f = (h) => h >= 2 && r.charCodeAt(h - 2) === 37 && // '%'
    r.charCodeAt(h - 1) === 51 && // '3'
    (r.charCodeAt(h) === 68 || r.charCodeAt(h) === 100);
    d >= 0 && (r.charCodeAt(d) === 61 ? (l++, d--) : f(d) && (l++, d -= 3)), l === 1 && d >= 0 && (r.charCodeAt(d) === 61 || f(d)) && l++;
    const m = Math.floor(i / 4) * 3 - (l || 0);
    return m > 0 ? m : 0;
  }
  let s = 0;
  for (let i = 0, a = r.length; i < a; i++) {
    const l = r.charCodeAt(i);
    if (l === 37 && Ki(r, i, a))
      s += 1, i += 2;
    else if (l < 128)
      s += 1;
    else if (l < 2048)
      s += 2;
    else if (l >= 55296 && l <= 56319 && i + 1 < a) {
      const d = r.charCodeAt(i + 1);
      d >= 56320 && d <= 57343 ? (s += 4, i++) : s += 3;
    } else
      s += 3;
  }
  return s;
}
const fn = "1.18.1", Wn = 64 * 1024, { isFunction: ot } = u, Xi = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (t, n) => String.fromCharCode(parseInt(n, 16))
), Kn = (e) => {
  if (!u.isString(e))
    return e;
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, Jn = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, Zi = (e) => {
  const t = e.indexOf("://");
  let n = e;
  return t !== -1 && (n = n.slice(t + 3)), n.includes("@") || n.includes(":");
}, Yi = (e) => {
  const t = u.global !== void 0 && u.global !== null ? u.global : globalThis, { ReadableStream: n, TextEncoder: r } = t;
  e = u.merge.call(
    {
      skipUndefined: !0
    },
    {
      Request: t.Request,
      Response: t.Response
    },
    e
  );
  const { fetch: o, Request: s, Response: i } = e, a = o ? ot(o) : typeof fetch == "function", l = ot(s), d = ot(i);
  if (!a)
    return !1;
  const f = a && ot(n), c = a && (typeof r == "function" ? /* @__PURE__ */ ((p) => (g) => p.encode(g))(new r()) : async (p) => new Uint8Array(await new s(p).arrayBuffer())), m = l && f && Jn(() => {
    let p = !1;
    const g = new s(M.origin, {
      body: new n(),
      method: "POST",
      get duplex() {
        return p = !0, "half";
      }
    }), _ = g.headers.has("Content-Type");
    return g.body != null && g.body.cancel(), p && !_;
  }), h = d && f && Jn(() => u.isReadableStream(new i("").body)), b = {
    stream: h && ((p) => p.body)
  };
  a && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((p) => {
    !b[p] && (b[p] = (g, _) => {
      let v = g && g[p];
      if (v)
        return v.call(g);
      throw new w(
        `Response type '${p}' is not supported`,
        w.ERR_NOT_SUPPORT,
        _
      );
    });
  });
  const E = async (p) => {
    if (p == null)
      return 0;
    if (u.isBlob(p))
      return p.size;
    if (u.isSpecCompliantForm(p))
      return (await new s(M.origin, {
        method: "POST",
        body: p
      }).arrayBuffer()).byteLength;
    if (u.isArrayBufferView(p) || u.isArrayBuffer(p))
      return p.byteLength;
    if (u.isURLSearchParams(p) && (p = p + ""), u.isString(p))
      return (await c(p)).byteLength;
  }, y = async (p, g) => {
    const _ = u.toFiniteNumber(p.getContentLength());
    return _ ?? E(g);
  };
  return async (p) => {
    let {
      url: g,
      method: _,
      data: v,
      signal: T,
      cancelToken: S,
      timeout: C,
      onDownloadProgress: V,
      onUploadProgress: K,
      responseType: U,
      headers: O,
      withCredentials: A = "same-origin",
      fetchOptions: R,
      maxContentLength: x,
      maxBodyLength: k
    } = so(p);
    const L = u.isNumber(x) && x > -1, ne = u.isNumber(k) && k > -1, $t = ($) => u.hasOwnProp(p, $) ? p[$] : void 0;
    let xn = o || fetch;
    U = U ? (U + "").toLowerCase() : "text";
    let ce = Vi(
      [T, S && S.toAbortSignal()],
      C
    ), B = null;
    const me = ce && ce.unsubscribe && (() => {
      ce.unsubscribe();
    });
    let Ae, Le = null;
    const Cn = () => new w(
      "Request body larger than maxBodyLength limit",
      w.ERR_BAD_REQUEST,
      p,
      B
    );
    try {
      let $;
      const J = $t("auth");
      if (J) {
        const P = u.getSafeProp(J, "username") || "", G = u.getSafeProp(J, "password") || "";
        $ = {
          username: P,
          password: G
        };
      }
      if (Zi(g)) {
        const P = new URL(g, M.origin);
        if (!$ && (P.username || P.password)) {
          const G = Kn(P.username), fe = Kn(P.password);
          $ = {
            username: G,
            password: fe
          };
        }
        (P.username || P.password) && (P.username = "", P.password = "", g = P.href);
      }
      if ($ && (O.delete("authorization"), O.set(
        "Authorization",
        "Basic " + btoa(Xi(($.username || "") + ":" + ($.password || "")))
      )), L && typeof g == "string" && g.startsWith("data:") && Ji(g) > x)
        throw new w(
          "maxContentLength size of " + x + " exceeded",
          w.ERR_BAD_RESPONSE,
          p,
          B
        );
      if (ne && _ !== "get" && _ !== "head") {
        const P = await E(v);
        if (typeof P == "number" && isFinite(P) && (Ae = P, P > k))
          throw Cn();
      }
      const rt = ne && (u.isReadableStream(v) || u.isStream(v)), $n = (P, G, fe) => Gn(
        P,
        Wn,
        (ge) => {
          if (ne && ge > k)
            throw Le = Cn();
          G && G(ge);
        },
        fe
      );
      if (m && _ !== "get" && _ !== "head" && (K || rt)) {
        if (Ae = Ae ?? await y(O, v), Ae !== 0 || rt) {
          let P = new s(g, {
            method: "POST",
            body: v,
            duplex: "half"
          }), G;
          if (u.isFormData(v) && (G = P.headers.get("content-type")) && O.setContentType(G), P.body) {
            const [fe, ge] = K && qn(
              Ae,
              dt(zn(K))
            ) || [];
            v = $n(P.body, fe, ge);
          }
        }
      } else if (rt && !l && f && _ !== "get" && _ !== "head")
        v = $n(v);
      else if (rt && l && !m && _ !== "get" && _ !== "head")
        throw new w(
          "Stream request bodies are not supported by the current fetch implementation",
          w.ERR_NOT_SUPPORT,
          p,
          B
        );
      u.isString(A) || (A = A ? "include" : "omit");
      const Jo = l && "credentials" in s.prototype;
      if (u.isFormData(v)) {
        const P = O.getContentType();
        P && /^multipart\/form-data/i.test(P) && !/boundary=/i.test(P) && O.delete("content-type");
      }
      O.set("User-Agent", "axios/" + fn, !1);
      const jn = {
        ...R,
        signal: ce,
        method: _.toUpperCase(),
        headers: Kr(O.normalize()),
        body: v,
        duplex: "half",
        credentials: Jo ? A : void 0
      };
      B = l && new s(g, jn);
      let se = await (l ? xn(B, R) : xn(g, jn));
      const Fn = q.from(se.headers);
      if (L) {
        const P = u.toFiniteNumber(Fn.getContentLength());
        if (P != null && P > x)
          throw new w(
            "maxContentLength size of " + x + " exceeded",
            w.ERR_BAD_RESPONSE,
            p,
            B
          );
      }
      const jt = h && (U === "stream" || U === "response");
      if (h && se.body && (V || L || jt && me)) {
        const P = {};
        ["status", "statusText", "headers"].forEach((Ue) => {
          P[Ue] = se[Ue];
        });
        const G = u.toFiniteNumber(Fn.getContentLength()), [fe, ge] = V && qn(
          G,
          dt(zn(V), !0)
        ) || [];
        let Nn = 0;
        const Xo = (Ue) => {
          if (L && (Nn = Ue, Nn > x))
            throw new w(
              "maxContentLength size of " + x + " exceeded",
              w.ERR_BAD_RESPONSE,
              p,
              B
            );
          fe && fe(Ue);
        };
        se = new i(
          Gn(se.body, Wn, Xo, () => {
            ge && ge(), me && me();
          }),
          P
        );
      }
      U = U || "text";
      let ie = await b[u.findKey(b, U) || "text"](
        se,
        p
      );
      if (L && !h && !jt) {
        let P;
        if (ie != null && (typeof ie.byteLength == "number" ? P = ie.byteLength : typeof ie.size == "number" ? P = ie.size : typeof ie == "string" && (P = typeof r == "function" ? new r().encode(ie).byteLength : ie.length)), typeof P == "number" && P > x)
          throw new w(
            "maxContentLength size of " + x + " exceeded",
            w.ERR_BAD_RESPONSE,
            p,
            B
          );
      }
      return !jt && me && me(), await new Promise((P, G) => {
        ro(P, G, {
          data: ie,
          headers: q.from(se.headers),
          status: se.status,
          statusText: se.statusText,
          config: p,
          request: B
        });
      });
    } catch ($) {
      if (me && me(), ce && ce.aborted && ce.reason instanceof w) {
        const J = ce.reason;
        throw J.config = p, B && (J.request = B), $ !== J && Object.defineProperty(J, "cause", {
          __proto__: null,
          value: $,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), J;
      }
      if (Le)
        throw B && !Le.request && (Le.request = B), Le;
      if ($ instanceof w)
        throw B && !$.request && ($.request = B), $;
      if ($ && $.name === "TypeError" && /Load failed|fetch/i.test($.message)) {
        const J = new w(
          "Network Error",
          w.ERR_NETWORK,
          p,
          B,
          $ && $.response
        );
        throw Object.defineProperty(J, "cause", {
          __proto__: null,
          value: $.cause || $,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), J;
      }
      throw w.from($, $ && $.code, p, B, $ && $.response);
    }
  };
}, Qi = /* @__PURE__ */ new Map(), io = (e) => {
  let t = e && e.env || {};
  const { fetch: n, Request: r, Response: o } = t, s = [r, o, n];
  let i = s.length, a = i, l, d, f = Qi;
  for (; a--; )
    l = s[a], d = f.get(l), d === void 0 && f.set(l, d = a ? /* @__PURE__ */ new Map() : Yi(t)), f = d;
  return d;
};
io();
const dn = {
  http: di,
  xhr: zi,
  fetch: {
    get: io
  }
};
u.forEach(dn, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { __proto__: null, value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { __proto__: null, value: t });
  }
});
const Xn = (e) => `- ${e}`, ea = (e) => u.isFunction(e) || e === null || e === !1;
function ta(e, t) {
  e = u.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, o;
  const s = {};
  for (let i = 0; i < n; i++) {
    r = e[i];
    let a;
    if (o = r, !ea(r) && (o = dn[(a = String(r)).toLowerCase()], o === void 0))
      throw new w(`Unknown adapter '${a}'`);
    if (o && (u.isFunction(o) || (o = o.get(t))))
      break;
    s[a || "#" + i] = o;
  }
  if (!o) {
    const i = Object.entries(s).map(
      ([l, d]) => `adapter ${l} ` + (d === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let a = n ? i.length > 1 ? `since :
` + i.map(Xn).join(`
`) : " " + Xn(i[0]) : "as no adapter specified";
    throw new w(
      "There is no suitable adapter to dispatch the request " + a,
      w.ERR_NOT_SUPPORT
    );
  }
  return o;
}
const ao = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: ta,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: dn
};
function Ut(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new et(null, e);
}
function Zn(e) {
  return Ut(e), e.headers = q.from(e.headers), e.data = Lt.call(e, e.transformRequest), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), ao.getAdapter(e.adapter || Qe.adapter, e)(e).then(
    function(r) {
      Ut(e), e.response = r;
      try {
        r.data = Lt.call(e, e.transformResponse, r);
      } finally {
        delete e.response;
      }
      return r.headers = q.from(r.headers), r;
    },
    function(r) {
      if (!no(r) && (Ut(e), r && r.response)) {
        e.response = r.response;
        try {
          r.response.data = Lt.call(
            e,
            e.transformResponse,
            r.response
          );
        } finally {
          delete e.response;
        }
        r.response.headers = q.from(r.response.headers);
      }
      return Promise.reject(r);
    }
  );
}
const Tt = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  Tt[e] = function(r) {
    return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const Yn = {};
Tt.transitional = function(t, n, r) {
  function o(s, i) {
    return "[Axios v" + fn + "] Transitional option '" + s + "'" + i + (r ? ". " + r : "");
  }
  return (s, i, a) => {
    if (t === !1)
      throw new w(
        o(i, " has been removed" + (n ? " in " + n : "")),
        w.ERR_DEPRECATED
      );
    return n && !Yn[i] && (Yn[i] = !0, console.warn(
      o(
        i,
        " has been deprecated since v" + n + " and will be removed in the near future"
      )
    )), t ? t(s, i, a) : !0;
  };
};
Tt.spelling = function(t) {
  return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`), !0);
};
function na(e, t, n) {
  if (typeof e != "object" || e === null)
    throw new w("options must be an object", w.ERR_BAD_OPTION_VALUE);
  const r = Object.keys(e);
  let o = r.length;
  for (; o-- > 0; ) {
    const s = r[o], i = Object.prototype.hasOwnProperty.call(t, s) ? t[s] : void 0;
    if (i) {
      const a = e[s], l = a === void 0 || i(a, s, e);
      if (l !== !0)
        throw new w(
          "option " + s + " must be " + l,
          w.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (n !== !0)
      throw new w("Unknown option " + s, w.ERR_BAD_OPTION);
  }
}
const lt = {
  assertOptions: na,
  validators: Tt
}, H = lt.validators;
let we = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new Mn(),
      response: new Mn()
    };
  }
  /**
   * Dispatch a request
   *
   * @param {String|Object} configOrUrl The config specific for this request (merged with this.defaults)
   * @param {?Object} config
   *
   * @returns {Promise} The Promise to be fulfilled
   */
  async request(t, n) {
    try {
      return await this._request(t, n);
    } catch (r) {
      if (r instanceof Error) {
        let o = {};
        Error.captureStackTrace ? Error.captureStackTrace(o) : o = new Error();
        const s = (() => {
          if (!o.stack)
            return "";
          const i = o.stack.indexOf(`
`);
          return i === -1 ? "" : o.stack.slice(i + 1);
        })();
        try {
          if (!r.stack)
            r.stack = s;
          else if (s) {
            const i = s.indexOf(`
`), a = i === -1 ? -1 : s.indexOf(`
`, i + 1), l = a === -1 ? "" : s.slice(a + 1);
            String(r.stack).endsWith(l) || (r.stack += `
` + s);
          }
        } catch {
        }
      }
      throw r;
    }
  }
  _request(t, n) {
    typeof t == "string" ? (n = n || {}, n.url = t) : n = t || {}, n = _e(this.defaults, n);
    const { transitional: r, paramsSerializer: o, headers: s } = n;
    r !== void 0 && lt.assertOptions(
      r,
      {
        silentJSONParsing: H.transitional(H.boolean),
        forcedJSONParsing: H.transitional(H.boolean),
        clarifyTimeoutError: H.transitional(H.boolean),
        legacyInterceptorReqResOrdering: H.transitional(H.boolean),
        advertiseZstdAcceptEncoding: H.transitional(H.boolean),
        validateStatusUndefinedResolves: H.transitional(H.boolean)
      },
      !1
    ), o != null && (u.isFunction(o) ? n.paramsSerializer = {
      serialize: o
    } : lt.assertOptions(
      o,
      {
        encode: H.function,
        serialize: H.function
      },
      !0
    )), n.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0), lt.assertOptions(
      n,
      {
        baseUrl: H.spelling("baseURL"),
        withXsrfToken: H.spelling("withXSRFToken")
      },
      !0
    ), n.method = (n.method || this.defaults.method || "get").toLowerCase();
    let i = s && u.merge(s.common, s[n.method]);
    s && u.forEach(["delete", "get", "head", "post", "put", "patch", "query", "common"], (b) => {
      delete s[b];
    }), n.headers = q.concat(i, s);
    const a = [];
    let l = !0;
    this.interceptors.request.forEach(function(E) {
      if (typeof E.runWhen == "function" && E.runWhen(n) === !1)
        return;
      l = l && E.synchronous;
      const y = n.transitional || un;
      y && y.legacyInterceptorReqResOrdering ? a.unshift(E.fulfilled, E.rejected) : a.push(E.fulfilled, E.rejected);
    });
    const d = [];
    this.interceptors.response.forEach(function(E) {
      d.push(E.fulfilled, E.rejected);
    });
    let f, c = 0, m;
    if (!l) {
      const b = [Zn.bind(this), void 0];
      for (b.unshift(...a), b.push(...d), m = b.length, f = Promise.resolve(n); c < m; )
        f = f.then(b[c++], b[c++]);
      return f;
    }
    m = a.length;
    let h = n;
    for (; c < m; ) {
      const b = a[c++], E = a[c++];
      try {
        h = b(h);
      } catch (y) {
        E.call(this, y);
        break;
      }
    }
    try {
      f = Zn.call(this, h);
    } catch (b) {
      return Promise.reject(b);
    }
    for (c = 0, m = d.length; c < m; )
      f = f.then(d[c++], d[c++]);
    return f;
  }
  getUri(t) {
    t = _e(this.defaults, t);
    const n = oo(t.baseURL, t.url, t.allowAbsoluteUrls, t);
    return Qr(n, t.params, t.paramsSerializer);
  }
};
u.forEach(["delete", "get", "head", "options"], function(t) {
  we.prototype[t] = function(n, r) {
    return this.request(
      _e(r || {}, {
        method: t,
        url: n,
        data: r && u.hasOwnProp(r, "data") ? r.data : void 0
      })
    );
  };
});
u.forEach(["post", "put", "patch", "query"], function(t) {
  function n(r) {
    return function(s, i, a) {
      return this.request(
        _e(a || {}, {
          method: t,
          headers: r ? {
            "Content-Type": "multipart/form-data"
          } : {},
          url: s,
          data: i
        })
      );
    };
  }
  we.prototype[t] = n(), t !== "query" && (we.prototype[t + "Form"] = n(!0));
});
let ra = class lo {
  constructor(t) {
    if (typeof t != "function")
      throw new TypeError("executor must be a function.");
    let n;
    this.promise = new Promise(function(s) {
      n = s;
    });
    const r = this;
    this.promise.then((o) => {
      if (!r._listeners) return;
      let s = r._listeners.length;
      for (; s-- > 0; )
        r._listeners[s](o);
      r._listeners = null;
    }), this.promise.then = (o) => {
      let s;
      const i = new Promise((a) => {
        r.subscribe(a), s = a;
      }).then(o);
      return i.cancel = function() {
        r.unsubscribe(s);
      }, i;
    }, t(function(s, i, a) {
      r.reason || (r.reason = new et(s, i, a), n(r.reason));
    });
  }
  /**
   * Throws a `CanceledError` if cancellation has been requested.
   */
  throwIfRequested() {
    if (this.reason)
      throw this.reason;
  }
  /**
   * Subscribe to the cancel signal
   */
  subscribe(t) {
    if (this.reason) {
      t(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(t) : this._listeners = [t];
  }
  /**
   * Unsubscribe from the cancel signal
   */
  unsubscribe(t) {
    if (!this._listeners)
      return;
    const n = this._listeners.indexOf(t);
    n !== -1 && this._listeners.splice(n, 1);
  }
  toAbortSignal() {
    const t = new AbortController(), n = (r) => {
      t.abort(r);
    };
    return this.subscribe(n), t.signal.unsubscribe = () => this.unsubscribe(n), t.signal;
  }
  /**
   * Returns an object that contains a new `CancelToken` and a function that, when called,
   * cancels the `CancelToken`.
   */
  static source() {
    let t;
    return {
      token: new lo(function(o) {
        t = o;
      }),
      cancel: t
    };
  }
};
function oa(e) {
  return function(n) {
    return e.apply(null, n);
  };
}
function sa(e) {
  return u.isObject(e) && e.isAxiosError === !0;
}
const Kt = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  PayloadTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  UnprocessableEntity: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511,
  WebServerIsDown: 521,
  ConnectionTimedOut: 522,
  OriginIsUnreachable: 523,
  TimeoutOccurred: 524,
  SslHandshakeFailed: 525,
  InvalidSslCertificate: 526
};
Object.entries(Kt).forEach(([e, t]) => {
  Kt[t] = e;
});
function uo(e) {
  const t = new we(e), n = Br(we.prototype.request, t);
  return u.extend(n, we.prototype, t, { allOwnKeys: !0 }), u.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(o) {
    return uo(_e(e, o));
  }, n;
}
const N = uo(Qe);
N.Axios = we;
N.CanceledError = et;
N.CancelToken = ra;
N.isCancel = no;
N.VERSION = fn;
N.toFormData = St;
N.AxiosError = w;
N.Cancel = N.CanceledError;
N.all = function(t) {
  return Promise.all(t);
};
N.spread = oa;
N.isAxiosError = sa;
N.mergeConfig = _e;
N.AxiosHeaders = q;
N.formToJSON = (e) => to(u.isHTMLForm(e) ? new FormData(e) : e);
N.getAdapter = ao.getAdapter;
N.HttpStatusCode = Kt;
N.default = N;
const {
  Axios: Bd,
  AxiosError: Md,
  CanceledError: Hd,
  isCancel: co,
  CancelToken: qd,
  VERSION: zd,
  all: Vd,
  Cancel: kd,
  isAxiosError: fo,
  spread: Gd,
  toFormData: Wd,
  AxiosHeaders: Kd,
  HttpStatusCode: Jd,
  formToJSON: Xd,
  getAdapter: Zd,
  mergeConfig: ia,
  create: Yd
} = N;
var po = typeof global == "object" && global && global.Object === Object && global, aa = typeof self == "object" && self && self.Object === Object && self, te = po || aa || Function("return this")(), Z = te.Symbol, ho = Object.prototype, la = ho.hasOwnProperty, ua = ho.toString, Be = Z ? Z.toStringTag : void 0;
function ca(e) {
  var t = la.call(e, Be), n = e[Be];
  try {
    e[Be] = void 0;
    var r = !0;
  } catch {
  }
  var o = ua.call(e);
  return r && (t ? e[Be] = n : delete e[Be]), o;
}
var fa = Object.prototype, da = fa.toString;
function pa(e) {
  return da.call(e);
}
var ha = "[object Null]", ma = "[object Undefined]", Qn = Z ? Z.toStringTag : void 0;
function ve(e) {
  return e == null ? e === void 0 ? ma : ha : Qn && Qn in Object(e) ? ca(e) : pa(e);
}
function oe(e) {
  return e != null && typeof e == "object";
}
var ga = "[object Symbol]";
function At(e) {
  return typeof e == "symbol" || oe(e) && ve(e) == ga;
}
function mo(e, t) {
  for (var n = -1, r = e == null ? 0 : e.length, o = Array(r); ++n < r; )
    o[n] = t(e[n], n, e);
  return o;
}
var Q = Array.isArray, er = Z ? Z.prototype : void 0, tr = er ? er.toString : void 0;
function go(e) {
  if (typeof e == "string")
    return e;
  if (Q(e))
    return mo(e, go) + "";
  if (At(e))
    return tr ? tr.call(e) : "";
  var t = e + "";
  return t == "0" && 1 / e == -1 / 0 ? "-0" : t;
}
var ya = /\s/;
function ba(e) {
  for (var t = e.length; t-- && ya.test(e.charAt(t)); )
    ;
  return t;
}
var wa = /^\s+/;
function Ea(e) {
  return e && e.slice(0, ba(e) + 1).replace(wa, "");
}
function W(e) {
  var t = typeof e;
  return e != null && (t == "object" || t == "function");
}
var nr = NaN, _a = /^[-+]0x[0-9a-f]+$/i, Oa = /^0b[01]+$/i, va = /^0o[0-7]+$/i, Sa = parseInt;
function rr(e) {
  if (typeof e == "number")
    return e;
  if (At(e))
    return nr;
  if (W(e)) {
    var t = typeof e.valueOf == "function" ? e.valueOf() : e;
    e = W(t) ? t + "" : t;
  }
  if (typeof e != "string")
    return e === 0 ? e : +e;
  e = Ea(e);
  var n = Oa.test(e);
  return n || va.test(e) ? Sa(e.slice(2), n ? 2 : 8) : _a.test(e) ? nr : +e;
}
function yo(e) {
  return e;
}
var Ta = "[object AsyncFunction]", Aa = "[object Function]", Ra = "[object GeneratorFunction]", Pa = "[object Proxy]";
function pn(e) {
  if (!W(e))
    return !1;
  var t = ve(e);
  return t == Aa || t == Ra || t == Ta || t == Pa;
}
var It = te["__core-js_shared__"], or = (function() {
  var e = /[^.]+$/.exec(It && It.keys && It.keys.IE_PROTO || "");
  return e ? "Symbol(src)_1." + e : "";
})();
function xa(e) {
  return !!or && or in e;
}
var Ca = Function.prototype, $a = Ca.toString;
function Se(e) {
  if (e != null) {
    try {
      return $a.call(e);
    } catch {
    }
    try {
      return e + "";
    } catch {
    }
  }
  return "";
}
var ja = /[\\^$.*+?()[\]{}|]/g, Fa = /^\[object .+?Constructor\]$/, Na = Function.prototype, Da = Object.prototype, La = Na.toString, Ua = Da.hasOwnProperty, Ia = RegExp(
  "^" + La.call(Ua).replace(ja, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
);
function Ba(e) {
  if (!W(e) || xa(e))
    return !1;
  var t = pn(e) ? Ia : Fa;
  return t.test(Se(e));
}
function Ma(e, t) {
  return e?.[t];
}
function Te(e, t) {
  var n = Ma(e, t);
  return Ba(n) ? n : void 0;
}
var Jt = Te(te, "WeakMap"), sr = Object.create, Ha = /* @__PURE__ */ (function() {
  function e() {
  }
  return function(t) {
    if (!W(t))
      return {};
    if (sr)
      return sr(t);
    e.prototype = t;
    var n = new e();
    return e.prototype = void 0, n;
  };
})();
function qa(e, t, n) {
  switch (n.length) {
    case 0:
      return e.call(t);
    case 1:
      return e.call(t, n[0]);
    case 2:
      return e.call(t, n[0], n[1]);
    case 3:
      return e.call(t, n[0], n[1], n[2]);
  }
  return e.apply(t, n);
}
function bo(e, t) {
  var n = -1, r = e.length;
  for (t || (t = Array(r)); ++n < r; )
    t[n] = e[n];
  return t;
}
var za = 800, Va = 16, ka = Date.now;
function Ga(e) {
  var t = 0, n = 0;
  return function() {
    var r = ka(), o = Va - (r - n);
    if (n = r, o > 0) {
      if (++t >= za)
        return arguments[0];
    } else
      t = 0;
    return e.apply(void 0, arguments);
  };
}
function Wa(e) {
  return function() {
    return e;
  };
}
var ht = (function() {
  try {
    var e = Te(Object, "defineProperty");
    return e({}, "", {}), e;
  } catch {
  }
})(), Ka = ht ? function(e, t) {
  return ht(e, "toString", {
    configurable: !0,
    enumerable: !1,
    value: Wa(t),
    writable: !0
  });
} : yo, wo = Ga(Ka);
function Ja(e, t) {
  for (var n = -1, r = e == null ? 0 : e.length; ++n < r && t(e[n], n, e) !== !1; )
    ;
  return e;
}
var Xa = 9007199254740991, Za = /^(?:0|[1-9]\d*)$/;
function hn(e, t) {
  var n = typeof e;
  return t = t ?? Xa, !!t && (n == "number" || n != "symbol" && Za.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
function mn(e, t, n) {
  t == "__proto__" && ht ? ht(e, t, {
    configurable: !0,
    enumerable: !0,
    value: n,
    writable: !0
  }) : e[t] = n;
}
function tt(e, t) {
  return e === t || e !== e && t !== t;
}
var Ya = Object.prototype, Qa = Ya.hasOwnProperty;
function gn(e, t, n) {
  var r = e[t];
  (!(Qa.call(e, t) && tt(r, n)) || n === void 0 && !(t in e)) && mn(e, t, n);
}
function De(e, t, n, r) {
  var o = !n;
  n || (n = {});
  for (var s = -1, i = t.length; ++s < i; ) {
    var a = t[s], l = void 0;
    l === void 0 && (l = e[a]), o ? mn(n, a, l) : gn(n, a, l);
  }
  return n;
}
var ir = Math.max;
function Eo(e, t, n) {
  return t = ir(t === void 0 ? e.length - 1 : t, 0), function() {
    for (var r = arguments, o = -1, s = ir(r.length - t, 0), i = Array(s); ++o < s; )
      i[o] = r[t + o];
    o = -1;
    for (var a = Array(t + 1); ++o < t; )
      a[o] = r[o];
    return a[t] = n(i), qa(e, this, a);
  };
}
function el(e, t) {
  return wo(Eo(e, t, yo), e + "");
}
var tl = 9007199254740991;
function _o(e) {
  return typeof e == "number" && e > -1 && e % 1 == 0 && e <= tl;
}
function Rt(e) {
  return e != null && _o(e.length) && !pn(e);
}
function nl(e, t, n) {
  if (!W(n))
    return !1;
  var r = typeof t;
  return (r == "number" ? Rt(n) && hn(t, n.length) : r == "string" && t in n) ? tt(n[t], e) : !1;
}
function rl(e) {
  return el(function(t, n) {
    var r = -1, o = n.length, s = o > 1 ? n[o - 1] : void 0, i = o > 2 ? n[2] : void 0;
    for (s = e.length > 3 && typeof s == "function" ? (o--, s) : void 0, i && nl(n[0], n[1], i) && (s = o < 3 ? void 0 : s, o = 1), t = Object(t); ++r < o; ) {
      var a = n[r];
      a && e(t, a, r, s);
    }
    return t;
  });
}
var ol = Object.prototype;
function yn(e) {
  var t = e && e.constructor, n = typeof t == "function" && t.prototype || ol;
  return e === n;
}
function sl(e, t) {
  for (var n = -1, r = Array(e); ++n < e; )
    r[n] = t(n);
  return r;
}
var il = "[object Arguments]";
function ar(e) {
  return oe(e) && ve(e) == il;
}
var Oo = Object.prototype, al = Oo.hasOwnProperty, ll = Oo.propertyIsEnumerable, mt = ar(/* @__PURE__ */ (function() {
  return arguments;
})()) ? ar : function(e) {
  return oe(e) && al.call(e, "callee") && !ll.call(e, "callee");
};
function ul() {
  return !1;
}
var vo = typeof exports == "object" && exports && !exports.nodeType && exports, lr = vo && typeof module == "object" && module && !module.nodeType && module, cl = lr && lr.exports === vo, ur = cl ? te.Buffer : void 0, fl = ur ? ur.isBuffer : void 0, Ge = fl || ul, dl = "[object Arguments]", pl = "[object Array]", hl = "[object Boolean]", ml = "[object Date]", gl = "[object Error]", yl = "[object Function]", bl = "[object Map]", wl = "[object Number]", El = "[object Object]", _l = "[object RegExp]", Ol = "[object Set]", vl = "[object String]", Sl = "[object WeakMap]", Tl = "[object ArrayBuffer]", Al = "[object DataView]", Rl = "[object Float32Array]", Pl = "[object Float64Array]", xl = "[object Int8Array]", Cl = "[object Int16Array]", $l = "[object Int32Array]", jl = "[object Uint8Array]", Fl = "[object Uint8ClampedArray]", Nl = "[object Uint16Array]", Dl = "[object Uint32Array]", F = {};
F[Rl] = F[Pl] = F[xl] = F[Cl] = F[$l] = F[jl] = F[Fl] = F[Nl] = F[Dl] = !0;
F[dl] = F[pl] = F[Tl] = F[hl] = F[Al] = F[ml] = F[gl] = F[yl] = F[bl] = F[wl] = F[El] = F[_l] = F[Ol] = F[vl] = F[Sl] = !1;
function Ll(e) {
  return oe(e) && _o(e.length) && !!F[ve(e)];
}
function bn(e) {
  return function(t) {
    return e(t);
  };
}
var So = typeof exports == "object" && exports && !exports.nodeType && exports, ze = So && typeof module == "object" && module && !module.nodeType && module, Ul = ze && ze.exports === So, Bt = Ul && po.process, je = (function() {
  try {
    var e = ze && ze.require && ze.require("util").types;
    return e || Bt && Bt.binding && Bt.binding("util");
  } catch {
  }
})(), cr = je && je.isTypedArray, wn = cr ? bn(cr) : Ll, Il = Object.prototype, Bl = Il.hasOwnProperty;
function To(e, t) {
  var n = Q(e), r = !n && mt(e), o = !n && !r && Ge(e), s = !n && !r && !o && wn(e), i = n || r || o || s, a = i ? sl(e.length, String) : [], l = a.length;
  for (var d in e)
    (t || Bl.call(e, d)) && !(i && // Safari 9 has enumerable `arguments.length` in strict mode.
    (d == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
    o && (d == "offset" || d == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
    s && (d == "buffer" || d == "byteLength" || d == "byteOffset") || // Skip index properties.
    hn(d, l))) && a.push(d);
  return a;
}
function Ao(e, t) {
  return function(n) {
    return e(t(n));
  };
}
var Ml = Ao(Object.keys, Object), Hl = Object.prototype, ql = Hl.hasOwnProperty;
function zl(e) {
  if (!yn(e))
    return Ml(e);
  var t = [];
  for (var n in Object(e))
    ql.call(e, n) && n != "constructor" && t.push(n);
  return t;
}
function En(e) {
  return Rt(e) ? To(e) : zl(e);
}
function Vl(e) {
  var t = [];
  if (e != null)
    for (var n in Object(e))
      t.push(n);
  return t;
}
var kl = Object.prototype, Gl = kl.hasOwnProperty;
function Wl(e) {
  if (!W(e))
    return Vl(e);
  var t = yn(e), n = [];
  for (var r in e)
    r == "constructor" && (t || !Gl.call(e, r)) || n.push(r);
  return n;
}
function nt(e) {
  return Rt(e) ? To(e, !0) : Wl(e);
}
var Kl = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, Jl = /^\w*$/;
function Xl(e, t) {
  if (Q(e))
    return !1;
  var n = typeof e;
  return n == "number" || n == "symbol" || n == "boolean" || e == null || At(e) ? !0 : Jl.test(e) || !Kl.test(e) || t != null && e in Object(t);
}
var We = Te(Object, "create");
function Zl() {
  this.__data__ = We ? We(null) : {}, this.size = 0;
}
function Yl(e) {
  var t = this.has(e) && delete this.__data__[e];
  return this.size -= t ? 1 : 0, t;
}
var Ql = "__lodash_hash_undefined__", eu = Object.prototype, tu = eu.hasOwnProperty;
function nu(e) {
  var t = this.__data__;
  if (We) {
    var n = t[e];
    return n === Ql ? void 0 : n;
  }
  return tu.call(t, e) ? t[e] : void 0;
}
var ru = Object.prototype, ou = ru.hasOwnProperty;
function su(e) {
  var t = this.__data__;
  return We ? t[e] !== void 0 : ou.call(t, e);
}
var iu = "__lodash_hash_undefined__";
function au(e, t) {
  var n = this.__data__;
  return this.size += this.has(e) ? 0 : 1, n[e] = We && t === void 0 ? iu : t, this;
}
function Oe(e) {
  var t = -1, n = e == null ? 0 : e.length;
  for (this.clear(); ++t < n; ) {
    var r = e[t];
    this.set(r[0], r[1]);
  }
}
Oe.prototype.clear = Zl;
Oe.prototype.delete = Yl;
Oe.prototype.get = nu;
Oe.prototype.has = su;
Oe.prototype.set = au;
function lu() {
  this.__data__ = [], this.size = 0;
}
function Pt(e, t) {
  for (var n = e.length; n--; )
    if (tt(e[n][0], t))
      return n;
  return -1;
}
var uu = Array.prototype, cu = uu.splice;
function fu(e) {
  var t = this.__data__, n = Pt(t, e);
  if (n < 0)
    return !1;
  var r = t.length - 1;
  return n == r ? t.pop() : cu.call(t, n, 1), --this.size, !0;
}
function du(e) {
  var t = this.__data__, n = Pt(t, e);
  return n < 0 ? void 0 : t[n][1];
}
function pu(e) {
  return Pt(this.__data__, e) > -1;
}
function hu(e, t) {
  var n = this.__data__, r = Pt(n, e);
  return r < 0 ? (++this.size, n.push([e, t])) : n[r][1] = t, this;
}
function le(e) {
  var t = -1, n = e == null ? 0 : e.length;
  for (this.clear(); ++t < n; ) {
    var r = e[t];
    this.set(r[0], r[1]);
  }
}
le.prototype.clear = lu;
le.prototype.delete = fu;
le.prototype.get = du;
le.prototype.has = pu;
le.prototype.set = hu;
var Ke = Te(te, "Map");
function mu() {
  this.size = 0, this.__data__ = {
    hash: new Oe(),
    map: new (Ke || le)(),
    string: new Oe()
  };
}
function gu(e) {
  var t = typeof e;
  return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
function xt(e, t) {
  var n = e.__data__;
  return gu(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
function yu(e) {
  var t = xt(this, e).delete(e);
  return this.size -= t ? 1 : 0, t;
}
function bu(e) {
  return xt(this, e).get(e);
}
function wu(e) {
  return xt(this, e).has(e);
}
function Eu(e, t) {
  var n = xt(this, e), r = n.size;
  return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
}
function ue(e) {
  var t = -1, n = e == null ? 0 : e.length;
  for (this.clear(); ++t < n; ) {
    var r = e[t];
    this.set(r[0], r[1]);
  }
}
ue.prototype.clear = mu;
ue.prototype.delete = yu;
ue.prototype.get = bu;
ue.prototype.has = wu;
ue.prototype.set = Eu;
var _u = "Expected a function";
function _n(e, t) {
  if (typeof e != "function" || t != null && typeof t != "function")
    throw new TypeError(_u);
  var n = function() {
    var r = arguments, o = t ? t.apply(this, r) : r[0], s = n.cache;
    if (s.has(o))
      return s.get(o);
    var i = e.apply(this, r);
    return n.cache = s.set(o, i) || s, i;
  };
  return n.cache = new (_n.Cache || ue)(), n;
}
_n.Cache = ue;
var Ou = 500;
function vu(e) {
  var t = _n(e, function(r) {
    return n.size === Ou && n.clear(), r;
  }), n = t.cache;
  return t;
}
var Su = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, Tu = /\\(\\)?/g, Au = vu(function(e) {
  var t = [];
  return e.charCodeAt(0) === 46 && t.push(""), e.replace(Su, function(n, r, o, s) {
    t.push(o ? s.replace(Tu, "$1") : r || n);
  }), t;
});
function Ru(e) {
  return e == null ? "" : go(e);
}
function Ct(e, t) {
  return Q(e) ? e : Xl(e, t) ? [e] : Au(Ru(e));
}
function gt(e) {
  if (typeof e == "string" || At(e))
    return e;
  var t = e + "";
  return t == "0" && 1 / e == -1 / 0 ? "-0" : t;
}
function Ro(e, t) {
  t = Ct(t, e);
  for (var n = 0, r = t.length; e != null && n < r; )
    e = e[gt(t[n++])];
  return n && n == r ? e : void 0;
}
function yt(e, t, n) {
  var r = e == null ? void 0 : Ro(e, t);
  return r === void 0 ? n : r;
}
function On(e, t) {
  for (var n = -1, r = t.length, o = e.length; ++n < r; )
    e[o + n] = t[n];
  return e;
}
var fr = Z ? Z.isConcatSpreadable : void 0;
function Pu(e) {
  return Q(e) || mt(e) || !!(fr && e && e[fr]);
}
function xu(e, t, n, r, o) {
  var s = -1, i = e.length;
  for (n || (n = Pu), o || (o = []); ++s < i; ) {
    var a = e[s];
    n(a) ? On(o, a) : o[o.length] = a;
  }
  return o;
}
function Cu(e) {
  var t = e == null ? 0 : e.length;
  return t ? xu(e) : [];
}
function $u(e) {
  return wo(Eo(e, void 0, Cu), e + "");
}
var vn = Ao(Object.getPrototypeOf, Object), ju = "[object Object]", Fu = Function.prototype, Nu = Object.prototype, Po = Fu.toString, Du = Nu.hasOwnProperty, Lu = Po.call(Object);
function xo(e) {
  if (!oe(e) || ve(e) != ju)
    return !1;
  var t = vn(e);
  if (t === null)
    return !0;
  var n = Du.call(t, "constructor") && t.constructor;
  return typeof n == "function" && n instanceof n && Po.call(n) == Lu;
}
function Uu(e, t, n) {
  var r = -1, o = e.length;
  t < 0 && (t = -t > o ? 0 : o + t), n = n > o ? o : n, n < 0 && (n += o), o = t > n ? 0 : n - t >>> 0, t >>>= 0;
  for (var s = Array(o); ++r < o; )
    s[r] = e[r + t];
  return s;
}
function Iu() {
  this.__data__ = new le(), this.size = 0;
}
function Bu(e) {
  var t = this.__data__, n = t.delete(e);
  return this.size = t.size, n;
}
function Mu(e) {
  return this.__data__.get(e);
}
function Hu(e) {
  return this.__data__.has(e);
}
var qu = 200;
function zu(e, t) {
  var n = this.__data__;
  if (n instanceof le) {
    var r = n.__data__;
    if (!Ke || r.length < qu - 1)
      return r.push([e, t]), this.size = ++n.size, this;
    n = this.__data__ = new ue(r);
  }
  return n.set(e, t), this.size = n.size, this;
}
function re(e) {
  var t = this.__data__ = new le(e);
  this.size = t.size;
}
re.prototype.clear = Iu;
re.prototype.delete = Bu;
re.prototype.get = Mu;
re.prototype.has = Hu;
re.prototype.set = zu;
function Vu(e, t) {
  return e && De(t, En(t), e);
}
function ku(e, t) {
  return e && De(t, nt(t), e);
}
var Co = typeof exports == "object" && exports && !exports.nodeType && exports, dr = Co && typeof module == "object" && module && !module.nodeType && module, Gu = dr && dr.exports === Co, pr = Gu ? te.Buffer : void 0, hr = pr ? pr.allocUnsafe : void 0;
function $o(e, t) {
  if (t)
    return e.slice();
  var n = e.length, r = hr ? hr(n) : new e.constructor(n);
  return e.copy(r), r;
}
function Wu(e, t) {
  for (var n = -1, r = e == null ? 0 : e.length, o = 0, s = []; ++n < r; ) {
    var i = e[n];
    t(i, n, e) && (s[o++] = i);
  }
  return s;
}
function jo() {
  return [];
}
var Ku = Object.prototype, Ju = Ku.propertyIsEnumerable, mr = Object.getOwnPropertySymbols, Sn = mr ? function(e) {
  return e == null ? [] : (e = Object(e), Wu(mr(e), function(t) {
    return Ju.call(e, t);
  }));
} : jo;
function Xu(e, t) {
  return De(e, Sn(e), t);
}
var Zu = Object.getOwnPropertySymbols, Fo = Zu ? function(e) {
  for (var t = []; e; )
    On(t, Sn(e)), e = vn(e);
  return t;
} : jo;
function Yu(e, t) {
  return De(e, Fo(e), t);
}
function No(e, t, n) {
  var r = t(e);
  return Q(e) ? r : On(r, n(e));
}
function Xt(e) {
  return No(e, En, Sn);
}
function Do(e) {
  return No(e, nt, Fo);
}
var Zt = Te(te, "DataView"), Yt = Te(te, "Promise"), Qt = Te(te, "Set"), gr = "[object Map]", Qu = "[object Object]", yr = "[object Promise]", br = "[object Set]", wr = "[object WeakMap]", Er = "[object DataView]", ec = Se(Zt), tc = Se(Ke), nc = Se(Yt), rc = Se(Qt), oc = Se(Jt), Y = ve;
(Zt && Y(new Zt(new ArrayBuffer(1))) != Er || Ke && Y(new Ke()) != gr || Yt && Y(Yt.resolve()) != yr || Qt && Y(new Qt()) != br || Jt && Y(new Jt()) != wr) && (Y = function(e) {
  var t = ve(e), n = t == Qu ? e.constructor : void 0, r = n ? Se(n) : "";
  if (r)
    switch (r) {
      case ec:
        return Er;
      case tc:
        return gr;
      case nc:
        return yr;
      case rc:
        return br;
      case oc:
        return wr;
    }
  return t;
});
var sc = Object.prototype, ic = sc.hasOwnProperty;
function ac(e) {
  var t = e.length, n = new e.constructor(t);
  return t && typeof e[0] == "string" && ic.call(e, "index") && (n.index = e.index, n.input = e.input), n;
}
var bt = te.Uint8Array;
function Tn(e) {
  var t = new e.constructor(e.byteLength);
  return new bt(t).set(new bt(e)), t;
}
function lc(e, t) {
  var n = t ? Tn(e.buffer) : e.buffer;
  return new e.constructor(n, e.byteOffset, e.byteLength);
}
var uc = /\w*$/;
function cc(e) {
  var t = new e.constructor(e.source, uc.exec(e));
  return t.lastIndex = e.lastIndex, t;
}
var _r = Z ? Z.prototype : void 0, Or = _r ? _r.valueOf : void 0;
function fc(e) {
  return Or ? Object(Or.call(e)) : {};
}
function Lo(e, t) {
  var n = t ? Tn(e.buffer) : e.buffer;
  return new e.constructor(n, e.byteOffset, e.length);
}
var dc = "[object Boolean]", pc = "[object Date]", hc = "[object Map]", mc = "[object Number]", gc = "[object RegExp]", yc = "[object Set]", bc = "[object String]", wc = "[object Symbol]", Ec = "[object ArrayBuffer]", _c = "[object DataView]", Oc = "[object Float32Array]", vc = "[object Float64Array]", Sc = "[object Int8Array]", Tc = "[object Int16Array]", Ac = "[object Int32Array]", Rc = "[object Uint8Array]", Pc = "[object Uint8ClampedArray]", xc = "[object Uint16Array]", Cc = "[object Uint32Array]";
function $c(e, t, n) {
  var r = e.constructor;
  switch (t) {
    case Ec:
      return Tn(e);
    case dc:
    case pc:
      return new r(+e);
    case _c:
      return lc(e, n);
    case Oc:
    case vc:
    case Sc:
    case Tc:
    case Ac:
    case Rc:
    case Pc:
    case xc:
    case Cc:
      return Lo(e, n);
    case hc:
      return new r();
    case mc:
    case bc:
      return new r(e);
    case gc:
      return cc(e);
    case yc:
      return new r();
    case wc:
      return fc(e);
  }
}
function Uo(e) {
  return typeof e.constructor == "function" && !yn(e) ? Ha(vn(e)) : {};
}
var jc = "[object Map]";
function Fc(e) {
  return oe(e) && Y(e) == jc;
}
var vr = je && je.isMap, Nc = vr ? bn(vr) : Fc, Dc = "[object Set]";
function Lc(e) {
  return oe(e) && Y(e) == Dc;
}
var Sr = je && je.isSet, Uc = Sr ? bn(Sr) : Lc, Ic = 1, Bc = 2, Mc = 4, Io = "[object Arguments]", Hc = "[object Array]", qc = "[object Boolean]", zc = "[object Date]", Vc = "[object Error]", Bo = "[object Function]", kc = "[object GeneratorFunction]", Gc = "[object Map]", Wc = "[object Number]", Mo = "[object Object]", Kc = "[object RegExp]", Jc = "[object Set]", Xc = "[object String]", Zc = "[object Symbol]", Yc = "[object WeakMap]", Qc = "[object ArrayBuffer]", ef = "[object DataView]", tf = "[object Float32Array]", nf = "[object Float64Array]", rf = "[object Int8Array]", of = "[object Int16Array]", sf = "[object Int32Array]", af = "[object Uint8Array]", lf = "[object Uint8ClampedArray]", uf = "[object Uint16Array]", cf = "[object Uint32Array]", j = {};
j[Io] = j[Hc] = j[Qc] = j[ef] = j[qc] = j[zc] = j[tf] = j[nf] = j[rf] = j[of] = j[sf] = j[Gc] = j[Wc] = j[Mo] = j[Kc] = j[Jc] = j[Xc] = j[Zc] = j[af] = j[lf] = j[uf] = j[cf] = !0;
j[Vc] = j[Bo] = j[Yc] = !1;
function Ve(e, t, n, r, o, s) {
  var i, a = t & Ic, l = t & Bc, d = t & Mc;
  if (n && (i = o ? n(e, r, o, s) : n(e)), i !== void 0)
    return i;
  if (!W(e))
    return e;
  var f = Q(e);
  if (f) {
    if (i = ac(e), !a)
      return bo(e, i);
  } else {
    var c = Y(e), m = c == Bo || c == kc;
    if (Ge(e))
      return $o(e, a);
    if (c == Mo || c == Io || m && !o) {
      if (i = l || m ? {} : Uo(e), !a)
        return l ? Yu(e, ku(i, e)) : Xu(e, Vu(i, e));
    } else {
      if (!j[c])
        return o ? e : {};
      i = $c(e, c, a);
    }
  }
  s || (s = new re());
  var h = s.get(e);
  if (h)
    return h;
  s.set(e, i), Uc(e) ? e.forEach(function(y) {
    i.add(Ve(y, t, n, y, e, s));
  }) : Nc(e) && e.forEach(function(y, p) {
    i.set(p, Ve(y, t, n, p, e, s));
  });
  var b = d ? l ? Do : Xt : l ? nt : En, E = f ? void 0 : b(e);
  return Ja(E || e, function(y, p) {
    E && (p = y, y = e[p]), gn(i, p, Ve(y, t, n, p, e, s));
  }), i;
}
var ff = 1, df = 4;
function Pe(e) {
  return Ve(e, ff | df);
}
var pf = "__lodash_hash_undefined__";
function hf(e) {
  return this.__data__.set(e, pf), this;
}
function mf(e) {
  return this.__data__.has(e);
}
function wt(e) {
  var t = -1, n = e == null ? 0 : e.length;
  for (this.__data__ = new ue(); ++t < n; )
    this.add(e[t]);
}
wt.prototype.add = wt.prototype.push = hf;
wt.prototype.has = mf;
function gf(e, t) {
  for (var n = -1, r = e == null ? 0 : e.length; ++n < r; )
    if (t(e[n], n, e))
      return !0;
  return !1;
}
function yf(e, t) {
  return e.has(t);
}
var bf = 1, wf = 2;
function Ho(e, t, n, r, o, s) {
  var i = n & bf, a = e.length, l = t.length;
  if (a != l && !(i && l > a))
    return !1;
  var d = s.get(e), f = s.get(t);
  if (d && f)
    return d == t && f == e;
  var c = -1, m = !0, h = n & wf ? new wt() : void 0;
  for (s.set(e, t), s.set(t, e); ++c < a; ) {
    var b = e[c], E = t[c];
    if (r)
      var y = i ? r(E, b, c, t, e, s) : r(b, E, c, e, t, s);
    if (y !== void 0) {
      if (y)
        continue;
      m = !1;
      break;
    }
    if (h) {
      if (!gf(t, function(p, g) {
        if (!yf(h, g) && (b === p || o(b, p, n, r, s)))
          return h.push(g);
      })) {
        m = !1;
        break;
      }
    } else if (!(b === E || o(b, E, n, r, s))) {
      m = !1;
      break;
    }
  }
  return s.delete(e), s.delete(t), m;
}
function Ef(e) {
  var t = -1, n = Array(e.size);
  return e.forEach(function(r, o) {
    n[++t] = [o, r];
  }), n;
}
function _f(e) {
  var t = -1, n = Array(e.size);
  return e.forEach(function(r) {
    n[++t] = r;
  }), n;
}
var Of = 1, vf = 2, Sf = "[object Boolean]", Tf = "[object Date]", Af = "[object Error]", Rf = "[object Map]", Pf = "[object Number]", xf = "[object RegExp]", Cf = "[object Set]", $f = "[object String]", jf = "[object Symbol]", Ff = "[object ArrayBuffer]", Nf = "[object DataView]", Tr = Z ? Z.prototype : void 0, Mt = Tr ? Tr.valueOf : void 0;
function Df(e, t, n, r, o, s, i) {
  switch (n) {
    case Nf:
      if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset)
        return !1;
      e = e.buffer, t = t.buffer;
    case Ff:
      return !(e.byteLength != t.byteLength || !s(new bt(e), new bt(t)));
    case Sf:
    case Tf:
    case Pf:
      return tt(+e, +t);
    case Af:
      return e.name == t.name && e.message == t.message;
    case xf:
    case $f:
      return e == t + "";
    case Rf:
      var a = Ef;
    case Cf:
      var l = r & Of;
      if (a || (a = _f), e.size != t.size && !l)
        return !1;
      var d = i.get(e);
      if (d)
        return d == t;
      r |= vf, i.set(e, t);
      var f = Ho(a(e), a(t), r, o, s, i);
      return i.delete(e), f;
    case jf:
      if (Mt)
        return Mt.call(e) == Mt.call(t);
  }
  return !1;
}
var Lf = 1, Uf = Object.prototype, If = Uf.hasOwnProperty;
function Bf(e, t, n, r, o, s) {
  var i = n & Lf, a = Xt(e), l = a.length, d = Xt(t), f = d.length;
  if (l != f && !i)
    return !1;
  for (var c = l; c--; ) {
    var m = a[c];
    if (!(i ? m in t : If.call(t, m)))
      return !1;
  }
  var h = s.get(e), b = s.get(t);
  if (h && b)
    return h == t && b == e;
  var E = !0;
  s.set(e, t), s.set(t, e);
  for (var y = i; ++c < l; ) {
    m = a[c];
    var p = e[m], g = t[m];
    if (r)
      var _ = i ? r(g, p, m, t, e, s) : r(p, g, m, e, t, s);
    if (!(_ === void 0 ? p === g || o(p, g, n, r, s) : _)) {
      E = !1;
      break;
    }
    y || (y = m == "constructor");
  }
  if (E && !y) {
    var v = e.constructor, T = t.constructor;
    v != T && "constructor" in e && "constructor" in t && !(typeof v == "function" && v instanceof v && typeof T == "function" && T instanceof T) && (E = !1);
  }
  return s.delete(e), s.delete(t), E;
}
var Mf = 1, Ar = "[object Arguments]", Rr = "[object Array]", st = "[object Object]", Hf = Object.prototype, Pr = Hf.hasOwnProperty;
function qf(e, t, n, r, o, s) {
  var i = Q(e), a = Q(t), l = i ? Rr : Y(e), d = a ? Rr : Y(t);
  l = l == Ar ? st : l, d = d == Ar ? st : d;
  var f = l == st, c = d == st, m = l == d;
  if (m && Ge(e)) {
    if (!Ge(t))
      return !1;
    i = !0, f = !1;
  }
  if (m && !f)
    return s || (s = new re()), i || wn(e) ? Ho(e, t, n, r, o, s) : Df(e, t, l, n, r, o, s);
  if (!(n & Mf)) {
    var h = f && Pr.call(e, "__wrapped__"), b = c && Pr.call(t, "__wrapped__");
    if (h || b) {
      var E = h ? e.value() : e, y = b ? t.value() : t;
      return s || (s = new re()), o(E, y, n, r, s);
    }
  }
  return m ? (s || (s = new re()), Bf(e, t, n, r, o, s)) : !1;
}
function qo(e, t, n, r, o) {
  return e === t ? !0 : e == null || t == null || !oe(e) && !oe(t) ? e !== e && t !== t : qf(e, t, n, r, qo, o);
}
function zf(e) {
  return function(t, n, r) {
    for (var o = -1, s = Object(t), i = r(t), a = i.length; a--; ) {
      var l = i[++o];
      if (n(s[l], l, s) === !1)
        break;
    }
    return t;
  };
}
var Vf = zf(), Ht = function() {
  return te.Date.now();
}, kf = "Expected a function", Gf = Math.max, Wf = Math.min;
function Kf(e, t, n) {
  var r, o, s, i, a, l, d = 0, f = !1, c = !1, m = !0;
  if (typeof e != "function")
    throw new TypeError(kf);
  t = rr(t) || 0, W(n) && (f = !0, c = "maxWait" in n, s = c ? Gf(rr(n.maxWait) || 0, t) : s, m = "trailing" in n ? !0 : m);
  function h(S) {
    var C = r, V = o;
    return r = o = void 0, d = S, i = e.apply(V, C), i;
  }
  function b(S) {
    return d = S, a = setTimeout(p, t), f ? h(S) : i;
  }
  function E(S) {
    var C = S - l, V = S - d, K = t - C;
    return c ? Wf(K, s - V) : K;
  }
  function y(S) {
    var C = S - l, V = S - d;
    return l === void 0 || C >= t || C < 0 || c && V >= s;
  }
  function p() {
    var S = Ht();
    if (y(S))
      return g(S);
    a = setTimeout(p, E(S));
  }
  function g(S) {
    return a = void 0, m && r ? h(S) : (r = o = void 0, i);
  }
  function _() {
    a !== void 0 && clearTimeout(a), d = 0, r = l = o = a = void 0;
  }
  function v() {
    return a === void 0 ? i : g(Ht());
  }
  function T() {
    var S = Ht(), C = y(S);
    if (r = arguments, o = this, l = S, C) {
      if (a === void 0)
        return b(l);
      if (c)
        return clearTimeout(a), a = setTimeout(p, t), h(l);
    }
    return a === void 0 && (a = setTimeout(p, t)), i;
  }
  return T.cancel = _, T.flush = v, T;
}
function en(e, t, n) {
  (n !== void 0 && !tt(e[t], n) || n === void 0 && !(t in e)) && mn(e, t, n);
}
function Jf(e) {
  return oe(e) && Rt(e);
}
function tn(e, t) {
  if (!(t === "constructor" && typeof e[t] == "function") && t != "__proto__")
    return e[t];
}
function Xf(e) {
  return De(e, nt(e));
}
function Zf(e, t, n, r, o, s, i) {
  var a = tn(e, n), l = tn(t, n), d = i.get(l);
  if (d) {
    en(e, n, d);
    return;
  }
  var f = s ? s(a, l, n + "", e, t, i) : void 0, c = f === void 0;
  if (c) {
    var m = Q(l), h = !m && Ge(l), b = !m && !h && wn(l);
    f = l, m || h || b ? Q(a) ? f = a : Jf(a) ? f = bo(a) : h ? (c = !1, f = $o(l, !0)) : b ? (c = !1, f = Lo(l, !0)) : f = [] : xo(l) || mt(l) ? (f = a, mt(a) ? f = Xf(a) : (!W(a) || pn(a)) && (f = Uo(l))) : c = !1;
  }
  c && (i.set(l, f), o(f, l, r, s, i), i.delete(l)), en(e, n, f);
}
function zo(e, t, n, r, o) {
  e !== t && Vf(t, function(s, i) {
    if (o || (o = new re()), W(s))
      Zf(e, t, i, n, zo, r, o);
    else {
      var a = r ? r(tn(e, i), s, i + "", e, t, o) : void 0;
      a === void 0 && (a = s), en(e, i, a);
    }
  }, nt);
}
function Yf(e) {
  var t = e == null ? 0 : e.length;
  return t ? e[t - 1] : void 0;
}
function Qf(e, t) {
  return t.length < 2 ? e : Ro(e, Uu(t, 0, -1));
}
function ed(e, t) {
  return qo(e, t);
}
var nn = rl(function(e, t, n) {
  zo(e, t, n);
}), td = Object.prototype, nd = td.hasOwnProperty;
function rd(e, t) {
  t = Ct(t, e);
  var n = -1, r = t.length;
  if (!r)
    return !0;
  for (; ++n < r; ) {
    var o = gt(t[n]);
    if (o === "__proto__" && !nd.call(e, "__proto__") || (o === "constructor" || o === "prototype") && n < r - 1)
      return !1;
  }
  var s = Qf(e, t);
  return s == null || delete s[gt(Yf(t))];
}
function od(e) {
  return xo(e) ? void 0 : e;
}
var sd = 1, id = 2, ad = 4, xr = $u(function(e, t) {
  var n = {};
  if (e == null)
    return n;
  var r = !1;
  t = mo(t, function(s) {
    return s = Ct(s, e), r || (r = s.length > 1), s;
  }), De(e, Do(e), n), r && (n = Ve(n, sd | id | ad, od));
  for (var o = t.length; o--; )
    rd(n, t[o]);
  return n;
});
function ld(e, t, n, r) {
  if (!W(e))
    return e;
  t = Ct(t, e);
  for (var o = -1, s = t.length, i = s - 1, a = e; a != null && ++o < s; ) {
    var l = gt(t[o]), d = n;
    if (l === "__proto__" || l === "constructor" || l === "prototype")
      return e;
    if (o != i) {
      var f = a[l];
      d = void 0, d === void 0 && (d = W(f) ? f : hn(t[o + 1]) ? [] : {});
    }
    gn(a, l, d), a = a[l];
  }
  return e;
}
function Vo(e, t, n) {
  return e == null ? e : ld(e, t, n);
}
N.create();
const ud = (e) => typeof e == "string" ? e : e(), cd = (e) => typeof e == "string" ? e.toLowerCase() : e(), fd = (e) => Object.keys(e).reduce((t, n) => ({
  ...t,
  [n]: Array.isArray(e[n]) ? e[n][0] : e[n]
}), {});
let Je = N.create(), ko = (e, t) => `${e.method}:${e.baseURL ?? t.defaults.baseURL ?? ""}${e.url}`, Go = (e) => e.status === 204 && e.headers["precognition-success"] === "true";
const Et = {}, ae = {
  get: (e, t = {}, n = {}) => He(Me("get", e, t, n)),
  post: (e, t = {}, n = {}) => He(Me("post", e, t, n)),
  patch: (e, t = {}, n = {}) => He(Me("patch", e, t, n)),
  put: (e, t = {}, n = {}) => He(Me("put", e, t, n)),
  delete: (e, t = {}, n = {}) => He(Me("delete", e, t, n)),
  use(e) {
    return Je = e, ae;
  },
  axios() {
    return Je;
  },
  fingerprintRequestsUsing(e) {
    return ko = e === null ? () => null : e, ae;
  },
  determineSuccessUsing(e) {
    return Go = e, ae;
  }
}, Me = (e, t, n, r) => ({
  url: t,
  method: e,
  ...r,
  ...["get", "delete"].includes(e) ? {
    params: nn({}, n, r?.params)
  } : {
    data: nn({}, n, r?.data)
  }
}), He = (e = {}) => {
  const t = [
    dd,
    hd,
    md
  ].reduce((n, r) => r(n), e);
  return (t.onBefore ?? (() => !0))() === !1 ? Promise.resolve(null) : ((t.onStart ?? (() => null))(), Je.request(t).then(async (n) => {
    t.precognitive && Cr(n);
    const r = n.status;
    let o = n;
    return t.precognitive && t.onPrecognitionSuccess && Go(o) && (o = await Promise.resolve(t.onPrecognitionSuccess(o) ?? o)), t.onSuccess && pd(r) && (o = await Promise.resolve(t.onSuccess(o) ?? o)), ($r(t, r) ?? ((i) => i))(o) ?? o;
  }, (n) => gd(n) ? Promise.reject(n) : (t.precognitive && Cr(n.response), ($r(t, n.response.status) ?? ((o, s) => Promise.reject(s)))(n.response, n))).finally(t.onFinish ?? (() => null)));
}, dd = (e) => {
  const t = e.only ?? e.validate;
  return {
    ...e,
    timeout: e.timeout ?? Je.defaults.timeout ?? 3e4,
    precognitive: e.precognitive !== !1,
    fingerprint: typeof e.fingerprint > "u" ? ko(e, Je) : e.fingerprint,
    headers: {
      ...e.headers,
      "Content-Type": yd(e),
      ...e.precognitive !== !1 ? {
        Precognition: !0
      } : {},
      ...t ? {
        "Precognition-Validate-Only": Array.from(t).join()
      } : {}
    }
  };
}, pd = (e) => e >= 200 && e < 300, hd = (e) => (typeof e.fingerprint != "string" || (Et[e.fingerprint]?.abort(), delete Et[e.fingerprint]), e), md = (e) => typeof e.fingerprint != "string" || e.signal || e.cancelToken || !e.precognitive ? e : (Et[e.fingerprint] = new AbortController(), {
  ...e,
  signal: Et[e.fingerprint].signal
}), Cr = (e) => {
  if (e.headers?.precognition !== "true")
    throw Error("Did not receive a Precognition response. Ensure you have the Precognition middleware in place for the route.");
}, gd = (e) => !fo(e) || typeof e.response?.status != "number" || co(e), $r = (e, t) => ({
  401: e.onUnauthorized,
  403: e.onForbidden,
  404: e.onNotFound,
  409: e.onConflict,
  422: e.onValidationError,
  423: e.onLocked
})[t], yd = (e) => e.headers?.["Content-Type"] ?? e.headers?.["Content-type"] ?? e.headers?.["content-type"] ?? (Wo(e.data) ? "multipart/form-data" : "application/json"), Wo = (e) => An(e) || typeof e == "object" && e !== null && Object.values(e).some((t) => Wo(t)), An = (e) => typeof File < "u" && e instanceof File || e instanceof Blob || typeof FileList < "u" && e instanceof FileList && e.length > 0, jr = (e) => typeof e == "string" ? e : e(), Fr = (e) => typeof e == "string" ? e.toLowerCase() : e(), bd = (e, t = {}) => {
  const n = {
    errorsChanged: [],
    touchedChanged: [],
    validatingChanged: [],
    validatedChanged: []
  };
  let r = !1, o = !1;
  const s = (O) => O !== o ? (o = O, n.validatingChanged) : [];
  let i = [];
  const a = (O) => {
    const A = [...new Set(O)];
    return i.length !== A.length || !A.every((R) => i.includes(R)) ? (i = A, n.validatedChanged) : [];
  }, l = () => i.filter((O) => typeof c[O] > "u");
  let d = [];
  const f = (O) => {
    const A = [...new Set(O)];
    return d.length !== A.length || !A.every((R) => d.includes(R)) ? (d = A, n.touchedChanged) : [];
  };
  let c = {};
  const m = (O) => {
    const A = Ed(O);
    return ed(c, A) ? [] : (c = A, n.errorsChanged);
  }, h = (O) => {
    const A = { ...c };
    return delete A[ut(O)], m(A);
  }, b = () => Object.keys(c).length > 0;
  let E = 1500;
  const y = (O) => {
    E = O, S.cancel(), S = T();
  };
  let p = t, g = null, _ = [], v = null;
  const T = () => Kf((O) => {
    e({
      get: (A, R = {}, x = {}) => ae.get(A, K(R), C(x, O, R)),
      post: (A, R = {}, x = {}) => ae.post(A, K(R), C(x, O, R)),
      patch: (A, R = {}, x = {}) => ae.patch(A, K(R), C(x, O, R)),
      put: (A, R = {}, x = {}) => ae.put(A, K(R), C(x, O, R)),
      delete: (A, R = {}, x = {}) => ae.delete(A, K(R), C(x, O, R))
    }).catch((A) => co(A) || fo(A) && A.response?.status === 422 ? null : Promise.reject(A));
  }, E, { leading: !0, trailing: !0 });
  let S = T();
  const C = (O, A, R = {}) => {
    const x = {
      ...O,
      ...A
    }, k = Array.from(x.only ?? x.validate ?? d);
    return {
      ...A,
      // Axios has special rules for merging global and local config. We
      // use their merge function here to make sure things like headers
      // merge in an expected way.
      ...ia(O, A),
      only: k,
      timeout: x.timeout ?? 5e3,
      onValidationError: (L, ne) => ([
        ...a([...i, ...k]),
        ...m(nn(xr({ ...c }, k), L.data.errors))
      ].forEach(($t) => $t()), x.onValidationError ? x.onValidationError(L, ne) : Promise.reject(ne)),
      onSuccess: (L) => (a([...i, ...k]).forEach((ne) => ne()), x.onSuccess ? x.onSuccess(L) : L),
      onPrecognitionSuccess: (L) => ([
        ...a([...i, ...k]),
        ...m(xr({ ...c }, k))
      ].forEach((ne) => ne()), x.onPrecognitionSuccess ? x.onPrecognitionSuccess(L) : L),
      onBefore: () => x.onBeforeValidation && x.onBeforeValidation({ data: R, touched: d }, { data: p, touched: _ }) === !1 || (x.onBefore || (() => !0))() === !1 ? !1 : (v = d, g = R, !0),
      onStart: () => {
        s(!0).forEach((L) => L()), (x.onStart ?? (() => null))();
      },
      onFinish: () => {
        s(!1).forEach((L) => L()), _ = v, p = g, v = g = null, (x.onFinish ?? (() => null))();
      }
    };
  }, V = (O, A, R) => {
    if (typeof O > "u") {
      const x = Array.from(R?.only ?? R?.validate ?? []);
      f([...d, ...x]).forEach((k) => k()), S(R ?? {});
      return;
    }
    if (An(A) && !r) {
      console.warn('Precognition file validation is not active. Call the "validateFiles" function on your form to enable it.');
      return;
    }
    O = ut(O), yt(p, O) !== A && (f([O, ...d]).forEach((x) => x()), S(R ?? {}));
  }, K = (O) => r === !1 ? rn(O) : O, U = {
    touched: () => d,
    validate(O, A, R) {
      return typeof O == "object" && !("target" in O) && (R = O, O = A = void 0), V(O, A, R), U;
    },
    touch(O) {
      const A = Array.isArray(O) ? O : [ut(O)];
      return f([...d, ...A]).forEach((R) => R()), U;
    },
    validating: () => o,
    valid: l,
    errors: () => c,
    hasErrors: b,
    setErrors(O) {
      return m(O).forEach((A) => A()), U;
    },
    forgetError(O) {
      return h(O).forEach((A) => A()), U;
    },
    reset(...O) {
      if (O.length === 0)
        f([]).forEach((A) => A());
      else {
        const A = [...d];
        O.forEach((R) => {
          A.includes(R) && A.splice(A.indexOf(R), 1), Vo(p, R, yt(t, R));
        }), f(A).forEach((R) => R());
      }
      return U;
    },
    setTimeout(O) {
      return y(O), U;
    },
    on(O, A) {
      return n[O].push(A), U;
    },
    validateFiles() {
      return r = !0, U;
    }
  };
  return U;
}, wd = (e) => Object.keys(e).reduce((t, n) => ({
  ...t,
  [n]: Array.isArray(e[n]) ? e[n][0] : e[n]
}), {}), Ed = (e) => Object.keys(e).reduce((t, n) => ({
  ...t,
  [n]: typeof e[n] == "string" ? [e[n]] : e[n]
}), {}), ut = (e) => typeof e != "string" ? e.target.name : e, rn = (e) => {
  const t = { ...e };
  return Object.keys(t).forEach((n) => {
    const r = t[n];
    if (r !== null) {
      if (An(r)) {
        delete t[n];
        return;
      }
      if (Array.isArray(r)) {
        t[n] = Object.values(rn({ ...r }));
        return;
      }
      if (typeof r == "object") {
        t[n] = rn(t[n]);
        return;
      }
    }
  }), t;
}, _d = (e, t, n, r = {}) => {
  const o = Pe(typeof n == "function" ? n() : n), s = Object.keys(o), i = Dn([]), a = Dn([]), l = bd((c) => c[Fr(e)](jr(t), f.data(), r), o).on("validatingChanged", () => {
    f.validating = l.validating();
  }).on("validatedChanged", () => {
    i.value = l.valid();
  }).on("touchedChanged", () => {
    a.value = l.touched();
  }).on("errorsChanged", () => {
    f.hasErrors = l.hasErrors(), f.errors = wd(l.errors()), i.value = l.valid();
  }), d = (c) => ({
    ...c,
    precognitive: !1,
    onStart: () => {
      f.processing = !0, (c.onStart ?? (() => null))();
    },
    onFinish: () => {
      f.processing = !1, (c.onFinish ?? (() => null))();
    },
    onValidationError: (m, h) => (l.setErrors(m.data.errors), c.onValidationError ? c.onValidationError(m) : Promise.reject(h))
  });
  let f = {
    ...Pe(o),
    data() {
      const c = Pe(Yo(f));
      return s.reduce((m, h) => ({
        ...m,
        [h]: c[h]
      }), {});
    },
    setData(c) {
      return Object.keys(c).forEach((m) => {
        f[m] = c[m];
      }), f;
    },
    touched(c) {
      return typeof c == "string" ? a.value.includes(c) : a.value.length > 0;
    },
    touch(c) {
      return l.touch(c), f;
    },
    validate(c, m) {
      return typeof c == "object" && !("target" in c) && (m = c, c = void 0), typeof c > "u" ? l.validate(m) : (c = ut(c), l.validate(c, yt(f.data(), c), m)), f;
    },
    validating: !1,
    valid(c) {
      return i.value.includes(c);
    },
    invalid(c) {
      return typeof f.errors[c] < "u";
    },
    errors: {},
    hasErrors: !1,
    setErrors(c) {
      return l.setErrors(c), f;
    },
    forgetError(c) {
      return l.forgetError(c), f;
    },
    reset(...c) {
      const m = Pe(typeof n == "function" ? n() : o);
      return c.length === 0 ? s.forEach((h) => f[h] = m[h]) : c.forEach((h) => Vo(f, h, yt(m, h))), l.reset(...c), f;
    },
    setValidationTimeout(c) {
      return l.setTimeout(c), f;
    },
    processing: !1,
    async submit(c = {}) {
      return ae[Fr(e)](jr(t), f.data(), d(c));
    },
    validateFiles() {
      return l.validateFiles(), f;
    },
    validator() {
      return l;
    }
  };
  return f = Zo(f), f;
}, Od = (e, t, n, r = {}) => {
  const o = Nr(n), s = _d(e, t, n, r);
  s.validator().on("errorsChanged", () => {
    l(), d(
      // @ts-expect-error
      fd(s.validator().errors())
    );
  });
  const i = o.submit.bind(o), a = o.reset.bind(o), l = o.clearErrors.bind(o), d = o.setError.bind(o), f = o.transform.bind(o);
  let c = (h) => h;
  const m = Object.assign(o, {
    validating: s.validating,
    touched: s.touched,
    touch(h) {
      return s.touch(h), m;
    },
    valid: s.valid,
    invalid: s.invalid,
    setData(h) {
      return Object.keys(h).forEach((b) => {
        m[b] = h[b];
      }), m;
    },
    clearErrors(...h) {
      return l(...h), h.length === 0 ? s.setErrors({}) : h.forEach(s.forgetError), m;
    },
    reset(...h) {
      a(...h), s.reset(...h);
    },
    setErrors(h) {
      return s.setErrors(h), m;
    },
    forgetError(h) {
      return s.forgetError(h), m;
    },
    setError(h, b) {
      let E;
      if (typeof h != "object") {
        if (typeof b > "u")
          throw new Error("The `value` is required.");
        E = { [h]: b };
      } else
        E = h;
      return m.setErrors({
        ...o.errors,
        ...E
      }), m;
    },
    transform(h) {
      return f(h), c = h, m;
    },
    validate(h, b) {
      return s.setData(c(o.data())), typeof h == "object" && !("target" in h) && (b = h, h = void 0), typeof b == "object" && (b.onValidationError = b.onValidationError ?? b?.onError), typeof h > "u" ? s.validate(b) : s.validate(h, b), m;
    },
    setValidationTimeout(h) {
      return s.setValidationTimeout(h), m;
    },
    validateFiles() {
      return s.validateFiles(), m;
    },
    submit(h = {}, b, E) {
      typeof h != "string" && (E = h, b = ud(t), h = cd(e)), i(h, b, {
        ...E,
        onError: (y) => {
          if (s.validator().setErrors(y), E?.onError)
            return E.onError(y);
        }
      });
    },
    validator: s.validator
  });
  return Qo(() => m.validating = s.validating), m;
}, vd = { class: "space-y-2" }, Sd = /* @__PURE__ */ Xe({
  __name: "CheckboxGroup",
  props: {
    form: {},
    modelValue: {},
    items: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = e, r = t, o = (i) => n.modelValue.includes(i), s = (i, a) => {
      const l = a ? [...n.modelValue, i] : n.modelValue.filter((d) => d !== i);
      r("update:modelValue", l);
    };
    return (i, a) => (D(), X("div", vd, [
      (D(!0), X(_t, null, Ot(e.items, (l, d) => (D(), X("div", {
        key: d,
        class: "flex items-center gap-2"
      }, [
        ct(de(os), {
          id: `${n.form._prefix}-${l.label ?? l}`,
          "model-value": o(l.value ?? l),
          "onUpdate:modelValue": (f) => s(l.value ?? l, f === !0)
        }, null, 8, ["id", "model-value", "onUpdate:modelValue"]),
        ct(de(Ur), {
          for: `${n.form._prefix}-${l.label ?? l}`,
          class: "cursor-pointer"
        }, {
          default: xe(() => [
            qe(he(l.label ?? l), 1)
          ]),
          _: 2
        }, 1032, ["for"])
      ]))), 128))
    ]));
  }
}), Ko = (e, t = {}) => {
  for (const n of Object.keys(e)) {
    const r = e[n];
    r.schema ? Ko(r.schema, t) : t[n] = r.value ?? null;
  }
  return t;
}, Td = (e) => {
  const t = "abcdefghijklmnopqrstuvwxyz";
  let n = "";
  for (let r = 0; r < e; r++)
    n += t.charAt(Math.floor(Math.random() * t.length));
  return n;
}, on = (e) => !!e && typeof e == "object" && !Array.isArray(e) && ("model" in e || "value" in e), qt = (e) => {
  const t = {};
  for (const n of Object.keys(e)) {
    const r = e[n];
    if (r.schema) {
      Ko(r.schema, t);
      continue;
    }
    if (r.component === Sd) {
      t[n] = r.checked ?? [];
      continue;
    }
    const o = r?.fieldset;
    if (o) {
      for (const [s, i] of Object.entries(o))
        on(i) && i.model ? t[i.model] = i.value ?? null : t[s] = on(i) ? i.value ?? null : i;
      continue;
    }
    t[n] = r.value ?? null;
  }
  return t;
}, Rn = (e) => Object.entries(e).map(([t, n]) => {
  const r = n.hasOwnProperty("setup") ? { component: n } : n;
  return {
    name: t,
    definition: r
  };
}), zt = (e) => typeof e == "function" ? e() : Dr(e) ? e.value : e;
function Qd(e = {}, t, n) {
  const r = typeof e == "string", o = r ? n ?? {} : e, s = r ? e : void 0, i = r ? t : void 0, a = zt(o), l = r ? Od(s, i, qt(a)) : Nr(qt(a));
  l._prefix = Td(6);
  const d = I(() => Rn(zt(o)));
  return (typeof o == "function" || Dr(o)) && es(
    d,
    (c) => {
      const m = qt(zt(o));
      for (const b of Object.keys(m))
        b in l || (l[b] = m[b]);
      const h = l.data();
      for (const b of Object.keys(h))
        b !== "_prefix" && !(b in m) && delete l[b];
    },
    { deep: !0 }
  ), {
    elements: d,
    form: l
  };
}
const Ad = { key: 0 }, Rd = ["id"], Pn = /* @__PURE__ */ Xe({
  __name: "Element",
  props: {
    element: {},
    form: {}
  },
  setup(e) {
    const t = e, n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set([
      "component",
      "value",
      "label",
      "description",
      "schema",
      "fieldset",
      "visible",
      "alert",
      "props",
      "events",
      "checked",
      "items"
    ]), o = I(() => {
      const p = t.element.definition?.fieldset;
      if (!p) return null;
      const g = [];
      for (const [_, v] of Object.entries(p)) {
        const T = on(v) && v.model ? v.model : _;
        g.push({ key: _, formKey: T });
      }
      return g;
    }), s = I(() => {
      const p = o.value;
      if (p) {
        const g = {};
        for (const { key: _, formKey: v } of p)
          g[v] = t.form[v];
        return g;
      }
      return { modelValue: t.form[t.element.name] };
    }), i = I(() => {
      const p = t.element.definition, g = p.component?.props, _ = {}, v = (T, S) => {
        g?.hasOwnProperty(T) && (_[T] = S);
      };
      if (_.id = `${t.form._prefix}-${t.element.name}`, v("form", t.form), v("schema", p.schema), v("error", l.value[0] ?? null), v("description", p.description), p.props)
        for (const [T, S] of Object.entries(p.props))
          _[T] = S;
      for (const T of Object.keys(p))
        if (T !== "component" && T !== "props" && T !== "visible" && T !== "alert" && T !== "fieldset" && T !== "schema" && T !== "events" && T !== "description") {
          const S = p[T];
          if (T === "label" && (S === !1 || S === null || S === "")) continue;
          process.env.NODE_ENV !== "production" && !r.has(T) && !g?.hasOwnProperty(T) && !n.has(T) && (n.add(T), console.warn(
            `[inertia-form-builder] "${T}" on element "${t.element.name}" was dropped — the component doesn't declare it as a prop. Put native HTML attributes under \`props: { ${T}: '...' }\` so they fall through to the element.`
          )), v(T, S);
        }
      for (const [T, S] of Object.entries(s.value))
        _[T] = S;
      return _;
    }), a = I(() => {
      const p = o.value, g = t.element.definition.events, _ = (v, T = "modelValue") => {
        const S = {
          [`update:${T}`]: (C) => {
            t.form[v] = C, g?.update && g.update(t.form, v);
          }
        };
        if (g)
          for (const [C, V] of Object.entries(g))
            C !== "update" && (S[C] = () => V(t.form, v));
        return S;
      };
      if (p) {
        const v = {};
        for (const { formKey: T } of p)
          Object.assign(v, _(T, T));
        return v;
      }
      return _(t.element.name);
    }), l = I(() => {
      const p = o.value;
      return p ? p.map(({ formKey: g }) => t.form.errors[g]).filter((g) => g) : [t.form.errors[t.element.name]];
    }), d = I(() => l.value.filter(Boolean).map((p) => ({ message: p }))), f = I(() => (t.element.definition.label || t.element.name).replaceAll("_id", "").replaceAll("_", " ")), c = I(() => !!t.element.definition.schema), m = I(
      () => !!t.element.definition.component?.props?.hasOwnProperty("description")
    ), h = I(() => c.value || m.value ? null : t.element.definition.description || null), b = I(() => {
      const p = t.element.definition.label;
      return p === !1 || p === null || p === "" || t.element.definition.props?.type === "hidden" ? !1 : !c.value;
    }), E = I(() => {
      if (t.element.definition.alert !== void 0) {
        const p = t.element.definition.alert;
        return {
          ...p,
          visible: typeof p.visible == "function" ? p.visible : () => !0
        };
      }
      return null;
    }), y = I(() => {
      const p = t.element.definition.visible;
      return typeof p == "function" ? p(t.form) : !0;
    });
    return (p, g) => y.value ? (D(), X("div", Ad, [
      b.value ? (D(), pe(de(Ur), {
        key: 0,
        for: i.value.id,
        class: "mb-1 block capitalize"
      }, {
        default: xe(() => [
          qe(he(f.value), 1)
        ]),
        _: 1
      }, 8, ["for"])) : ye("", !0),
      (D(), pe(ts(e.element.definition.component), Lr({
        key: e.element.name
      }, i.value, ns(a.value)), null, 16)),
      h.value ? (D(), X("p", {
        key: 1,
        id: `${i.value.id}-description`,
        class: "mt-1.5 whitespace-pre-line text-sm leading-6 text-muted-foreground"
      }, he(h.value), 9, Rd)) : ye("", !0),
      E.value && E.value.visible() ? (D(), pe(de(ss), {
        key: 2,
        variant: "default",
        class: "mt-2 border-warning/50 text-warning dark:border-warning [&>svg]:text-warning"
      }, {
        default: xe(() => [
          ct(de(is), { class: "flex items-center justify-between" }, {
            default: xe(() => [
              qe(he(E.value.text) + " ", 1),
              E.value.actionHref && E.value.actionText ? (D(), pe(de(Ir), {
                key: 0,
                as: "a",
                href: E.value.actionHref,
                target: E.value.externalAction ? "_blank" : void 0,
                variant: "outline",
                size: "sm"
              }, {
                default: xe(() => [
                  qe(he(E.value.actionText), 1)
                ]),
                _: 1
              }, 8, ["href", "target"])) : ye("", !0)
            ]),
            _: 1
          })
        ]),
        _: 1
      })) : ye("", !0),
      !i.value.hasOwnProperty("error") && d.value.length > 0 ? (D(), pe(de(as), {
        key: 3,
        errors: d.value
      }, null, 8, ["errors"])) : ye("", !0)
    ])) : ye("", !0);
  }
}), Pd = { class: "mx-auto mt-6 max-w-md space-y-6" }, xd = { class: "flex justify-end gap-2" }, ep = /* @__PURE__ */ Xe({
  __name: "FormBuilder",
  props: {
    schema: {},
    submit: { default: "Save" }
  },
  setup(e) {
    const t = e, n = I(() => {
      const r = t.schema.elements;
      return "value" in r ? r.value : r;
    });
    return (r, o) => (D(), X("div", Pd, [
      Ft(r.$slots, "default", {}, () => [
        (D(!0), X(_t, null, Ot(n.value, (s) => (D(), pe(Pn, {
          key: s.name,
          element: s,
          form: e.schema.form
        }, null, 8, ["element", "form"]))), 128))
      ]),
      Ft(r.$slots, "actions-wrapper", {
        form: e.schema.form
      }, () => [
        Vt("div", xd, [
          Ft(r.$slots, "actions", {
            form: e.schema.form
          }, () => [
            ct(de(Ir), {
              type: "submit",
              disabled: e.schema.form.processing
            }, {
              default: xe(() => [
                qe(he(e.submit), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ])
        ])
      ])
    ]));
  }
}), tp = /* @__PURE__ */ Xe({
  __name: "Grid",
  props: {
    schema: {},
    form: {}
  },
  setup(e) {
    const t = e, n = I(() => Rn(t.schema)), r = I(() => {
      const o = n.value.length;
      return {
        1: "md:grid-cols-1",
        2: "md:grid-cols-2",
        3: "md:grid-cols-3",
        4: "md:grid-cols-4",
        5: "md:grid-cols-5",
        6: "md:grid-cols-6"
      }[o] ?? `md:grid-cols-${o}`;
    });
    return (o, s) => (D(), X("div", {
      class: rs(["grid gap-x-4 gap-y-6 md:grid-flow-col", r.value])
    }, [
      (D(!0), X(_t, null, Ot(n.value, (i) => (D(), pe(Pn, Lr({
        key: i.name,
        element: i,
        form: e.form
      }, { ref_for: !0 }, o.$attrs), null, 16, ["element", "form"]))), 128))
    ], 2));
  }
}), Cd = { class: "mt-10" }, $d = {
  key: 0,
  class: "mt-1 whitespace-pre-line text-sm leading-6 text-gray-500"
}, jd = { class: "mt-4 space-y-6" }, np = /* @__PURE__ */ Xe({
  __name: "Section",
  props: {
    schema: {},
    form: {},
    heading: {},
    description: {}
  },
  setup(e) {
    const t = e, n = I(() => Rn(t.schema));
    return (r, o) => (D(), X("div", Cd, [
      Vt("label", null, he(e.heading), 1),
      e.description ? (D(), X("p", $d, he(e.description), 1)) : ye("", !0),
      Vt("div", jd, [
        (D(!0), X(_t, null, Ot(n.value, (s) => (D(), pe(Pn, {
          key: s.name,
          element: s,
          form: e.form
        }, null, 8, ["element", "form"]))), 128))
      ])
    ]));
  }
});
export {
  Sd as CheckboxGroup,
  ep as FormBuilder,
  tp as Grid,
  np as Section,
  Qd as useSchema
};
