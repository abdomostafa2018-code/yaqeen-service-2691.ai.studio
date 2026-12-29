import { Et as toArabicIndic, G as YAQEEN_LOGO_URL, J as require_jsx_runtime, K as getSaveCardTheme, Ln as BookOpen, Nn as Check, Tn as Download, U as saveCardAsImage, Un as require_react, Vn as createLucideIcon, Wn as __toESM, Zt as Trash2, an as RotateCcw, bn as Heart, en as Sparkles } from "./index-DE9t2BKo.js";
import { t as Upload } from "./upload-B3JHwO7V.js";
import { t as Share2 } from "./share-2-C_Zw-ACc.js";
import { t as Copy } from "./copy-BPCVrP20.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Hand = createLucideIcon("hand", [
	["path", {
		d: "M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2",
		key: "1fvzgz"
	}],
	["path", {
		d: "M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2",
		key: "1kc0my"
	}],
	["path", {
		d: "M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8",
		key: "10h0bg"
	}],
	["path", {
		d: "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",
		key: "1s1gnw"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Link2 = createLucideIcon("link-2", [
	["path", {
		d: "M9 17H7A5 5 0 0 1 7 7h2",
		key: "8i5ue5"
	}],
	["path", {
		d: "M15 7h2a5 5 0 1 1 0 10h-2",
		key: "1b9ql8"
	}],
	["line", {
		x1: "8",
		x2: "16",
		y1: "12",
		y2: "12",
		key: "1jonct"
	}]
]);
// src/components/DeceasedSadaqahView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var yaqeenLogoUrl = YAQEEN_LOGO_URL;
function encodeSadaqahPayload(payload) {
	try {
		const json = JSON.stringify({
			n: payload.n.slice(0, 100),
			r: (payload.r || "").slice(0, 140),
			d: (payload.d || "").slice(0, 500),
			q: (payload.q || "").slice(0, 220),
			t: typeof payload.t === "number" && payload.t > 0 ? Math.min(9999999, Math.floor(payload.t)) : 0
		});
		const bytes = new TextEncoder().encode(json);
		let bin = "";
		for (let i = 0; i < bytes.length; i += 1) bin += String.fromCharCode(bytes[i]);
		return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
	} catch {
		return "";
	}
}
function decodeSadaqahPayload(token) {
	try {
		const clean = token.trim().replace(/-/g, "+").replace(/_/g, "/");
		if (!clean || clean.length > 4e3) return null;
		const padded = clean + "=".repeat((4 - clean.length % 4) % 4);
		const bin = atob(padded);
		const bytes = new Uint8Array(bin.length);
		for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
		const parsed = JSON.parse(new TextDecoder().decode(bytes));
		if (!parsed || typeof parsed !== "object") return null;
		const n = typeof parsed.n === "string" ? parsed.n.trim().slice(0, 100) : "";
		const r = typeof parsed.r === "string" ? parsed.r.trim().slice(0, 140) : "";
		const d = typeof parsed.d === "string" ? parsed.d.trim().slice(0, 500) : "";
		const q = typeof parsed.q === "string" ? parsed.q.trim().slice(0, 220) : "";
		const t = typeof parsed.t === "number" && Number.isFinite(parsed.t) && parsed.t >= 0 ? Math.floor(parsed.t) : 0;
		if (!n && !d && !q) return null;
		return {
			n,
			r,
			d,
			q,
			t
		};
	} catch {
		return null;
	}
}
var INLINE_SADAQAH_VERSES = [
	{
		id: "fatiha",
		title: "سورة الفاتحة",
		text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ"
	},
	{
		id: "ikhlas",
		title: "سورة الإخلاص (٣ مرات تعدل ختمة)",
		text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ"
	},
	{
		id: "kursi",
		title: "آية الكرسي",
		text: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ"
	}
];
var ALL_DECEASED_DUAS = [
	{
		id: "m1",
		category: "للمتوفي",
		title: "دعاء النبي ﷺ للميت (الأصح)",
		text: "اللهم اغفر له وارحمه، وعافه واعف عنه، وأكرم نزله، ووسّع مدخله، واغسله بالماء والثلج والبرد، ونقّه من الخطايا كما يُنقّى الثوب الأبيض من الدنس، وأبدله داراً خيراً من داره، وأهلاً خيراً من أهله، وأدخله الجنة، وأعذه من عذاب القبر وعذاب النار."
	},
	{
		id: "m2",
		category: "للمتوفي",
		title: "جعل القبر روضة من الجنة",
		text: "اللهم اجعل قبره روضةً من رياض الجنة، ولا تجعله حفرةً من حفر النار، وافتح له باباً تهبّ منه نسائم الجنة لا يُسدّ أبداً، وآنس وحشته، وأنر ظلمته، واغفر ذنبه يا أرحم الراحمين."
	},
	{
		id: "m3",
		category: "للمتوفي",
		title: "دعاء الثبات عند السؤال",
		text: "اللهم ثبّته بالقول الثابت، ولقّنه حجّته، ويمّن كتابه، ويسّر حسابه، وثقّل بالحسنات ميزانه، واجعله ممن يُبشَّر بروحٍ وريحانٍ وربٍّ غير غضبان."
	},
	{
		id: "m4",
		category: "للمتوفي",
		title: "إهداء الصدقة والقرآن",
		text: "اللهم اجعل هذا القرآن العظيم وهذا الدعاء وهذا الذكر صدقةً جاريةً تصل إلى روحه الطاهرة، وارفع بها درجته، ونوّر بها قبره، واجمعنا به في الفردوس الأعلى من الجنة بغير حساب."
	},
	{
		id: "f1",
		category: "للمتوفية",
		title: "دعاء شامل للمتوفية",
		text: "اللهم اغفر لها وارحمها، وعافها واعف عنها، وأكرم نزلها، ووسّع مدخلها، واغسلها بالماء والثلج والبرد، ونقّها من الخطايا كما يُنقّى الثوب الأبيض من الدنس، وأبدلها داراً خيراً من دارها، وأدخلها الجنة برحمتك."
	},
	{
		id: "f2",
		category: "للمتوفية",
		title: "رحمة ونور للمتوفية",
		text: "اللهم اجعل قبرها روضةً من رياض الجنة، واملأه بالرضا والنور والفسحة والسرور، اللهم آنس وحدتها، وارحم غربتها، واجمعنا بها في جنات النعيم."
	},
	{
		id: "c1",
		category: "للطفل",
		title: "دعاء للطفل المتوفي (الفرط)",
		text: "اللهم اجعله فرطاً وذخراً لوالديه، وشفيعاً مجاباً، اللهم ثقّل به موازينهما، وأعظم به أجورهما، وألحقه بصالح المؤمنين، واجعله في كفالة إبراهيم عليه السلام، وقهِ برحمتك عذاب الجحيم."
	},
	{
		id: "p1",
		category: "للوالدين",
		title: "دعاء للوالدين المتوفيين",
		text: "ربّ ارحمهما كما ربياني صغيراً. اللهم اغفر لوالديَّ وارحمهما، واجزِهما عني خير ما جزيت والداً عن ولده، اللهم أكرم نزلهما، واجعلهما في عليين مع النبيين والصديقين والشهداء والصالحين."
	},
	{
		id: "p2",
		category: "للوالدين",
		title: "الصدقة الجارية عن الأب أو الأم",
		text: "اللهم إنها صدقةٌ جارية عن والديَّ، فتقبّلها منهما وتجاوز عنهما، واجمعني بهما في مستقر رحمتك حيث لا فراق ولا حزن."
	},
	{
		id: "g1",
		category: "عامة",
		title: "دعاء لجميع أموات المسلمين",
		text: "اللهم اغفر لحينا وميتنا، وشاهدنا وغائبنا، وصغيرنا وكبيرنا، وذكرنا وأنثانا. اللهم من أحييته منا فأحيه على الإسلام، ومن توفيته منا فتوفه على الإيمان."
	},
	{
		id: "g2",
		category: "عامة",
		title: "دعاء لمن ليس له من يدعو له",
		text: "اللهم ارحم أمواتاً انقطعت بهم السبل وليس لهم من يدعو لهم، اللهم نوّر قبورهم، واغفر زلاتهم، وتجاوز عن سيئاتهم، واجعلهم في جناتك منعمين يا كريم."
	}
];
var DECEASED_TASBIH_PHRASES = [
	{
		id: "istighfar",
		label: "أستغفر الله العظيم وأتوب إليه",
		target: 100
	},
	{
		id: "tahlil",
		label: "لا إله إلا الله وحده لا شريك له",
		target: 100
	},
	{
		id: "tasbih",
		label: "سبحان الله وبحمده، سبحان الله العظيم",
		target: 100
	},
	{
		id: "salawat",
		label: "اللهم صلّ وسلّم على نبينا محمد",
		target: 100
	},
	{
		id: "rahman",
		label: "اللهم اغفر لهم وارحمهم برحمتك",
		target: 33
	}
];
var DECEASED_ADHKAR = [
	{
		id: "d1",
		text: "سبحان الله",
		count: 33
	},
	{
		id: "d2",
		text: "الحمد لله",
		count: 33
	},
	{
		id: "d3",
		text: "الله أكبر",
		count: 34
	},
	{
		id: "d4",
		text: "لا حول ولا قوة إلا بالله",
		count: 33
	},
	{
		id: "d5",
		text: "رب اغفر لي ولوالديّ وللمؤمنين والمؤمنات",
		count: 33
	},
	{
		id: "d6",
		text: "اللهم أجرهم من النار وأدخلهم الجنة بغير حساب",
		count: 7
	}
];
var SHORT_SURAHS_DEDICATION = [
	{
		id: "fatiha",
		name: "سورة الفاتحة",
		count: "١ مرة أو ٣ مرات"
	},
	{
		id: "ikhlas",
		name: "سورة الإخلاص",
		count: "٣ مرات (تعدل ختمة)"
	},
	{
		id: "falaq",
		name: "سورة الفلق",
		count: "١ مرة"
	},
	{
		id: "nas",
		name: "سورة الناس",
		count: "١ مرة"
	},
	{
		id: "ayatul-kursi",
		name: "آية الكرسي",
		count: "١ مرة"
	},
	{
		id: "yasin",
		name: "سورة يس",
		count: "تيسير وإهداء الثواب"
	},
	{
		id: "mulk",
		name: "سورة الملك",
		count: "المنجية من عذاب القبر"
	},
	{
		id: "baqarah-end",
		name: "خواتيم سورة البقرة",
		count: "آخر آيتين من البقرة"
	}
];
var LS_KEY = "yaqeen_deceased_sadaqah_v1";
var TASBIH_LS_KEY = "yaqeen_deceased_tasbih_v1";
var ADHKAR_LS_KEY = "yaqeen_deceased_adhkar_v1";
var QURAN_LS_KEY = "yaqeen_deceased_quran_v1";
function DeceasedSadaqahView() {
	const fileRef = import_react.useRef(null);
	const [tab, setTab] = import_react.useState("all");
	const [name, setName] = import_react.useState("");
	const [relation, setRelation] = import_react.useState("");
	const [duaText, setDuaText] = import_react.useState(ALL_DECEASED_DUAS[0].text);
	const [quranNote, setQuranNote] = import_react.useState("قراءة سورة الفاتحة والإخلاص وإهداء أجر الدعاء والصدقة الجارية");
	const [photoDataUrl, setPhotoDataUrl] = import_react.useState(void 0);
	const [photoError, setPhotoError] = import_react.useState(null);
	const [savedNoticeId, setSavedNoticeId] = import_react.useState(null);
	const [linkCopied, setLinkCopied] = import_react.useState(false);
	const [sharedBannerName, setSharedBannerName] = import_react.useState(null);
	const [sharedTasbihBaseline, setSharedTasbihBaseline] = import_react.useState(0);
	const [duaCat, setDuaCat] = import_react.useState("الكل");
	import_react.useEffect(() => {
		try {
			const token = new URLSearchParams(window.location.search).get("sadaqah");
			if (!token) return;
			const decoded = decodeSadaqahPayload(token);
			if (!decoded) return;
			if (decoded.n) {
				setName(decoded.n);
				setSharedBannerName(decoded.n);
			}
			if (decoded.r) setRelation(decoded.r);
			if (decoded.d) setDuaText(decoded.d);
			if (decoded.q) setQuranNote(decoded.q);
			if (decoded.t && decoded.t > 0) setSharedTasbihBaseline(decoded.t);
			setTab("all");
		} catch {}
	}, []);
	const [saved, setSaved] = import_react.useState(() => {
		try {
			return JSON.parse(localStorage.getItem(LS_KEY) || "[]");
		} catch {
			return [];
		}
	});
	const [activePhraseId, setActivePhraseId] = import_react.useState(DECEASED_TASBIH_PHRASES[0].id);
	const [tasbihCounts, setTasbihCounts] = import_react.useState(() => {
		try {
			return JSON.parse(localStorage.getItem(TASBIH_LS_KEY) || "{}");
		} catch {
			return {};
		}
	});
	const [adhkarCounts, setAdhkarCounts] = import_react.useState(() => {
		try {
			return JSON.parse(localStorage.getItem(ADHKAR_LS_KEY) || "{}");
		} catch {
			return {};
		}
	});
	const [doneSurahs, setDoneSurahs] = import_react.useState(() => {
		try {
			return JSON.parse(localStorage.getItem(QURAN_LS_KEY) || "{}");
		} catch {
			return {};
		}
	});
	import_react.useEffect(() => {
		try {
			localStorage.setItem(LS_KEY, JSON.stringify(saved.slice(0, 20)));
		} catch {}
	}, [saved]);
	import_react.useEffect(() => {
		try {
			localStorage.setItem(TASBIH_LS_KEY, JSON.stringify(tasbihCounts));
		} catch {}
	}, [tasbihCounts]);
	import_react.useEffect(() => {
		try {
			localStorage.setItem(ADHKAR_LS_KEY, JSON.stringify(adhkarCounts));
		} catch {}
	}, [adhkarCounts]);
	import_react.useEffect(() => {
		try {
			localStorage.setItem(QURAN_LS_KEY, JSON.stringify(doneSurahs));
		} catch {}
	}, [doneSurahs]);
	const handlePhotoUpload = (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		if (!file.type.startsWith("image/")) {
			setPhotoError("يرجى اختيار ملف صورة صالح فقط (JPG أو PNG).");
			return;
		}
		if (file.size > 2097152) {
			setPhotoError("حجم الصورة كبير — يرجى اختيار صورة أصغر من ٢ ميجابايت.");
			return;
		}
		setPhotoError(null);
		const reader = new FileReader();
		reader.onload = () => {
			if (typeof reader.result === "string") setPhotoDataUrl(reader.result);
		};
		reader.readAsDataURL(file);
	};
	const handleSave = () => {
		if (!name.trim()) return;
		const entry = {
			id: `dec-${Date.now()}`,
			name: name.trim(),
			relation: relation.trim(),
			duaText: duaText.trim() || ALL_DECEASED_DUAS[0].text,
			quranNote: quranNote.trim(),
			photoDataUrl,
			createdAt: (/* @__PURE__ */ new Date()).toLocaleDateString("ar-EG")
		};
		setSaved((prev) => [entry, ...prev]);
	};
	const buildShareUrl = (entry) => {
		const token = encodeSadaqahPayload({
			n: entry.name.trim() || "أموات المسلمين",
			r: entry.relation.trim(),
			d: entry.duaText.trim() || ALL_DECEASED_DUAS[0].text,
			q: entry.quranNote.trim(),
			t: entry.tasbihCount ?? totalTasbih + sharedTasbihBaseline
		});
		const base = `${window.location.origin}${window.location.pathname}`;
		return token ? `${base}?sadaqah=${token}` : base;
	};
	const handleCopyShareLink = async (entry) => {
		const shareUrl = buildShareUrl(entry);
		let copied = false;
		try {
			if (navigator.clipboard && navigator.clipboard.writeText) {
				await navigator.clipboard.writeText(shareUrl);
				copied = true;
			}
		} catch {
			copied = false;
		}
		if (!copied) try {
			const ta = document.createElement("textarea");
			ta.value = shareUrl;
			ta.style.position = "fixed";
			ta.style.opacity = "0";
			document.body.appendChild(ta);
			ta.select();
			copied = document.execCommand("copy");
			document.body.removeChild(ta);
		} catch {
			copied = false;
		}
		if (copied) {
			setLinkCopied(true);
			window.setTimeout(() => setLinkCopied(false), 2600);
		}
	};
	const wrapLines = (ctx, text, maxWidth) => {
		const words = text.split(/\s+/).filter(Boolean);
		const out = [];
		let current = "";
		for (const w of words) {
			const test = current ? `${current} ${w}` : w;
			if (ctx.measureText(test).width > maxWidth) {
				if (current) out.push(current);
				current = w;
			} else current = test;
		}
		if (current) out.push(current);
		return out;
	};
	const handleDownloadCard = async (entry) => {
		const combinedTasbih = entry.tasbihCount ?? totalTasbih + sharedTasbihBaseline;
		const canvas = document.createElement("canvas");
		canvas.width = 1080;
		canvas.height = 1520;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const theme = getSaveCardTheme();
		const grad = ctx.createLinearGradient(0, 0, 1080, 1520);
		grad.addColorStop(0, theme.bgStart);
		grad.addColorStop(.5, theme.bgMid);
		grad.addColorStop(1, theme.bgEnd);
		ctx.fillStyle = grad;
		ctx.fillRect(0, 0, 1080, 1520);
		ctx.strokeStyle = theme.borderOuter;
		ctx.lineWidth = 4;
		ctx.strokeRect(44, 44, 992, 1432);
		ctx.strokeStyle = theme.borderInner;
		ctx.lineWidth = 1.5;
		ctx.strokeRect(60, 60, 960, 1400);
		ctx.direction = "rtl";
		ctx.textAlign = "center";
		ctx.fillStyle = theme.accentText;
		ctx.font = "700 32px \"IBM Plex Sans Arabic\", \"Cairo\", sans-serif";
		ctx.fillText("صدقة جارية شاملة · دعاء • مسبحة • قرآن", 540, 126);
		let yCursor = 215;
		if (entry.photoDataUrl) {
			await new Promise((resolve) => {
				const img = new Image();
				img.onload = () => {
					ctx.save();
					ctx.beginPath();
					ctx.arc(540, 265, 92, 0, Math.PI * 2);
					ctx.closePath();
					ctx.clip();
					ctx.drawImage(img, 448, 173, 184, 184);
					ctx.restore();
					ctx.strokeStyle = theme.logoRing;
					ctx.lineWidth = 4;
					ctx.beginPath();
					ctx.arc(540, 265, 95, 0, Math.PI * 2);
					ctx.stroke();
					resolve();
				};
				img.onerror = () => resolve();
				img.src = entry.photoDataUrl;
			});
			yCursor = 425;
		}
		ctx.fillStyle = theme.titleColor;
		ctx.font = "700 52px \"Amiri\", serif";
		ctx.fillText(entry.name || "إلى روح فقيدنا الغالي", 540, yCursor);
		if (entry.relation) {
			ctx.fillStyle = theme.textMuted;
			ctx.font = "400 26px \"IBM Plex Sans Arabic\", sans-serif";
			ctx.fillText(entry.relation, 540, yCursor + 48);
		}
		const duaBoxY = yCursor + 88;
		ctx.fillStyle = theme.panelBg;
		ctx.strokeStyle = theme.panelBorder;
		ctx.lineWidth = 2;
		ctx.fillRect(92, duaBoxY, 896, 330);
		ctx.strokeRect(92, duaBoxY, 896, 330);
		ctx.fillStyle = theme.accentText;
		ctx.font = "700 24px \"IBM Plex Sans Arabic\", sans-serif";
		ctx.fillText("١ · الدعاء للمتوفي", 540, duaBoxY + 46);
		ctx.fillStyle = theme.textColor;
		ctx.font = "400 30px \"Amiri\", serif";
		const duaLines = wrapLines(ctx, entry.duaText, 820);
		let ly = duaBoxY + 102;
		for (const ln of duaLines.slice(0, 5)) {
			ctx.fillText(ln, 540, ly);
			ly += 44;
		}
		const quranBoxY = duaBoxY + 358;
		ctx.fillStyle = theme.panelBg;
		ctx.strokeStyle = theme.panelBorder;
		ctx.fillRect(92, quranBoxY, 896, 215);
		ctx.strokeRect(92, quranBoxY, 896, 215);
		ctx.fillStyle = theme.accentText;
		ctx.font = "700 24px \"IBM Plex Sans Arabic\", sans-serif";
		ctx.fillText("٢ · الآيات القرآنية وختمة القرآن", 540, quranBoxY + 44);
		ctx.fillStyle = theme.textColor;
		ctx.font = "600 28px \"Amiri\", serif";
		ctx.fillText("﴿ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ • قُلْ هُوَ اللَّهُ أَحَدٌ • اللَّهُ الصَّمَدُ ﴾", 540, quranBoxY + 96);
		ctx.fillStyle = theme.textMuted;
		ctx.font = "500 23px \"IBM Plex Sans Arabic\", sans-serif";
		const qLines = wrapLines(ctx, entry.quranNote || "قراءة سورة الفاتحة والإخلاص وإهداء أجرها للمتوفي", 820);
		ctx.fillText(qLines[0] || "", 540, quranBoxY + 148);
		if (qLines[1]) ctx.fillText(qLines[1], 540, quranBoxY + 182);
		const tasbihBoxY = quranBoxY + 243;
		ctx.fillStyle = theme.panelAltBg;
		ctx.strokeStyle = theme.panelAltBorder;
		ctx.fillRect(92, tasbihBoxY, 896, 175);
		ctx.strokeRect(92, tasbihBoxY, 896, 175);
		ctx.fillStyle = theme.accentText;
		ctx.font = "700 24px \"IBM Plex Sans Arabic\", sans-serif";
		ctx.fillText("٣ · المسبحة والأذكار الجارية", 540, tasbihBoxY + 44);
		ctx.fillStyle = theme.textColor;
		ctx.font = "700 32px \"IBM Plex Sans Arabic\", sans-serif";
		ctx.fillText(combinedTasbih > 0 ? `أُهديت حتى الآن: ${toArabicIndic(combinedTasbih)} تسبيحة وذكر` : "أستغفر الله • سبحان الله • لا إله إلا الله • صلِّ على محمد ﷺ", 540, tasbihBoxY + 102);
		ctx.fillStyle = theme.textMuted;
		ctx.font = "400 21px \"IBM Plex Sans Arabic\", sans-serif";
		ctx.fillText("افتح رابط الصدقة الجارية للمشاركة في التسبيح والدعاء وقراءة السور", 540, tasbihBoxY + 144);
		await new Promise((resolve) => {
			const logo = new Image();
			logo.crossOrigin = "anonymous";
			logo.onload = () => {
				ctx.save();
				ctx.beginPath();
				ctx.arc(590, 1385, 32, 0, Math.PI * 2);
				ctx.closePath();
				ctx.clip();
				ctx.fillStyle = theme.logoBg;
				ctx.fillRect(558, 1353, 64, 64);
				ctx.drawImage(logo, 558, 1353, 64, 64);
				ctx.restore();
				ctx.strokeStyle = theme.logoRing;
				ctx.lineWidth = 2;
				ctx.beginPath();
				ctx.arc(590, 1385, 33, 0, Math.PI * 2);
				ctx.stroke();
				resolve();
			};
			logo.onerror = () => resolve();
			logo.src = yaqeenLogoUrl;
		});
		ctx.textAlign = "right";
		ctx.fillStyle = theme.titleColor;
		ctx.font = "700 28px \"IBM Plex Sans Arabic\", sans-serif";
		ctx.fillText("يقين / Yaqeen", 542, 1380);
		ctx.fillStyle = theme.textMuted;
		ctx.font = "400 20px \"IBM Plex Sans Arabic\", sans-serif";
		ctx.fillText("لا تنسوهم من صالح دعائكم", 542, 1410);
		const a = document.createElement("a");
		a.href = canvas.toDataURL("image/png");
		a.download = `sadaqah-yaqeen-${Date.now()}.png`;
		a.click();
	};
	const handleShare = async (entry) => {
		const shareUrl = buildShareUrl(entry);
		const text = `صدقة جارية شاملة على روح: ${entry.name}${entry.relation ? ` (${entry.relation})` : ""}\n\n${entry.duaText}\n\n${entry.quranNote}\n\nافتح الرابط للمشاركة في الدعاء والمسبحة الجارية والآيات القرآنية:\n${shareUrl}`;
		if (navigator.share) await navigator.share({
			title: `صدقة جارية: ${entry.name}`,
			text,
			url: shareUrl
		}).catch(() => void 0);
		else await handleCopyShareLink(entry);
	};
	const handleTasbihTap = () => {
		setTasbihCounts((prev) => ({
			...prev,
			[activePhraseId]: (prev[activePhraseId] || 0) + 1
		}));
		if (typeof navigator !== "undefined" && navigator.vibrate) navigator.vibrate(15);
	};
	const totalTasbih = Object.values(tasbihCounts).reduce((a, b) => a + b, 0);
	const grandTotalTasbih = totalTasbih + sharedTasbihBaseline;
	const completedJuzCount = Array.from({ length: 30 }, (_, i) => i + 1).filter((j) => doneSurahs[`juz-${j}`]).length;
	const activePhrase = DECEASED_TASBIH_PHRASES.find((p) => p.id === activePhraseId) || DECEASED_TASBIH_PHRASES[0];
	const currentPhraseCount = tasbihCounts[activePhraseId] || 0;
	const previewData = {
		name: name.trim() || "اسم المتوفي رحمه الله",
		relation: relation.trim(),
		duaText,
		quranNote,
		photoDataUrl,
		tasbihCount: grandTotalTasbih
	};
	const filteredDuas = duaCat === "الكل" ? ALL_DECEASED_DUAS : ALL_DECEASED_DUAS.filter((d) => d.category === duaCat);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6 animate-fade-in",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "pb-4 border-b border-[#181A18]/10 dark:border-white/10",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h1", {
					className: "text-2xl sm:text-3xl font-semibold text-[#181A18] dark:text-[#F2EFE9] inline-flex items-center gap-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Heart, { className: "w-6 h-6 text-[#14533C] dark:text-[#66C7A3]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "الدعاء للمتوفي والصدقة الجارية" })]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-1.5 text-sm text-[#5E625D] dark:text-[#A5AEA8]",
					children: "بطاقة صدقة جارية قابلة للتحميل بشعار يقين، مع مسبحة وأذكار وختمة قرآن وأدعية كاملة مهداة لأرواح أمواتنا."
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "flex flex-wrap gap-2",
				children: [
					{
						id: "all",
						label: "الصدقة الكاملة (الكل معاً)",
						icon: Sparkles
					},
					{
						id: "card",
						label: "تصميم البطاقة والرابط",
						icon: Heart
					},
					{
						id: "tasbih",
						label: "مسبحة للمتوفي",
						icon: Hand
					},
					{
						id: "adhkar",
						label: "أذكار للمتوفي",
						icon: Sparkles
					},
					{
						id: "quran",
						label: "قرآن وختمة للمتوفي",
						icon: BookOpen
					},
					{
						id: "duas",
						label: "الأدعية الكاملة",
						icon: Heart
					}
				].map((t) => {
					const Icon = t.icon;
					const active = tab === t.id;
					return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => setTab(t.id),
						className: `inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-colors ${active ? "bg-[#14533C] text-white border-[#14533C]" : "bg-white dark:bg-[#121A17] border-[#181A18]/10 dark:border-white/10 text-[#4F534E] dark:text-[#C5CBC6] hover:border-[#14533C]/40"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Icon, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: t.label })]
					}, t.id);
				})
			}),
			tab !== "card" && tab !== "duas" && tab !== "all" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-xl bg-[#FBF6EA] dark:bg-[#17150F] border border-[#C9B382]/40 p-3.5 flex flex-col sm:flex-row sm:items-center gap-2.5 justify-between",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "text-xs font-medium text-[#6B5A32] dark:text-[#E2C27A]",
					children: "إهداء العمل على روح:"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
					type: "text",
					value: name,
					onChange: (e) => setName(e.target.value),
					placeholder: "اكتب اسم المتوفي (اختياري) أو اتركه لجميع أموات المسلمين",
					className: "flex-1 max-w-md px-3 py-1.5 rounded-lg bg-white dark:bg-[#0D1412] border border-[#C9B382]/45 text-xs sm:text-sm"
				})]
			}),
			tab === "all" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-6",
				children: [
					sharedBannerName && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl bg-[#FBF6EA] dark:bg-[#1A1710] border border-[#D4B46E]/50 px-5 py-3.5 flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-sm font-semibold text-[#5B471C] dark:text-[#E2C27A]",
							children: ["أنت تشارك الآن في صدقة جارية على روح: ", /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "underline",
								children: sharedBannerName
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-xs text-[#6B5A32] dark:text-[#D9C79E]",
							children: "ادعُ وسبّح واقرأ السور بالأسفل — كل ما تقوم به يصل بإذن الله"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "rounded-3xl bg-gradient-to-bl from-[#0A231B] to-[#14533C] text-white p-6 sm:p-9 border border-[#E2C27A]/45 shadow-lg space-y-5 text-center",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs font-semibold text-[#E2C27A] tracking-wide inline-flex items-center gap-1.5 justify-center",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Link2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "صفحة صدقة جارية شاملة · أدعية + مسبحة + آيات قرآنية" })]
							}),
							photoDataUrl && /* @__PURE__ */ import_jsx_runtime.jsx("img", {
								src: photoDataUrl,
								alt: previewData.name,
								className: "w-24 h-24 rounded-full object-cover mx-auto border-2 border-[#E2C27A]"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "font-editorial text-3xl sm:text-4xl font-bold",
								children: previewData.name
							}),
							previewData.relation && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs sm:text-sm text-white/80",
								children: previewData.relation
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "font-editorial text-lg sm:text-xl leading-9 text-[#F7F1E1] max-w-3xl mx-auto pt-3 border-t border-white/15",
								children: [
									"« ",
									previewData.duaText,
									" »"
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#E2C27A]",
								children: previewData.quranNote
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5 max-w-2xl mx-auto pt-2 text-xs",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "rounded-xl bg-white/10 border border-white/15 px-3 py-2.5",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "text-[#E2C27A] font-bold",
											children: "١ · الأدعية"
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
											className: "text-white/85 mt-0.5",
											children: [toArabicIndic(ALL_DECEASED_DUAS.length), " دعاء مأثور"]
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "rounded-xl bg-white/10 border border-white/15 px-3 py-2.5",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "text-[#E2C27A] font-bold",
											children: "٢ · المسبحة الجارية"
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
											className: "text-white/85 mt-0.5 tabular-nums",
											children: [toArabicIndic(grandTotalTasbih), " تسبيحة مهداه"]
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "rounded-xl bg-white/10 border border-white/15 px-3 py-2.5",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "text-[#E2C27A] font-bold",
											children: "٣ · القرآن والختمة"
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
											className: "text-white/85 mt-0.5 tabular-nums",
											children: [toArabicIndic(completedJuzCount), " / ٣٠ جزء"]
										})]
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "pt-2 flex flex-wrap items-center justify-center gap-2.5",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => void handleCopyShareLink(previewData),
										className: "inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#E2C27A] text-[#111A16] text-xs sm:text-sm font-bold hover:bg-[#f0d89d]",
										children: [linkCopied ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-4 h-4" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Copy, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: linkCopied ? "تم نسخ رابط الصدقة الجارية!" : "نسخ رابط الصدقة الجارية" })]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => void handleDownloadCard(previewData),
										className: "inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-[#14533C] text-xs sm:text-sm font-semibold",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "حفظ صورة شاملة للكل" })]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setTab("card"),
										className: "inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/15 text-white text-xs sm:text-sm font-medium hover:bg-white/25",
										children: /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تعديل الاسم والصورة والدعاء" })
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-white/70",
								children: "عند نسخ الرابط وإرساله، يفتح مباشرة على هذه الصفحة الكاملة التي تضم الأدعية والمسبحة والآيات القرآنية معاً باسم المتوفي."
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "rounded-3xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 space-y-5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
									className: "text-lg font-bold text-[#181A18] dark:text-[#F2EFE9] inline-flex items-center gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Hand, { className: "w-5 h-5 text-[#14533C] dark:text-[#66C7A3]" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["المسبحة الجارية ", name.trim() ? `على روح ${name.trim()}` : "على أرواح أمواتنا"] })]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "text-xs font-bold text-[#8A6B29] dark:text-[#E2C27A] tabular-nums",
									children: [
										"الإجمالي: ",
										toArabicIndic(grandTotalTasbih),
										" تسبيحة"
									]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex flex-wrap gap-2",
								children: DECEASED_TASBIH_PHRASES.map((p) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => setActivePhraseId(p.id),
									className: `px-3 py-1.5 rounded-xl border text-xs font-medium transition-colors ${activePhraseId === p.id ? "bg-[#14533C] text-white border-[#14533C]" : "bg-[#F8F6F1] dark:bg-[#0D1412] border-[#181A18]/10 dark:border-white/10 text-[#4F534E] dark:text-[#C5CBC6]"}`,
									children: [
										p.label,
										" (",
										toArabicIndic(tasbihCounts[p.id] || 0),
										")"
									]
								}, p.id))
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex flex-col items-center gap-3 py-2",
								children: /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: handleTasbihTap,
									className: "w-44 h-44 rounded-full bg-gradient-to-br from-[#0E3B2B] to-[#1A6B4D] text-white shadow-xl border-4 border-[#E2C27A]/60 flex flex-col items-center justify-center gap-1.5 active:scale-95 transition-transform select-none",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-4xl font-bold tabular-nums",
										children: toArabicIndic(currentPhraseCount)
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-[11px] text-[#E2C27A] font-medium px-3 text-center line-clamp-2",
										children: activePhrase.label
									})]
								})
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "rounded-3xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 space-y-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
								className: "text-lg font-bold text-[#181A18] dark:text-[#F2EFE9] inline-flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-5 h-5 text-[#14533C] dark:text-[#66C7A3]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "الآيات القرآنية لإهداء ثوابها" })]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setTab("quran"),
								className: "text-xs font-semibold text-[#14533C] dark:text-[#66C7A3] hover:underline",
								children: "فتح ختمة الـ ٣٠ جزءاً كاملة"
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-1 gap-3.5",
							children: INLINE_SADAQAH_VERSES.map((v) => {
								const checked = !!doneSurahs[v.id];
								return /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
									className: `rounded-2xl border p-5 space-y-3 transition-colors ${checked ? "bg-[#14533C]/10 dark:bg-[#5DC69F]/12 border-[#14533C]/45" : "bg-[#F8F6F1] dark:bg-[#0D1412] border-[#181A18]/10 dark:border-white/10"}`,
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
											className: "text-sm font-bold text-[#14533C] dark:text-[#66C7A3]",
											children: v.title
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											onClick: () => setDoneSurahs((prev) => ({
												...prev,
												[v.id]: !prev[v.id]
											})),
											className: `inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold border transition-colors ${checked ? "bg-[#14533C] text-white border-[#14533C]" : "border-[#14533C]/35 text-[#14533C] dark:text-[#66C7A3]"}`,
											children: [checked && /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5 text-[#E2C27A]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: checked ? "تمت القراءة والإهداء" : "علّم بعد القراءة" })]
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "font-quran text-xl leading-[2.2] text-[#181A18] dark:text-[#F2EFE9]",
										children: v.text
									})]
								}, v.id);
							})
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "rounded-3xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 space-y-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
								className: "text-lg font-bold text-[#181A18] dark:text-[#F2EFE9] inline-flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Heart, { className: "w-5 h-5 text-[#14533C] dark:text-[#66C7A3]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "أدعية مختارة للمتوفي" })]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => setTab("duas"),
								className: "text-xs font-semibold text-[#14533C] dark:text-[#66C7A3] hover:underline",
								children: [
									"عرض كل الأدعية (",
									toArabicIndic(ALL_DECEASED_DUAS.length),
									")"
								]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-3.5",
							children: ALL_DECEASED_DUAS.slice(0, 4).map((d) => /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
								className: "rounded-2xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/10 dark:border-white/10 p-4 space-y-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
										className: "text-xs font-bold text-[#181A18] dark:text-[#F2EFE9]",
										children: d.title
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#D4B46E]/20 text-[#8A6B29] dark:text-[#E2C27A]",
										children: d.category
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-editorial text-base leading-8 text-[#14533C] dark:text-[#9BE2C6]",
									children: d.text
								})]
							}, d.id))
						})]
					})
				]
			}),
			tab === "card" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "lg:col-span-6 rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 space-y-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
							className: "block text-xs font-medium text-[#575A55] dark:text-[#B4B9B3]",
							children: ["اسم المتوفي رحمه الله", /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								value: name,
								onChange: (e) => setName(e.target.value),
								placeholder: "مثال: الحاج / الأستاذ فلان بن فلان",
								className: "mt-1.5 w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm"
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
							className: "block text-xs font-medium text-[#575A55] dark:text-[#B4B9B3]",
							children: ["صلة القرابة أو عبارة ترحّم (اختياري)", /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								value: relation,
								onChange: (e) => setRelation(e.target.value),
								placeholder: "مثال: أبي الغالي رحمه الله وأسكنه فسيح جناته",
								className: "mt-1.5 w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm"
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-xs font-medium text-[#575A55] dark:text-[#B4B9B3]",
									children: "اختر دعاءً جاهزاً أو عدّله:"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "flex flex-wrap gap-1.5",
									children: ALL_DECEASED_DUAS.slice(0, 6).map((d, i) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => setDuaText(d.text),
										className: `text-xs px-2.5 py-1.5 rounded-lg border transition-colors ${duaText === d.text ? "bg-[#14533C] text-white border-[#14533C]" : "border-[#181A18]/12 dark:border-white/12 text-[#575A55] dark:text-[#B4B9B3]"}`,
										children: [
											d.category,
											" ",
											i + 1
										]
									}, d.id))
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
									rows: 3,
									value: duaText,
									onChange: (e) => setDuaText(e.target.value),
									className: "w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm leading-relaxed"
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
							className: "block text-xs font-medium text-[#575A55] dark:text-[#B4B9B3]",
							children: ["إهداء القرآن أو نية الصدقة الجارية", /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								value: quranNote,
								onChange: (e) => setQuranNote(e.target.value),
								className: "mt-1.5 w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm"
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("input", {
									ref: fileRef,
									type: "file",
									accept: "image/*",
									onChange: handlePhotoUpload,
									className: "hidden"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-3 flex-wrap",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => fileRef.current?.click(),
										className: "inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#14533C]/40 text-[#14533C] dark:text-[#66C7A3] text-xs font-medium hover:bg-[#14533C]/10",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Upload, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: photoDataUrl ? "تغيير صورة المتوفي" : "إضافة صورة للمتوفي (اختياري)" })]
									}), photoDataUrl && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setPhotoDataUrl(void 0),
										className: "text-xs text-rose-600 dark:text-rose-400 hover:underline",
										children: "إزالة الصورة"
									})]
								}),
								photoError && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-rose-600 dark:text-rose-400",
									children: photoError
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-[11px] text-[#6B6E68] dark:text-[#9CA5A0]",
									children: "تُحفظ الصورة محلياً على جهازك فقط لإنشاء البطاقة ولا تُرفع إلى أي خادم خارجي."
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap gap-2 pt-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								disabled: !name.trim(),
								onClick: handleSave,
								className: "px-5 py-2.5 rounded-xl bg-[#14533C] text-white text-xs sm:text-sm font-medium hover:bg-[#0f422f] disabled:opacity-45",
								children: "حفظ في قائمتي"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => void handleDownloadCard(previewData),
								className: "inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#D4B46E] text-[#111A16] text-xs sm:text-sm font-semibold",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "حفظ البطاقة كصورة" })]
							})]
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "lg:col-span-6 space-y-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-3xl bg-gradient-to-bl from-[#0A231B] to-[#14533C] text-white p-7 sm:p-9 border border-[#E2C27A]/45 text-center space-y-4 shadow-lg",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs font-semibold text-[#E2C27A] tracking-wide",
								children: "صدقة جارية ودعاء للمتوفي"
							}),
							photoDataUrl && /* @__PURE__ */ import_jsx_runtime.jsx("img", {
								src: photoDataUrl,
								alt: previewData.name,
								className: "w-24 h-24 rounded-full object-cover mx-auto border-2 border-[#E2C27A]"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "font-editorial text-3xl font-bold",
								children: previewData.name
							}),
							previewData.relation && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-white/80",
								children: previewData.relation
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "pt-3 border-t border-white/15",
								children: /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "font-editorial text-lg sm:text-xl leading-9 text-[#F7F1E1]",
									children: [
										"« ",
										previewData.duaText,
										" »"
									]
								})
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#E2C27A]",
								children: previewData.quranNote
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "pt-3 flex items-center justify-center gap-2 flex-wrap",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => void handleCopyShareLink(previewData),
										className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E2C27A] text-[#111A16] text-xs font-bold hover:bg-[#f0d89d]",
										children: [linkCopied ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Copy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: linkCopied ? "تم نسخ الرابط!" : "نسخ رابط الصدقة الجارية" })]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => void handleShare(previewData),
										className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-[#14533C] text-xs font-semibold",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Share2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "مشاركة الرابط" })]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => void handleDownloadCard(previewData),
										className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/15 text-white text-xs font-medium",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "صورة شاملة بشعار يقين" })]
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-white/75 pt-1",
								children: "تضم الصورة والرابط كلاً من: الأدعية + المسبحة الجارية + الآيات القرآنية باسم المتوفي."
							})
						]
					}), saved.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-5 space-y-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
							className: "text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9]",
							children: [
								"البطاقات المحفوظة (",
								toArabicIndic(saved.length),
								")"
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "space-y-2.5",
							children: saved.map((item) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/8 dark:border-white/8 p-3.5 flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-3 min-w-0",
									children: [item.photoDataUrl && /* @__PURE__ */ import_jsx_runtime.jsx("img", {
										src: item.photoDataUrl,
										alt: item.name,
										className: "w-10 h-10 rounded-full object-cover shrink-0"
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "text-sm font-semibold truncate text-[#181A18] dark:text-[#F2EFE9]",
											children: item.name
										}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "text-[11px] text-[#6B6E68] dark:text-[#9CA5A0]",
											children: item.createdAt
										})]
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-1.5 shrink-0",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											onClick: () => void handleDownloadCard(item),
											className: "p-2 rounded-lg hover:bg-[#14533C]/10 text-[#14533C] dark:text-[#66C7A3]",
											title: "حفظ كصورة",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-4 h-4" })
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											onClick: () => void handleShare(item),
											className: "p-2 rounded-lg hover:bg-[#14533C]/10 text-[#9A7B3E] dark:text-[#E2C27A]",
											title: "مشاركة",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(Share2, { className: "w-4 h-4" })
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											onClick: () => setSaved((prev) => prev.filter((x) => x.id !== item.id)),
											className: "p-2 rounded-lg hover:bg-rose-500/10 text-rose-600 dark:text-rose-400",
											title: "حذف",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-4 h-4" })
										})
									]
								})]
							}, item.id))
						})]
					})]
				})]
			}),
			tab === "tasbih" && /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "rounded-3xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 sm:p-8 space-y-6",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
							className: "text-xl font-semibold text-[#181A18] dark:text-[#F2EFE9]",
							children: ["مسبحة الصدقة الجارية ", name.trim() ? `على روح ${name.trim()}` : "على أرواح أمواتنا"]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0] mt-1",
							children: "اضغط على الدائرة للتسبيح، وتُحفظ الأعداد تلقائياً على جهازك."
						})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "text-xs font-bold px-3.5 py-1.5 rounded-full bg-[#D4B46E]/20 text-[#8A6B29] dark:text-[#E2C27A] tabular-nums",
							children: [
								"الإجمالي: ",
								toArabicIndic(totalTasbih),
								" تسبيحة"
							]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "flex flex-wrap gap-2",
						children: DECEASED_TASBIH_PHRASES.map((p) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => setActivePhraseId(p.id),
							className: `px-3 py-2 rounded-xl border text-xs font-medium transition-colors ${activePhraseId === p.id ? "bg-[#14533C] text-white border-[#14533C]" : "bg-[#F8F6F1] dark:bg-[#0D1412] border-[#181A18]/10 dark:border-white/10 text-[#4F534E] dark:text-[#C5CBC6]"}`,
							children: [
								p.label,
								" (",
								toArabicIndic(tasbihCounts[p.id] || 0),
								")"
							]
						}, p.id))
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-col items-center gap-4 py-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: handleTasbihTap,
							className: "w-52 h-52 sm:w-60 sm:h-60 rounded-full bg-gradient-to-br from-[#0E3B2B] to-[#1A6B4D] text-white shadow-2xl border-4 border-[#E2C27A]/60 flex flex-col items-center justify-center gap-2 active:scale-95 transition-transform select-none",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-5xl sm:text-6xl font-bold tabular-nums",
									children: toArabicIndic(currentPhraseCount)
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-xs text-[#E2C27A] font-medium px-4 text-center line-clamp-2",
									children: activePhrase.label
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "text-[10px] text-white/65 mt-1",
									children: ["الهدف: ", toArabicIndic(activePhrase.target)]
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => setTasbihCounts((prev) => ({
									...prev,
									[activePhraseId]: 0
								})),
								className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#181A18]/15 dark:border-white/15 text-xs font-medium hover:bg-[#F3F0EA] dark:hover:bg-white/10",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تصفير الذكر الحالي" })]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => void saveCardAsImage({
									title: "مسبحة صدقة جارية",
									subtitle: name.trim() ? `على روح ${name.trim()}` : "على أرواح أموات المسلمين",
									text: `تم بفضل الله إهداء ${toArabicIndic(totalTasbih)} تسبيحة وذكر واستغفار\n\nاللهم تقبّلها واجعلها نوراً في قبورهم`,
									filename: "tasbih-sadaqah"
								}),
								className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#D4B46E] text-[#111A16] text-xs font-semibold",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "حفظ بطاقة الإهداء" })]
							})]
						})]
					})
				]
			}),
			tab === "adhkar" && /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "rounded-3xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 sm:p-8 space-y-5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
						className: "text-xl font-semibold text-[#181A18] dark:text-[#F2EFE9]",
						children: ["أذكار مهداة ", name.trim() ? `على روح ${name.trim()}` : "للمتوفي وأموات المسلمين"]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => setAdhkarCounts({}),
						className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#181A18]/15 dark:border-white/15 text-xs",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "إعادة التعيين" })]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-3.5",
					children: DECEASED_ADHKAR.map((item) => {
						const cur = adhkarCounts[item.id] || 0;
						const done = cur >= item.count;
						return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => {
								setAdhkarCounts((prev) => ({
									...prev,
									[item.id]: Math.min(item.count, (prev[item.id] || 0) + 1)
								}));
								if (typeof navigator !== "undefined" && navigator.vibrate) navigator.vibrate(12);
							},
							className: `text-right rounded-2xl border p-4 space-y-3 transition-all active:scale-[0.99] ${done ? "bg-[#14533C]/10 dark:bg-[#5DC69F]/15 border-[#14533C]/50" : "bg-[#F8F6F1] dark:bg-[#0D1412] border-[#181A18]/10 dark:border-white/10 hover:border-[#14533C]/40"}`,
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "font-editorial text-xl leading-relaxed text-[#14533C] dark:text-[#9BE2C6]",
								children: item.text
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between text-xs",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: done ? "text-[#14533C] dark:text-[#66C7A3] font-bold inline-flex items-center gap-1" : "text-[#6B6E68] dark:text-[#9CA5A0]",
									children: [done && /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }), done ? "اكتمل بحمد الله" : "اضغط للعدّ"]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "font-bold tabular-nums text-[#9A7B3E] dark:text-[#E2C27A]",
									children: [
										toArabicIndic(cur),
										" / ",
										toArabicIndic(item.count)
									]
								})]
							})]
						}, item.id);
					})
				})]
			}),
			tab === "quran" && /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "rounded-3xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 sm:p-8 space-y-6",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
							className: "text-xl font-semibold text-[#181A18] dark:text-[#F2EFE9]",
							children: ["سور قصيرة وإهداء ختمة قرآن ", name.trim() ? `على روح ${name.trim()}` : "للمتوفي"]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
							children: "علّم على السور أو الأجزاء التي قرأتها وأهديت ثوابها للمتوفي (تُحفظ تلقائياً)."
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "text-sm font-semibold text-[#14533C] dark:text-[#66C7A3]",
							children: "سور قصيرة ومأثورة"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5",
							children: SHORT_SURAHS_DEDICATION.map((s) => {
								const checked = !!doneSurahs[s.id];
								return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => setDoneSurahs((prev) => ({
										...prev,
										[s.id]: !prev[s.id]
									})),
									className: `text-right rounded-xl border p-3.5 flex items-center justify-between gap-2 transition-colors ${checked ? "bg-[#14533C] text-white border-[#14533C]" : "bg-[#F8F6F1] dark:bg-[#0D1412] border-[#181A18]/10 dark:border-white/10 hover:border-[#14533C]/40"}`,
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-sm font-semibold",
										children: s.name
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: `text-[11px] ${checked ? "text-white/80" : "text-[#6B6E68] dark:text-[#9CA5A0]"}`,
										children: s.count
									})] }), checked && /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-4 h-4 text-[#E2C27A] shrink-0" })]
								}, s.id);
							})
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-3 pt-3 border-t border-[#181A18]/8 dark:border-white/8",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
								className: "text-sm font-semibold text-[#14533C] dark:text-[#66C7A3]",
								children: [
									"متتبع ختمة الـ ٣٠ جزءاً (",
									toArabicIndic(completedJuzCount),
									" / ٣٠)"
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setDoneSurahs({}),
								className: "text-xs text-[#6B6E68] hover:text-rose-600",
								children: "تصفير الكل"
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-2",
							children: Array.from({ length: 30 }, (_, i) => i + 1).map((juz) => {
								const key = `juz-${juz}`;
								const checked = !!doneSurahs[key];
								return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => setDoneSurahs((prev) => ({
										...prev,
										[key]: !prev[key]
									})),
									className: `py-2.5 rounded-xl border text-xs font-semibold tabular-nums transition-colors ${checked ? "bg-[#14533C] text-white border-[#14533C]" : "bg-[#F8F6F1] dark:bg-[#0D1412] border-[#181A18]/10 dark:border-white/10 hover:border-[#14533C]/40"}`,
									children: ["ج ", toArabicIndic(juz)]
								}, key);
							})
						})]
					})
				]
			}),
			tab === "duas" && /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex flex-wrap gap-1.5",
					children: [
						"الكل",
						"للمتوفي",
						"للمتوفية",
						"للطفل",
						"للوالدين",
						"عامة"
					].map((c) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => setDuaCat(c),
						className: `px-3 py-1.5 rounded-xl border text-xs font-medium transition-colors ${duaCat === c ? "bg-[#14533C] text-white border-[#14533C]" : "bg-white dark:bg-[#121A17] border-[#181A18]/10 dark:border-white/10 text-[#575A55] dark:text-[#B4B9B3]"}`,
						children: c
					}, c))
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-4",
					children: filteredDuas.map((d) => /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
						className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-5 flex flex-col justify-between gap-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-2.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9]",
									children: d.title
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#D4B46E]/20 text-[#8A6B29] dark:text-[#E2C27A]",
									children: d.category
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "font-editorial text-lg leading-9 text-[#14533C] dark:text-[#9BE2C6]",
								children: d.text
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-2 pt-3 border-t border-[#181A18]/8 dark:border-white/8",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => {
									setDuaText(d.text);
									setTab("card");
								},
								className: "text-xs font-medium text-[#14533C] dark:text-[#66C7A3] hover:underline",
								children: "استخدام في بطاقة المتوفي"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: async () => {
									if (await saveCardAsImage({
										title: `دعاء ${d.category}`,
										subtitle: name.trim() ? `على روح ${name.trim()}` : d.title,
										text: d.text,
										source: "لا تنسوهم من صالح دعائكم",
										filename: `dua-deceased-${d.id}`
									})) {
										setSavedNoticeId(d.id);
										setTimeout(() => setSavedNoticeId(null), 1600);
									}
								},
								className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#14533C] text-white text-xs font-medium",
								children: [savedNoticeId === d.id ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5 text-[#E2C27A]" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: savedNoticeId === d.id ? "تم الحفظ" : "حفظ كصورة" })]
							})]
						})]
					}, d.id))
				})]
			})
		]
	});
}
export { DeceasedSadaqahView };
