import { Cn as Flame, Et as toArabicIndic, J as require_jsx_runtime, Ln as BookOpen, Nn as Check, Tn as Download, U as saveCardAsImage, Un as require_react, Wn as __toESM, Xt as TriangleAlert, Yt as Trophy, b as KhatmahPlannerPanel, x as loadKhatmahState } from "./index-DE9t2BKo.js";
import { t as ShieldCheck } from "./shield-check-WcHrvYzA.js";
// src/components/KhatmahChallengePanel.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var TOTAL_PAGES = 604;
function getTodayKey() {
	const d = /* @__PURE__ */ new Date();
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function KhatmahChallengePanel({ onJumpToMushaf }) {
	const [snapshot, setSnapshot] = import_react.useState(() => loadKhatmahState());
	const [copied, setCopied] = import_react.useState(false);
	const todayKey = getTodayKey();
	const completedPages = Math.min(TOTAL_PAGES, Math.max(0, snapshot.currentPage - 1));
	const pct = Math.round(completedPages / TOTAL_PAGES * 100);
	const doneToday = snapshot.lastCompletedDate === todayKey;
	const badges = [
		{
			id: "b-start",
			title: "البداية المباركة",
			desc: "قراءة أول ٥ صفحات من التحدي",
			unlocked: completedPages >= 5
		},
		{
			id: "b-3days",
			title: "ثبات ٣ أيام",
			desc: "المواظبة ٣ أيام متتالية",
			unlocked: snapshot.streakDays >= 3
		},
		{
			id: "b-week",
			title: "همّة أسبوع",
			desc: "الاستمرار ٧ أيام متتالية",
			unlocked: snapshot.streakDays >= 7
		},
		{
			id: "b-quarter",
			title: "ربع القرآن",
			desc: "إتمام ١٥١ صفحة",
			unlocked: completedPages >= 151
		},
		{
			id: "b-half",
			title: "نصف القرآن",
			desc: "إتمام ٣٠٢ صفحة",
			unlocked: completedPages >= 302
		},
		{
			id: "b-complete",
			title: "إتمام الختمة",
			desc: "إكمال ٦٠٤ صفحات بفضل الله",
			unlocked: completedPages >= TOTAL_PAGES
		}
	];
	const handleShare = () => {
		const fresh = loadKhatmahState();
		setSnapshot(fresh);
		const pages = Math.min(TOTAL_PAGES, Math.max(0, fresh.currentPage - 1));
		const sharePct = Math.round(pages / TOTAL_PAGES * 100);
		const text = `تحدي الختمة في يقين\nأنجزت ${toArabicIndic(pages)} من ${toArabicIndic(TOTAL_PAGES)} صفحة (${toArabicIndic(sharePct)}٪)\nسلسلة الالتزام: ${toArabicIndic(fresh.streakDays)} يوم\n\nنسأل الله الثبات والقبول`;
		saveCardAsImage({
			title: "تحدي الختمة القرآنية",
			text,
			source: "يقين · متابعة الختمة اليومية",
			filename: "yaqeen-khatmah-progress"
		}).then((ok) => {
			if (ok) {
				setCopied(true);
				setTimeout(() => setCopied(false), 2e3);
			}
		});
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6 animate-fade-in",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#181A18]/10 dark:border-white/10",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h1", {
					className: "text-2xl sm:text-3xl font-semibold text-[#181A18] dark:text-[#F2EFE9] inline-flex items-center gap-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Trophy, { className: "w-6 h-6 text-[#9A7B3E] dark:text-[#E2C27A]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تحدي الختمة القرآنية" })]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-1.5 text-sm text-[#5E625D] dark:text-[#A5AEA8]",
					children: "تابع إنجازك اليومي، افتح شارات المواظبة، وشارك تقدّمك مع عائلتك لتشجيع بعضكم على الخير."
				})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: handleShare,
					className: "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#14533C] text-white text-xs font-medium hover:bg-[#0f422f] self-start sm:self-auto shrink-0",
					children: [copied ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-4 h-4" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: copied ? "تم حفظ الصورة!" : "حفظ تقدمي كصورة" })]
				})]
			}),
			!doneToday && completedPages < TOTAL_PAGES && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-2xl bg-[#FBF6EA] dark:bg-[#19160E] border border-[#C9B382]/50 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-start gap-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(TriangleAlert, { className: "w-4 h-4 text-[#9A7B3E] dark:text-[#E2C27A] shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-sm font-semibold text-[#181A18] dark:text-[#F5EFE0]",
						children: "لم تُسجّل ورد اليوم بعد"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "text-xs text-[#6B5A32] dark:text-[#CFC6B2] mt-0.5",
						children: [
							"دقائق هادئة تكفي لإنجاز وردك والحفاظ على سلسلة الالتزام (",
							toArabicIndic(snapshot.streakDays),
							" يوم)."
						]
					})] })]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: onJumpToMushaf,
					className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#9A7B3E] text-white text-xs font-medium hover:bg-[#846832] self-start sm:self-center shrink-0",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "ابدأ الورد الآن" })]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
						className: "text-base sm:text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9] inline-flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Flame, { className: "w-4 h-4 text-[#9A7B3E] dark:text-[#E2C27A]" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
							"شارات تحدي الختمة (",
							toArabicIndic(badges.filter((b) => b.unlocked).length),
							" / ",
							toArabicIndic(badges.length),
							")"
						] })]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
						className: "text-xs font-medium text-[#14533C] dark:text-[#66C7A3] tabular-nums",
						children: [
							"إنجازك: ",
							toArabicIndic(pct),
							"٪"
						]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3",
					children: badges.map((badge) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: `rounded-xl border p-4 flex items-start gap-3 transition-colors ${badge.unlocked ? "bg-[#14533C]/8 dark:bg-[#1E5C46]/30 border-[#14533C]/35" : "bg-[#F8F6F1] dark:bg-[#0D1412] border-[#181A18]/8 dark:border-white/8 opacity-70"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: `w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${badge.unlocked ? "bg-[#14533C] text-white" : "bg-[#E5E2D9] dark:bg-white/10 text-[#8E928C]"}`,
							children: /* @__PURE__ */ import_jsx_runtime.jsx(ShieldCheck, { className: "w-4 h-4" })
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9]",
							children: badge.title
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#5E625D] dark:text-[#A5AEA8] mt-0.5",
							children: badge.desc
						})] })]
					}, badge.id))
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				onClick: () => {
					window.setTimeout(() => setSnapshot(loadKhatmahState()), 100);
				},
				children: /* @__PURE__ */ import_jsx_runtime.jsx(KhatmahPlannerPanel, { onJumpToPage: () => onJumpToMushaf() })
			})
		]
	});
}
export { KhatmahChallengePanel };
