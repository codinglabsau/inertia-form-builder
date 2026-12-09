import { useForm as e } from "@inertiajs/vue3";
import { Fragment as t, computed as n, createBlock as r, createCommentVNode as i, createElementBlock as a, createElementVNode as o, createTextVNode as s, createVNode as c, defineComponent as l, isRef as u, mergeProps as d, normalizeClass as f, openBlock as p, renderList as m, renderSlot as h, resolveDynamicComponent as g, toDisplayString as _, toHandlers as v, unref as y, watch as b, withCtx as x } from "vue";
import { Alert as S, AlertDescription as C, Button as w, Checkbox as T, FieldError as E, Label as D } from "@codinglabsau/gooey";
// src/components/elements/CheckboxGroup.vue?vue&type=script&setup=true&lang.ts
var O = { class: "space-y-2" }, k = /* @__PURE__ */ l({
	__name: "CheckboxGroup",
	props: {
		form: {},
		modelValue: {},
		items: {}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: n }) {
		let r = e, i = n, o = (e) => r.modelValue.includes(e), l = (e, t) => {
			let n = t ? [...r.modelValue, e] : r.modelValue.filter((t) => t !== e);
			i("update:modelValue", n);
		};
		return (n, i) => (p(), a("div", O, [(p(!0), a(t, null, m(e.items, (e, t) => (p(), a("div", {
			key: t,
			class: "flex items-center gap-2"
		}, [c(y(T), {
			id: `${r.form._prefix}-${e.label ?? e}`,
			"model-value": o(e.value ?? e),
			"onUpdate:modelValue": (t) => l(e.value ?? e, t === !0)
		}, null, 8, [
			"id",
			"model-value",
			"onUpdate:modelValue"
		]), c(y(D), {
			for: `${r.form._prefix}-${e.label ?? e}`,
			class: "cursor-pointer"
		}, {
			default: x(() => [s(_(e.label ?? e), 1)]),
			_: 2
		}, 1032, ["for"])]))), 128))]));
	}
}), A = (e) => typeof e == "object" && !!e && "component" in e, j = (e) => A(e) ? e : { component: e }, M = (e) => e?.props, N = (e, t = {}) => {
	for (let n of Object.keys(e)) {
		let r = j(e[n]);
		r.schema ? N(r.schema, t) : t[n] = r.value ?? null;
	}
	return t;
}, P = (e) => {
	let t = "";
	for (let n = 0; n < e; n++) t += "abcdefghijklmnopqrstuvwxyz".charAt(Math.floor(Math.random() * 26));
	return t;
}, F = (e) => !!e && typeof e == "object" && !Array.isArray(e) && ("model" in e || "value" in e), I = (e) => {
	let t = {};
	for (let n of Object.keys(e)) {
		let r = j(e[n]);
		if (r.schema) {
			N(r.schema, t);
			continue;
		}
		if (r.component === k) {
			t[n] = r.checked ?? [];
			continue;
		}
		let i = r.fieldset;
		if (i) for (let [e, n] of Object.entries(i)) F(n) && n.model ? t[n.model] = n.value ?? null : t[e] = F(n) ? n.value ?? null : n;
		else t[n] = r.value ?? null;
	}
	return t;
}, L = (e) => Object.entries(e).map(([e, t]) => ({
	name: e,
	definition: j(t)
})), R = (e) => typeof e == "function" ? e() : u(e) ? e.value : e;
function z(t = {}, r, i) {
	let a = typeof t == "string", o = a ? i ?? {} : t, s = I(R(o)), c = a ? e(t, r, s) : e(s);
	c._prefix = P(6);
	let l = n(() => L(R(o)));
	return (typeof o == "function" || u(o)) && b(l, (e) => {
		let t = I(R(o));
		for (let e of Object.keys(t)) e in c || (c[e] = t[e]);
		let n = c.data();
		for (let e of Object.keys(n)) e !== "_prefix" && !(e in t) && delete c[e];
	}, { deep: !0 }), {
		elements: l,
		form: c
	};
}
// src/components/Element.vue?vue&type=script&setup=true&lang.ts
var B = { key: 0 }, V = ["id"], H = /* @__PURE__ */ l({
	__name: "Element",
	props: {
		element: {},
		form: {}
	},
	setup(e) {
		let t = e, o = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set([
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
		]), u = n(() => {
			let e = t.element.definition?.fieldset;
			if (!e) return null;
			let n = [];
			for (let [t, r] of Object.entries(e)) {
				let e = F(r) && r.model ? r.model : t;
				n.push({
					key: t,
					formKey: e
				});
			}
			return n;
		}), f = n(() => {
			let e = u.value;
			if (e) {
				let n = {};
				for (let { key: r, formKey: i } of e) n[i] = t.form[i];
				return n;
			}
			return { modelValue: t.form[t.element.name] };
		}), m = n(() => {
			let e = t.element.definition, n = M(e.component), r = {}, i = (e, t) => {
				n?.hasOwnProperty(e) && (r[e] = t);
			};
			if (r.id = `${t.form._prefix}-${t.element.name}`, i("form", t.form), i("schema", e.schema), i("error", b.value[0] ?? null), i("description", e.description), e.props) for (let [t, n] of Object.entries(e.props)) r[t] = n;
			for (let r of Object.keys(e)) if (r !== "component" && r !== "props" && r !== "visible" && r !== "alert" && r !== "fieldset" && r !== "schema" && r !== "events" && r !== "description") {
				let a = e[r];
				if (r === "label" && (a === !1 || a === null || a === "")) continue;
				process.env.NODE_ENV === "production" || l.has(r) || n?.hasOwnProperty(r) || o.has(r) || (o.add(r), console.warn(`[inertia-form-builder] "${r}" on element "${t.element.name}" was dropped — the component doesn't declare it as a prop. Put native HTML attributes under \`props: { ${r}: '...' }\` so they fall through to the element.`)), i(r, a);
			}
			for (let [e, t] of Object.entries(f.value)) r[e] = t;
			return r;
		}), h = n(() => {
			let e = u.value, n = t.element.definition.events, r = (e, r = "modelValue") => {
				let i = { [`update:${r}`]: (r) => {
					t.form[e] = r, n?.update && n.update(t.form, e);
				} };
				if (n) for (let [r, a] of Object.entries(n)) r !== "update" && (i[r] = () => a(t.form, e));
				return i;
			};
			if (e) {
				let t = {};
				for (let { formKey: n } of e) Object.assign(t, r(n, n));
				return t;
			}
			return r(t.element.name);
		}), b = n(() => {
			let e = u.value;
			return e ? e.map(({ formKey: e }) => t.form.errors[e]).filter((e) => e) : [t.form.errors[t.element.name]];
		}), T = n(() => b.value.filter(Boolean).map((e) => ({ message: e }))), O = n(() => (t.element.definition.label || t.element.name).replaceAll("_id", "").replaceAll("_", " ")), k = n(() => !!t.element.definition.schema), A = n(() => !!M(t.element.definition.component)?.hasOwnProperty("description")), j = n(() => k.value || A.value ? null : t.element.definition.description || null), N = n(() => {
			let e = t.element.definition.label;
			return e === !1 || e === null || e === "" || t.element.definition.props?.type === "hidden" ? !1 : !k.value;
		}), P = n(() => {
			if (t.element.definition.alert !== void 0) {
				let e = t.element.definition.alert;
				return {
					...e,
					visible: typeof e.visible == "function" ? e.visible : () => !0
				};
			}
			return null;
		}), I = n(() => {
			let e = t.element.definition.visible;
			return typeof e != "function" || e(t.form);
		});
		return (t, n) => I.value ? (p(), a("div", B, [
			N.value ? (p(), r(y(D), {
				key: 0,
				for: m.value.id,
				class: "mb-1 block capitalize"
			}, {
				default: x(() => [s(_(O.value), 1)]),
				_: 1
			}, 8, ["for"])) : i("", !0),
			(p(), r(g(e.element.definition.component), d({ key: e.element.name }, m.value, v(h.value)), null, 16)),
			j.value ? (p(), a("p", {
				key: 1,
				id: `${m.value.id}-description`,
				class: "mt-1.5 whitespace-pre-line text-sm leading-6 text-muted-foreground"
			}, _(j.value), 9, V)) : i("", !0),
			P.value && P.value.visible() ? (p(), r(y(S), {
				key: 2,
				variant: "default",
				class: "mt-2 border-warning/50 text-warning dark:border-warning [&>svg]:text-warning"
			}, {
				default: x(() => [c(y(C), { class: "flex items-center justify-between" }, {
					default: x(() => [s(_(P.value.text) + " ", 1), P.value.actionHref && P.value.actionText ? (p(), r(y(w), {
						key: 0,
						as: "a",
						href: P.value.actionHref,
						target: P.value.externalAction ? "_blank" : void 0,
						variant: "outline",
						size: "sm"
					}, {
						default: x(() => [s(_(P.value.actionText), 1)]),
						_: 1
					}, 8, ["href", "target"])) : i("", !0)]),
					_: 1
				})]),
				_: 1
			})) : i("", !0),
			!m.value.hasOwnProperty("error") && T.value.length > 0 ? (p(), r(y(E), {
				key: 3,
				errors: T.value
			}, null, 8, ["errors"])) : i("", !0)
		])) : i("", !0);
	}
}), U = { class: "mx-auto mt-6 max-w-md space-y-6" }, W = { class: "flex justify-end gap-2" }, G = /* @__PURE__ */ l({
	__name: "FormBuilder",
	props: {
		schema: {},
		submit: { default: "Save" }
	},
	setup(e) {
		let i = e, l = n(() => {
			let e = i.schema.elements;
			return "value" in e ? e.value : e;
		});
		return (n, i) => (p(), a("div", U, [h(n.$slots, "default", {}, () => [(p(!0), a(t, null, m(l.value, (t) => (p(), r(H, {
			key: t.name,
			element: t,
			form: e.schema.form
		}, null, 8, ["element", "form"]))), 128))]), h(n.$slots, "actions-wrapper", { form: e.schema.form }, () => [o("div", W, [h(n.$slots, "actions", { form: e.schema.form }, () => [c(y(w), {
			type: "submit",
			disabled: e.schema.form.processing
		}, {
			default: x(() => [s(_(e.submit), 1)]),
			_: 1
		}, 8, ["disabled"])])])])]));
	}
}), K = /* @__PURE__ */ l({
	__name: "Grid",
	props: {
		schema: {},
		form: {}
	},
	setup(e) {
		let i = e, o = n(() => L(i.schema)), s = n(() => {
			let e = o.value.length;
			return {
				1: "md:grid-cols-1",
				2: "md:grid-cols-2",
				3: "md:grid-cols-3",
				4: "md:grid-cols-4",
				5: "md:grid-cols-5",
				6: "md:grid-cols-6"
			}[e] ?? `md:grid-cols-${e}`;
		});
		return (n, i) => (p(), a("div", { class: f(["grid gap-x-4 gap-y-6 md:grid-flow-col", s.value]) }, [(p(!0), a(t, null, m(o.value, (t) => (p(), r(H, d({
			key: t.name,
			element: t,
			form: e.form
		}, { ref_for: !0 }, n.$attrs), null, 16, ["element", "form"]))), 128))], 2));
	}
}), q = { class: "mt-10" }, J = {
	key: 0,
	class: "mt-1 whitespace-pre-line text-sm leading-6 text-gray-500"
}, Y = { class: "mt-4 space-y-6" }, X = /* @__PURE__ */ l({
	__name: "Section",
	props: {
		schema: {},
		form: {},
		heading: {},
		description: {}
	},
	setup(e) {
		let s = e, c = n(() => L(s.schema));
		return (n, s) => (p(), a("div", q, [
			o("label", null, _(e.heading), 1),
			e.description ? (p(), a("p", J, _(e.description), 1)) : i("", !0),
			o("div", Y, [(p(!0), a(t, null, m(c.value, (t) => (p(), r(H, {
				key: t.name,
				element: t,
				form: e.form
			}, null, 8, ["element", "form"]))), 128))])
		]));
	}
});
export { k as CheckboxGroup, G as FormBuilder, K as Grid, X as Section, z as useSchema };
