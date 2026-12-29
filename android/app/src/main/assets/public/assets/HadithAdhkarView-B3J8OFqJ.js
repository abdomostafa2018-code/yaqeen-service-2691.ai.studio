import { $t as Star, Bn as ArrowRight, D as getSurahFromDb, E as fetchSingleSurahFull, Et as toArabicIndic, Hn as require_react_dom, J as require_jsx_runtime, L as RUQYAH_GUIDELINES, Ln as BookOpen, Nn as Check, R as RUQYAH_ITEMS, Tn as Download, U as saveCardAsImage, Un as require_react, Wn as __toESM, Wt as X, an as RotateCcw, at as ADHKAR_MORNING, ct as HISN_CHAPTERS, fn as Palette, in as Search, it as ADHKAR_EVENING, jn as ChevronLeft, lt as COMPREHENSIVE_DUAS, ot as ADHKAR_SLEEP, rn as Shield, rt as ADHKAR_AFTER_PRAYER, st as ADHKAR_WAKEUP, ut as HADITH_LIST, vn as LoaderCircle, wt as normalizeArabic, z as ASMA_UL_HUSNA } from "./index-DE9t2BKo.js";
import { t as HandHeart } from "./hand-heart-DaaNVbAT.js";
import { t as Bookmark } from "./bookmark-CIL5rH3p.js";
import { t as ChevronRight } from "./chevron-right-Vq7XZaCW.js";
// src/components/HadithAdhkarView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_runtime = require_jsx_runtime();
var ADHKAR_GROUPS = [
	{
		id: "morning",
		label: "أذكار الصباح",
		items: ADHKAR_MORNING
	},
	{
		id: "evening",
		label: "أذكار المساء",
		items: ADHKAR_EVENING
	},
	{
		id: "after-prayer",
		label: "بعد الصلاة",
		items: ADHKAR_AFTER_PRAYER
	},
	{
		id: "sleep",
		label: "أذكار النوم",
		items: ADHKAR_SLEEP
	},
	{
		id: "wakeup",
		label: "الاستيقاظ",
		items: ADHKAR_WAKEUP
	}
];
var DUA_CATEGORIES = [
	"الكل",
	"المفضلة",
	"قرآنية",
	"نبوية",
	"تفريج الكرب",
	"الهم والحزن",
	"الرزق والعلم",
	"الوالدان والأهل",
	"الشفاء والمغفرة"
];
var TASBIH_PHRASES = [
	"سُبْحَانَ اللَّهِ",
	"الْحَمْدُ لِلَّهِ",
	"اللَّهُ أَكْبَرُ",
	"لَا إِلَهَ إِلَّا اللَّهُ",
	"أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ",
	"لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
	"اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ"
];
function HadithAdhkarView({ activeTab, onChangeTab, onOpenCardMaker, onOpenSurah }) {
	const effectiveTab = activeTab === "adhkar" ? "hisn" : activeTab;
	const [hadithFilter, setHadithFilter] = import_react.useState("all");
	const [hadithSearch, setHadithSearch] = import_react.useState("");
	const [savedHadiths, setSavedHadiths] = import_react.useState(() => {
		try {
			return JSON.parse(localStorage.getItem("yaqeen_saved_hadiths") || "[]");
		} catch {
			return [];
		}
	});
	const [extraHadiths, setExtraHadiths] = import_react.useState(() => {
		try {
			return JSON.parse(localStorage.getItem("yaqeen_fetched_hadiths") || "[]");
		} catch {
			return [];
		}
	});
	const [lookupCol, setLookupCol] = import_react.useState("bukhari");
	const [lookupNum, setLookupNum] = import_react.useState("");
	const [lookupLoading, setLookupLoading] = import_react.useState(false);
	const [lookupMsg, setLookupMsg] = import_react.useState(null);
	const [hisnSearch, setHisnSearch] = import_react.useState("");
	const [hisnCat, setHisnCat] = import_react.useState("الكل");
	const [selectedHisnId, setSelectedHisnId] = import_react.useState(null);
	const [adhkarGroup, setAdhkarGroup] = import_react.useState(null);
	const [counts, setCounts] = import_react.useState({});
	const [tasbihIdx, setTasbihIdx] = import_react.useState(0);
	const [tasbihCount, setTasbihCount] = import_react.useState(0);
	const [duaCat, setDuaCat] = import_react.useState(null);
	const [duaSearch, setDuaSearch] = import_react.useState("");
	const [savedDuas, setSavedDuas] = import_react.useState(() => {
		try {
			return JSON.parse(localStorage.getItem("yaqeen_saved_duas") || "[]");
		} catch {
			return [];
		}
	});
	const [asmaSearch, setAsmaSearch] = import_react.useState("");
	const [activeAsmaNum, setActiveAsmaNum] = import_react.useState(null);
	const [ruqyahModalItem, setRuqyahModalItem] = import_react.useState(null);
	const [ruqyahModalAyahs, setRuqyahModalAyahs] = import_react.useState([]);
	const [ruqyahModalLoading, setRuqyahModalLoading] = import_react.useState(false);
	const [ruqyahModalError, setRuqyahModalError] = import_react.useState(null);
	import_react.useEffect(() => {
		if (!ruqyahModalItem) return;
		const prev = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = prev;
		};
	}, [ruqyahModalItem]);
	const openRuqyahAyahModal = async (item) => {
		if (!item.surahNumber) return;
		setRuqyahModalItem(item);
		setRuqyahModalError(null);
		if (item.ayahs && item.ayahs.length > 0) {
			setRuqyahModalAyahs(item.ayahs);
			setRuqyahModalLoading(false);
			return;
		}
		setRuqyahModalAyahs([]);
		setRuqyahModalLoading(true);
		const from = item.ayahFrom ?? 1;
		const to = item.ayahTo ?? from;
		try {
			let surah = await getSurahFromDb(item.surahNumber);
			if (!surah || surah.isPartial || surah.ayahs.length < to) surah = await fetchSingleSurahFull(item.surahNumber);
			const selected = surah.ayahs.filter((a) => a.numberInSurah >= from && a.numberInSurah <= to).map((a) => ({
				numberInSurah: a.numberInSurah,
				text: a.text
			}));
			if (selected.length === 0) setRuqyahModalError("تعذّر تحميل هذه الآيات الآن.");
			else setRuqyahModalAyahs(selected);
		} catch {
			setRuqyahModalError("تعذّر تحميل الآيات حالياً (تحقق من الاتصال بالإنترنت أو افتح السورة).");
		} finally {
			setRuqyahModalLoading(false);
		}
	};
	const [copiedId, setCopiedId] = import_react.useState(null);
	import_react.useEffect(() => {
		try {
			localStorage.setItem("yaqeen_saved_hadiths", JSON.stringify(savedHadiths));
			localStorage.setItem("yaqeen_saved_duas", JSON.stringify(savedDuas));
			localStorage.setItem("yaqeen_fetched_hadiths", JSON.stringify(extraHadiths));
		} catch {}
	}, [
		savedHadiths,
		savedDuas,
		extraHadiths
	]);
	const handleSaveImage = async (text, id, source, title = "يقين") => {
		if (await saveCardAsImage({
			title,
			text,
			source,
			filename: id
		})) {
			setCopiedId(id);
			setTimeout(() => setCopiedId(null), 1800);
		}
	};
	const toggleSaveHadith = (id) => {
		setSavedHadiths((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
	};
	const toggleSaveDua = (id) => {
		setSavedDuas((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
	};
	const handleLookupHadith = async (e) => {
		e.preventDefault();
		const num = Number(lookupNum.trim());
		if (!num || num < 1 || num > 7600) {
			setLookupMsg("أدخل رقم حديث صحيح (مثال: 1 إلى 7563).");
			return;
		}
		if ([...extraHadiths, ...HADITH_LIST].some((h) => h.collection === lookupCol && h.number === String(num))) {
			setLookupMsg("هذا الحديث موجود بالفعل في القائمة أدناه.");
			return;
		}
		setLookupLoading(true);
		setLookupMsg(null);
		try {
			const res = await fetch(`https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/${lookupCol === "bukhari" ? "ara-bukhari" : "ara-muslim"}/${num}.json`);
			if (!res.ok) throw new Error("notfound");
			const data = await res.json();
			const entry = data?.hadiths?.[0];
			if (!entry?.text) throw new Error("empty");
			const newItem = {
				id: `${lookupCol}-api-${num}`,
				collection: lookupCol,
				collectionLabel: lookupCol === "bukhari" ? "صحيح البخاري" : "صحيح مسلم",
				number: String(num),
				book: data?.metadata?.section?.[String(entry?.reference?.book ?? "")] || "كتاب من الصحيح",
				narrator: "مُسند في الصحيح",
				text: entry.text.trim(),
				benefit: "تم حفظ الحديث محلياً في جهازك للرجوع إليه دون إنترنت."
			};
			setExtraHadiths((prev) => [newItem, ...prev]);
			setHadithFilter(lookupCol);
			setLookupNum("");
			setLookupMsg(`تم جلب وحفظ الحديث رقم ${num} بنجاح.`);
		} catch {
			setLookupMsg("تعذّر جلب الحديث الآن (تأكد من الاتصال بالإنترنت أو صحة رقم الحديث).");
		} finally {
			setLookupLoading(false);
		}
	};
	const filteredHadiths = [...extraHadiths, ...HADITH_LIST].filter((h) => {
		if (hadithFilter === "saved" && !savedHadiths.includes(h.id)) return false;
		if (hadithFilter === "bukhari" && h.collection !== "bukhari" && h.collection !== "muttafaq") return false;
		if (hadithFilter === "muslim" && h.collection !== "muslim" && h.collection !== "muttafaq") return false;
		if (hadithFilter === "muttafaq" && h.collection !== "muttafaq") return false;
		if (hadithSearch.trim()) {
			const q = hadithSearch.trim();
			return h.text.includes(q) || h.book.includes(q) || h.narrator.includes(q) || h.number.includes(q);
		}
		return true;
	});
	const hisnCategories = ["الكل", ...Array.from(new Set(HISN_CHAPTERS.map((c) => c.category)))];
	const filteredHisn = HISN_CHAPTERS.filter((ch) => {
		if (hisnCat !== "الكل" && ch.category !== hisnCat) return false;
		if (hisnSearch.trim()) {
			const q = hisnSearch.trim();
			return ch.title.includes(q) || ch.items.some((i) => i.text.includes(q));
		}
		return true;
	});
	const currentAdhkarGroup = ADHKAR_GROUPS.find((g) => g.id === adhkarGroup) ?? ADHKAR_GROUPS[0];
	const completedAdhkarCount = currentAdhkarGroup.items.filter((item) => (counts[item.id] ?? 0) >= item.repeat).length;
	const filteredDuas = COMPREHENSIVE_DUAS.filter((d) => {
		if (duaCat === "المفضلة" && !savedDuas.includes(d.id)) return false;
		if (duaCat && duaCat !== "الكل" && duaCat !== "المفضلة" && d.category !== duaCat) return false;
		if (duaSearch.trim()) {
			const q = duaSearch.trim();
			return d.title.includes(q) || d.text.includes(q) || d.source.includes(q);
		}
		return true;
	});
	const normalizedAsmaQuery = normalizeArabic(asmaSearch.trim());
	const filteredAsma = ASMA_UL_HUSNA.filter((item) => {
		if (!normalizedAsmaQuery) return true;
		return normalizeArabic(item.name).includes(normalizedAsmaQuery) || normalizeArabic(item.meaning).includes(normalizedAsmaQuery) || String(item.number) === asmaSearch.trim();
	});
	const handleIncrementDhikr = (item) => {
		setCounts((prev) => {
			const current = prev[item.id] ?? 0;
			if (current >= item.repeat) return prev;
			return {
				...prev,
				[item.id]: current + 1
			};
		});
	};
	const resetCurrentAdhkar = () => {
		setCounts((prev) => {
			const next = { ...prev };
			currentAdhkarGroup.items.forEach((item) => {
				delete next[item.id];
			});
			return next;
		});
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-8 animate-fade-in",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#181A18]/10 dark:border-white/10",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
					className: "text-2xl sm:text-3xl font-semibold text-[#181A18] dark:text-[#F2EFE9]",
					children: "الأحاديث وحصن المسلم والأدعية"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-1.5 text-sm text-[#5E625D] dark:text-[#A5AEA8]",
					children: "مختارات صحيحة من البخاري ومسلم مع بحث برقم الحديث، حصن المسلم شاملاً الأذكار الكاملة بعدّاد، والأدعية الجامعة."
				})] }), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "inline-flex items-center p-1 rounded-xl bg-[#EDE9E0] dark:bg-white/10 self-start sm:self-auto flex-wrap gap-0.5",
					children: [
						{
							id: "hadith",
							label: "البخاري ومسلم",
							icon: BookOpen
						},
						{
							id: "hisn",
							label: "حصن المسلم",
							icon: Shield
						},
						{
							id: "duas",
							label: "الأدعية الكاملة",
							icon: HandHeart
						},
						{
							id: "asma",
							label: "أسماء الله الحسنى",
							icon: Star
						},
						{
							id: "ruqyah",
							label: "الرقية الشرعية",
							icon: Shield
						}
					].map((t) => {
						const Icon = t.icon;
						return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => {
								if (t.id === "hisn") {
									setSelectedHisnId(null);
									setAdhkarGroup(null);
								}
								onChangeTab(t.id);
							},
							className: `inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${effectiveTab === t.id ? "bg-white dark:bg-[#192420] text-[#14533C] dark:text-[#66C7A3] shadow-sm" : "text-[#575A55] dark:text-[#B4B9B3] hover:text-[#181A18] dark:hover:text-white"}`,
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Icon, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: t.label })]
						}, t.id);
					})
				})]
			}),
			effectiveTab === "hadith" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-5 space-y-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-col md:flex-row md:items-center justify-between gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex flex-wrap items-center gap-1.5",
							children: [
								{
									id: "all",
									label: "الكل"
								},
								{
									id: "bukhari",
									label: "صحيح البخاري"
								},
								{
									id: "muslim",
									label: "صحيح مسلم"
								},
								{
									id: "muttafaq",
									label: "متفق عليه"
								},
								{
									id: "saved",
									label: `المفضلة (${savedHadiths.length})`
								}
							].map((f) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setHadithFilter(f.id),
								className: `text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors whitespace-nowrap ${hadithFilter === f.id ? "bg-[#14533C] text-white border-[#14533C]" : "border-[#181A18]/12 dark:border-white/12 text-[#4F534E] dark:text-[#B9BFBA] hover:bg-[#F4F1EA] dark:hover:bg-white/5"}`,
								children: f.label
							}, f.id))
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative w-full md:w-64",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 text-[#8E928C] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "search",
								value: hadithSearch,
								onChange: (e) => setHadithSearch(e.target.value),
								placeholder: "ابحث في الأحاديث...",
								className: "w-full pr-9 pl-3 py-2 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm"
							})]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
						onSubmit: handleLookupHadith,
						className: "pt-4 border-t border-[#181A18]/8 dark:border-white/8 flex flex-wrap items-center gap-2.5 text-xs",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-[#575A55] dark:text-[#B4B9B3] font-medium",
								children: "جلب أي حديث برقمِه (يُحفظ دون إنترنت بعد التحميل):"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("select", {
								value: lookupCol,
								onChange: (e) => setLookupCol(e.target.value),
								className: "px-2.5 py-1.5 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "bukhari",
									children: "صحيح البخاري"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "muslim",
									children: "صحيح مسلم"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "number",
								min: 1,
								max: 7600,
								value: lookupNum,
								onChange: (e) => setLookupNum(e.target.value),
								placeholder: "رقم الحديث (مثلاً 255)",
								className: "w-40 px-3 py-1.5 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 tabular-nums"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "submit",
								disabled: lookupLoading,
								className: "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#14533C] text-white font-medium hover:bg-[#0f422f] disabled:opacity-50",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: lookupLoading ? "جارٍ الجلب..." : "تحميل الحديث" })]
							}),
							lookupMsg && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-[#14533C] dark:text-[#66C7A3] font-medium",
								children: lookupMsg
							})
						]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-1 lg:grid-cols-2 gap-4",
					children: filteredHadiths.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "lg:col-span-2 text-center py-10 rounded-2xl border border-dashed border-[#181A18]/15 dark:border-white/15 text-sm text-[#6B6E68]",
						children: "لا توجد أحاديث مطابقة لبحثك أو الفلتر المختار."
					}) : filteredHadiths.map((h) => {
						const isSaved = savedHadiths.includes(h.id);
						return /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
							className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 flex flex-col justify-between",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-wrap items-center justify-between gap-2 text-xs pb-3 border-b border-[#181A18]/6 dark:border-white/6",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "font-semibold text-[#14533C] dark:text-[#66C7A3]",
										children: [
											h.collectionLabel,
											" · حديث ",
											h.number
										]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-[#6B6E68] dark:text-[#9CA5A0]",
										children: h.book
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "mt-3 text-xs text-[#9A7B3E] dark:text-[#E2C27A] font-medium",
									children: [
										"عن ",
										h.narrator,
										":"
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "mt-2 font-editorial text-xl leading-[2] text-[#181A18] dark:text-[#F2EFE9]",
									children: [
										"« ",
										h.text,
										" »"
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "mt-3 text-xs text-[#5E625D] dark:text-[#A5AEA8] leading-relaxed",
									children: h.benefit
								})
							] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "mt-5 pt-3 border-t border-[#181A18]/6 dark:border-white/6 flex items-center justify-between gap-2 text-xs",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => void handleSaveImage(`« ${h.text} »`, h.id, `${h.collectionLabel} · حديث ${h.number}`, "حديث نبوي شريف"),
										className: "inline-flex items-center gap-1 text-[#5E625D] dark:text-[#B4B9B3] hover:text-[#14533C] dark:hover:text-[#66C7A3]",
										children: [copiedId === h.id ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5 text-[#14533C]" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: copiedId === h.id ? "تم الحفظ" : "حفظ كصورة" })]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => onOpenCardMaker(h.text, `${h.collectionLabel} · حديث ${h.number}`),
										className: "inline-flex items-center gap-1 text-[#9A7B3E] dark:text-[#E2C27A] hover:underline",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Palette, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "بطاقة" })]
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => toggleSaveHadith(h.id),
									className: `inline-flex items-center gap-1 ${isSaved ? "text-[#14533C] dark:text-[#66C7A3] font-semibold" : "text-[#8E928C]"}`,
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Bookmark, { className: `w-4 h-4 ${isSaved ? "fill-current" : ""}` }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: isSaved ? "محفوظ" : "حفظ" })]
								})]
							})]
						}, h.id);
					})
				})]
			}),
			effectiveTab === "hisn" && (() => {
				if (adhkarGroup) return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-fade-in",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "lg:col-span-8 space-y-5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => {
											setAdhkarGroup(null);
											window.scrollTo({
												top: 0,
												behavior: "smooth"
											});
										},
										className: "inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-[#EDE9E0] dark:bg-white/10 text-[#14533C] dark:text-[#66C7A3] hover:opacity-90",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "رجوع إلى حصن المسلم" })]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "text-base font-semibold text-[#181A18] dark:text-[#F2EFE9]",
										children: [
											currentAdhkarGroup.label,
											" (",
											toArabicIndic(currentAdhkarGroup.items.length),
											")"
										]
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: resetCurrentAdhkar,
									className: "inline-flex items-center gap-1.5 text-xs text-[#5E625D] dark:text-[#A5AEA8] hover:text-[#14533C]",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
										"إعادة تعيين (",
										completedAdhkarCount,
										"/",
										currentAdhkarGroup.items.length,
										")"
									] })]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex flex-wrap gap-1.5",
								children: ADHKAR_GROUPS.map((g) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => setAdhkarGroup(g.id),
									className: `text-xs sm:text-sm font-medium px-3.5 py-2 rounded-lg border transition-colors whitespace-nowrap ${adhkarGroup === g.id ? "bg-[#14533C] text-white border-[#14533C]" : "bg-white dark:bg-[#121A17] border-[#181A18]/12 dark:border-white/12 text-[#4F534E] dark:text-[#B9BFBA]"}`,
									children: g.label
								}, g.id))
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "h-1.5 rounded-full bg-[#EDE9E0] dark:bg-white/10 overflow-hidden",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "h-full rounded-full bg-[#14533C] dark:bg-[#66C7A3] transition-all duration-300",
									style: { width: `${Math.round(completedAdhkarCount / Math.max(1, currentAdhkarGroup.items.length) * 100)}%` }
								})
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "space-y-3.5",
								children: currentAdhkarGroup.items.map((item) => {
									const current = counts[item.id] ?? 0;
									const done = current >= item.repeat;
									const pct = Math.min(100, Math.round(current / item.repeat * 100));
									return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: `rounded-2xl border p-5 sm:p-6 transition-colors ${done ? "bg-[#14533C]/8 border-[#14533C]/35 dark:bg-[#5DC69F]/10 dark:border-[#5DC69F]/35" : "bg-white dark:bg-[#121A17] border-[#181A18]/10 dark:border-white/10"}`,
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "font-editorial text-xl sm:text-2xl leading-[2] text-[#181A18] dark:text-[#F2EFE9]",
												children: item.text
											}),
											item.virtue && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
												className: "mt-2.5 text-xs text-[#14533C] dark:text-[#66C7A3]",
												children: ["الفضل: ", item.virtue]
											}),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "mt-4 pt-3 border-t border-[#181A18]/6 dark:border-white/6 flex flex-wrap items-center justify-between gap-3",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
													children: item.source
												}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
														type: "button",
														onClick: () => void handleSaveImage(item.text, item.id, `${currentAdhkarGroup.label} · ${item.source}`, "حصن المسلم · الأذكار اليومية"),
														className: "p-2 rounded-lg border border-[#181A18]/10 dark:border-white/10 text-[#5E625D] dark:text-[#B4B9B3] hover:text-[#14533C]",
														"aria-label": "حفظ الذكر كصورة",
														title: "حفظ كصورة بشعار يقين",
														children: copiedId === item.id ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5 text-[#14533C]" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" })
													}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
														type: "button",
														onClick: () => handleIncrementDhikr(item),
														disabled: done,
														className: `relative overflow-hidden min-w-[112px] px-4 py-2 rounded-xl text-sm font-semibold tabular-nums transition-all ${done ? "bg-[#14533C] text-white cursor-default" : "bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#14533C]/35 text-[#14533C] dark:text-[#66C7A3] hover:bg-[#14533C] hover:text-white active:scale-[0.98]"}`,
														children: [!done && pct > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
															className: "absolute inset-y-0 right-0 bg-[#14533C]/15 pointer-events-none",
															style: { width: `${pct}%` }
														}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
															className: "relative",
															children: done ? "اكتمل ✓" : `${current} / ${item.repeat}`
														})]
													})]
												})]
											})
										]
									}, item.id);
								})
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("aside", {
						className: "lg:col-span-4 rounded-2xl bg-[#FBF6EA] dark:bg-[#181611] border border-[#C9B382]/45 p-6 text-center lg:sticky lg:top-24",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs font-medium text-[#8C6C2F] dark:text-[#E2C27A]",
								children: "المسبحة الإلكترونية"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("select", {
								value: tasbihIdx,
								onChange: (e) => {
									setTasbihIdx(Number(e.target.value));
									setTasbihCount(0);
								},
								className: "mt-3 w-full px-3 py-2 rounded-lg bg-white dark:bg-[#12100B] border border-[#C9B382]/40 text-sm text-center",
								children: TASBIH_PHRASES.map((p, i) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: i,
									children: p
								}, p))
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-5 font-editorial text-2xl text-[#1E1A12] dark:text-[#F2EAD8]",
								children: TASBIH_PHRASES[tasbihIdx]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => setTasbihCount((c) => c + 1),
								className: "my-6 mx-auto w-36 h-36 rounded-full bg-[#14533C] text-white shadow-md hover:bg-[#0f422f] active:scale-[0.97] transition-all flex flex-col items-center justify-center",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-4xl font-semibold tabular-nums",
									children: tasbihCount
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[11px] text-white/80 mt-1",
									children: "اضغط للتسبيح"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => setTasbihCount(0),
								className: "inline-flex items-center gap-1.5 text-xs text-[#6B6E68] dark:text-[#B4B9B3] hover:text-[#14533C]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تصفير العدّاد" })]
							})
						]
					})]
				});
				const activeHisnIdx = selectedHisnId ? HISN_CHAPTERS.findIndex((c) => c.id === selectedHisnId) : -1;
				const activeChapter = activeHisnIdx >= 0 ? HISN_CHAPTERS[activeHisnIdx] : null;
				if (activeChapter) {
					const prevCh = activeHisnIdx > 0 ? HISN_CHAPTERS[activeHisnIdx - 1] : null;
					const nextCh = activeHisnIdx < HISN_CHAPTERS.length - 1 ? HISN_CHAPTERS[activeHisnIdx + 1] : null;
					return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-5 animate-fade-in",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => {
										setSelectedHisnId(null);
										window.scrollTo({
											top: 0,
											behavior: "smooth"
										});
									},
									className: "inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-[#121A17] border border-[#181A18]/12 dark:border-white/12 text-xs sm:text-sm font-medium text-[#14533C] dark:text-[#66C7A3] hover:bg-[#14533C]/10",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "رجوع لفهرس حصن المسلم" })]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0] tabular-nums",
									children: [
										"الباب ",
										toArabicIndic(activeHisnIdx + 1),
										" من ",
										toArabicIndic(HISN_CHAPTERS.length)
									]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
								className: "rounded-3xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 sm:p-8 space-y-5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "pb-4 border-b border-[#181A18]/8 dark:border-white/8",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "text-xs text-[#9A7B3E] dark:text-[#E2C27A] font-semibold",
										children: [
											activeChapter.category,
											" · باب رقم ",
											toArabicIndic(activeHisnIdx + 1)
										]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("h2", {
										className: "mt-1 text-xl sm:text-2xl font-semibold text-[#181A18] dark:text-[#F2EFE9]",
										children: activeChapter.title
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "space-y-4",
									children: activeChapter.items.map((item) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "rounded-2xl bg-[#FBF6EA] dark:bg-[#17150F] border border-[#C9B382]/35 p-5 sm:p-6",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "font-editorial text-xl sm:text-2xl leading-[2.1] text-[#14533C] dark:text-[#9BE2C6]",
												children: item.text
											}),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "mt-4 pt-3 border-t border-[#C9B382]/25 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
												children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [item.source, item.repeat > 1 ? ` · يُكرر ${toArabicIndic(item.repeat)} مرات` : ""] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "flex items-center gap-3",
													children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
														type: "button",
														onClick: () => void handleSaveImage(item.text, item.id, `${activeChapter.title} · ${item.source}`, "حصن المسلم"),
														className: "inline-flex items-center gap-1 hover:text-[#14533C] dark:hover:text-[#66C7A3]",
														children: [copiedId === item.id ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5 text-[#14533C]" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: copiedId === item.id ? "تم الحفظ" : "حفظ كصورة" })]
													}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
														type: "button",
														onClick: () => onOpenCardMaker(item.text, `${activeChapter.title} · ${item.source}`),
														className: "inline-flex items-center gap-1 text-[#9A7B3E] dark:text-[#E2C27A] hover:underline",
														children: [/* @__PURE__ */ import_jsx_runtime.jsx(Palette, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "بطاقة" })]
													})]
												})]
											}),
											item.virtue && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
												className: "mt-2.5 text-xs text-[#14533C] dark:text-[#66C7A3]",
												children: ["الفضل: ", item.virtue]
											})
										]
									}, item.id))
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between gap-3",
								children: [prevCh ? /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => {
										setSelectedHisnId(prevCh.id);
										window.scrollTo({
											top: 0,
											behavior: "smooth"
										});
									},
									className: "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#121A17] border border-[#181A18]/12 dark:border-white/12 text-xs sm:text-sm font-medium hover:border-[#14533C]/45",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(ChevronRight, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "truncate max-w-[160px]",
										children: prevCh.title
									})]
								}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {}), nextCh ? /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => {
										setSelectedHisnId(nextCh.id);
										window.scrollTo({
											top: 0,
											behavior: "smooth"
										});
									},
									className: "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#14533C] text-white text-xs sm:text-sm font-medium hover:bg-[#0f422f]",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "truncate max-w-[160px]",
										children: nextCh.title
									}), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-4 h-4" })]
								}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {})]
							})
						]
					});
				}
				return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-8",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "grid grid-cols-1 lg:grid-cols-12 gap-5 items-start",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "lg:col-span-8 space-y-4",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
									className: "text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9]",
									children: "الأذكار اليومية الكاملة (الصباح والمساء والنوم وبعد الصلاة)"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0] mt-0.5",
									children: "اختر قسماً لفتح الأذكار بالعدّاد التفاعلي وشريط التقدم."
								})] })
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
								children: ADHKAR_GROUPS.map((g) => {
									const doneInGroup = g.items.filter((it) => (counts[it.id] ?? 0) >= it.repeat).length;
									return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => {
											setAdhkarGroup(g.id);
											window.scrollTo({
												top: 0,
												behavior: "smooth"
											});
										},
										className: "text-right rounded-2xl bg-[#FBF6EA] dark:bg-[#17150F] border border-[#C9B382]/40 hover:border-[#14533C]/60 p-4 flex items-center justify-between gap-3 transition-all group",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
												className: "text-base font-semibold text-[#181A18] dark:text-[#F2EFE9] group-hover:text-[#14533C] dark:group-hover:text-[#66C7A3]",
												children: g.label
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
												className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0] tabular-nums",
												children: [
													toArabicIndic(g.items.length),
													" ذكراً بعدّاد",
													doneInGroup > 0 ? ` · أتممت ${toArabicIndic(doneInGroup)}` : ""
												]
											})]
										}), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-5 h-5 text-[#8C6C2F] dark:text-[#E2C27A] shrink-0 group-hover:-translate-x-0.5 transition-transform" })]
									}, g.id);
								})
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("aside", {
							className: "lg:col-span-4 rounded-2xl bg-[#FBF6EA] dark:bg-[#181611] border border-[#C9B382]/45 p-5 text-center",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs font-medium text-[#8C6C2F] dark:text-[#E2C27A]",
									children: "المسبحة الإلكترونية"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("select", {
									value: tasbihIdx,
									onChange: (e) => {
										setTasbihIdx(Number(e.target.value));
										setTasbihCount(0);
									},
									className: "mt-2.5 w-full px-3 py-2 rounded-lg bg-white dark:bg-[#12100B] border border-[#C9B382]/40 text-sm text-center",
									children: TASBIH_PHRASES.map((p, i) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: i,
										children: p
									}, p))
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => setTasbihCount((c) => c + 1),
									className: "my-4 mx-auto w-28 h-28 rounded-full bg-[#14533C] text-white shadow-md hover:bg-[#0f422f] active:scale-[0.97] transition-all flex flex-col items-center justify-center",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-3xl font-semibold tabular-nums",
										children: tasbihCount
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-[11px] text-white/80 mt-0.5",
										children: "اضغط للتسبيح"
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => setTasbihCount(0),
									className: "inline-flex items-center gap-1.5 text-xs text-[#6B6E68] dark:text-[#B4B9B3] hover:text-[#14533C]",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تصفير العدّاد" })]
								})
							]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "space-y-5 pt-6 border-t border-[#181A18]/10 dark:border-white/10",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-col md:flex-row md:items-center justify-between gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
									className: "text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9]",
									children: [
										"فهرس حصن المسلم الكامل (",
										toArabicIndic(HISN_CHAPTERS.length),
										" باباً)"
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0] mt-0.5",
									children: "اضغط على أي باب لفتح أذكاره وأدعيته مباشرة في صفحة قراءة مريحة."
								})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "relative w-full md:w-64",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 text-[#8E928C] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "search",
										value: hisnSearch,
										onChange: (e) => setHisnSearch(e.target.value),
										placeholder: "ابحث في أبواب حصن المسلم...",
										className: "w-full pr-9 pl-3 py-2 rounded-lg bg-white dark:bg-[#121A17] border border-[#181A18]/12 dark:border-white/12 text-sm"
									})]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex flex-wrap gap-1.5",
								children: hisnCategories.map((cat) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => setHisnCat(cat),
									className: `text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${hisnCat === cat ? "bg-[#14533C] text-white border-[#14533C]" : "bg-white dark:bg-[#121A17] border-[#181A18]/12 dark:border-white/12 text-[#4F534E] dark:text-[#B9BFBA]"}`,
									children: cat
								}, cat))
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3",
								children: filteredHisn.map((chapter) => {
									const realIdx = HISN_CHAPTERS.findIndex((c) => c.id === chapter.id);
									return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => {
											setSelectedHisnId(chapter.id);
											window.scrollTo({
												top: 0,
												behavior: "smooth"
											});
										},
										className: "group text-right rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 hover:border-[#14533C]/50 hover:shadow-md p-4 flex items-center justify-between gap-3 transition-all",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-center gap-3 min-w-0",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "w-9 h-9 rounded-xl bg-[#14533C]/10 dark:bg-[#5DC69F]/15 text-[#14533C] dark:text-[#66C7A3] text-xs font-bold flex items-center justify-center shrink-0 tabular-nums group-hover:bg-[#14533C] group-hover:text-white transition-colors",
												children: toArabicIndic(realIdx + 1)
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
													className: "text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9] line-clamp-1",
													children: chapter.title
												}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
													className: "text-[11px] text-[#6B6E68] dark:text-[#9CA5A0] mt-0.5 line-clamp-1",
													children: [
														chapter.category,
														" · ",
														toArabicIndic(chapter.items.length),
														" ذكر"
													]
												})]
											})]
										}), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-4 h-4 text-[#8E928C] group-hover:text-[#14533C] shrink-0" })]
									}, chapter.id);
								})
							})
						]
					})]
				});
			})(),
			effectiveTab === "duas" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "space-y-6",
				children: !duaCat && !duaSearch.trim() ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
							className: "text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9]",
							children: [
								"فهرس الأدعية الجامعة (",
								toArabicIndic(COMPREHENSIVE_DUAS.length),
								" دعاءً)"
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0] mt-0.5",
							children: "اختر الباب الذي تريده لقراءة أدعيته مباشرةً دون عناء التصفح الطويل."
						})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative w-full sm:w-64",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 text-[#8E928C] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "search",
								value: duaSearch,
								onChange: (e) => setDuaSearch(e.target.value),
								placeholder: "ابحث في جميع الأدعية...",
								className: "w-full pr-9 pl-3 py-2 rounded-lg bg-white dark:bg-[#121A17] border border-[#181A18]/12 dark:border-white/12 text-sm"
							})]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5",
						children: [DUA_CATEGORIES.filter((c) => c !== "الكل").map((cat) => {
							const count = cat === "المفضلة" ? savedDuas.length : COMPREHENSIVE_DUAS.filter((d) => d.category === cat).length;
							return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => setDuaCat(cat),
								className: "text-right rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 hover:border-[#14533C]/45 p-5 flex items-center justify-between gap-3 transition-colors group",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
										className: "text-base font-semibold text-[#181A18] dark:text-[#F2EFE9] group-hover:text-[#14533C] dark:group-hover:text-[#66C7A3]",
										children: cat
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0] tabular-nums",
										children: [toArabicIndic(count), " دعاءً"]
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-5 h-5 text-[#8E928C] shrink-0 group-hover:-translate-x-0.5 transition-transform" })]
							}, cat);
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => setDuaCat("الكل"),
							className: "text-right rounded-2xl bg-[#FBF6EA] dark:bg-[#181611] border border-[#C9B382]/45 hover:border-[#14533C]/45 p-5 flex items-center justify-between gap-3 transition-colors group",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "text-base font-semibold text-[#1E1A12] dark:text-[#F2EAD8]",
									children: "عرض كل الأدعية"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs text-[#8C6C2F] dark:text-[#E2C27A] tabular-nums",
									children: [toArabicIndic(COMPREHENSIVE_DUAS.length), " دعاءً كاملاً"]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-5 h-5 text-[#9A7B3E] shrink-0 group-hover:-translate-x-0.5 transition-transform" })]
						})]
					})]
				}) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col md:flex-row md:items-center justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => {
								setDuaCat(null);
								setDuaSearch("");
							},
							className: "inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-[#EDE9E0] dark:bg-white/10 text-[#14533C] dark:text-[#66C7A3]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "فهرس الأدعية" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "text-base font-semibold text-[#181A18] dark:text-[#F2EFE9]",
							children: [
								duaCat ?? "نتائج البحث",
								" (",
								toArabicIndic(filteredDuas.length),
								")"
							]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "relative w-full md:w-64",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 text-[#8E928C] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "search",
							value: duaSearch,
							onChange: (e) => setDuaSearch(e.target.value),
							placeholder: "ابحث في الأدعية...",
							className: "w-full pr-9 pl-3 py-2 rounded-lg bg-white dark:bg-[#121A17] border border-[#181A18]/12 dark:border-white/12 text-sm"
						})]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-4",
					children: filteredDuas.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "md:col-span-2 text-center py-10 rounded-2xl border border-dashed border-[#181A18]/15 dark:border-white/15 text-sm text-[#6B6E68]",
						children: "لا توجد أدعية مطابقة لاختيارك."
					}) : filteredDuas.map((dua) => {
						const isSaved = savedDuas.includes(dua.id);
						return /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
							className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 flex flex-col justify-between",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between gap-2 text-xs",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-medium text-[#9A7B3E] dark:text-[#E2C27A]",
										children: dua.category
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-[#6B6E68] dark:text-[#9CA5A0]",
										children: dua.source
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "mt-2 text-base font-semibold text-[#181A18] dark:text-[#F2EFE9]",
									children: dua.title
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "mt-3 font-editorial text-xl sm:text-2xl leading-[2] text-[#14533C] dark:text-[#84D4B5]",
									children: [
										"« ",
										dua.text,
										" »"
									]
								})
							] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "mt-5 pt-3 border-t border-[#181A18]/6 dark:border-white/6 flex items-center justify-between text-xs",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => void handleSaveImage(`« ${dua.text} »`, dua.id, `${dua.title} · ${dua.source}`, "دعاء مأثور"),
										className: "inline-flex items-center gap-1 text-[#5E625D] dark:text-[#B4B9B3] hover:text-[#14533C]",
										children: [copiedId === dua.id ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5 text-[#14533C]" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: copiedId === dua.id ? "تم الحفظ" : "حفظ كصورة" })]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => onOpenCardMaker(dua.text, `${dua.title} · ${dua.source}`),
										className: "inline-flex items-center gap-1 text-[#9A7B3E] dark:text-[#E2C27A] hover:underline",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Palette, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "بطاقة" })]
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => toggleSaveDua(dua.id),
									className: `inline-flex items-center gap-1 ${isSaved ? "text-[#14533C] dark:text-[#66C7A3] font-semibold" : "text-[#8E928C]"}`,
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Bookmark, { className: `w-4 h-4 ${isSaved ? "fill-current" : ""}` }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: isSaved ? "محفوظ" : "حفظ" })]
								})]
							})]
						}, dua.id);
					})
				})] })
			}),
			effectiveTab === "asma" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-2xl bg-[#FBF6EA] dark:bg-[#181611] border border-[#C9B382]/45 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
						className: "text-lg font-semibold text-[#1E1A12] dark:text-[#F2EAD8]",
						children: [
							"أسماء الله الحسنى (",
							ASMA_UL_HUSNA.length,
							" اسماً)"
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-1 text-xs sm:text-sm text-[#5A503C] dark:text-[#DED3BA]",
						children: "«وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا» — جُمعت الأسماء كلها معاً بالأعلى، ومعانيها مرتّبة ومنفصلة بالأسفل."
					})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "relative w-full md:w-72",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 text-[#8E928C] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "search",
							value: asmaSearch,
							onChange: (e) => setAsmaSearch(e.target.value),
							placeholder: "ابحث بالاسم أو المعنى أو الرقم...",
							className: "w-full pr-9 pl-3 py-2 rounded-lg bg-white dark:bg-[#12100B] border border-[#C9B382]/40 text-sm text-[#181A18] dark:text-[#F2EFE9]"
						})]
					})]
				}), filteredAsma.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "text-center py-10 rounded-2xl border border-dashed border-[#181A18]/15 dark:border-white/15 text-sm text-[#6B6E68]",
					children: "لا توجد نتائج مطابقة لبحثك."
				}) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-5 sm:p-6",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center justify-between gap-2 mb-4 pb-3 border-b border-[#181A18]/8 dark:border-white/8",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "text-base font-semibold text-[#181A18] dark:text-[#F2EFE9]",
							children: "الأسماء التسعة والتسعون مجتمعةً"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
							children: "اضغط على أي اسم للانتقال لمعناه بالأسفل"
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2.5",
						children: filteredAsma.map((item) => {
							const isActive = activeAsmaNum === item.number;
							return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => {
									setActiveAsmaNum(item.number);
									document.getElementById(`asma-meaning-${item.number}`)?.scrollIntoView({
										behavior: "smooth",
										block: "center"
									});
								},
								className: `rounded-xl border px-3 py-3 text-center transition-all flex flex-col items-center justify-center gap-1 ${isActive ? "bg-[#14533C] text-white border-[#14533C] shadow-sm" : "bg-[#F8F6F1] dark:bg-[#0D1412] border-[#181A18]/8 dark:border-white/10 hover:border-[#14533C]/45"}`,
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: `text-[10px] font-semibold tabular-nums ${isActive ? "text-[#E2C27A]" : "text-[#9A7B3E] dark:text-[#E2C27A]"}`,
									children: toArabicIndic(item.number)
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: `font-editorial text-2xl font-bold leading-snug ${isActive ? "text-white" : "text-[#14533C] dark:text-[#84D4B5]"}`,
									children: item.name
								})]
							}, item.number);
						})
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 overflow-hidden",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "px-5 sm:px-6 py-4 bg-[#FBF6EA] dark:bg-[#181611] border-b border-[#C9B382]/35",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "text-base font-semibold text-[#1E1A12] dark:text-[#F2EAD8]",
							children: "معاني أسماء الله الحسنى مرتّبةً"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#5A503C] dark:text-[#CFC5B0] mt-0.5",
							children: "مرجع منظّم لأسماء الله ومعانيها بترتيب موحّد في صفوف متناسقة أسفل الصفحة."
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "divide-y divide-[#181A18]/8 dark:divide-white/8",
						children: filteredAsma.map((item) => {
							const copyKey = `asma-${item.number}`;
							const isActive = activeAsmaNum === item.number;
							return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								id: `asma-meaning-${item.number}`,
								className: `px-5 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 transition-colors ${isActive ? "bg-[#14533C]/8 dark:bg-[#1E5C46]/25" : ""}`,
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-start sm:items-center gap-3 min-w-0 flex-1",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "w-7 h-7 rounded-lg bg-[#14533C]/10 dark:bg-[#5DC69F]/15 text-[#14533C] dark:text-[#66C7A3] text-xs font-semibold flex items-center justify-center shrink-0 tabular-nums",
											children: toArabicIndic(item.number)
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "font-editorial text-xl font-bold text-[#14533C] dark:text-[#84D4B5] shrink-0 sm:w-28",
											children: item.name
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "text-sm text-[#4F534E] dark:text-[#C5CBC6] leading-relaxed",
											children: item.meaning
										})
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-3 shrink-0 text-xs self-end sm:self-center",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => void handleSaveImage(`${item.name}\n\n${item.meaning}`, copyKey, `أسماء الله الحسنى · ${toArabicIndic(item.number)}`, "أسماء الله الحسنى"),
										className: "inline-flex items-center gap-1 text-[#5E625D] dark:text-[#B4B9B3] hover:text-[#14533C] dark:hover:text-[#66C7A3]",
										children: [copiedId === copyKey ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5 text-[#14533C]" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: copiedId === copyKey ? "تم الحفظ" : "حفظ كصورة" })]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => onOpenCardMaker(`${item.name}\n${item.meaning}`, `أسماء الله الحسنى · ${item.number}`),
										className: "inline-flex items-center gap-1 text-[#9A7B3E] dark:text-[#E2C27A] hover:underline",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Palette, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "بطاقة" })]
									})]
								})]
							}, item.number);
						})
					})]
				})] })]
			}),
			effectiveTab === "ruqyah" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl bg-[#FBF6EA] dark:bg-[#181611] border border-[#C9B382]/45 p-5 sm:p-6 space-y-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "text-lg font-semibold text-[#181A18] dark:text-[#F5EFE0]",
							children: "آداب وضوابط الرقية الشرعية"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("ul", {
							className: "space-y-1.5 text-sm text-[#4F4736] dark:text-[#DED4BE] list-disc pr-5 leading-relaxed",
							children: RUQYAH_GUIDELINES.map((g) => /* @__PURE__ */ import_jsx_runtime.jsx("li", { children: g }, g))
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "grid grid-cols-1 md:grid-cols-2 gap-4",
						children: RUQYAH_ITEMS.map((item) => {
							const cur = counts[item.id] ?? 0;
							const done = cur >= item.repeat;
							const copyKey = `rq-${item.id}`;
							return /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
								className: `rounded-2xl border p-5 flex flex-col justify-between transition-colors ${done ? "bg-[#14533C]/6 dark:bg-[#162720] border-[#14533C]/35 dark:border-[#5DC69F]/40" : "bg-white dark:bg-[#121A17] border-[#181A18]/10 dark:border-white/10"}`,
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center justify-between gap-2 text-xs",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: `font-semibold ${item.category === "قرآنية" ? "text-[#14533C] dark:text-[#66C7A3]" : "text-[#9A7B3E] dark:text-[#E2C27A]"}`,
											children: [
												"رقية ",
												item.category,
												" · ",
												item.source
											]
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "text-[#6B6E68] dark:text-[#9CA5A0] tabular-nums",
											children: [
												toArabicIndic(item.repeat),
												" ",
												item.repeat === 1 ? "مرة" : "مرات"
											]
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
										className: "mt-2 text-base font-semibold text-[#181A18] dark:text-[#F2EFE9]",
										children: item.title
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: `mt-2.5 leading-relaxed ${item.category === "نبوية" ? "font-editorial text-xl text-[#181A18] dark:text-[#F5EFE0]" : "text-sm text-[#3F433E] dark:text-[#D1D6D0]"}`,
										children: item.text
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "mt-2 text-xs text-[#6B6E68] dark:text-[#9CA5A0] leading-relaxed",
										children: item.summary
									})
								] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "mt-4 pt-3 border-t border-[#181A18]/8 dark:border-white/8 flex flex-wrap items-center justify-between gap-2 text-xs",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											onClick: () => setCounts((prev) => ({
												...prev,
												[item.id]: Math.min(item.repeat, (prev[item.id] ?? 0) + 1)
											})),
											className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors tabular-nums ${done ? "bg-[#14533C] text-white" : "bg-[#F4F1EA] dark:bg-white/10 hover:bg-[#14533C]/15 hover:text-[#14533C]"}`,
											children: [done && /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: done ? "اكتملت" : `قراءة (${toArabicIndic(cur)} / ${toArabicIndic(item.repeat)})` })]
										}), cur > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											onClick: () => setCounts((prev) => {
												const next = { ...prev };
												delete next[item.id];
												return next;
											}),
											className: "text-[#6B6E68] hover:text-[#14533C]",
											"aria-label": "إعادة العداد",
											title: "إعادة العداد",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-3.5 h-3.5" })
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-3",
										children: [
											item.surahNumber && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
												type: "button",
												onClick: () => void openRuqyahAyahModal(item),
												className: "inline-flex items-center gap-1 font-semibold text-[#14533C] dark:text-[#66C7A3] hover:underline",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["عرض ", item.ayahRangeLabel ?? "الآية المقصودة"] })]
											}),
											/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
												type: "button",
												onClick: () => void handleSaveImage(item.text, copyKey, `الرقية الشرعية · ${item.source}`, item.title),
												className: "inline-flex items-center gap-1 text-[#5E625D] dark:text-[#B4B9B3] hover:text-[#14533C]",
												children: [copiedId === copyKey ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5 text-[#14533C]" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: copiedId === copyKey ? "تم الحفظ" : "حفظ كصورة" })]
											}),
											item.category === "نبوية" && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
												type: "button",
												onClick: () => onOpenCardMaker(item.text, `الرقية الشرعية · ${item.source}`),
												className: "inline-flex items-center gap-1 text-[#9A7B3E] dark:text-[#E2C27A] hover:underline",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(Palette, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "بطاقة" })]
											})
										]
									})]
								})]
							}, item.id);
						})
					}),
					ruqyahModalItem && import_react_dom.createPortal(/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						role: "dialog",
						"aria-modal": "true",
						"aria-label": ruqyahModalItem.title,
						className: "fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#121A17] border border-[#181A18]/12 dark:border-white/12 p-6 sm:p-7 space-y-5 shadow-2xl",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-start justify-between gap-3 pb-3 border-b border-[#181A18]/8 dark:border-white/8",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-xs font-medium text-[#9A7B3E] dark:text-[#E2C27A]",
										children: ["الآيات المقصودة فقط · ", ruqyahModalItem.source]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("h3", {
										className: "mt-1 text-lg sm:text-xl font-semibold text-[#181A18] dark:text-[#F2EFE9]",
										children: ruqyahModalItem.title
									})] }), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setRuqyahModalItem(null),
										className: "w-9 h-9 rounded-lg hover:bg-[#F3F0EA] dark:hover:bg-white/10 flex items-center justify-center shrink-0",
										"aria-label": "إغلاق",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-4 h-4" })
									})]
								}),
								ruqyahModalLoading ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "py-12 flex flex-col items-center justify-center gap-3 text-sm text-[#5E625D] dark:text-[#A5AEA8]",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(LoaderCircle, { className: "w-6 h-6 animate-spin text-[#14533C] dark:text-[#66C7A3]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "جاري تحميل الآيات المقصودة..." })]
								}) : ruqyahModalError ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "rounded-xl bg-amber-50 dark:bg-amber-950/35 border border-amber-300/60 p-4 text-sm text-amber-900 dark:text-amber-200",
									children: ruqyahModalError
								}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "rounded-2xl bg-[#FBF6EA] dark:bg-[#17150F] border border-[#C9B382]/40 p-5 sm:p-6",
									children: /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "font-quran text-2xl sm:text-[26px] leading-[2.3] text-[#14533C] dark:text-[#9BE2C6] text-justify",
										children: ruqyahModalAyahs.map((a) => /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
											a.text,
											" ",
											/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												className: "text-lg text-[#9A7B3E] dark:text-[#E2C27A]",
												children: [
													"﴿",
													toArabicIndic(a.numberInSurah),
													"﴾",
													" "
												]
											})
										] }, a.numberInSurah))
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-wrap items-center justify-between gap-2 pt-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-2",
										children: [ruqyahModalAyahs.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											onClick: () => void handleSaveImage(ruqyahModalAyahs.map((a) => `${a.text} ﴿${toArabicIndic(a.numberInSurah)}﴾`).join(" "), "rq-modal-copy", ruqyahModalItem.source, ruqyahModalItem.title),
											className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#14533C] text-white text-xs font-medium hover:bg-[#0f422f]",
											children: [copiedId === "rq-modal-copy" ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: copiedId === "rq-modal-copy" ? "تم حفظ الصورة" : "حفظ كصورة" })]
										}), ruqyahModalItem.surahNumber && onOpenSurah && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											onClick: () => {
												const s = ruqyahModalItem.surahNumber;
												setRuqyahModalItem(null);
												onOpenSurah(s);
											},
											className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#181A18]/15 dark:border-white/15 text-xs font-medium hover:bg-[#F3F0EA] dark:hover:bg-white/10",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "فتح السورة كاملة" })]
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setRuqyahModalItem(null),
										className: "px-4 py-2 rounded-xl border border-[#181A18]/15 dark:border-white/15 text-xs font-medium",
										children: "إغلاق"
									})]
								})
							]
						})
					}), document.body)
				]
			})
		]
	});
}
export { HadithAdhkarView };
