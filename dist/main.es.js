//#region \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || e((t = { exports: {} }).exports, t), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
		get: ((e) => i[e]).bind(null, d),
		enumerable: !(s = n(i, d)) || s.enumerable
	});
	return e;
}, c = (n, r, a) => (a = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule ? t(a, "default", {
	value: n,
	enumerable: !0
}) : a, n)), l = class {
	static selector = ".code-snippet";
	codeElement;
	constructor(e) {
		this.codeElement = e.lastElementChild, this.codeElement && this.setupCopyButton(e);
	}
	setupCopyButton(e) {
		let t = e.querySelector("[data-action=copy]");
		t && t.addEventListener("click", (e) => this.copy(e));
	}
	async copy(e) {
		e.preventDefault(), this.codeElement && await navigator.clipboard.writeText(this.codeElement.outerText);
	}
}, u = class e {
	static selector = ".selector";
	element;
	static activeClass = "open";
	constructor(e) {
		this.element = e, this.element.querySelector("a.selected")?.addEventListener("click", (e) => this.toggle(e));
	}
	toggle(t) {
		t.preventDefault(), this.element.classList.toggle(e.activeClass);
	}
}, d = class {
	static selector = "immich-gallery";
	constructor(e) {
		e.addEventListener("load", (e) => {
			let t = document.createElement("style");
			t.textContent = "header { display: none!important; } main {padding-top: 0!important}", e.target.contentDocument.head.appendChild(t);
		});
	}
}, f = /* @__PURE__ */ o(((e, t) => {
	function n(e) {
		var t = typeof e;
		return e != null && (t == "object" || t == "function");
	}
	t.exports = n;
})), p = /* @__PURE__ */ o(((e, t) => {
	t.exports = typeof global == "object" && global && global.Object === Object && global;
})), m = /* @__PURE__ */ o(((e, t) => {
	var n = p(), r = typeof self == "object" && self && self.Object === Object && self;
	t.exports = n || r || Function("return this")();
})), h = /* @__PURE__ */ o(((e, t) => {
	var n = m();
	t.exports = function() {
		return n.Date.now();
	};
})), g = /* @__PURE__ */ o(((e, t) => {
	var n = /\s/;
	function r(e) {
		for (var t = e.length; t-- && n.test(e.charAt(t)););
		return t;
	}
	t.exports = r;
})), _ = /* @__PURE__ */ o(((e, t) => {
	var n = g(), r = /^\s+/;
	function i(e) {
		return e && e.slice(0, n(e) + 1).replace(r, "");
	}
	t.exports = i;
})), v = /* @__PURE__ */ o(((e, t) => {
	t.exports = m().Symbol;
})), y = /* @__PURE__ */ o(((e, t) => {
	var n = v(), r = Object.prototype, i = r.hasOwnProperty, a = r.toString, o = n ? n.toStringTag : void 0;
	function s(e) {
		var t = i.call(e, o), n = e[o];
		try {
			e[o] = void 0;
			var r = !0;
		} catch {}
		var s = a.call(e);
		return r && (t ? e[o] = n : delete e[o]), s;
	}
	t.exports = s;
})), b = /* @__PURE__ */ o(((e, t) => {
	var n = Object.prototype.toString;
	function r(e) {
		return n.call(e);
	}
	t.exports = r;
})), x = /* @__PURE__ */ o(((e, t) => {
	var n = v(), r = y(), i = b(), a = "[object Null]", o = "[object Undefined]", s = n ? n.toStringTag : void 0;
	function c(e) {
		return e == null ? e === void 0 ? o : a : s && s in Object(e) ? r(e) : i(e);
	}
	t.exports = c;
})), S = /* @__PURE__ */ o(((e, t) => {
	function n(e) {
		return typeof e == "object" && !!e;
	}
	t.exports = n;
})), C = /* @__PURE__ */ o(((e, t) => {
	var n = x(), r = S(), i = "[object Symbol]";
	function a(e) {
		return typeof e == "symbol" || r(e) && n(e) == i;
	}
	t.exports = a;
})), w = /* @__PURE__ */ o(((e, t) => {
	var n = _(), r = f(), i = C(), a = NaN, o = /^[-+]0x[0-9a-f]+$/i, s = /^0b[01]+$/i, c = /^0o[0-7]+$/i, l = parseInt;
	function u(e) {
		if (typeof e == "number") return e;
		if (i(e)) return a;
		if (r(e)) {
			var t = typeof e.valueOf == "function" ? e.valueOf() : e;
			e = r(t) ? t + "" : t;
		}
		if (typeof e != "string") return e === 0 ? e : +e;
		e = n(e);
		var u = s.test(e);
		return u || c.test(e) ? l(e.slice(2), u ? 2 : 8) : o.test(e) ? a : +e;
	}
	t.exports = u;
})), T = /* @__PURE__ */ o(((e, t) => {
	var n = f(), r = h(), i = w(), a = "Expected a function", o = Math.max, s = Math.min;
	function c(e, t, c) {
		var l, u, d, f, p, m, h = 0, g = !1, _ = !1, v = !0;
		if (typeof e != "function") throw TypeError(a);
		t = i(t) || 0, n(c) && (g = !!c.leading, _ = "maxWait" in c, d = _ ? o(i(c.maxWait) || 0, t) : d, v = "trailing" in c ? !!c.trailing : v);
		function y(t) {
			var n = l, r = u;
			return l = u = void 0, h = t, f = e.apply(r, n), f;
		}
		function b(e) {
			return h = e, p = setTimeout(C, t), g ? y(e) : f;
		}
		function x(e) {
			var n = e - m, r = e - h, i = t - n;
			return _ ? s(i, d - r) : i;
		}
		function S(e) {
			var n = e - m, r = e - h;
			return m === void 0 || n >= t || n < 0 || _ && r >= d;
		}
		function C() {
			var e = r();
			if (S(e)) return w(e);
			p = setTimeout(C, x(e));
		}
		function w(e) {
			return p = void 0, v && l ? y(e) : (l = u = void 0, f);
		}
		function T() {
			p !== void 0 && clearTimeout(p), h = 0, l = m = u = p = void 0;
		}
		function E() {
			return p === void 0 ? f : w(r());
		}
		function D() {
			var e = r(), n = S(e);
			if (l = arguments, u = this, m = e, n) {
				if (p === void 0) return b(m);
				if (_) return clearTimeout(p), p = setTimeout(C, t), y(m);
			}
			return p === void 0 && (p = setTimeout(C, t)), f;
		}
		return D.cancel = T, D.flush = E, D;
	}
	t.exports = c;
})), E = /* @__PURE__ */ c((/* @__PURE__ */ o(((e, t) => {
	var n = T(), r = f(), i = "Expected a function";
	function a(e, t, a) {
		var o = !0, s = !0;
		if (typeof e != "function") throw TypeError(i);
		return r(a) && (o = "leading" in a ? !!a.leading : o, s = "trailing" in a ? !!a.trailing : s), n(e, t, {
			leading: o,
			maxWait: t,
			trailing: s
		});
	}
	t.exports = a;
})))(), 1), D = class e {
	static selector = "nav[jump-list]";
	navigationPoints = [];
	static activeClass = "active";
	constructor(e) {
		this.registerNodes(e), console.log("setup"), window.addEventListener("scroll", (0, E.default)(() => this.updatePosition(), 200, {
			leading: !1,
			trailing: !0
		}));
	}
	registerNodes(e) {
		this.navigationPoints = Array.from(e.getElementsByTagName("a")).map((e) => ({
			navLink: e,
			heading: document.getElementById(e.attributes.href.value.substring(1))
		})).filter((e) => e.heading).toReversed();
	}
	updatePosition() {
		let t = !1;
		for (let n of this.navigationPoints) n.navLink.classList.remove(e.activeClass), t || n.heading.getBoundingClientRect().y <= 60 && (t = !0, n.navLink.classList.add(e.activeClass));
	}
}, O = (e) => {
	document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", e) : e();
}, k = (e) => {
	let t = document.querySelectorAll(e.selector);
	return t.length ? Array.from(t).map((e) => e).map((t) => new e(t)) : [];
};
O(() => {
	window.components = [
		...k(l),
		...k(u),
		...k(d),
		...k(D)
	];
});
//#endregion

//# sourceMappingURL=main.es.js.map