import { J as require_jsx_runtime, Jt as UserRound, Sn as Headphones, Tn as Download, Un as require_react, Wn as __toESM, Zt as Trash2, c as clearOfflineMediaByKind, g as removeOfflineMedia, kn as CircleCheck, n as listOfflineTawasheeh, p as listOfflineMedia, sn as RefreshCw, u as formatBytesAr, yn as Image } from "./index-DE9t2BKo.js";
import { t as Film } from "./film-CiCDHS-4.js";
import { t as HardDrive } from "./hard-drive-BwkHbnMe.js";
// src/components/DownloadsManagerView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function DownloadsManagerView({ onNavigate }) {
	const [mediaRecords, setMediaRecords] = import_react.useState([]);
	const [tawasheehRecords, setTawasheehRecords] = import_react.useState([]);
	const [filter, setFilter] = import_react.useState("all");
	const [loading, setLoading] = import_react.useState(true);
	const loadAll = async () => {
		setLoading(true);
		const [media, taw] = await Promise.all([listOfflineMedia(), listOfflineTawasheeh()]);
		setMediaRecords(media.sort((a, b) => b.downloadedAt - a.downloadedAt));
		setTawasheehRecords(Object.values(taw).sort((a, b) => b.downloadedAt - a.downloadedAt));
		setLoading(false);
	};
	import_react.useEffect(() => {
		loadAll();
	}, []);
	const stats = import_react.useMemo(() => {
		const nature = mediaRecords.filter((r) => r.kind === "nature");
		const occasion = mediaRecords.filter((r) => r.kind === "occasion");
		const shaarawi = mediaRecords.filter((r) => r.kind === "shaarawi");
		const sum = (arr) => arr.reduce((acc, x) => acc + (x.sizeBytes || 0), 0);
		return {
			natureCount: nature.length,
			natureBytes: sum(nature),
			occasionCount: occasion.length,
			occasionBytes: sum(occasion),
			shaarawiCount: shaarawi.length,
			shaarawiBytes: sum(shaarawi),
			tawasheehCount: tawasheehRecords.length,
			tawasheehBytes: sum(tawasheehRecords),
			totalBytes: sum(mediaRecords) + sum(tawasheehRecords),
			totalCount: mediaRecords.length + tawasheehRecords.length
		};
	}, [mediaRecords, tawasheehRecords]);
	const handleDelete = async (rec) => {
		await removeOfflineMedia(rec);
		await loadAll();
	};
	const handleClearKind = async (kind) => {
		await clearOfflineMediaByKind(kind);
		await loadAll();
	};
	const visibleMedia = import_react.useMemo(() => {
		if (filter === "tawasheeh") return [];
		if (filter === "all") return mediaRecords;
		return mediaRecords.filter((r) => r.kind === filter);
	}, [mediaRecords, filter]);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		className: "max-w-6xl mx-auto space-y-6 pb-10",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
				className: "rounded-3xl bg-gradient-to-l from-[#0C2F23] via-[#14533C] to-[#1D6A4E] text-white p-6 sm:p-8 border border-[#E2C27A]/30 shadow-lg flex flex-wrap items-center justify-between gap-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-2 max-w-2xl",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "inline-flex items-center gap-2 text-xs font-semibold text-[#F4D996]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(HardDrive, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "مدير الملفات المحفوظة للعمل دون إنترنت" })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
							className: "text-2xl sm:text-3xl font-bold",
							children: "مدير التنزيلات"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs sm:text-sm text-white/85 leading-relaxed",
							children: "استعرض كل الخلفيات الطبيعية، ومواد المناسبات الإسلامية، ودروس وأدعية الشيخ الشعراوي، والتواشيح المحفوظة فعلياً على جهازك للاستخدام دون إنترنت."
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => void loadAll(),
					className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/15 border border-white/25 text-xs font-semibold hover:bg-white/25",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(RefreshCw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تحديث" })]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
				children: [
					{
						label: "إجمالي المحفوظ",
						value: `${stats.totalCount} ملف`,
						sub: formatBytesAr(stats.totalBytes),
						icon: Download,
						target: "downloads"
					},
					{
						label: "الخلفيات الطبيعية",
						value: `${stats.natureCount} صورة`,
						sub: formatBytesAr(stats.natureBytes),
						icon: Image,
						target: "cards"
					},
					{
						label: "المناسبات الإسلامية",
						value: `${stats.occasionCount} مادة`,
						sub: formatBytesAr(stats.occasionBytes),
						icon: Film,
						target: "cards"
					},
					{
						label: "الشعراوي والتواشيح",
						value: `${stats.shaarawiCount + stats.tawasheehCount} مقطع`,
						sub: formatBytesAr(stats.shaarawiBytes + stats.tawasheehBytes),
						icon: Headphones,
						target: "shaarawi"
					}
				].map((card) => {
					const Icon = card.icon;
					return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => onNavigate(card.target),
						className: "text-right rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-4 hover:border-[#14533C]/40 transition-colors",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx(Icon, { className: "w-5 h-5 text-[#14533C] dark:text-[#66C7A3]" }),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0] mt-2",
								children: card.label
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-lg font-bold text-[#181A18] dark:text-[#F2EFE9] tabular-nums",
								children: card.value
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-[#9A7B3E] dark:text-[#E2C27A] tabular-nums",
								children: card.sub
							})
						]
					}, card.label);
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex flex-wrap gap-2",
					children: [
						{
							id: "all",
							label: "الكل"
						},
						{
							id: "nature",
							label: `خلفيات طبيعية (${stats.natureCount})`
						},
						{
							id: "occasion",
							label: `مناسبات إسلامية (${stats.occasionCount})`
						},
						{
							id: "shaarawi",
							label: `الشيخ الشعراوي (${stats.shaarawiCount})`
						},
						{
							id: "tawasheeh",
							label: `تواشيح (${stats.tawasheehCount})`
						}
					].map((f) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => setFilter(f.id),
						className: `px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${filter === f.id ? "bg-[#14533C] text-white border-[#14533C]" : "bg-white dark:bg-[#121A17] text-[#3F433E] dark:text-[#C5CCC7] border-[#181A18]/12 dark:border-white/12"}`,
						children: f.label
					}, f.id))
				}), (filter === "nature" || filter === "occasion" || filter === "shaarawi") && visibleMedia.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => void handleClearKind(filter),
					className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-300 dark:border-rose-700/50 text-rose-700 dark:text-rose-300 text-xs font-semibold hover:bg-rose-50 dark:hover:bg-rose-950/30",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "حذف ملفات هذا القسم" })]
				})]
			}),
			loading ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "rounded-2xl border border-[#181A18]/10 dark:border-white/10 p-10 text-center text-sm text-[#6B6E68]",
				children: "جارٍ قراءة الملفات المحفوظة..."
			}) : visibleMedia.length === 0 && (filter !== "all" && filter !== "tawasheeh" || tawasheehRecords.length === 0) ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-2xl border border-dashed border-[#181A18]/15 dark:border-white/15 p-10 text-center space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-sm text-[#5E625D] dark:text-[#A5AEA8]",
					children: "لا توجد ملفات محفوظة في هذا التصنيف حتى الآن."
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex flex-wrap justify-center gap-2",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => onNavigate("shaarawi"),
						className: "px-4 py-2 rounded-xl bg-[#14533C] text-white text-xs font-semibold",
						children: "قسم الشيخ الشعراوي"
					})
				})]
			}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-2.5",
				children: [visibleMedia.map((rec) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-4 flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "w-10 h-10 rounded-xl bg-[#14533C]/10 text-[#14533C] dark:text-[#66C7A3] flex items-center justify-center shrink-0",
							children: rec.kind === "nature" ? /* @__PURE__ */ import_jsx_runtime.jsx(Image, { className: "w-5 h-5" }) : rec.kind === "occasion" ? /* @__PURE__ */ import_jsx_runtime.jsx(Film, { className: "w-5 h-5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(UserRound, { className: "w-5 h-5" })
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9] truncate",
								children: rec.title
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-[11px] text-[#6B6E68] dark:text-[#9CA5A0] inline-flex items-center gap-1.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-3 h-3 text-emerald-600" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["محفوظ دون إنترنت · ", formatBytesAr(rec.sizeBytes)] })]
							})]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2 shrink-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => onNavigate(rec.kind === "nature" || rec.kind === "occasion" ? "cards" : "shaarawi"),
							className: "px-3 py-1.5 rounded-lg bg-[#14533C]/10 text-[#14533C] dark:text-[#66C7A3] text-xs font-semibold",
							children: "فتح"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => void handleDelete(rec),
							"aria-label": `حذف ${rec.title}`,
							className: "w-8 h-8 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/30 text-rose-600 flex items-center justify-center",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-4 h-4" })
						})]
					})]
				}, rec.id)), (filter === "all" || filter === "tawasheeh") && tawasheehRecords.map((t) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-4 flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "w-10 h-10 rounded-xl bg-[#9A7B3E]/15 text-[#9A7B3E] dark:text-[#E2C27A] flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Headphones, { className: "w-5 h-5" })
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9] truncate",
								children: t.title
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-[11px] text-[#6B6E68] dark:text-[#9CA5A0]",
								children: [
									"تواشيح · ",
									t.artistName,
									" · ",
									formatBytesAr(t.sizeBytes)
								]
							})]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => onNavigate("tawasheeh"),
						className: "px-3 py-1.5 rounded-lg bg-[#9A7B3E]/15 text-[#8A6A2B] dark:text-[#E2C27A] text-xs font-semibold shrink-0",
						children: "إدارة في التواشيح"
					})]
				}, `taw-${t.id}`))]
			})
		]
	});
}
export { DownloadsManagerView };
