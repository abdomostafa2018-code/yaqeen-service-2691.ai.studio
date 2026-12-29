import { Dn as Clock, J as require_jsx_runtime, Ln as BookOpen, Nn as Check, Tn as Download, U as saveCardAsImage, Un as require_react, V as isCapacitorNative, Wn as __toESM, at as ADHKAR_MORNING, dt as QURANIC_NAFAHAT, en as Sparkles, gn as Map, jn as ChevronLeft, lt as COMPREHENSIVE_DUAS, sn as RefreshCw, tn as Smartphone, ut as HADITH_LIST, wn as FileText } from "./index-DE9t2BKo.js";
import { t as ShieldCheck } from "./shield-check-WcHrvYzA.js";
import { t as HandHeart } from "./hand-heart-DaaNVbAT.js";
// src/components/WidgetAndInfoViews.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function WidgetShowcaseView({ floatingWidgetEnabled, onToggleFloatingWidget, widgetMode, onChangeWidgetMode, nextPrayerLabel = "الصلاة القادمة", nextPrayerCountdown = "—" }) {
	const [localTab, setLocalTab] = import_react.useState(widgetMode ?? "ayah");
	const [idx, setIdx] = import_react.useState(0);
	const [savedImg, setSavedImg] = import_react.useState(false);
	const tab = widgetMode ?? localTab;
	const selectTab = (next) => {
		setLocalTab(next);
		onChangeWidgetMode?.(next);
		setIdx((i) => i + 1);
	};
	import_react.useEffect(() => {
		const id = setInterval(() => {
			setIdx((i) => i + 1);
		}, 12e3);
		return () => clearInterval(id);
	}, []);
	const activeContent = tab === "adhan" ? {
		badge: "الأذان ومواقيت الصلاة",
		text: `${nextPrayerLabel}`,
		subText: `المتبقي للأذان: ${nextPrayerCountdown}`,
		source: "يقين / Yaqeen · متابعة مواقيت الصلاة والأذان"
	} : tab === "ayah" ? {
		badge: "آية قرآنية",
		text: QURANIC_NAFAHAT[idx % QURANIC_NAFAHAT.length].text,
		subText: "",
		source: QURANIC_NAFAHAT[idx % QURANIC_NAFAHAT.length].source
	} : tab === "dua" ? {
		badge: "دعاء مأثور",
		text: COMPREHENSIVE_DUAS[idx % COMPREHENSIVE_DUAS.length].text,
		subText: "",
		source: COMPREHENSIVE_DUAS[idx % COMPREHENSIVE_DUAS.length].source
	} : tab === "hadith" ? {
		badge: "حديث نبوي",
		text: HADITH_LIST[idx % HADITH_LIST.length].text,
		subText: "",
		source: `${HADITH_LIST[idx % HADITH_LIST.length].collectionLabel} · حديث ${HADITH_LIST[idx % HADITH_LIST.length].number}`
	} : {
		badge: "ذكر اليوم",
		text: ADHKAR_MORNING[idx % ADHKAR_MORNING.length].text,
		subText: "",
		source: ADHKAR_MORNING[idx % ADHKAR_MORNING.length].source
	};
	const widgetOptions = [
		{
			id: "adhan",
			label: "ويدجت الأذان والصلاة",
			desc: "يعرض الصلاة القادمة والعد التنازلي",
			icon: Clock
		},
		{
			id: "adhkar",
			label: "ويدجت الأذكار",
			desc: "أذكار الصباح والمساء متجددة تلقائياً",
			icon: Sparkles
		},
		{
			id: "dua",
			label: "ويدجت الأدعية",
			desc: "أدعية قرآنية ونبوية مختارة",
			icon: HandHeart
		},
		{
			id: "hadith",
			label: "ويدجت الأحاديث",
			desc: "أحاديث صحيحة من البخاري ومسلم",
			icon: BookOpen
		},
		{
			id: "ayah",
			label: "ويدجت الآيات",
			desc: "نفحات وآيات قرآنية يومية",
			icon: BookOpen
		}
	];
	const handleSavePreviewImage = async (e) => {
		e.stopPropagation();
		if (await saveCardAsImage({
			title: `يقين / Yaqeen · ${activeContent.badge}`,
			text: activeContent.subText ? `${activeContent.text}\n${activeContent.subText}` : activeContent.text,
			source: activeContent.source,
			filename: `yaqeen-widget-${tab}`
		})) {
			setSavedImg(true);
			setTimeout(() => setSavedImg(false), 1600);
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6 animate-fade-in",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "pb-4 border-b border-[#181A18]/10 dark:border-white/10",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h1", {
					className: "text-2xl sm:text-3xl font-semibold text-[#181A18] dark:text-[#F2EFE9] inline-flex items-center gap-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Smartphone, { className: "w-6 h-6 text-[#14533C] dark:text-[#66C7A3]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "ويدجت يقين للشاشة والخلفية" })]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-1.5 text-sm text-[#5E625D] dark:text-[#A5AEA8]",
					children: "اختر نوع الويدجت (للأذان أو الأذكار أو الأدعية أو الأحاديث أو الآيات). اضغط على بطاقة الويدجت نفسها لتغيير المحتوى فوراً."
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5",
				children: widgetOptions.map((opt) => {
					const Icon = opt.icon;
					const active = tab === opt.id;
					return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => selectTab(opt.id),
						className: `text-right rounded-2xl border p-3.5 transition-all space-y-1 ${active ? "bg-[#14533C] text-white border-[#14533C] shadow-md" : "bg-white dark:bg-[#121A17] border-[#181A18]/10 dark:border-white/10 hover:border-[#14533C]/45"}`,
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx(Icon, { className: `w-4 h-4 ${active ? "text-[#E2C27A]" : "text-[#14533C] dark:text-[#66C7A3]"}` }),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs font-semibold",
								children: opt.label
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: `text-[10px] leading-snug ${active ? "text-white/80" : "text-[#6B6E68] dark:text-[#9CA5A0]"}`,
								children: opt.desc
							})
						]
					}, opt.id);
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: onToggleFloatingWidget,
					className: `px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${floatingWidgetEnabled ? "bg-[#D4B46E] text-[#111A16] border-[#D4B46E]" : "bg-[#14533C] text-white border-[#14533C]"}`,
					children: floatingWidgetEnabled ? "إخفاء الويدجت العائم داخل يقين" : "تفعيل الويدجت العائم على الشاشة"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
					children: "اضغط على البطاقة بالأسفل أو على الويدجت العائم لتغيير الآية أو الحديث أو الدعاء مباشرة."
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("section", {
				className: "rounded-3xl bg-gradient-to-br from-[#0A2018] via-[#123A2B] to-[#0D211B] p-6 sm:p-10 text-white shadow-xl border border-[#E2C27A]/35",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					role: "button",
					tabIndex: 0,
					onClick: () => setIdx((i) => i + 1),
					onKeyDown: (e) => {
						if (e.key === "Enter" || e.key === " ") {
							e.preventDefault();
							setIdx((i) => i + 1);
						}
					},
					className: "max-w-lg mx-auto rounded-3xl bg-black/35 hover:bg-black/45 active:scale-[0.99] transition-all cursor-pointer backdrop-blur-md border border-white/20 p-6 space-y-4 select-none",
					title: "اضغط لتغيير المحتوى",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between text-xs text-[#E2C27A]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "font-semibold",
								children: ["يقين · ", activeContent.badge]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: (e) => void handleSavePreviewImage(e),
									className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px]",
									title: "حفظ كصورة بشعار يقين",
									children: [savedImg ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: savedImg ? "تم الحفظ" : "صورة" })]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: (e) => {
										e.stopPropagation();
										setIdx((i) => i + 1);
									},
									className: "p-1.5 rounded-lg bg-white/10 hover:bg-white/20",
									title: "تحديث المحتوى",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(RefreshCw, { className: "w-3.5 h-3.5" })
								})]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: tab === "ayah" ? "font-quran text-2xl leading-[1.9]" : "font-editorial text-xl sm:text-2xl leading-[1.9]",
							children: tab === "ayah" ? `﴿ ${activeContent.text} ﴾` : tab === "adhan" ? activeContent.text : `« ${activeContent.text} »`
						}),
						activeContent.subText && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-lg font-bold text-[#E2C27A] tabular-nums",
							children: activeContent.subText
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-2 text-xs text-white/75 pt-1 border-t border-white/10",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: activeContent.source }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-[10px] text-[#E2C27A]/90",
								children: "اضغط هنا للتالي ↻"
							})]
						})
					]
				})
			}),
			!isCapacitorNative() && /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-5 sm:p-6 space-y-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "text-base sm:text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9]",
						children: "إضافة «يقين» واختصاراته إلى الشاشة الرئيسية على الهاتف"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-1 md:grid-cols-2 gap-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/8 dark:border-white/8 p-4 space-y-1.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
								className: "font-semibold text-sm text-[#14533C] dark:text-[#66C7A3]",
								children: "هواتف أندرويد (Chrome / Edge)"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs sm:text-sm text-[#5E625D] dark:text-[#A5AEA8] leading-relaxed",
								children: [
									"افتح قائمة المتصفح (⋮) واختر «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق». بعدها يظهر يقين كأيقونة على شاشتك مع اختصارات سريعة لـ ",
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "الأذان والمواقيت، الأذكار، الأدعية، والأحاديث" }),
									" عند الضغط المطوّل على الأيقونة."
								]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/8 dark:border-white/8 p-4 space-y-1.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
								className: "font-semibold text-sm text-[#14533C] dark:text-[#66C7A3]",
								children: "هواتف iPhone (Safari)"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs sm:text-sm text-[#5E625D] dark:text-[#A5AEA8] leading-relaxed",
								children: "اضغط زر المشاركة ثم اختر «إضافة إلى الشاشة الرئيسية» ليُفتح يقين بملء الشاشة مع الويدجت العائم القابل للتبديل بين الأذان والأذكار والأدعية والأحاديث والآيات."
							})]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0] leading-relaxed",
						children: "ملاحظة صريحة: إضافة ويدجت خارجي مباشر في خلفية نظام أندرويد أو iOS خارج المتصفح يتطلب تطبيقاً أصلياً مثبتاً من المتاجر الرسمية (Google Play / App Store)، ولهذا يتيح لك يقين إضافة اختصاراته للشاشة الرئيسية مع ويدجت عائم متجدد بالضغط عليه."
					})
				]
			})
		]
	});
}
function StaticInfoViews({ page, onNavigate }) {
	if (page === "sitemap") return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6 animate-fade-in",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "pb-4 border-b border-[#181A18]/10 dark:border-white/10",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("h1", {
				className: "text-2xl sm:text-3xl font-semibold text-[#181A18] dark:text-[#F2EFE9] inline-flex items-center gap-2.5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Map, { className: "w-6 h-6 text-[#14533C] dark:text-[#66C7A3]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "خريطة الموقع" })]
			})
		}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3",
			children: [
				{
					label: "الرئيسية ومواقيت الصلاة",
					route: "home"
				},
				{
					label: "استمع للقرآن الكريم (مصر والسعودية ومحمد عبادة)",
					route: "listen"
				},
				{
					label: "تواشيح وابتهالات (طوبار والنقشبندي بدون نت)",
					route: "tawasheeh"
				},
				{
					label: "المناسبات القادمة (عد تنازلي حي)",
					route: "occasions"
				},
				{
					label: "كتب السنن النبوية (الأمهات التسع)",
					route: "sunnah"
				},
				{
					label: "المصحف الشريف والصوتيات",
					route: "mushaf"
				},
				{
					label: "تعلم القرآن الكريم (الخطط والمواضيع)",
					route: "learn"
				},
				{
					label: "الأربعين النووية",
					route: "nawawi"
				},
				{
					label: "أدوات القرآن الكريم",
					route: "tools"
				},
				{
					label: "اختبر معلوماتك في القرآن الكريم",
					route: "quran-quiz"
				},
				{
					label: "الأحاديث والأذكار والرقية وأسماء الله",
					route: "hadith-adhkar"
				},
				{
					label: "الدعاء للمتوفي والصدقة الجارية",
					route: "deceased"
				},
				{
					label: "القصص الدينية الكاملة",
					route: "stories"
				},
				{
					label: "التقويم الهجري والأئمة الأربعة",
					route: "calendar"
				},
				{
					label: "صانع البطاقات والفيديو الديني",
					route: "cards"
				},
				{
					label: "إذاعات القرآن الكريم المباشرة",
					route: "radio"
				},
				{
					label: "المسبحة الإلكترونية",
					route: "tasbih"
				},
				{
					label: "مسابقة رمضان المتواصلة",
					route: "ramadan-quiz"
				},
				{
					label: "تحدي الختمة القرآنية",
					route: "khatmah"
				},
				{
					label: "مساجد قريبة منك",
					route: "mosques"
				},
				{
					label: "اسأل يقين",
					route: "ask-ai"
				},
				{
					label: "تعليم الصلاة والقبلة والأذان",
					route: "prayer-guide"
				},
				{
					label: "عاداتي والزكاة ويوم الجمعة",
					route: "habits"
				},
				{
					label: "ويدجت يقين للشاشة",
					route: "widget"
				},
				{
					label: "الإعدادات والتنبيهات",
					route: "settings"
				}
			].map((l) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
				type: "button",
				onClick: () => onNavigate(l.route),
				className: "text-right rounded-xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 hover:border-[#14533C]/45 px-4 py-3.5 flex items-center justify-between gap-2 transition-colors",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "text-sm font-medium text-[#181A18] dark:text-[#F2EFE9]",
					children: l.label
				}), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-4 h-4 text-[#8E928C] shrink-0" })]
			}, l.route))
		})]
	});
	if (page === "privacy") return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-5 animate-fade-in max-w-3xl",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "pb-4 border-b border-[#181A18]/10 dark:border-white/10",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("h1", {
				className: "text-2xl sm:text-3xl font-semibold text-[#181A18] dark:text-[#F2EFE9] inline-flex items-center gap-2.5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShieldCheck, { className: "w-6 h-6 text-[#14533C] dark:text-[#66C7A3]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "سياسة الخصوصية" })]
			})
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 space-y-4 text-sm text-[#4F534E] dark:text-[#C5CBC6] leading-8",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "يحترم موقع «يقين / Yaqeen» خصوصيتك بالكامل. يتم حفظ تفضيلاتك المحلية — مثل المدينة، سجل الصلوات، المسبحة، المحادثات، وبطاقات الصدقة الجارية والصور التي تختارها — على جهازك فقط داخل مساحة التخزين المحلية للمتصفح." }),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "لا نبيع بياناتك ولا نشاركها مع أي طرف ثالث ولا نعرض إعلانات تجارية مدفوعة." }),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "عند استخدام خدمة الموقع الجغرافي (GPS) لتحديد القبلة أو مواقيت الصلاة أو المساجد القريبة، يُستخدم الموقع مباشرةً فقط لإجراء الحساب ولا يتم تخزينه على خوادم إعلانية." })
			]
		})]
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-5 animate-fade-in max-w-3xl",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "pb-4 border-b border-[#181A18]/10 dark:border-white/10",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("h1", {
				className: "text-2xl sm:text-3xl font-semibold text-[#181A18] dark:text-[#F2EFE9] inline-flex items-center gap-2.5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(FileText, { className: "w-6 h-6 text-[#14533C] dark:text-[#66C7A3]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "الشروط والأحكام" })]
			})
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 space-y-4 text-sm text-[#4F534E] dark:text-[#C5CBC6] leading-8",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "جميع أقسام موقع «يقين / Yaqeen» متاحة مجاناً لوجه الله تعالى للعلم والعبادة والتذكير بالخير." }),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "نحرص على تحرّي الدقة في الآيات القرآنية والأحاديث النبوية ومواقيت الصلاة الفلكية، ومع ذلك في الفتاوى الشخصية الدقيقة أو الحالات الخاصة يُرجى دائماً مراجعة دور الإفتاء المعتمدة وأهل العلم الثقات." }),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "يُمنع استخدام الموقع أو أدوات التصميم فيه لأي غرض مخالف للشرع أو يسيء للغير." })
			]
		})]
	});
}
export { StaticInfoViews, WidgetShowcaseView };
