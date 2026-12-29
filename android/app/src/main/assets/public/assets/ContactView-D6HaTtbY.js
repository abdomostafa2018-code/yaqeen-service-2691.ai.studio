import { An as CircleAlert, J as require_jsx_runtime, Un as require_react, Vn as createLucideIcon, Wn as __toESM, kn as CircleCheck } from "./index-DE9t2BKo.js";
import { t as Send } from "./send-RgiiqkAV.js";
import { t as ShieldCheck } from "./shield-check-WcHrvYzA.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MessageSquareHeart = createLucideIcon("message-square-heart", [["path", {
	d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
	key: "18887p"
}], ["path", {
	d: "M7.5 9.5c0 .687.265 1.383.697 1.844l3.009 3.264a1.14 1.14 0 0 0 .407.314 1 1 0 0 0 .783-.004 1.14 1.14 0 0 0 .398-.31l3.008-3.264A2.77 2.77 0 0 0 16.5 9.5 2.5 2.5 0 0 0 12 8a2.5 2.5 0 0 0-4.5 1.5",
	key: "1faxuh"
}]]);
// src/components/ContactView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var TOPICS = [
	{
		id: "suggestion",
		label: "اقتراح وتطوير"
	},
	{
		id: "bug",
		label: "ملاحظة فنية"
	},
	{
		id: "content",
		label: "تصحيح محتوى"
	},
	{
		id: "dua",
		label: "طلب دعاء أو شكر"
	},
	{
		id: "other",
		label: "موضوع آخر"
	}
];
function ContactView() {
	const [name, setName] = import_react.useState("");
	const [topic, setTopic] = import_react.useState("suggestion");
	const [message, setMessage] = import_react.useState("");
	const [status, setStatus] = import_react.useState("idle");
	const [errorMsg, setErrorMsg] = import_react.useState("");
	const handleSubmit = async (e) => {
		e.preventDefault();
		const cleanMessage = message.trim();
		if (cleanMessage.length < 5) {
			setStatus("error");
			setErrorMsg("يرجى كتابة رسالتك (5 أحرف على الأقل).");
			return;
		}
		setStatus("sending");
		setErrorMsg("");
		try {
			const res = await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					name: name.trim(),
					topic,
					message: cleanMessage
				})
			});
			const data = await res.json().catch(() => ({}));
			if (!res.ok) {
				setStatus("error");
				setErrorMsg(data.error || "تعذّر إرسال الرسالة الآن. حاول مرة أخرى بعد قليل.");
				return;
			}
			setStatus("success");
			setName("");
			setMessage("");
			setTopic("suggestion");
		} catch {
			setStatus("error");
			setErrorMsg("تعذّر الاتصال بالخادم. تأكد من الاتصال بالإنترنت وحاول مجدداً.");
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-2xl mx-auto space-y-6 animate-fade-in",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "text-center space-y-2 py-4",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#14533C]/10 dark:bg-[#A7D2C0]/10 text-[#14533C] dark:text-[#A7D2C0] mb-1",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(MessageSquareHeart, { className: "w-7 h-7" })
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "text-2xl sm:text-3xl font-bold text-[#1B1D1B] dark:text-[#F4F1EA]",
					children: "تواصل معنا"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-sm text-[#616760] dark:text-[#A3ACA5] max-w-md mx-auto leading-relaxed",
					children: "نسعد باقتراحاتكم وملاحظاتكم لتحسين يقين / Yaqeen. رسالتك تصل مباشرة وبسرية تامة لإدارة التطبيق."
				})
			]
		}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "rounded-3xl bg-[#FFFFFF] dark:bg-[#131C19] border border-[#E5E0D5] dark:border-[#24322C] p-6 sm:p-8 shadow-sm",
			children: status === "success" ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "text-center py-8 space-y-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-8 h-8" })
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
						className: "text-xl font-bold text-[#1B1D1B] dark:text-[#F4F1EA]",
						children: "تم إرسال رسالتك بنجاح"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-sm text-[#616760] dark:text-[#A3ACA5] max-w-sm mx-auto",
						children: "جزاك الله خيراً على تواصلك معنا. سنقرأ رسالتك بعناية ونعمل على كل ما يفيد الزوار."
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => setStatus("idle"),
						className: "mt-2 px-6 py-2.5 rounded-xl bg-[#14533C] text-white text-sm font-semibold hover:bg-[#0F3F2D] transition-colors cursor-pointer",
						children: "إرسال رسالة أخرى"
					})
				]
			}) : /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
				onSubmit: handleSubmit,
				className: "space-y-5",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
						className: "block text-sm font-semibold text-[#1B1D1B] dark:text-[#F4F1EA] mb-2",
						children: "الاسم (اختياري)"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
						type: "text",
						value: name,
						onChange: (e) => setName(e.target.value),
						maxLength: 80,
						placeholder: "مثال: أبو عبدالله",
						className: "w-full rounded-xl border border-[#E5E0D5] dark:border-[#24322C] bg-[#FAF8F4] dark:bg-[#0F1714] px-4 py-3 text-sm text-[#1B1D1B] dark:text-[#F4F1EA] placeholder:text-[#9CA39B] focus:outline-none focus:ring-2 focus:ring-[#14533C]/40"
					})] }),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
						className: "block text-sm font-semibold text-[#1B1D1B] dark:text-[#F4F1EA] mb-2",
						children: "نوع الرسالة"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "flex flex-wrap gap-2",
						children: TOPICS.map((t) => {
							const active = topic === t.id;
							return /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setTopic(t.id),
								className: `px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer border ${active ? "bg-[#14533C] text-white border-[#14533C] dark:bg-[#A7D2C0] dark:text-[#0B110F] dark:border-[#A7D2C0]" : "bg-[#FAF8F4] dark:bg-[#0F1714] text-[#4A5049] dark:text-[#B9C2BA] border-[#E5E0D5] dark:border-[#24322C] hover:border-[#14533C]/50"}`,
								children: t.label
							}, t.id);
						})
					})] }),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center justify-between mb-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-sm font-semibold text-[#1B1D1B] dark:text-[#F4F1EA]",
							children: "نص الرسالة *"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "text-[11px] text-[#80867F] tabular-nums",
							children: [message.length, " / 2000"]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
						value: message,
						onChange: (e) => setMessage(e.target.value),
						required: true,
						minLength: 5,
						maxLength: 2e3,
						rows: 5,
						placeholder: "اكتب اقتراحك أو ملاحظتك أو طلبك هنا...",
						className: "w-full rounded-xl border border-[#E5E0D5] dark:border-[#24322C] bg-[#FAF8F4] dark:bg-[#0F1714] px-4 py-3 text-sm text-[#1B1D1B] dark:text-[#F4F1EA] placeholder:text-[#9CA39B] focus:outline-none focus:ring-2 focus:ring-[#14533C]/40 resize-none leading-relaxed"
					})] }),
					status === "error" && errorMsg && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 px-4 py-3 text-xs font-medium text-red-700 dark:text-red-300",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleAlert, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: errorMsg })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "submit",
						disabled: status === "sending",
						className: "w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#14533C] hover:bg-[#0F3F2D] disabled:opacity-60 text-white text-sm font-bold transition-colors cursor-pointer",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Send, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: status === "sending" ? "جارٍ الإرسال..." : "إرسال الرسالة" })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center justify-center gap-1.5 text-[11px] text-[#7A8079] dark:text-[#8E9890] pt-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShieldCheck, { className: "w-3.5 h-3.5 text-[#14533C] dark:text-[#A7D2C0]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "الرسائل محفوظة بأمان لدى إدارة التطبيق دون إظهار أي بيانات شخصية." })]
					})
				]
			})
		})]
	});
}
export { ContactView };
