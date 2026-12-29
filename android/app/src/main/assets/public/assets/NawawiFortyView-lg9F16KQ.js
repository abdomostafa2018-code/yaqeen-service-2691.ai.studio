import { Bn as ArrowRight, Et as toArabicIndic, J as require_jsx_runtime, Kt as VolumeX, Ln as BookOpen, Nn as Check, Tn as Download, U as saveCardAsImage, Un as require_react, Vn as createLucideIcon, Wn as __toESM, hn as Minus, in as Search, jn as ChevronLeft, ln as Plus, pt as speakArabicMale, qt as Volume2 } from "./index-DE9t2BKo.js";
import { t as Bookmark } from "./bookmark-CIL5rH3p.js";
import { t as ChevronRight } from "./chevron-right-Vq7XZaCW.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CirclePlay = createLucideIcon("circle-play", [["path", {
	d: "M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z",
	key: "kmsa83"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var User = createLucideIcon("user", [["path", {
	d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
	key: "975kel"
}], ["circle", {
	cx: "12",
	cy: "7",
	r: "4",
	key: "17ys0d"
}]]);
// src/components/NawawiFortyView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var NAWAWI_COLLECTION = [
	{
		number: 1,
		title: "إنما الأعمال بالنيات",
		coreText: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى.",
		narrator: "عمر بن الخطاب رضي الله عنه",
		narratorBio: "ثاني الخلفاء الراشدين، الفاروق الذي فرّق الله به بين الحق والباطل، من كبار الصحابة روايةً وفقهاً.",
		explanation: "ميزان قبول الأعمال عند الله مرتبط بصدق النية وإخلاص القصد، فالعادة قد تصير عبادة بالنية الصالحة.",
		source: "متفق عليه"
	},
	{
		number: 2,
		title: "مراتب الدين (الإسلام والإيمان والإحسان)",
		coreText: "أَنْ تَعْبُدَ اللَّهَ كَأَنَّكَ تَرَاهُ، فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ.",
		narrator: "عمر بن الخطاب رضي الله عنه",
		narratorBio: "أمير المؤمنين عمر بن الخطاب القرشي العدوي، أسلم بمكة واستُشهد سنة ٢٣ هـ.",
		explanation: "يبيّن هذا الحديث أركان الإسلام الخمسة، وأركان الإيمان الستة، وحقيقة الإحسان في مراقبة الله دائماً.",
		source: "رواه مسلم"
	},
	{
		number: 3,
		title: "بني الإسلام على خمس",
		coreText: "بُنِيَ الإِسْلاَمُ عَلَى خَمْسٍ: شَهَادَةِ أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ، وَإِقَامِ الصَّلاَةِ، وَإِيتَاءِ الزَّكَاةِ، وَالحَجِّ، وَصَوْمِ رَمَضَانَ.",
		narrator: "عبد الله بن عمر رضي الله عنهما",
		narratorBio: "صحابي جليل من المكثرين في الرواية والعبادة، اشتُهر بشدة اتباعه لأثر النبي ﷺ.",
		explanation: "أركان الإسلام الخمسة هي القواعد التي يقوم عليها بناء الدين ظاهراً وباطناً.",
		source: "متفق عليه"
	},
	{
		number: 4,
		title: "مراحل خلق الإنسان والخاتمة",
		coreText: "فَيُرْسَلُ إِلَيْهِ المَلَكُ فَيَنْفُخُ فِيهِ الرُّوحَ، وَيُؤْمَرُ بِأَرْبَعِ كَلِمَاتٍ: بِكَتْبِ رِزْقِهِ وَأَجَلِهِ وَعَمَلِهِ وَشَقِيٌّ أَوْ سَعِيدٌ.",
		narrator: "عبد الله بن مسعود رضي الله عنه",
		narratorBio: "من السابقين الأولين إلى الإسلام وأعلم الصحابة بكتاب الله وتفسيره.",
		explanation: "يؤكد الحديث كمال علم الله وقدره مع الدعوة إلى العمل الصالح وحسن الخاتمة.",
		source: "متفق عليه"
	},
	{
		number: 5,
		title: "ردّ البدع والمحدثات",
		coreText: "مَنْ أَحْدَثَ فِي أَمْرِنَا هَذَا مَا لَيْسَ مِنْهُ فَهُوَ رَدٌّ.",
		narrator: "عائشة بنت أبي بكر رضي الله عنهما",
		narratorBio: "أم المؤمنين الصدّيقة بنت الصدّيق، من أعلم الصحابة بالفقه والحديث والسيرة.",
		explanation: "كما أن النية شرط لقبول العمل، فإن موافقة السنة شرط أساس لصحة العبادة.",
		source: "متفق عليه"
	},
	{
		number: 6,
		title: "الحلال بيّن والحرام بيّن",
		coreText: "إِنَّ الْحَلَالَ بَيِّنٌ، وَإِنَّ الْحَرَامَ بَيِّنٌ، وَبَيْنَهُمَا أُمُورٌ مُشْتَبِهَاتٌ... أَلَا وَإِنَّ فِي الْجَسَدِ مُضْغَةً إِذَا صَلَحَتْ صَلَحَ الْجَسَدُ كُلُّهُ: أَلَا وَهِيَ الْقَلْبُ.",
		narrator: "النعمان بن بشير رضي الله عنهما",
		narratorBio: "صحابي من الأنصار، أول مولود للأنصار في المدينة بعد الهجرة.",
		explanation: "أصل في الورع واتقاء الشبهات، وبيان أن صلاح الجوارح يبدأ من صلاح القلب.",
		source: "متفق عليه"
	},
	{
		number: 7,
		title: "الدين النصيحة",
		coreText: "الدِّينُ النَّصِيحَةُ. قُلْنَا: لِمَنْ؟ قَالَ: لِلَّهِ وَلِكِتَابِهِ وَلِرَسُولِهِ وَلِأَئِمَّةِ الْمُسْلِمِينَ وَعَامَّتِهِمْ.",
		narrator: "تميم الداري رضي الله عنه",
		narratorBio: "صحابي جليل اشتُهر بالعبادة وكثرة تلاوة القرآن وقيام الليل.",
		explanation: "النصيحة إرادة الخير للآخرين بالصدق واللطف والإخلاص والستر.",
		source: "رواه مسلم"
	},
	{
		number: 9,
		title: "النهي عن كثرة المسائل والتيسير",
		coreText: "مَا نَهَيْتُكُمْ عَنْهُ فَاجْتَنِبُوهُ، وَمَا أَمَرْتُكُمْ بِهِ فَأْتُوا مِنْهُ مَا اسْتَطَعْتُمْ.",
		narrator: "أبو هريرة رضي الله عنه",
		narratorBio: "عبد الرحمن بن صخر الدوسي، أكثر الصحابة رواية للحديث النبوي وحفظاً له.",
		explanation: "تتجلى رحمة الشريعة بربط التكاليف بالاستطاعة والبعد عن التكلف والتشدد.",
		source: "متفق عليه"
	},
	{
		number: 10,
		title: "إن الله طيب لا يقبل إلا طيباً",
		coreText: "إِنَّ اللَّهَ طَيِّبٌ لَا يَقْبَلُ إِلَّا طَيِّبًا.",
		narrator: "أبو هريرة رضي الله عنه",
		narratorBio: "صحابي جليل لازم النبي ﷺ ثلاث سنين فحفظ علماً كثيراً ونقله للأمة.",
		explanation: "أكل الحلال سبب عظيم لقبول الأعمال وإجابة الدعاء وطمأنينة القلب.",
		source: "رواه مسلم"
	},
	{
		number: 11,
		title: "دع ما يريبك إلى ما لا يريبك",
		coreText: "دَعْ مَا يَرِيبُكَ إِلَى مَا لَا يَرِيبُكَ.",
		narrator: "الحسن بن علي رضي الله عنهما",
		narratorBio: "سبط رسول الله ﷺ وريحانته، عُرف بالحلم والورع والإصلاح بين المسلمين.",
		explanation: "ترك الشبهات والمشكوك فيه يورث القلب راحة ويقيناً وسلامة.",
		source: "رواه الترمذي والنسائي"
	},
	{
		number: 12,
		title: "ترك ما لا يعني المرء",
		coreText: "مِنْ حُسْنِ إِسْلَامِ الْمَرْءِ تَرْكُهُ مَا لَا يَعْنِيهِ.",
		narrator: "أبو هريرة رضي الله عنه",
		narratorBio: "حافظ السنة النبوية وراوية آلاف الأحاديث الصحيحة عن النبي ﷺ.",
		explanation: "من علامات نضج المؤمن حفظ وقته ولسانه والانشغال بما ينفعه في دينه ودنياه.",
		source: "رواه الترمذي"
	},
	{
		number: 13,
		title: "كمال الإيمان بمحبة الخير للأخ",
		coreText: "لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ.",
		narrator: "أنس بن مالك رضي الله عنه",
		narratorBio: "خادم رسول الله ﷺ عشر سنين، عاش عمراً مباركاً وعلّم أجيالاً من التابعين.",
		explanation: "يدعو الحديث إلى سلامة الصدر من الحسد والغش وبناء أخوة صادقة.",
		source: "متفق عليه"
	},
	{
		number: 15,
		title: "آداب الإيمان الثلاثة",
		coreText: "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ، وَلْيُكْرِمْ جَارَهُ، وَلْيُكْرِمْ ضَيْفَهُ.",
		narrator: "أبو هريرة رضي الله عنه",
		narratorBio: "صحابي جليل من أهل الصفة، نال بركة دعاء النبي ﷺ بالحفظ.",
		explanation: "يجمع الحديث أرقى الآداب الاجتماعية: الكلمة الطيبة وحسن الجوار وإكرام الضيف.",
		source: "متفق عليه"
	},
	{
		number: 16,
		title: "وصية: لا تغضب",
		coreText: "لَا تَغْضَبْ.",
		narrator: "أبو هريرة رضي الله عنه",
		narratorBio: "من كبار رواة الحديث الذين حملوا وصايا النبي ﷺ للأمة.",
		explanation: "القدرة على ضبط النفس عند الغضب تحمي البيوت والعلاقات من الندم.",
		source: "رواه البخاري"
	},
	{
		number: 17,
		title: "كتب الإحسان على كل شيء",
		coreText: "إِنَّ اللَّهَ كَتَبَ الإِحْسَانَ عَلَى كُلِّ شَيْءٍ.",
		narrator: "شداد بن أوس رضي الله عنه",
		narratorBio: "صحابي أنصاري حكيم اشتُهر بالفصاحة والعبادة والورع.",
		explanation: "الإحسان والإتقان والرحمة مطلوبة في كل شؤون الحياة حتى مع الحيوان.",
		source: "رواه مسلم"
	},
	{
		number: 18,
		title: "التقوى وإتباع السيئة الحسنة وحسن الخلق",
		coreText: "اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ.",
		narrator: "أبو ذر ومعاذ بن جبل رضي الله عنهما",
		narratorBio: "أبو ذر معروف بالصدق والزهد، ومعاذ بن جبل أعلم الأمة بالحلال والحرام.",
		explanation: "وصية جامعة لتنظيم علاقة الإنسان بربه (التقوى) وبنفسه (التوبة) وبالناس (حسن الخلق).",
		source: "رواه الترمذي"
	},
	{
		number: 19,
		title: "احفظ الله يحفظك",
		coreText: "احْفَظِ اللَّهَ يَحْفَظْكَ، احْفَظِ اللَّهَ تَجِدْهُ تُجَاهَكَ، إِذَا سَأَلْتَ فَاسْأَلِ اللَّهَ.",
		narrator: "عبد الله بن عباس رضي الله عنهما",
		narratorBio: "حبر الأمة وترجمان القرآن، ابن عم النبي ﷺ الذي دعا له بالفقه والتأويل.",
		explanation: "أعظم درس في بناء التوكل والثقة بالله في نفوس الشباب والكبار.",
		source: "رواه الترمذي"
	},
	{
		number: 21,
		title: "قل آمنت بالله ثم استقم",
		coreText: "قُلْ آمَنْتُ بِاللَّهِ، ثُمَّ اسْتَقِمْ.",
		narrator: "سفيان بن عبد الله الثقفي رضي الله عنه",
		narratorBio: "صحابي جليل من وفد ثقيف، طلب من النبي ﷺ كلمة جامعة في الإسلام.",
		explanation: "خلاصة الدين كلها في كلمتين: إيمان صادق بالله يثمر ثباتاً واستقامة.",
		source: "رواه مسلم"
	},
	{
		number: 23,
		title: "الطهور شطر الإيمان",
		coreText: "الطُّهُورُ شَطْرُ الإِيمَانِ، وَالْحَمْدُ لِلَّهِ تَمْلَأُ الْمِيزَانَ... وَالصَّلَاةُ نُورٌ، وَالصَّدَقَةُ بُرْهَانٌ، وَالصَّبْرُ ضِيَاءٌ.",
		narrator: "أبو مالك الأشعري رضي الله عنه",
		narratorBio: "صحابي جليل روى أحاديث نافعة في الطهارة والعبادة والآداب.",
		explanation: "يبيّن أثر الطهارة والذكر والصلاة والصدقة والصبر في نور القلب وثقل الميزان.",
		source: "رواه مسلم"
	},
	{
		number: 25,
		title: "أبواب الصدقة الميسّرة",
		coreText: "إِنَّ بِكُلِّ تَسْبِيحَةٍ صَدَقَةً، وَكُلِّ تَكْبِيرَةٍ صَدَقَةً، وَكُلِّ تَحْمِيدَةٍ صَدَقَةً.",
		narrator: "أبو ذر الغفاري رضي الله عنه",
		narratorBio: "جندب بن جنادة، من السابقين للإسلام ومثال في الصدق والزهد.",
		explanation: "ليست الصدقة مقتصرة على المال، بل كل ذكر ومعروف وتبسم صدقة جارية.",
		source: "رواه مسلم"
	},
	{
		number: 27,
		title: "البر حسن الخلق",
		coreText: "الْبِرُّ حُسْنُ الْخُلُقِ، وَالإِثْمُ مَا حَاكَ فِي صَدْرِكَ وَكَرِهْتَ أَنْ يَطَّلِعَ عَلَيْهِ النَّاسُ.",
		narrator: "النواس بن سمعان رضي الله عنه",
		narratorBio: "صحابي من الشام نزل دمشق وروى جملة من الأحاديث الجامعة.",
		explanation: "الميزان الأخلاقي الصادق يطمئن له القلب السليم وينفر من الإثم.",
		source: "رواه مسلم"
	},
	{
		number: 32,
		title: "لا ضرر ولا ضرار",
		coreText: "لَا ضَرَرَ وَلَا ضِرَارَ.",
		narrator: "أبو سعيد الخدري رضي الله عنه",
		narratorBio: "سعد بن مالك الأنصاري، من فقهاء الصحابة والمكثرين في الرواية.",
		explanation: "قاعدة فقهية كبرى تحمي الإنسان والمجتمع والبيئة من كل أذى.",
		source: "رواه ابن ماجه ومالك"
	},
	{
		number: 35,
		title: "الأخوة الإيمانية",
		coreText: "لَا تَحَاسَدُوا، وَلَا تَنَاجَشُوا، وَلَا تَبَاغَضُوا، وَلَا تَدَابَرُوا، وَكُونُوا عِبَادَ اللَّهِ إِخْوَانًا.",
		narrator: "أبو هريرة رضي الله عنه",
		narratorBio: "أكثر الصحابة رواية للحديث وحمل للعلم النبوي.",
		explanation: "يعالج أمراض القلوب ويؤكد كرامة المسلم وحرمة إيذائه.",
		source: "رواه مسلم"
	},
	{
		number: 36,
		title: "تنفيس الكرب وطلب العلم",
		coreText: "مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً... نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ.",
		narrator: "أبو هريرة رضي الله عنه",
		narratorBio: "راوية السنة النبوية وحافظها الأول بين الصحابة.",
		explanation: "التفريج عن المكروب والتيسير والستر وطلب العلم كلها طرق سريعة لعون الله.",
		source: "رواه مسلم"
	},
	{
		number: 40,
		title: "كن في الدنيا كأنك غريب",
		coreText: "كُنْ فِي الدُّنْيَا كَأَنَّكَ غَرِيبٌ أَوْ عَابِرُ سَبِيلٍ.",
		narrator: "عبد الله بن عمر رضي الله عنهما",
		narratorBio: "صحابي زاهد ورع، عُرف باتباع الهدي النبوي في أدق تفاصيله.",
		explanation: "تذكير لطيف بقيمة الوقت والعمل الصالح وعدم التسويف.",
		source: "رواه البخاري"
	},
	{
		number: 42,
		title: "سعة مغفرة الله تعالى",
		coreText: "يَا ابْنَ آدَمَ إِنَّكَ مَا دَعَوْتَنِي وَرَجَوْتَنِي غَفَرْتُ لَكَ عَلَى مَا كَانَ فِيكَ وَلَا أُبَالِي.",
		narrator: "أنس بن مالك رضي الله عنه",
		narratorBio: "صحابي جليل عاش بالمدينة والبصرة وروى كثيراً من أحاديث الرحمة والرجاء.",
		explanation: "حديث قدسي عظيم يفتح باب الأمل والرجوع الصادق إلى الله لكل تائب.",
		source: "رواه الترمذي"
	}
];
function NawawiFortyView() {
	const [query, setQuery] = import_react.useState("");
	const [selectedNum, setSelectedNum] = import_react.useState(null);
	const [speakingId, setSpeakingId] = import_react.useState(null);
	const [volume, setVolume] = import_react.useState(.95);
	const [savedId, setSavedId] = import_react.useState(null);
	const [readerFontSize, setReaderFontSize] = import_react.useState(() => {
		try {
			const saved = Number(localStorage.getItem("yaqeen_nawawi_font_size_v1"));
			return Number.isFinite(saved) && saved >= 16 && saved <= 34 ? saved : 22;
		} catch {
			return 22;
		}
	});
	const [lastReadNum, setLastReadNum] = import_react.useState(() => {
		try {
			const saved = Number(localStorage.getItem("yaqeen_nawawi_last_read_v1"));
			return Number.isFinite(saved) && saved > 0 ? saved : null;
		} catch {
			return null;
		}
	});
	import_react.useEffect(() => {
		try {
			localStorage.setItem("yaqeen_nawawi_font_size_v1", String(readerFontSize));
		} catch {}
	}, [readerFontSize]);
	import_react.useEffect(() => {
		return () => {
			if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
		};
	}, []);
	const filtered = NAWAWI_COLLECTION.filter((item) => {
		const q = query.trim();
		if (!q) return true;
		return item.title.includes(q) || item.coreText.includes(q) || item.explanation.includes(q) || item.narrator.includes(q) || String(item.number) === q;
	});
	const activeIdx = selectedNum !== null ? NAWAWI_COLLECTION.findIndex((i) => i.number === selectedNum) : -1;
	const active = activeIdx >= 0 ? NAWAWI_COLLECTION[activeIdx] : null;
	const openHadith = (num) => {
		if (typeof window !== "undefined" && "speechSynthesis" in window) {
			window.speechSynthesis.cancel();
			setSpeakingId(null);
		}
		setSelectedNum(num);
		setLastReadNum(num);
		try {
			localStorage.setItem("yaqeen_nawawi_last_read_v1", String(num));
		} catch {}
		window.scrollTo({
			top: 0,
			behavior: "auto"
		});
	};
	const handleBackToIndex = () => {
		if (typeof window !== "undefined" && "speechSynthesis" in window) {
			window.speechSynthesis.cancel();
			setSpeakingId(null);
		}
		setSelectedNum(null);
		window.scrollTo({
			top: 0,
			behavior: "auto"
		});
	};
	const handleSpeak = (item) => {
		if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
		if (speakingId === item.number) {
			window.speechSynthesis.cancel();
			setSpeakingId(null);
			return;
		}
		const text = `الحديث رقم ${item.number}. ${item.title}. عن ${item.narrator}. قال رسول الله صلى الله عليه وسلم: ${item.coreText}. الشرح: ${item.explanation}`;
		if (!speakArabicMale(text, {
			rate: .9,
			pitch: .88,
			volume: Math.max(0, Math.min(1, volume)),
			onStart: () => setSpeakingId(item.number),
			onEnd: () => setSpeakingId(null),
			onError: () => setSpeakingId(null)
		})) setSpeakingId(null);
	};
	const handleSaveImage = async (item) => {
		if (await saveCardAsImage({
			title: `الأربعين النووية · حديث ${toArabicIndic(item.number)}`,
			subtitle: item.title,
			text: `« ${item.coreText} »\n\nالشرح: ${item.explanation}`,
			source: `عن ${item.narrator} · ${item.source}`,
			filename: `nawawi-${item.number}`
		})) {
			setSavedId(item.number);
			setTimeout(() => setSavedId(null), 1800);
		}
	};
	if (active) {
		const prev = activeIdx > 0 ? NAWAWI_COLLECTION[activeIdx - 1] : null;
		const next = activeIdx < NAWAWI_COLLECTION.length - 1 ? NAWAWI_COLLECTION[activeIdx + 1] : null;
		return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "space-y-5 animate-fade-in",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#181A18]/10 dark:border-white/10",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: handleBackToIndex,
						className: "inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-[#121A17] border border-[#181A18]/12 dark:border-white/12 text-xs sm:text-sm font-medium text-[#14533C] dark:text-[#66C7A3] hover:bg-[#14533C]/10 transition-colors",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "رجوع للفهرس" })]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
						className: "text-xs font-medium text-[#6B6E68] dark:text-[#9CA5A0]",
						children: [
							"الحديث ",
							toArabicIndic(activeIdx + 1),
							" من ",
							toArabicIndic(NAWAWI_COLLECTION.length)
						]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("article", {
					className: "rounded-3xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-4 sm:p-8 space-y-5 overflow-hidden",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#181A18]/8 dark:border-white/8",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs font-medium text-[#9A7B3E] dark:text-[#E2C27A]",
									children: [
										"الحديث رقم ",
										toArabicIndic(active.number),
										" · ",
										active.source
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("h1", {
									className: "mt-1 text-xl sm:text-2xl font-semibold text-[#181A18] dark:text-[#F2EFE9] break-words",
									children: active.title
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2 flex-wrap",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "inline-flex items-center gap-1 bg-[#F4F1EA] dark:bg-white/10 rounded-xl px-1.5 py-1",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("button", {
												type: "button",
												onClick: () => setReaderFontSize((s) => Math.max(16, s - 2)),
												className: "w-7 h-7 rounded-md hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center",
												"aria-label": "تصغير الخط",
												children: /* @__PURE__ */ import_jsx_runtime.jsx(Minus, { className: "w-3.5 h-3.5" })
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-[11px] font-semibold tabular-nums px-1",
												children: toArabicIndic(readerFontSize)
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("button", {
												type: "button",
												onClick: () => setReaderFontSize((s) => Math.min(34, s + 2)),
												className: "w-7 h-7 rounded-md hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center",
												"aria-label": "تكبير الخط",
												children: /* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-3.5 h-3.5" })
											})
										]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => handleSpeak(active),
										className: `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium transition-colors ${speakingId === active.number ? "bg-[#9A7B3E] text-white" : "bg-[#14533C] text-white hover:bg-[#0f422f]"}`,
										children: [speakingId === active.number ? /* @__PURE__ */ import_jsx_runtime.jsx(VolumeX, { className: "w-4 h-4" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Volume2, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: speakingId === active.number ? "إيقاف القراءة" : "استماع صوتي" })]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "flex items-center gap-1.5 bg-[#F4F1EA] dark:bg-white/10 rounded-xl px-2.5 py-1.5",
										children: /* @__PURE__ */ import_jsx_runtime.jsx("input", {
											type: "range",
											min: 0,
											max: 1,
											step: .05,
											value: volume,
											onChange: (e) => setVolume(Number(e.target.value)),
											className: "w-16 accent-[#14533C] cursor-pointer",
											"aria-label": "مستوى الصوت"
										})
									})
								]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-2xl bg-[#FBF6EA] dark:bg-[#17150F] border border-[#C9B382]/40 p-4 sm:p-6",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "font-editorial leading-[2.1] text-[#14533C] dark:text-[#9BE2C6] break-words select-text",
								style: { fontSize: `${readerFontSize}px` },
								children: [
									"« ",
									active.coreText,
									" »"
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "mt-3 text-xs text-[#6B5A32] dark:text-[#E2C27A]",
								children: ["رواه: ", active.narrator]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9]",
								children: "الشرح والفائدة الميسّرة"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[#3F433E] dark:text-[#D1D6D0] leading-8 break-words select-text",
								style: { fontSize: `${Math.max(14, Math.min(24, Math.round(readerFontSize * .78)))}px` },
								children: active.explanation
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-2xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/8 dark:border-white/8 p-5 flex items-start gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "w-9 h-9 rounded-xl bg-[#14533C]/10 dark:bg-[#5DC69F]/15 text-[#14533C] dark:text-[#66C7A3] flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(User, { className: "w-4 h-4" })
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
								className: "text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9]",
								children: ["ترجمة الراوي: ", active.narrator]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-1 text-xs sm:text-sm text-[#5E625D] dark:text-[#A5AEA8] leading-relaxed",
								children: active.narratorBio
							})] })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#181A18]/8 dark:border-white/8",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("a", {
								href: `https://www.youtube.com/results?search_query=${encodeURIComponent(`شرح حديث ${active.title} الأربعين النووية`)}`,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600/10 text-red-700 dark:text-red-300 border border-red-600/20 text-xs font-semibold hover:bg-red-600/15 transition-colors",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(CirclePlay, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "مشاهدة فيديو شرح الحديث" })]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => void handleSaveImage(active),
								className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#14533C] text-white text-xs font-medium hover:bg-[#0f422f] transition-colors",
								children: [savedId === active.number ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5 text-[#E2C27A]" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: savedId === active.number ? "تم حفظ الصورة" : "حفظ كصورة بشعار يقين" })]
							})]
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between gap-3",
					children: [prev ? /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => openHadith(prev.number),
						className: "flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white dark:bg-[#121A17] border border-[#181A18]/12 dark:border-white/12 text-xs sm:text-sm font-medium hover:border-[#14533C]/45 transition-colors",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(ChevronRight, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "truncate max-w-[160px]",
							children: ["السابق: ", prev.title]
						})]
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {}), next ? /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => openHadith(next.number),
						className: "flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#14533C] text-white text-xs sm:text-sm font-medium hover:bg-[#0f422f] transition-colors",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "truncate max-w-[160px]",
							children: ["التالي: ", next.title]
						}), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-4 h-4" })]
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {})]
				})
			]
		});
	}
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6 animate-fade-in",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#181A18]/10 dark:border-white/10",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h1", {
					className: "text-2xl sm:text-3xl font-semibold text-[#181A18] dark:text-[#F2EFE9] inline-flex items-center gap-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-6 h-6 text-[#14533C] dark:text-[#66C7A3]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "فهرس الأربعين النووية" })]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-1.5 text-sm text-[#5E625D] dark:text-[#A5AEA8]",
					children: "اختر أي حديث من الفهرس لفتح صفحته كاملة مع الشرح الميسّر وترجمة الراوي والاستماع الصوتي وحفظه كصورة."
				})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "relative w-full sm:w-64",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 text-[#8E928C] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
						type: "search",
						value: query,
						onChange: (e) => setQuery(e.target.value),
						placeholder: "ابحث برقم الحديث أو عنوانه...",
						className: "w-full pr-9 pl-3 py-2 rounded-xl bg-white dark:bg-[#121A17] border border-[#181A18]/12 dark:border-white/12 text-sm"
					})]
				})]
			}),
			lastReadNum && (() => {
				const lastItem = NAWAWI_COLLECTION.find((x) => x.number === lastReadNum);
				if (!lastItem) return null;
				return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-2xl bg-[#FBF6EA] dark:bg-[#181611] border border-[#C9B382]/45 px-4 py-3 flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Bookmark, { className: "w-4 h-4 text-[#9A7B3E] dark:text-[#E2C27A] shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-[#6B5A32] dark:text-[#E2C27A]",
								children: "آخر حديث قرأته"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs sm:text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9] truncate",
								children: [
									"حديث ",
									toArabicIndic(lastItem.number),
									" — ",
									lastItem.title
								]
							})]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => openHadith(lastItem.number),
						className: "px-3.5 py-2 rounded-xl bg-[#14533C] text-white text-xs font-semibold hover:bg-[#0f422f] shrink-0",
						children: "متابعة القراءة"
					})]
				});
			})(),
			filtered.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-10 text-center text-sm text-[#6B6E68] dark:text-[#9CA5A0]",
				children: "لا توجد نتائج مطابقة لبحثك."
			}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3",
				children: filtered.map((item) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => openHadith(item.number),
					className: "group text-right rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 hover:border-[#14533C]/50 hover:shadow-md p-4 flex items-center justify-between gap-3 transition-all",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "w-10 h-10 rounded-xl bg-[#14533C]/10 dark:bg-[#5DC69F]/15 text-[#14533C] dark:text-[#66C7A3] font-bold text-sm flex items-center justify-center shrink-0 tabular-nums group-hover:bg-[#14533C] group-hover:text-white transition-colors",
							children: toArabicIndic(item.number)
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9] line-clamp-1",
								children: item.title
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-[11px] text-[#6B6E68] dark:text-[#9CA5A0] mt-0.5 line-clamp-1",
								children: [
									item.source,
									" · ",
									item.narrator
								]
							})]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-4 h-4 text-[#8E928C] group-hover:text-[#14533C] dark:group-hover:text-[#66C7A3] shrink-0" })]
				}, item.number))
			})
		]
	});
}
export { NawawiFortyView };
