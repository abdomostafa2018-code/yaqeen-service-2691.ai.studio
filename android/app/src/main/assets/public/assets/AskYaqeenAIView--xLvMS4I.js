import { An as CircleAlert, B as useOnlineStatus, Gt as WifiOff, J as require_jsx_runtime, Nn as Check, Tn as Download, U as saveCardAsImage, Un as require_react, Wn as __toESM, an as RotateCcw, en as Sparkles } from "./index-DE9t2BKo.js";
import { t as Send } from "./send-RgiiqkAV.js";
// src/components/AskYaqeenAIView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var OFFLINE_FAQS = [
	{
		keywords: [
			"حفظ",
			"القرآن",
			"خطة",
			"ختمة"
		],
		question: "كيف أبدأ في حفظ القرآن الكريم بخطة سهلة وثابتة؟",
		answer: "ابدأ بمقدار صغير ثابت يومياً (نصف صفحة أو ٣ إلى ٥ آيات بعد الفجر)، واستمع للآيات بصوت قارئ متقن قبل الحفظ لتصحيح النطق، وكرّر كل آية ١٠ مرات ثم اربطها بما قبلها، واجعل يومياً وقتاً للمراجعة يساوي ضعف الجديد."
	},
	{
		keywords: [
			"الضحى",
			"ضحى",
			"صلاة الضحى"
		],
		question: "ما فضل صلاة الضحى ومتى يبدأ وقتها وينتهي؟",
		answer: "صلاة الضحى صدقة عن كل مفصل من مفاصل الجسد، وأقلها ركعتان وتصل إلى ثمانٍ أو أكثر. يبدأ وقتها بعد شروق الشمس بنحو ١٥–٢٠ دقيقة، وينتهي قبل دخول وقت الظهر بنحو ١٠–١٥ دقيقة، وأفضلها حين تشتد حرارة الشمس."
	},
	{
		keywords: [
			"الزكاة",
			"الصدقة",
			"زكاة",
			"صدقة",
			"الفرق"
		],
		question: "ما الفرق بين الزكاة والصدقة؟",
		answer: "الزكاة ركن واجب من أركان الإسلام لها نصاب وحول ومقدار محدد (غالباً ٢.٥٪) ومصارف معينة، أما الصدقة فمستحبة وتجوز في أي وقت وبأي قدر ولو بكلمة طيبة أو ابتسامة، وتصرف على سائر وجوه الخير."
	},
	{
		keywords: [
			"الخشوع",
			"خشوع",
			"صلاة",
			"سرحان"
		],
		question: "كيف أحافظ على الخشوع في الصلاة؟",
		answer: "استعد للصلاة بالوضوء المتقن وترك الشواغل قبل التكبير، وتأمّل معاني الفاتحة والأذكار وأنت تقرؤها ببطء، واجعل نظرك لموضع سجودك، واستحضر أنك تقف بين يدي الله الذي يرد عليك في كل آية من الفاتحة."
	},
	{
		keywords: [
			"قصر",
			"مسافر",
			"السفر",
			"جمع"
		],
		question: "ما هو حكم قصر الصلاة للمسافر؟",
		answer: "يُسنّ للمسافر الذي ينوي مسافة سفر (تقدّر بنحو ٨٠ كم فأكثر عند جمهور الفقهاء) قصر الصلاة الرباعية (الظهر والعصر والعشاء) إلى ركعتين، ويجوز له الجمع بين الظهر والعصر وبين المغرب والعشاء، بينما لا تُقصر الفجر والمغرب."
	},
	{
		keywords: [
			"أذكار",
			"اذكار",
			"ذكر",
			"أجر",
			"قصيرة"
		],
		question: "اذكر لي أذكاراً قصيرة لها أجر عظيم.",
		answer: "• «سبحان الله وبحمده، سبحان الله العظيم» (خفيفتان على اللسان ثقيلتان في الميزان).\n• «لا حول ولا قوة إلا بالله» (كنز من كنوز الجنة).\n• «سبحان الله والحمد لله ولا إله إلا الله والله أكبر».\n• الصلاة على النبي ﷺ (من صلى عليه واحدة صلى الله عليه عشراً).\n• «لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير»."
	},
	{
		keywords: [
			"الوضوء",
			"وضوء",
			"تيمم"
		],
		question: "ما هي فرائض الوضوء الأساسية؟",
		answer: "فرائض الوضوء الأساسية: النية، غسل الوجه (مع المضمضة والاستنشاق عند الحنابلة)، غسل اليدين إلى المرفقين، مسح الرأس، غسل الرجلين إلى الكعبين، والترتيب والموالاة."
	},
	{
		keywords: [
			"الاستخارة",
			"استخارة",
			"صلاة الاستخارة"
		],
		question: "كيف أصلي صلاة الاستخارة؟",
		answer: "تتوضأ وتصلي ركعتين من غير الفريضة في أي وقت غير وقت الكراهة، وبعد السلام تثني على الله وتصلي على النبي ﷺ ثم تقرأ دعاء الاستخارة المعروف: «اللهم إني أستخيرك بعلمك وأستقدرك بقدرتك...» وتسمي حاجتك، ثم تمضي في الأمر وتثق بتيسير الله."
	},
	{
		keywords: [
			"توبة",
			"التوبة",
			"استغفار",
			"ذنب"
		],
		question: "ما هي شروط التوبة الصادقة؟",
		answer: "للتوبة النصوح ٣ شروط: الإقلاع عن الذنب فوراً، والندم الصادق على فعله، والعزم على عدم العودة إليه. وإذا كان الذنب متعلقاً بحق أحد من الناس فيُضاف شرط رابع وهو رد الحق أو طلب المسامحة."
	},
	{
		keywords: [
			"جمعة",
			"الجمعة",
			"الكهف"
		],
		question: "ما أبرز سنن يوم الجمعة؟",
		answer: "من أبرز سنن يوم الجمعة: الاغتسال والتطيب ولبس أحسن الثياب، التبكير لصلاة الجمعة، قراءة سورة الكهف، الإكثار من الصلاة على النبي ﷺ، وتحرّي ساعة الإجابة خاصة في آخر ساعة قبل المغرب."
	},
	{
		keywords: [
			"صيام",
			"الصيام",
			"رمضان",
			"قضاء"
		],
		question: "ما أبرز آداب الصيام وسننه؟",
		answer: "تعجيل الفطر وتأخير السحور ولو بجرعة ماء، الدعاء عند الإفطار، حفظ اللسان والسمع والبصر عن اللغو والأذى، الإكثار من قراءة القرآن والصدقة، والإكثار من الذكر والاستغفار."
	},
	{
		keywords: [
			"رقية",
			"الرقية",
			"حسد",
			"تحصين"
		],
		question: "كيف أرقي نفسي وأهلي؟",
		answer: "اقرأ الفاتحة وآية الكرسي وأواخر سورة البقرة وسور الإخلاص والفلق والناس (٣ مرات) مع النفث الخفيف والمسح على الجسد، وقل: «بسم الله أرقيك من كل شيء يؤذيك...»، وحافظ على أذكار الصباح والمساء يومياً."
	}
];
function findOfflineFaq(query) {
	const normalized = query.trim().toLowerCase();
	if (!normalized) return null;
	let best = null;
	let bestScore = 0;
	for (const entry of OFFLINE_FAQS) {
		let score = 0;
		for (const kw of entry.keywords) if (normalized.includes(kw.toLowerCase())) score += 2;
		if (normalized === entry.question.trim().toLowerCase()) score += 10;
		if (score > bestScore) {
			bestScore = score;
			best = entry;
		}
	}
	return bestScore > 0 ? best : null;
}
var STARTER_QUESTIONS = [
	"كيف أبدأ في حفظ القرآن الكريم بخطة سهلة وثابتة؟",
	"ما فضل صلاة الضحى ومتى يبدأ وقتها وينتهي؟",
	"ما الفرق بين الزكاة والصدقة؟",
	"كيف أحافظ على الخشوع في الصلاة؟",
	"ما هو حكم قصر الصلاة للمسافر؟",
	"اذكر لي أذكاراً قصيرة لها أجر عظيم."
];
var ASK_STORAGE_KEY = "yaqeen_ask_chat_history_v2";
function AskYaqeenAIView() {
	const isOnline = useOnlineStatus();
	const [messages, setMessages] = import_react.useState(() => {
		try {
			const raw = localStorage.getItem(ASK_STORAGE_KEY);
			if (raw) {
				const parsed = JSON.parse(raw);
				if (Array.isArray(parsed)) return parsed;
			}
		} catch {}
		return [];
	});
	const [input, setInput] = import_react.useState("");
	const [loading, setLoading] = import_react.useState(false);
	const [errorMsg, setErrorMsg] = import_react.useState(null);
	const [copiedId, setCopiedId] = import_react.useState(null);
	const bottomRef = import_react.useRef(null);
	import_react.useEffect(() => {
		try {
			localStorage.setItem(ASK_STORAGE_KEY, JSON.stringify(messages.slice(-80)));
		} catch {}
	}, [messages]);
	import_react.useEffect(() => {
		bottomRef.current?.scrollIntoView({
			behavior: "smooth",
			block: "end"
		});
	}, [messages.length, loading]);
	const sendQuestion = async (rawText) => {
		const trimmed = rawText.trim();
		if (!trimmed || loading) return;
		const userMsg = {
			id: `u-${Date.now()}`,
			role: "user",
			text: trimmed
		};
		const nextMessages = [...messages, userMsg];
		setMessages(nextMessages);
		setInput("");
		setErrorMsg(null);
		if (!isOnline) {
			const match = findOfflineFaq(trimmed);
			if (match) setMessages((prev) => [...prev, {
				id: `m-${Date.now()}`,
				role: "model",
				text: match.answer,
				isOfflineSaved: true
			}]);
			else setErrorMsg("أنت الآن بدون إنترنت. يمكنك اختيار أحد الأسئلة المحفوظة أو تصفح المصحف والتفسير والأذكار بدون نت، وعند عودة الاتصال سيرد عليك يقين مباشرةً بأي سؤال جديد.");
			return;
		}
		setLoading(true);
		try {
			const res = await fetch("/api/ask-yaqeen", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ messages: nextMessages.map((m) => ({
					role: m.role,
					text: m.text
				})) })
			});
			const data = await res.json().catch(() => ({}));
			if (!res.ok || !data.answer) {
				setErrorMsg(data.error ?? "تعذّر الحصول على إجابة حالياً. يرجى المحاولة مرة أخرى.");
				return;
			}
			setMessages((prev) => [...prev, {
				id: `m-${Date.now()}`,
				role: "model",
				text: data.answer
			}]);
		} catch {
			const match = findOfflineFaq(trimmed);
			if (match) setMessages((prev) => [...prev, {
				id: `m-${Date.now()}`,
				role: "model",
				text: match.answer,
				isOfflineSaved: true
			}]);
			else setErrorMsg("تعذّر الاتصال بالخادم الآن. تأكد من اتصالك بالإنترنت ثم أعد المحاولة.");
		} finally {
			setLoading(false);
		}
	};
	const handleSaveImage = async (text, id) => {
		if (await saveCardAsImage({
			title: "اسأل يقين",
			text,
			source: "إجابة محفوظة من يقين",
			filename: `yaqeen-answer-${id}`
		})) {
			setCopiedId(id);
			setTimeout(() => setCopiedId(null), 1600);
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-5 animate-fade-in",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-[#181A18]/10 dark:border-white/10",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h1", {
					className: "text-2xl sm:text-3xl font-semibold text-[#181A18] dark:text-[#F2EFE9] inline-flex items-center gap-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "w-6 h-6 text-[#14533C] dark:text-[#66C7A3]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "اسأل يقين" })]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-1.5 text-sm text-[#5E625D] dark:text-[#A5AEA8]",
					children: "اكتب سؤالك في القرآن أو العبادات أو الأذكار أو السيرة وسيرد عليك يقين بإجابة واضحة وموثوقة."
				})] }), messages.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => {
						setMessages([]);
						setErrorMsg(null);
						try {
							localStorage.removeItem(ASK_STORAGE_KEY);
						} catch {}
					},
					className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#181A18]/12 dark:border-white/12 text-xs font-medium hover:bg-[#EFECE5] dark:hover:bg-white/10 self-start sm:self-auto",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "مسح المحادثة" })]
				})]
			}),
			!isOnline && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-2xl bg-[#FBF6EA] dark:bg-[#1A1711] border border-[#C9B382]/45 px-4 py-3 text-xs sm:text-sm text-[#575346] dark:text-[#E2D6BE] flex items-start gap-2.5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(WifiOff, { className: "w-4 h-4 shrink-0 mt-0.5 text-[#9A7B3E] dark:text-[#E2C27A]" }), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "leading-relaxed",
					children: "أنت الآن بدون إنترنت: يمكنك تصفح الأسئلة الإيمانية الشائعة المحفوظة على جهازك فوراً، وللأسئلة المفتوحة الجديدة اتصل بالإنترنت."
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "rounded-3xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 overflow-hidden flex flex-col min-h-[460px] max-h-[70vh]",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex-1 overflow-y-auto p-5 sm:p-6 space-y-4",
					children: [
						messages.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "py-6 space-y-6",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "text-center space-y-2 max-w-lg mx-auto",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "w-12 h-12 rounded-2xl bg-[#14533C]/10 dark:bg-[#5DC69F]/15 text-[#14533C] dark:text-[#66C7A3] flex items-center justify-center mx-auto",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "w-6 h-6" })
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
										className: "text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9]",
										children: "بمَ تود أن تسأل اليوم؟"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs sm:text-sm text-[#6B6E68] dark:text-[#9CA5A0] leading-relaxed",
										children: "اختر أحد الأسئلة المقترحة بالأسفل أو اكتب سؤالك بنفسك."
									})
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-2xl mx-auto",
								children: (isOnline ? STARTER_QUESTIONS : OFFLINE_FAQS.map((f) => f.question)).map((q) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => void sendQuestion(q),
									className: "text-right px-4 py-3 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/8 dark:border-white/8 text-xs sm:text-sm text-[#2F332E] dark:text-[#DDE2DC] hover:border-[#14533C]/45 hover:bg-[#14533C]/5 transition-colors",
									children: q
								}, q))
							})]
						}) : messages.map((m) => /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: `flex ${m.role === "user" ? "justify-start" : "justify-end"}`,
							children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: `max-w-[88%] sm:max-w-[78%] rounded-2xl px-4 py-3.5 text-sm leading-relaxed whitespace-pre-wrap ${m.role === "user" ? "bg-[#14533C] text-white" : "bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/8 dark:border-white/8 text-[#181A18] dark:text-[#F2EFE9]"}`,
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", { children: m.text }), m.role === "model" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "mt-2.5 pt-2 border-t border-[#181A18]/8 dark:border-white/8 flex items-center justify-between gap-2",
									children: [m.isOfflineSaved ? /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-[11px] font-medium text-[#9A7B3E] dark:text-[#E2C27A]",
										children: "معلومة محفوظة بدون نت"
									}) : /* @__PURE__ */ import_jsx_runtime.jsx("span", {}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => void handleSaveImage(m.text, m.id),
										className: "inline-flex items-center gap-1 text-[11px] text-[#6B6E68] dark:text-[#9CA5A0] hover:text-[#14533C] dark:hover:text-[#66C7A3]",
										children: [copiedId === m.id ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3 h-3 text-[#14533C]" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3 h-3" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: copiedId === m.id ? "تم حفظ الصورة" : "حفظ كصورة" })]
									})]
								})]
							})
						}, m.id)),
						loading && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex justify-end",
							children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-2xl px-4 py-3 bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/8 dark:border-white/8 text-xs text-[#6B6E68] dark:text-[#9CA5A0] inline-flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-2 h-2 rounded-full bg-[#14533C] dark:bg-[#66C7A3] animate-pulse" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "جارٍ تجهيز الإجابة..." })]
							})
						}),
						errorMsg && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300/60 dark:border-amber-700/60 px-4 py-3 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleAlert, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: errorMsg })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", { ref: bottomRef })
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					onSubmit: (e) => {
						e.preventDefault();
						sendQuestion(input);
					},
					className: "border-t border-[#181A18]/10 dark:border-white/10 p-3 sm:p-4 bg-[#FBF9F5] dark:bg-[#0E1613] flex items-center gap-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
						type: "text",
						value: input,
						onChange: (e) => setInput(e.target.value),
						placeholder: "اكتب سؤالك هنا...",
						disabled: loading,
						className: "flex-1 px-4 py-3 rounded-xl bg-white dark:bg-[#141F1B] border border-[#181A18]/12 dark:border-white/12 text-sm text-[#181A18] dark:text-[#F2EFE9] focus:outline-none focus:border-[#14533C]"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "submit",
						disabled: loading || !input.trim(),
						className: "inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-[#14533C] text-white text-sm font-medium hover:bg-[#0f422f] disabled:opacity-45 shrink-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Send, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "hidden sm:inline",
							children: "إرسال"
						})]
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-[11px] text-[#6B6E68] dark:text-[#9CA5A0] text-center",
				children: "تنبيه: إجابات «اسأل يقين» للمعرفة والتذكير العام. في الفتاوى الشخصية الدقيقة والأحكام الخاصة يرجى مراجعة دار الإفتاء أو عالم ثقة."
			})
		]
	});
}
export { AskYaqeenAIView };
