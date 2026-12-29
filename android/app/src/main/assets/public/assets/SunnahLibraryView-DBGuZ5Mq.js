import { Bn as ArrowRight, Et as toArabicIndic, Hn as require_react_dom, J as require_jsx_runtime, Ln as BookOpen, Nn as Check, Tn as Download, U as saveCardAsImage, Un as require_react, Vn as createLucideIcon, Wn as __toESM, hn as Minus, in as Search, jn as ChevronLeft, ln as Plus, vn as LoaderCircle } from "./index-DE9t2BKo.js";
import { t as Bookmark } from "./bookmark-CIL5rH3p.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Library = createLucideIcon("library", [
	["path", {
		d: "m16 6 4 14",
		key: "ji33uf"
	}],
	["path", {
		d: "M12 6v14",
		key: "1n7gus"
	}],
	["path", {
		d: "M8 8v12",
		key: "1gg7y9"
	}],
	["path", {
		d: "M4 4v16",
		key: "6qkkli"
	}]
]);
// src/data/sunnahBooksData.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var SUNNAH_COLLECTIONS = [
	{
		id: "bukhari",
		name: "صحيح البخاري",
		imamName: "الإمام محمد بن إسماعيل البخاري",
		deathHijri: "ت ٢٥٦ هـ",
		apiEdition: "ara-bukhari",
		booksCount: 97,
		hadithsCount: 7563,
		rank: "أصح الكتب بعد كتاب الله تعالى",
		description: "الجامع المسند الصحيح المختصر من أمور رسول الله ﷺ وسننه وأيامه، جمع فيه الإمام البخاري أصح الأحاديث المسندة بأدق شروط الرواية والاتصال.",
		curatedChapters: [
			{
				number: "1",
				title: "كتاب بدء الوحي"
			},
			{
				number: "2",
				title: "كتاب الإيمان"
			},
			{
				number: "3",
				title: "كتاب العلم"
			},
			{
				number: "4",
				title: "كتاب الوضوء"
			},
			{
				number: "8",
				title: "كتاب الصلاة"
			},
			{
				number: "10",
				title: "كتاب الأذان"
			},
			{
				number: "24",
				title: "كتاب الزكاة"
			},
			{
				number: "30",
				title: "كتاب الصوم"
			},
			{
				number: "60",
				title: "كتاب أحاديث الأنبياء"
			},
			{
				number: "78",
				title: "كتاب الأدب"
			},
			{
				number: "80",
				title: "كتاب الدعوات"
			},
			{
				number: "81",
				title: "كتاب الرقاق"
			}
		]
	},
	{
		id: "muslim",
		name: "صحيح مسلم",
		imamName: "الإمام مسلم بن الحجاج النيسابوري",
		deathHijri: "ت ٢٦١ هـ",
		apiEdition: "ara-muslim",
		booksCount: 56,
		hadithsCount: 7563,
		rank: "ثاني أصح الكتب بعد صحيح البخاري",
		description: "يتميّز بحُسن الترتيب والتبويب وجمع طرق الحديث وألفاظه في موضع واحد دون تقطيع، ويُعد مرجعاً رئيساً للحديث الصحيح.",
		curatedChapters: [
			{
				number: "1",
				title: "كتاب الإيمان"
			},
			{
				number: "2",
				title: "كتاب الطهارة"
			},
			{
				number: "4",
				title: "كتاب الصلاة"
			},
			{
				number: "12",
				title: "كتاب الزكاة"
			},
			{
				number: "13",
				title: "كتاب الصيام"
			},
			{
				number: "15",
				title: "كتاب الحج"
			},
			{
				number: "45",
				title: "كتاب البر والصلة والآداب"
			},
			{
				number: "48",
				title: "كتاب الذكر والدعاء والتوبة والاستغفار"
			},
			{
				number: "53",
				title: "كتاب الزهد والرقائق"
			}
		]
	},
	{
		id: "abudawud",
		name: "سنن أبي داوود",
		imamName: "الإمام أبو داوود سليمان بن الأشعث السجستاني",
		deathHijri: "ت ٢٧٥ هـ",
		apiEdition: "ara-abudawud",
		booksCount: 43,
		hadithsCount: 5274,
		rank: "أحد السنن الأربع المعتمدة",
		description: "اختص بجمع أحاديث الأحكام الفقهية والسنن العملية في العبادات والمعاملات والآداب، وهو عمدة الفقهاء في استنباط الأحكام.",
		curatedChapters: [
			{
				number: "1",
				title: "كتاب الطهارة"
			},
			{
				number: "2",
				title: "كتاب الصلاة"
			},
			{
				number: "9",
				title: "كتاب الزكاة"
			},
			{
				number: "14",
				title: "كتاب الصوم"
			},
			{
				number: "24",
				title: "كتاب الأقضية"
			},
			{
				number: "42",
				title: "كتاب الأدب"
			}
		]
	},
	{
		id: "tirmidhi",
		name: "جامع الترمذي",
		imamName: "الإمام أبو عيسى محمد بن عيسى الترمذي",
		deathHijri: "ت ٢٧٩ هـ",
		apiEdition: "ara-tirmidhi",
		booksCount: 49,
		hadithsCount: 3956,
		rank: "الجامع الكبير · أحد السنن الأربع",
		description: "يمتاز بذكر درجة كل حديث (صحيح، حسن، غريب) وبعرض أقوال الفقهاء ومذاهب الصحابة والتابعين عقب كثير من الأحاديث.",
		curatedChapters: [
			{
				number: "1",
				title: "أبواب الطهارة"
			},
			{
				number: "2",
				title: "أبواب الصلاة"
			},
			{
				number: "5",
				title: "أبواب الزكاة"
			},
			{
				number: "8",
				title: "أبواب الصوم"
			},
			{
				number: "27",
				title: "أبواب البر والصلة"
			},
			{
				number: "36",
				title: "أبواب الزهد"
			},
			{
				number: "48",
				title: "أبواب الدعوات"
			}
		]
	},
	{
		id: "nasai",
		name: "سنن النسائي",
		imamName: "الإمام أحمد بن شعيب النسائي",
		deathHijri: "ت ٣٠٣ هـ",
		apiEdition: "ara-nasai",
		booksCount: 51,
		hadithsCount: 5758,
		rank: "السنن الصغرى (المجتبى)",
		description: "من أشدّ كتب السنن تحرّياً في نقد الرجال والعلل، اختصره الإمام النسائي من سننه الكبرى ليكون أقرب للصحيح.",
		curatedChapters: [
			{
				number: "1",
				title: "كتاب الطهارة"
			},
			{
				number: "5",
				title: "كتاب الصلاة"
			},
			{
				number: "23",
				title: "كتاب الزكاة"
			},
			{
				number: "22",
				title: "كتاب الصيام"
			},
			{
				number: "24",
				title: "كتاب مناسك الحج"
			},
			{
				number: "47",
				title: "كتاب الإيمان وشرائعه"
			}
		]
	},
	{
		id: "ibnmajah",
		name: "سنن ابن ماجه",
		imamName: "الإمام محمد بن يزيد بن ماجه القزويني",
		deathHijri: "ت ٢٧٣ هـ",
		apiEdition: "ara-ibnmajah",
		booksCount: 37,
		hadithsCount: 4341,
		rank: "سادس الكتب الستة المعتمدة",
		description: "يضم زوائد حديثية نفيسة على الكتب الخمسة، ويبدأ بمقدمة عظيمة في اتباع السنة والاعتصام بالحديث النبوي.",
		curatedChapters: [
			{
				number: "1",
				title: "كتاب الطهارة وسننها"
			},
			{
				number: "5",
				title: "كتاب إقامة الصلاة والسنة فيها"
			},
			{
				number: "7",
				title: "كتاب الصيام"
			},
			{
				number: "8",
				title: "كتاب الزكاة"
			},
			{
				number: "33",
				title: "كتاب الأدب"
			},
			{
				number: "34",
				title: "كتاب الدعاء"
			},
			{
				number: "37",
				title: "كتاب الزهد"
			}
		]
	},
	{
		id: "malik",
		name: "موطأ الإمام مالك بن أنس",
		imamName: "الإمام مالك بن أنس الأصبحي (إمام دار الهجرة)",
		deathHijri: "ت ١٧٩ هـ",
		apiEdition: "ara-malik",
		booksCount: 61,
		hadithsCount: 1858,
		rank: "من أقدم دواوين الحديث والفقه الإسلامي",
		description: "جمع فيه الإمام مالك الأحاديث المرفوعة وآثار الصحابة وعمل أهل المدينة المنورة، وكان من أول ما صُنّف على الأبواب الفقهية.",
		curatedChapters: [
			{
				number: "1",
				title: "كتاب وقوت الصلاة"
			},
			{
				number: "2",
				title: "كتاب الطهارة"
			},
			{
				number: "3",
				title: "كتاب الصلاة"
			},
			{
				number: "17",
				title: "كتاب الزكاة"
			},
			{
				number: "18",
				title: "كتاب الصيام"
			},
			{
				number: "47",
				title: "كتاب حسن الخلق"
			},
			{
				number: "54",
				title: "كتاب صفة النبي ﷺ"
			}
		]
	},
	{
		id: "ahmad",
		name: "مسند الإمام أحمد بن حنبل",
		imamName: "الإمام أحمد بن محمد بن حنبل الشيباني",
		deathHijri: "ت ٢٤١ هـ",
		booksCount: 30,
		hadithsCount: 27647,
		rank: "أوسع المسانيد النبوية الجامعة",
		description: "رتّبه الإمام أحمد على مسانيد الصحابة الكرام، فبدأ بالعشرة المبشرين بالجنة ثم أهل البيت والصحابة والمكثرين والمكيات والمدنيات والشاميات والكوفيات.",
		curatedChapters: [
			{
				number: "1",
				title: "مسند العشرة المبشرين بالجنة",
				summary: "يضم مرويات أبي بكر الصديق وعمر وعثمان وعلي وطلحة والزبير وعبد الرحمن وسعد وسعيد وأبي عبيدة رضي الله عنهم."
			},
			{
				number: "2",
				title: "مسند أهل البيت رضي الله عنهم",
				summary: "يضم أحاديث الحسن والحسين وفاطمة وعبد الله بن عباس وعبد الله بن جعفر رضي الله عنهم."
			},
			{
				number: "3",
				title: "مسند عبد الله بن عمر وعبد الله بن عمرو",
				summary: "مرويات عظيمة في العبادات والرقائق والآداب ومكارم الأخلاق."
			},
			{
				number: "4",
				title: "مسند أبي هريرة رضي الله عنه",
				summary: "أوسع مسانيد الصحابة روايةً للحديث النبوي الشريف عن النبي ﷺ."
			},
			{
				number: "5",
				title: "مسند أم المؤمنين عائشة رضي الله عنها",
				summary: "أحاديث الفقه الأسري والعبادات والسيرة النبوية داخل البيت النبوي."
			},
			{
				number: "6",
				title: "مسند أنس بن مالك وجابر بن عبد الله",
				summary: "مرويات خادم رسول الله ﷺ وصاحب الرحلة الطويلة في الفقه والحديث."
			},
			{
				number: "7",
				title: "مسانيد المكيين والمدنيين والشاميين والكوفيين",
				summary: "أحاديث الصحابة الذين نزلوا الأمصار الإسلامية ونشروا فيها السنة النبوية."
			}
		]
	},
	{
		id: "darimi",
		name: "سنن الدارمي",
		imamName: "الإمام عبد الله بن عبد الرحمن الدارمي",
		deathHijri: "ت ٢٥٥ هـ",
		booksCount: 24,
		hadithsCount: 3503,
		rank: "المسند الجامع · التاسع من الأمهات التسع",
		description: "يُعد التاسع في دواوين السنة النبوية التسعة، يتميّز بمقدمته الجامعة في فضائل النبي ﷺ وآداب طلب العلم وحفظ السنة.",
		curatedChapters: [
			{
				number: "1",
				title: "المقدمة (في فضل النبي ﷺ والعلم)",
				summary: "أبواب نفيسة في الأخلاق النبوية وحرمة الكذب على رسول الله ﷺ وآداب طالب العلم."
			},
			{
				number: "2",
				title: "كتاب الطهارة",
				summary: "أحكام الوضوء والغسل والتيمم والمياه والسنن العملية للطهارة."
			},
			{
				number: "3",
				title: "كتاب الصلاة",
				summary: "المواقيت والأذان والجماعة والخشوع وسنن الصلوات."
			},
			{
				number: "4",
				title: "كتاب الزكاة والصوم والحج",
				summary: "الأحكام الجامعة لأركان الإسلام العملية وآثارها."
			},
			{
				number: "5",
				title: "كتاب الفضائل والقرآن والرقائق",
				summary: "أحاديث في فضائل السور والآيات وتزكية النفس وتدبّر القرآن الكريم."
			}
		]
	}
];
var SUNNAH_TOTALS = {
	collectionsCount: SUNNAH_COLLECTIONS.length,
	totalBooksCount: SUNNAH_COLLECTIONS.reduce((sum, c) => sum + c.booksCount, 0),
	totalHadithsCount: SUNNAH_COLLECTIONS.reduce((sum, c) => sum + c.hadithsCount, 0)
};
var AHMAD_DARIMI_SAMPLES = {
	ahmad: {
		"1": [{
			number: "1",
			narrator: "عن أبي بكر الصديق رضي الله عنه",
			text: "قال رسول الله ﷺ: «سَلُوا اللَّهَ الْيَقِينَ وَالْمُعَافَاةَ، فَإِنَّهُ لَمْ يُؤْتَ أَحَدٌ بَعْدَ الْيَقِينِ خَيْرًا مِنَ الْمُعَافَاةِ»."
		}, {
			number: "188",
			narrator: "عن عمر بن الخطاب رضي الله عنه",
			text: "قال رسول الله ﷺ: «إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى»."
		}],
		"2": [{
			number: "1719",
			narrator: "عن الحسن بن علي رضي الله عنهما",
			text: "حفظتُ من رسول الله ﷺ: «دَعْ مَا يَرِيبُكَ إِلَى مَا لاَ يَرِيبُكَ، فَإِنَّ الصِّدْقَ طُمَأْنِينَةٌ وَإِنَّ الْكَذِبَ رِيبَةٌ»."
		}],
		"3": [{
			number: "6494",
			narrator: "عن عبد الله بن عمرو رضي الله عنهما",
			text: "قال رسول الله ﷺ: «الرَّاحِمُونَ يَرْحَمُهُمُ الرَّحْمَنُ، ارْحَمُوا مَنْ فِي الأَرْضِ يَرْحَمْكُمْ مَنْ فِي السَّمَاءِ»."
		}],
		"4": [{
			number: "8595",
			narrator: "عن أبي هريرة رضي الله عنه",
			text: "قال رسول الله ﷺ: «إِنَّمَا بُعِثْتُ لِأُتَمِّمَ صَالِحَ الأَخْلاَقِ»."
		}],
		"5": [{
			number: "24041",
			narrator: "عن عائشة رضي الله عنها",
			text: "قال رسول الله ﷺ: «أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ»."
		}],
		"6": [{
			number: "12697",
			narrator: "عن أنس بن مالك رضي الله عنه",
			text: "قال رسول الله ﷺ: «يَسِّرُوا وَلَا تُعَسِّرُوا، وَبَشِّرُوا وَلَا تُنَفِّرُوا»."
		}],
		"7": [{
			number: "17580",
			narrator: "عن شداد بن أوس رضي الله عنه",
			text: "قال رسول الله ﷺ: «الْكَيِّسُ مَنْ دَانَ نَفْسَهُ وَعَمِلَ لِمَا بَعْدَ الْمَوْتِ»."
		}]
	},
	darimi: {
		"1": [{
			number: "355",
			narrator: "عن عبد الله بن عمرو رضي الله عنهما",
			text: "قال رسول الله ﷺ: «بَلِّغُوا عَنِّي وَلَوْ آيَةً»."
		}, {
			number: "240",
			narrator: "عن أبي هريرة رضي الله عنه",
			text: "«مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا، سَهَّلَ اللَّهُ لَهُ طَرِيقًا إِلَى الْجَنَّةِ»."
		}],
		"2": [{
			number: "653",
			narrator: "عن أبي مالك الأشعري رضي الله عنه",
			text: "قال رسول الله ﷺ: «الطُّهُورُ شَطْرُ الإِيمَانِ»."
		}],
		"3": [{
			number: "1234",
			narrator: "عن أبي هريرة رضي الله عنه",
			text: "قال رسول الله ﷺ: «أَقْرَبُ مَا يَكُونُ الْعَبْدُ مِنْ رَبِّهِ وَهُوَ سَاجِدٌ، فَأَكْثِرُوا الدُّعَاءَ»."
		}],
		"4": [{
			number: "1735",
			narrator: "عن أبي هريرة رضي الله عنه",
			text: "قال رسول الله ﷺ: «مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ»."
		}],
		"5": [{
			number: "3357",
			narrator: "عن عثمان بن عفان رضي الله عنه",
			text: "قال رسول الله ﷺ: «خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ»."
		}]
	}
};
// src/data/sunnahSectionAr.ts
var EXACT_SECTION_AR = {
	"revelation": "بدء الوحي",
	"belief": "الإيمان",
	"faith": "الإيمان",
	"knowledge": "العلم",
	"ablutions (wudu')": "الوضوء",
	"ablutions": "الوضوء",
	"wudu": "الوضوء",
	"purification": "الطهارة",
	"purification (kitab al-taharah)": "الطهارة",
	"bathing (ghusl)": "الغسل",
	"ghusl": "الغسل",
	"menstrual periods": "الحيض",
	"menstruation": "الحيض",
	"rubbing hands and feet with dust (tayammum)": "التيمم",
	"tayammum": "التيمم",
	"prayers (salat)": "الصلاة",
	"prayer (kitab al-salat)": "الصلاة",
	"prayer": "الصلاة",
	"the times of the prayers": "مواقيت الصلاة",
	"times of the prayers": "مواقيت الصلاة",
	"prayer times": "مواقيت الصلاة",
	"call to prayers (adhaan)": "الأذان",
	"call to prayer": "الأذان",
	"adhan": "الأذان",
	"friday prayer": "الجمعة",
	"friday": "الجمعة",
	"fear prayer": "صلاة الخوف",
	"the two festivals (eids)": "العيدين",
	"eids": "العيدين",
	"witr prayer": "الوتر",
	"witr": "الوتر",
	"invoking allah for rain (istisqaa)": "الاستسقاء",
	"istisqaa": "الاستسقاء",
	"eclipses": "الكسوف",
	"prostration during recital of qur'an": "سجود التلاوة",
	"shortening the prayers (at-taqseer)": "تقصير الصلاة",
	"prayer at night (tahajjud)": "التهجد",
	"virtues of prayer at masjid makkah and madinah": "فضل الصلاة في مسجد مكة والمدينة",
	"actions while praying": "العمل في الصلاة",
	"forgetfulness in prayer": "السهو في الصلاة",
	"funerals (al-janaa'iz)": "الجنائز",
	"funerals": "الجنائز",
	"obligatory charity tax (zakat)": "الزكاة",
	"zakat": "الزكاة",
	"charity": "الصدقة",
	"hajj (pilgrimage)": "الحج",
	"hajj": "الحج",
	"pilgrimage": "الحج",
	"umrah (minor pilgrimage)": "العمرة",
	"umrah": "العمرة",
	"pilgrims prevented from completing the pilgrimage": "المحصر",
	"penalty of hunting while on pilgrimage": "جزاء الصيد",
	"virtues of madinah": "فضائل المدينة",
	"fasting": "الصيام",
	"praying at night in ramadaan (taraweeh)": "صلاة التراويح",
	"virtues of the night of qadr": "فضل ليلة القدر",
	"retiring to a mosque for remembrance of allah (i'tikaf)": "الاعتكاف",
	"sales and trade": "البيوع",
	"sales in which a price is paid for goods to be delivered later (as-salam)": "السلم",
	"shuf'a": "الشفعة",
	"hiring": "الإجارة",
	"transferance of a debt from one person to another (al-hawaala)": "الحوالة",
	"kafalah": "الكفالة",
	"representation, authorization, business by proxy": "الوكالة",
	"agriculture": "المزارعة",
	"distribution of water": "المساقاة",
	"loans, payment of loans, freezing of property, bankruptcy": "الاستقراض وأداء الديون",
	"khusoomaat": "الخصومات",
	"lost things picked up by someone (luqata)": "اللقطة",
	"oppressions": "المظالم",
	"partnership": "الشركة",
	"mortgaging": "الرهن",
	"manumission of slaves": "العتق",
	"makaatib": "المكاتب",
	"gifts": "الهبة",
	"witnesses": "الشهادات",
	"peacemaking": "الصلح",
	"conditions": "الشروط",
	"wills and testaments (wasaayaa)": "الوصايا",
	"wills": "الوصايا",
	"fighting for the cause of allah (jihaad)": "الجهاد والسير",
	"jihad": "الجهاد",
	"one-fifth of booty to the cause of allah (khumus)": "فرض الخمس",
	"jizyah and mawaada'ah": "الجزية والموادعة",
	"beginning of creation": "بدء الخلق",
	"prophets": "أحاديث الأنبياء",
	"virtues and merits of the prophet (pbuh) and his companions": "المناقب",
	"companions of the prophet": "فضائل أصحاب النبي ﷺ",
	"merits of the helpers in madinah (ansaar)": "مناقب الأنصار",
	"military expeditions led by the prophet (pbuh) (al-maghaazi)": "المغازي",
	"prophetic commentary on the qur'an (tafseer of the prophet (pbuh))": "التفسير",
	"virtues of the qur'an": "فضائل القرآن",
	"wedlock, marriage (nikaah)": "النكاح",
	"marriage": "النكاح",
	"divorce": "الطلاق",
	"supporting the family": "النفقات",
	"food, meals": "الأطعمة",
	"sacrifice on occasion of birth (`aqiqa)": "العقيقة",
	"hunting, slaughtering": "الذبائح والصيد",
	"al-adha festival sacrifice (adaahi)": "الأضاحي",
	"drinks": "الأشربة",
	"patients": "المرضى",
	"medicine": "الطب",
	"dress": "اللباس",
	"good manners and form (al-adab)": "الأدب",
	"good manners": "الأدب",
	"manners": "الأدب",
	"asking permission": "الاستئذان",
	"invocations": "الدعوات",
	"supplications": "الدعوات والأذكار",
	"to make the heart tender (ar-riqaq)": "الرقاق",
	"divine will (al-qadar)": "القدر",
	"oaths and vows": "الأيمان والنذور",
	"expiation for unfulfilled oaths": "كفارات الأيمان",
	"laws of inheritance (al-faraa'id)": "الفرائض",
	"inheritance": "الفرائض",
	"limits and punishments set by allah (hudood)": "الحدود",
	"blood money (ad-diyat)": "الديات",
	"apostates": "استتابة المرتدين",
	"(statements made under) coercion": "الإكراه",
	"tricks": "الحيل",
	"interpretation of dreams": "تعبير الرؤيا",
	"afflictions and the end of the world": "الفتن",
	"judgments (ahkaam)": "الأحكام",
	"wishes": "التمني",
	"accepting information given by a truthful person": "أخبار الآحاد",
	"holding fast to the qur'an and sunnah": "الاعتصام بالكتاب والسنة",
	"oneness, uniqueness of allah (tawheed)": "التوحيد",
	"tawheed": "التوحيد",
	"introduction": "المقدمة",
	"the book of faith": "كتاب الإيمان",
	"the book of purification": "كتاب الطهارة",
	"the book of menstruation": "كتاب الحيض",
	"the book of prayers": "كتاب الصلاة",
	"the book of mosques and places of prayer": "كتاب المساجد ومواضع الصلاة",
	"the book of prayer - travellers": "كتاب صلاة المسافرين",
	"the book of prayer - friday": "كتاب الجمعة",
	"the book of prayer - two eids": "كتاب صلاة العيدين",
	"the book of prayer - rain": "كتاب الاستسقاء",
	"the book of prayer - eclipses": "كتاب الكسوف",
	"the book of prayer - funerals": "كتاب الجنائز",
	"the book of zakat": "كتاب الزكاة",
	"the book of fasting": "كتاب الصيام",
	"the book of i'tikaf": "كتاب الاعتكاف",
	"the book of pilgrimage": "كتاب الحج",
	"the book of marriage": "كتاب النكاح",
	"the book of suckling": "كتاب الرضاع",
	"the book of divorce": "كتاب الطلاق",
	"the book of invoking curses": "كتاب اللعان",
	"the book of emancipating slaves": "كتاب العتق",
	"the book of transactions": "كتاب البيوع",
	"the book of musaqah": "كتاب المساقاة",
	"the book of the rules of inheritance": "كتاب الفرائض",
	"the book of gifts": "كتاب الهبات",
	"the book of wills": "كتاب الوصايا",
	"the book of vows": "كتاب النذر",
	"the book of oaths": "كتاب الأيمان",
	"the book of oaths, muharibin, qasas (retaliation), and diyat (blood money)": "كتاب القسامة والمحاربين والقصاص والديات",
	"the book of legal punishments": "كتاب الحدود",
	"the book of judicial decisions": "كتاب الأقضية",
	"the book of lost property": "كتاب اللقطة",
	"the book of jihad and expeditions": "كتاب الجهاد والسير",
	"the book on government": "كتاب الإمارة",
	"the book of hunting, slaughter, and what may be eaten": "كتاب الصيد والذبائح",
	"the book of sacrifices": "كتاب الأضاحي",
	"the book of drinks": "كتاب الأشربة",
	"the book of clothes and adornment": "كتاب اللباس والزينة",
	"the book of manners and etiquette": "كتاب الآداب",
	"the book of greetings": "كتاب السلام",
	"the book concerning the use of correct words": "كتاب الألفاظ من الأدب",
	"the book of poetry": "كتاب الشعر",
	"the book of dreams": "كتاب الرؤيا",
	"the book of virtues": "كتاب الفضائل",
	"the book of the merits of the companions": "كتاب فضائل الصحابة",
	"the book of virtue, enjoining good manners, and joining of the ties of kinship": "كتاب البر والصلة والآداب",
	"the book of destiny": "كتاب القدر",
	"the book of knowledge": "كتاب العلم",
	"the book of remembrance of allah, supplication, repentance and seeking forgiveness": "كتاب الذكر والدعاء والتوبة والاستغفار",
	"the book of heart-melting traditions": "كتاب الرقاق",
	"the book of repentance": "كتاب التوبة",
	"characteristics of the day of judgment, paradise, and hell": "كتاب صفة القيامة والجنة والنار",
	"the book of paradise, its description, its bounties and its intimate companions": "كتاب الجنة وصفة نعيمها",
	"the book of tribulations and portents of the last hour": "كتاب الفتن وأشراط الساعة",
	"the book of zuhd and softening of hearts": "كتاب الزهد والرقائق",
	"the book of commentary on the qur'an": "كتاب التفسير",
	"the book of the sunnah": "كتاب السنة",
	"chapters on purification": "أبواب الطهارة",
	"chapters on salat": "أبواب الصلاة",
	"chapters on al-witr": "أبواب الوتر",
	"chapters on the day of friday": "أبواب الجمعة",
	"chapters on the two eids": "أبواب العيدين",
	"chapters on traveling": "أبواب السفر",
	"chapters on zakat": "أبواب الزكاة",
	"chapters on fasting": "أبواب الصيام",
	"chapters on hajj": "أبواب الحج",
	"chapters on jana'iz": "أبواب الجنائز",
	"chapters on marriage": "أبواب النكاح",
	"chapters on suckling": "أبواب الرضاع",
	"chapters on divorce and li'an": "أبواب الطلاق واللعان",
	"chapters on business": "أبواب البيوع",
	"chapters on judgements from the messenger of allah": "أبواب الأحكام",
	"chapters on blood money": "أبواب الديات",
	"chapters on legal punishments (al-hudud)": "أبواب الحدود",
	"chapters on hunting": "أبواب الصيد",
	"chapters on sacrifices": "أبواب الأضاحي",
	"chapters on vows and oaths": "أبواب النذور والأيمان",
	"chapters on military expeditions": "أبواب السير",
	"chapters on virtues of jihad": "أبواب فضائل الجهاد",
	"chapters on jihad": "أبواب الجهاد",
	"chapters on clothing": "أبواب اللباس",
	"chapters on food": "أبواب الأطعمة",
	"chapters on drinks": "أبواب الأشربة",
	"chapters on righteousness and maintaining good relations with relatives": "أبواب البر والصلة",
	"chapters on medicine": "أبواب الطب",
	"chapters on inheritance": "أبواب الفرائض",
	"chapters on wills": "أبواب الوصايا",
	"chapters on wala' and gifts": "أبواب الولاء والهبة",
	"chapters on al-qadar": "أبواب القدر",
	"chapters on al-fitan": "أبواب الفتن",
	"chapters on dreams": "أبواب الرؤيا",
	"chapters on witnesses": "أبواب الشهادات",
	"chapters on zuhd": "أبواب الزهد",
	"chapters on the description of the day of judgement, ar-riqaq, and al-wara'": "أبواب صفة القيامة والرقائق والورع",
	"chapters on the description of paradise": "أبواب صفة الجنة",
	"chapters on the description of hellfire": "أبواب صفة جهنم",
	"chapters on faith": "أبواب الإيمان",
	"chapters on knowledge": "أبواب العلم",
	"chapters on seeking permission": "أبواب الاستئذان",
	"chapters on manners": "أبواب الأدب",
	"chapters on parables": "أبواب الأمثال",
	"chapters on the virtues of the qur'an": "أبواب فضائل القرآن",
	"chapters on recitation": "أبواب القراءات",
	"chapters on tafsir": "أبواب التفسير",
	"chapters on supplication": "أبواب الدعوات",
	"chapters on virtues": "أبواب المناقب",
	"sunnah": "السنة",
	"general behavior (kitab al-adab)": "الأدب",
	"office of the judge (kitab al-aqdiyah)": "الأقضية",
	"model behavior of the prophet (kitab al-sunnah)": "السنة",
	"tribute, spoils, and rulership (kitab al-kharaj, wal-fai' wal-imarah)": "الخراج والإمارة والفيء",
	"commercial transactions (kitab al-buyu)": "البيوع",
	"wages (kitab al-ijarah)": "الإجارة",
	"prescribed punishments (kitab al-hudud)": "الحدود",
	"types of blood-wit (kitab al-diyat)": "الديات",
	"divination and omens (kitab al-kahanah wa al-tatayyur)": "الكهانة والتطير",
	"combed hair (kitab al-tarajjul)": "الترجل",
	"signet-rings (kitab al-khatam)": "الخاتم",
	"trials and fierce battles (kitab al-fitan wa al-malahim)": "الفتن والملاحم",
	"the promised deliverer (kitab al-mahdi)": "المهدي",
	"battles (kitab al-malahim)": "الملاحم",
	"hot baths (kitab al-hammam)": "الحمام",
	"letters on the qur'an (kitab al-huruf wa al-qira'at)": "الحروف والقراءات",
	"prophetic virtues": "المناقب",
	"the book of the qur'an": "كتاب القرآن",
	"the book of the mosque": "كتاب المساجد",
	"the book of the qibla": "كتاب القبلة",
	"the book of the call to prayer": "كتاب الأذان",
	"the book of the imamate": "كتاب الإمامة",
	"the book of the opening of the prayer": "كتاب الافتتاح",
	"the book of forgetfulness": "كتاب السهو",
	"the book of qiyam al-lail (the night prayer) and voluntary prayers during the day": "كتاب قيام الليل وتطوع النهار",
	"the book of the two 'eids": "كتاب العيدين",
	"the book of seeking rain": "كتاب الاستسقاء",
	"the book of distribution of al-fay'": "كتاب قسم الفيء",
	"the book of al-bay'ah": "كتاب البيعة",
	"the book of al-'aqiqah": "كتاب العقيقة",
	"the book of al-fara'": "كتاب الفرع والعتيرة",
	"the book of seeking refuge with allah": "كتاب الاستعاذة",
	"the book of financial transactions": "كتاب البيوع",
	"the book of oaths and vows": "كتاب الأيمان والنذور",
	"the book of agriculture": "كتاب المزارعة",
	"the book of kind treatment of women": "كتاب عشرة النساء",
	"the book of fighting [the prohibition of bloodshed]": "كتاب تحريم الدم",
	"the book of the etiquette of judges": "كتاب آداب القضاة",
	"the book of faith and its signs": "كتاب الإيمان وشرائعه",
	"the book of adornment": "كتاب الزينة",
	"the book of blood money": "كتاب القسامة",
	"the book of the thief": "كتاب قطع السارق",
	"the book of the water": "كتاب المياه",
	"the book of the times": "كتاب المواقيت",
	"the book of purification and its sunnah": "كتاب الطهارة وسننها",
	"the book of prayer (kitab al-salat)": "كتاب الصلاة",
	"the book of rukyah": "كتاب الرقية",
	"the book of ruqyah": "كتاب الرقية",
	"the book of business transactions": "كتاب التجارات",
	"the book of rulings": "كتاب الأحكام",
	"the book of expiation": "كتاب الكفارات",
	"the book of freeing slaves": "كتاب العتق",
	"the book of lost items": "كتاب اللقطة",
	"the book of charity": "كتاب الصدقات",
	"the book of pawn": "كتاب الرهن",
	"the book of pre-emption": "كتاب الشفعة",
	"the book of testimony": "كتاب الشهادات",
	"the book of etiquette": "كتاب الأدب",
	"the book of asceticism": "كتاب الزهد",
	"the book of trials": "كتاب الفتن",
	"the book of tafsir": "كتاب التفسير",
	"the book of jihad": "كتاب الجهاد",
	"the book of food": "كتاب الأطعمة",
	"the book of medicine": "كتاب الطب",
	"the book of clothing": "كتاب اللباس",
	"the book of greetings and peace": "كتاب السلام",
	"the book of names": "كتاب الأسماء",
	"the book of dreams and visions": "كتاب الرؤيا",
	"the book of virtue": "كتاب البر",
	"the book of the sea": "كتاب البحر",
	"the book of buried treasure": "كتاب الكنوز",
	"the book of the madinah": "كتاب المدينة",
	"the book of the descriptions of the prophet": "كتاب الشمائل",
	"general": "أحاديث عامة"
};
var KEYWORD_RULES = [
	[/revelation/i, "بدء الوحي"],
	[/purification|taharah|water|clean/i, "الطهارة"],
	[/wudu|ablution/i, "الوضوء"],
	[/ghusl|bath/i, "الغسل"],
	[/tayammum|dust/i, "التيمم"],
	[/menstruat|haid/i, "الحيض"],
	[/adhan|adhaan|call to prayer/i, "الأذان"],
	[/mosque|masjid/i, "المساجد"],
	[/qibla/i, "القبلة"],
	[/imam/i, "الإمامة"],
	[/witr/i, "الوتر"],
	[/friday|jumuah/i, "الجمعة"],
	[/eclipse/i, "الكسوف"],
	[/istisqaa|rain/i, "الاستسقاء"],
	[/funeral|jana/i, "الجنائز"],
	[/forgetfulness|sahw/i, "السهو"],
	[/shortening|traveller|traveler|travel/i, "صلاة السفر والتقصير"],
	[/fear prayer/i, "صلاة الخوف"],
	[/night prayer|tahajjud|qiyam|taraweeh/i, "قيام الليل والتهجد"],
	[/eid|festival/i, "العيدين"],
	[/prayer|salat|salah/i, "الصلاة"],
	[/zakat|alms|charity|sadaqah/i, "الزكاة والصدقات"],
	[/i'tikaf|itikaf/i, "الاعتكاف"],
	[/qadr/i, "ليلة القدر"],
	[/fast|sawm|ramad/i, "الصيام"],
	[/umrah/i, "العمرة"],
	[/hajj|pilgrim/i, "الحج"],
	[/marriage|nikah|nikaah|wedlock/i, "النكاح"],
	[/suckl|breast/i, "الرضاع"],
	[/divorce|talaq|li'an|curs/i, "الطلاق"],
	[/aqiq/i, "العقيقة"],
	[/sacrific|adah|udhiya/i, "الأضاحي"],
	[/hunt|slaughter/i, "الصيد والذبائح"],
	[/drink|beverag/i, "الأشربة"],
	[/food|meal|eat/i, "الأطعمة"],
	[/sale|trade|business|transaction|buyu|commercial/i, "البيوع والمعاملات"],
	[/loan|debt|bankrupt/i, "القروض والديون"],
	[/mortgage|pawn/i, "الرهن"],
	[/partner/i, "الشركة"],
	[/agricult|cultiv|farm/i, "المزارعة"],
	[/hir|wage|ijar/i, "الإجارة"],
	[/gift|hiba/i, "الهبة"],
	[/will|wasa|testament/i, "الوصايا"],
	[/inherit|fara/i, "الفرائض والمواريث"],
	[/pre-empt|shuf/i, "الشفعة"],
	[/lost|luqata/i, "اللقطة"],
	[/slave|emancip|manum/i, "العتق"],
	[/witness|testimon/i, "الشهادات"],
	[/judge|judgm|judicial|ruling|ahkam|aqdiy/i, "الأقضية والأحكام"],
	[/oath|vow/i, "الأيمان والنذور"],
	[/expiat|kaffar/i, "الكفارات"],
	[/blood money|diyat|qasas|retaliat/i, "القصاص والديات"],
	[/punish|hudud|hudood|thief/i, "الحدود"],
	[/jihad|fight|expedit|maghaz|battle/i, "الجهاد والسير"],
	[/government|rulership|imarah|leader/i, "الإمارة والقيادة"],
	[/faith|belief|iman/i, "الإيمان"],
	[/tawheed|oneness/i, "التوحيد"],
	[/knowledge|ilm/i, "العلم"],
	[/sunnah/i, "السنة"],
	[/tafsir|tafseer|commentary/i, "التفسير"],
	[/virtues of the qur|recitat|qira/i, "فضائل القرآن والقراءات"],
	[/qur'an|quran/i, "القرآن"],
	[/companion|sahab|ansar|ansaar/i, "فضائل الصحابة"],
	[/prophet|manaqib|merit|virtue/i, "الفضائل والمناقب"],
	[/medicine|patient|sick|heal|ruqya/i, "الطب والمرضى والرقية"],
	[/dress|cloth|adorn|garment|ring|hair/i, "اللباس والزينة"],
	[/greeting|salam|peace/i, "السلام والاستئذان"],
	[/permission/i, "الاستئذان"],
	[/manner|adab|etiquette|righteous|kinship/i, "الأدب والبر والصلة"],
	[/supplicat|invocat|dua|remembr|dhikr|refuge/i, "الأذكار والدعوات"],
	[/repent|tawb/i, "التوبة والاستغفار"],
	[/heart|riqaq|zuhd|ascet|soften/i, "الرقاق والزهد"],
	[/qadar|destiny|divine will/i, "القدر"],
	[/dream|vision/i, "تعبير الرؤيا"],
	[/fitan|trial|affliction|hour|tribulat/i, "الفتن وأشراط الساعة"],
	[/paradise|jannah|hell|judgment|judgement|resurrect/i, "صفة القيامة والجنة والنار"],
	[/poetry|poem/i, "الشعر"],
	[/creation/i, "بدء الخلق"],
	[/madinah|medina/i, "فضائل المدينة"],
	[/makkah|mecca/i, "فضائل مكة"],
	[/intro/i, "المقدمة"]
];
function translateSunnahSectionToArabic(englishTitle, sectionNumber) {
	const raw = (englishTitle || "").trim();
	if (!raw) return `باب ${sectionNumber}`;
	if (/[\u0600-\u06FF]/.test(raw)) return raw;
	const lower = raw.toLowerCase().replace(/\s+/g, " ").trim();
	if (EXACT_SECTION_AR[lower]) return EXACT_SECTION_AR[lower];
	const stripped = lower.replace(/^(the\s+)?book\s+(of|on|concerning)\s+/i, "").replace(/^chapters?\s+(of|on|concerning)\s+/i, "").replace(/\s*\([^)]*\)\s*/g, " ").trim();
	if (EXACT_SECTION_AR[stripped]) return EXACT_SECTION_AR[stripped];
	for (const [pattern, ar] of KEYWORD_RULES) if (pattern.test(raw)) return ar;
	return `كتاب ${sectionNumber}`;
}
// src/components/SunnahLibraryView.tsx
var import_jsx_runtime = require_jsx_runtime();
var API_BASE = "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1";
var INFO_CACHE_KEY = "yaqeen_sunnah_info_v1";
var READER_FONT_KEY = "yaqeen_sunnah_font_size_v1";
var READER_PROGRESS_KEY = "yaqeen_sunnah_progress_v1";
function SunnahLibraryView() {
	const [selectedCollection, setSelectedCollection] = import_react.useState(null);
	const [selectedBook, setSelectedBook] = import_react.useState(null);
	const [sectionsMap, setSectionsMap] = import_react.useState({});
	const [sectionsLoading, setSectionsLoading] = import_react.useState(false);
	const [hadiths, setHadiths] = import_react.useState([]);
	const [hadithsLoading, setHadithsLoading] = import_react.useState(false);
	const [hadithsError, setHadithsError] = import_react.useState(null);
	const [searchQuery, setSearchQuery] = import_react.useState("");
	const [visibleLimit, setVisibleLimit] = import_react.useState(40);
	const [copiedKey, setCopiedKey] = import_react.useState(null);
	const [readerFontSize, setReaderFontSize] = import_react.useState(() => {
		try {
			const saved = Number(localStorage.getItem(READER_FONT_KEY));
			return Number.isFinite(saved) && saved >= 15 && saved <= 28 ? saved : 19;
		} catch {
			return 19;
		}
	});
	const [savedProgress, setSavedProgress] = import_react.useState(() => {
		try {
			const raw = localStorage.getItem(READER_PROGRESS_KEY);
			return raw ? JSON.parse(raw) : null;
		} catch {
			return null;
		}
	});
	const readerScrollRef = import_react.useRef(null);
	const pendingRestoreScrollRef = import_react.useRef(null);
	import_react.useEffect(() => {
		try {
			localStorage.setItem(READER_FONT_KEY, String(readerFontSize));
		} catch {}
	}, [readerFontSize]);
	import_react.useEffect(() => {
		if (!selectedBook) return;
		const prev = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = prev;
		};
	}, [selectedBook]);
	import_react.useEffect(() => {
		if (!selectedCollection || !selectedBook || hadithsLoading) return;
		const el = readerScrollRef.current;
		if (!el) return;
		if (pendingRestoreScrollRef.current !== null && pendingRestoreScrollRef.current > 0) {
			const target = pendingRestoreScrollRef.current;
			pendingRestoreScrollRef.current = null;
			requestAnimationFrame(() => {
				el.scrollTo({
					top: target,
					behavior: "auto"
				});
			});
		}
	}, [
		selectedCollection,
		selectedBook,
		hadithsLoading,
		hadiths.length
	]);
	import_react.useEffect(() => {
		if (!selectedCollection || !selectedBook) return;
		const el = readerScrollRef.current;
		if (!el) return;
		let timer = null;
		const save = () => {
			const next = {
				collectionId: selectedCollection.id,
				collectionName: selectedCollection.name,
				bookNumber: selectedBook.number,
				bookTitle: selectedBook.title,
				visibleLimit,
				scrollTop: Math.max(0, Math.round(el.scrollTop)),
				updatedAt: Date.now()
			};
			setSavedProgress(next);
			try {
				localStorage.setItem(READER_PROGRESS_KEY, JSON.stringify(next));
			} catch {}
		};
		save();
		const onScroll = () => {
			if (timer) clearTimeout(timer);
			timer = setTimeout(save, 350);
		};
		el.addEventListener("scroll", onScroll, { passive: true });
		return () => {
			if (timer) clearTimeout(timer);
			el.removeEventListener("scroll", onScroll);
		};
	}, [
		selectedCollection,
		selectedBook,
		visibleLimit
	]);
	import_react.useEffect(() => {
		if (!selectedCollection?.apiEdition) return;
		const colId = selectedCollection.id;
		if (sectionsMap[colId]?.length) return;
		let cancelled = false;
		setSectionsLoading(true);
		const loadSections = async () => {
			try {
				let infoData = null;
				try {
					const cached = localStorage.getItem(INFO_CACHE_KEY);
					if (cached) infoData = JSON.parse(cached);
				} catch {}
				if (!infoData) {
					const res = await fetch(`${API_BASE}/info.json`);
					if (!res.ok) throw new Error("info_failed");
					infoData = await res.json();
					try {
						localStorage.setItem(INFO_CACHE_KEY, JSON.stringify(infoData));
					} catch {}
				}
				const apiSec = infoData?.[colId]?.metadata?.sections ?? {};
				const curatedMap = new Map(selectedCollection.curatedChapters.map((c) => [c.number, c.title]));
				const parsed = Object.entries(apiSec).filter(([num, title]) => Number(num) > 0 && typeof title === "string" && title.trim().length > 0).sort((a, b) => Number(a[0]) - Number(b[0])).map(([number, title]) => ({
					number,
					title: curatedMap.get(number) ?? translateSunnahSectionToArabic(title.trim(), Number(number))
				}));
				if (!cancelled && parsed.length > 0) setSectionsMap((prev) => ({
					...prev,
					[colId]: parsed
				}));
			} catch {} finally {
				if (!cancelled) setSectionsLoading(false);
			}
		};
		loadSections();
		return () => {
			cancelled = true;
		};
	}, [selectedCollection, sectionsMap]);
	const openBook = async (col, book, restore) => {
		setSelectedCollection(col);
		setSelectedBook(book);
		setSearchQuery("");
		setVisibleLimit(restore?.visibleLimit && restore.visibleLimit > 40 ? restore.visibleLimit : 40);
		pendingRestoreScrollRef.current = restore?.scrollTop ?? 0;
		setHadithsError(null);
		if (col.id === "ahmad" || col.id === "darimi") {
			const sampleList = AHMAD_DARIMI_SAMPLES[col.id][book.number] ?? [];
			setHadiths(sampleList.map((s) => ({
				hadithnumber: Number(s.number),
				text: `${s.narrator}: ${s.text}`
			})));
			setHadithsLoading(false);
			return;
		}
		if (!col.apiEdition) return;
		const cacheKey = `yaqeen_sunnah_sec_${col.id}_${book.number}`;
		setHadiths([]);
		setHadithsLoading(true);
		try {
			const cached = localStorage.getItem(cacheKey) ?? sessionStorage.getItem(cacheKey);
			if (cached) {
				const parsed = JSON.parse(cached);
				setHadiths(parsed);
				setHadithsLoading(false);
				return;
			}
			const res = await fetch(`${API_BASE}/editions/${col.apiEdition}/sections/${book.number}.json`);
			if (!res.ok) throw new Error("fetch_failed");
			const list = ((await res.json()).hadiths ?? []).filter((h) => h.text && h.text.trim().length > 0);
			setHadiths(list);
			try {
				localStorage.setItem(cacheKey, JSON.stringify(list));
			} catch {
				try {
					sessionStorage.setItem(cacheKey, JSON.stringify(list));
				} catch {}
			}
		} catch {
			setHadithsError("تعذّر تحميل أحاديث هذا الكتاب الآن — تحقق من اتصال الإنترنت وأعد المحاولة.");
		} finally {
			setHadithsLoading(false);
		}
	};
	const activeSections = import_react.useMemo(() => {
		if (!selectedCollection) return [];
		const fetched = sectionsMap[selectedCollection.id];
		if (fetched && fetched.length > 0) return fetched;
		return selectedCollection.curatedChapters.map((c) => ({
			number: c.number,
			title: c.title
		}));
	}, [selectedCollection, sectionsMap]);
	const filteredSections = import_react.useMemo(() => {
		const q = searchQuery.trim();
		if (!q) return activeSections;
		return activeSections.filter((s) => s.title.includes(q) || s.number === q || toArabicIndic(Number(s.number)) === q);
	}, [activeSections, searchQuery]);
	const filteredHadiths = import_react.useMemo(() => {
		const q = searchQuery.trim();
		if (!q) return hadiths;
		return hadiths.filter((h) => h.text.includes(q) || String(h.hadithnumber) === q);
	}, [hadiths, searchQuery]);
	const handleCopy = async (text, key) => {
		if (await saveCardAsImage({
			title: "كتب السنن النبوية",
			text,
			filename: `sunnah-${key}`
		})) {
			setCopiedKey(key);
			setTimeout(() => setCopiedKey(null), 1600);
		}
	};
	if (selectedCollection && selectedBook) {
		const isPartialCollection = selectedCollection.id === "ahmad" || selectedCollection.id === "darimi";
		return import_react_dom.createPortal(/* @__PURE__ */ import_jsx_runtime.jsx("div", {
			ref: readerScrollRef,
			role: "dialog",
			"aria-modal": "true",
			"aria-label": selectedBook.title,
			className: "fixed inset-0 z-[100] bg-[#FAF9F6] dark:bg-[#0D1412] overflow-y-auto overflow-x-hidden overscroll-y-contain",
			style: {
				paddingTop: "env(safe-area-inset-top, 0px)",
				paddingBottom: "env(safe-area-inset-bottom, 0px)"
			},
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "w-full max-w-4xl mx-auto px-3 sm:px-6 pb-8 space-y-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "sticky top-0 z-10 -mx-3 px-3 sm:-mx-6 sm:px-6 bg-[#FAF9F6]/95 dark:bg-[#0D1412]/95 backdrop-blur-md py-2.5 sm:py-3 border-b border-[#181A18]/10 dark:border-white/10 space-y-2.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => {
									setSelectedBook(null);
									setSearchQuery("");
								},
								className: "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#14533C]/10 dark:bg-[#5DC69F]/15 text-xs font-semibold text-[#14533C] dark:text-[#66C7A3] hover:bg-[#14533C]/20 transition-colors max-w-[65%] truncate",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "truncate",
									children: ["رجوع إلى ", selectedCollection.name]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "inline-flex items-center gap-1 rounded-lg bg-white dark:bg-[#121A17] border border-[#181A18]/12 dark:border-white/12 px-1.5 py-1 shrink-0",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setReaderFontSize((s) => Math.max(15, s - 2)),
										className: "w-7 h-7 rounded-md hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center",
										"aria-label": "تصغير الخط",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Minus, { className: "w-3.5 h-3.5" })
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-[11px] font-semibold tabular-nums px-1 text-[#14533C] dark:text-[#66C7A3]",
										children: toArabicIndic(readerFontSize)
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setReaderFontSize((s) => Math.min(28, s + 2)),
										className: "w-7 h-7 rounded-md hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center",
										"aria-label": "تكبير الخط",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-3.5 h-3.5" })
									})
								]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
									className: "text-base sm:text-xl font-semibold text-[#181A18] dark:text-[#F2EFE9] leading-snug break-words",
									children: selectedBook.title
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-[11px] sm:text-xs text-[#6B6E68] dark:text-[#9CA5A0] truncate",
									children: [
										selectedCollection.name,
										" · ",
										selectedCollection.imamName
									]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "relative w-full sm:w-64 shrink-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-3.5 h-3.5 text-[#8E928C] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "search",
									value: searchQuery,
									onChange: (e) => setSearchQuery(e.target.value),
									placeholder: "ابحث داخل أحاديث الكتاب...",
									className: "w-full pr-8 pl-3 py-1.5 sm:py-2 rounded-xl bg-white dark:bg-[#121A17] border border-[#181A18]/12 dark:border-white/12 text-xs sm:text-sm"
								})]
							})]
						})]
					}),
					isPartialCollection && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-xl bg-[#FBF6EA] dark:bg-[#1A160E] border border-[#C9B382]/45 px-3.5 py-2.5 text-xs text-[#5A503C] dark:text-[#E2CFA3] leading-relaxed",
						children: [
							"يُعرض هنا مختارات صحيحة موثّقة من هذا الباب في ",
							selectedCollection.name,
							" لعدم توفر النص الرقمي الكامل للكتابين في الخادم المفتوح حالياً، ويمكنك تصفح النص الكامل لجميع الكتب السبعة الأخرى (البخاري، مسلم، أبي داوود، الترمذي، النسائي، ابن ماجه، موطأ مالك)."
						]
					}),
					hadithsLoading ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-10 text-center flex flex-col items-center gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(LoaderCircle, { className: "w-6 h-6 text-[#14533C] dark:text-[#66C7A3] animate-spin" }), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm text-[#5E625D] dark:text-[#A5AEA8]",
							children: "جارٍ تحميل أحاديث الكتاب..."
						})]
					}) : hadithsError ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl bg-amber-50 dark:bg-amber-900/20 border border-amber-300/60 p-6 text-center space-y-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm text-amber-800 dark:text-amber-200",
							children: hadithsError
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => void openBook(selectedCollection, selectedBook),
							className: "px-4 py-2 rounded-xl bg-[#14533C] text-white text-xs font-semibold",
							children: "إعادة المحاولة"
						})]
					}) : filteredHadiths.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "rounded-2xl border border-dashed border-[#181A18]/15 dark:border-white/15 p-8 text-center text-sm text-[#6B6E68]",
						children: "لا توجد أحاديث مطابقة للبحث في هذا الكتاب."
					}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-3.5",
						children: [filteredHadiths.slice(0, visibleLimit).map((h, idx) => {
							const key = `${selectedCollection.id}-${h.hadithnumber}-${idx}`;
							return /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
								className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-4 sm:p-6 space-y-3 overflow-hidden",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between gap-2 pb-2.5 border-b border-[#181A18]/6 dark:border-white/6 text-xs",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "font-semibold text-[#14533C] dark:text-[#66C7A3] tabular-nums",
										children: ["حديث رقم ", toArabicIndic(h.hadithnumber)]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => handleCopy(`${h.text}\n(${selectedCollection.name} · ${selectedBook.title} · حديث ${h.hadithnumber})`, key),
										className: "inline-flex items-center gap-1 text-[#5E625D] dark:text-[#B4B9B3] hover:text-[#14533C]",
										children: [copiedKey === key ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5 text-[#14533C]" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: copiedKey === key ? "تم الحفظ" : "حفظ كصورة" })]
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-editorial leading-[2.05] text-[#181A18] dark:text-[#F2EFE9] break-words select-text",
									style: { fontSize: `${readerFontSize}px` },
									children: h.text
								})]
							}, key);
						}), filteredHadiths.length > visibleLimit && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "text-center pt-2",
							children: /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => setVisibleLimit((n) => n + 40),
								className: "px-6 py-2.5 rounded-xl bg-[#14533C] text-white text-xs sm:text-sm font-semibold hover:bg-[#0f422f]",
								children: [
									"عرض المزيد من الأحاديث (",
									toArabicIndic(filteredHadiths.length - visibleLimit),
									" متبقٍ)"
								]
							})
						})]
					})
				]
			})
		}), document.body);
	}
	if (selectedCollection) return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6 animate-fade-in",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "pb-4 border-b border-[#181A18]/10 dark:border-white/10 space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => {
						setSelectedCollection(null);
						setSearchQuery("");
					},
					className: "inline-flex items-center gap-1.5 text-xs font-medium text-[#14533C] dark:text-[#66C7A3] hover:underline",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "رجوع إلى مكتبة كتب السنن التسعة" })]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col md:flex-row md:items-end justify-between gap-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-xs font-semibold text-[#9A7B3E] dark:text-[#E2C27A]",
							children: [
								selectedCollection.imamName,
								" · ",
								selectedCollection.deathHijri
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
							className: "text-2xl sm:text-3xl font-semibold text-[#181A18] dark:text-[#F2EFE9] mt-1",
							children: selectedCollection.name
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm text-[#5E625D] dark:text-[#A5AEA8] mt-1 max-w-2xl leading-relaxed",
							children: selectedCollection.description
						})
					] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-3 shrink-0 text-xs",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/10 dark:border-white/10 px-4 py-2.5 text-center",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[#6B6E68] dark:text-[#9CA5A0]",
								children: "عدد الكتب"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-lg font-bold text-[#14533C] dark:text-[#66C7A3] tabular-nums",
								children: toArabicIndic(selectedCollection.booksCount)
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/10 dark:border-white/10 px-4 py-2.5 text-center",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[#6B6E68] dark:text-[#9CA5A0]",
								children: "عدد الأحاديث"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-lg font-bold text-[#9A7B3E] dark:text-[#E2C27A] tabular-nums",
								children: toArabicIndic(selectedCollection.hadithsCount)
							})]
						})]
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
					className: "text-base sm:text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9]",
					children: [
						"فهرس الكتب والأبواب (",
						toArabicIndic(activeSections.length),
						")",
						sectionsLoading && /* @__PURE__ */ import_jsx_runtime.jsx(LoaderCircle, { className: "inline w-4 h-4 mr-2 animate-spin text-[#14533C]" })
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "relative w-full sm:w-72",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 text-[#8E928C] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
						type: "search",
						value: searchQuery,
						onChange: (e) => setSearchQuery(e.target.value),
						placeholder: "ابحث باسم الكتاب أو رقمه...",
						className: "w-full pr-9 pl-3 py-2 rounded-xl bg-white dark:bg-[#121A17] border border-[#181A18]/12 dark:border-white/12 text-xs sm:text-sm"
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3",
				children: filteredSections.map((sec) => {
					const curatedNote = selectedCollection.curatedChapters.find((c) => c.number === sec.number)?.summary;
					return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => void openBook(selectedCollection, sec),
						className: "text-right rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 hover:border-[#14533C]/45 p-4 flex items-start justify-between gap-3 transition-colors group",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-1 min-w-0",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "inline-block text-[11px] font-semibold text-[#9A7B3E] dark:text-[#E2C27A] tabular-nums",
									children: ["كتاب ", toArabicIndic(Number(sec.number))]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "text-sm sm:text-base font-semibold text-[#181A18] dark:text-[#F2EFE9] group-hover:text-[#14533C] dark:group-hover:text-[#66C7A3] transition-colors",
									children: sec.title
								}),
								curatedNote && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0] line-clamp-2",
									children: curatedNote
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-4 h-4 text-[#8E928C] shrink-0 mt-1 group-hover:-translate-x-0.5 transition-transform" })]
					}, sec.number);
				})
			})
		]
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6 animate-fade-in",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "pb-4 border-b border-[#181A18]/10 dark:border-white/10",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[#D4B46E] text-[#111A16] mb-2",
						children: "NEW جديد"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("h1", {
						className: "text-2xl sm:text-3xl font-semibold text-[#181A18] dark:text-[#F2EFE9] flex items-center gap-2.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Library, { className: "w-6 h-6 text-[#14533C] dark:text-[#66C7A3]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "كتب السنن النبوية (الأمهات التسع)" })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-1.5 text-sm text-[#5E625D] dark:text-[#A5AEA8]",
						children: "اختر أي إمام لتصفّح فهرس كتبه وأبوابه وقراءة الأحاديث النبوية الشريفة مباشرةً."
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "rounded-2xl bg-gradient-to-l from-[#0E3B2B] via-[#14533C] to-[#1A4E3C] text-white border border-[#E2C27A]/35 overflow-hidden",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "px-5 py-3 border-b border-white/15 flex items-center justify-between",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "text-sm font-semibold text-[#E2C27A]",
						children: "ملخّص دواوين السنة النبوية التسعة"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-[11px] text-white/75",
						children: "إحصائيات الأمهات المعتمدة"
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-3 divide-x divide-x-reverse divide-white/15 text-center",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "p-4 sm:p-5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] sm:text-xs text-white/80",
								children: "عدد أصول الكتب"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-1 text-2xl sm:text-3xl font-bold tabular-nums text-[#E2C27A]",
								children: toArabicIndic(SUNNAH_TOTALS.collectionsCount)
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "p-4 sm:p-5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] sm:text-xs text-white/80",
								children: "إجمالي الكتب والأبواب"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-1 text-2xl sm:text-3xl font-bold tabular-nums text-white",
								children: toArabicIndic(SUNNAH_TOTALS.totalBooksCount)
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "p-4 sm:p-5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] sm:text-xs text-white/80",
								children: "إجمالي الأحاديث"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-1 text-2xl sm:text-3xl font-bold tabular-nums text-[#9DE4C7]",
								children: toArabicIndic(SUNNAH_TOTALS.totalHadithsCount)
							})]
						})
					]
				})]
			}),
			savedProgress && (() => {
				const col = SUNNAH_COLLECTIONS.find((c) => c.id === savedProgress.collectionId);
				if (!col) return null;
				return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-2xl bg-[#FBF6EA] dark:bg-[#181611] border border-[#C9B382]/45 px-4 py-3 flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Bookmark, { className: "w-4 h-4 text-[#9A7B3E] dark:text-[#E2C27A] shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-[#6B5A32] dark:text-[#E2C27A]",
								children: "متابعة القراءة من حيث توقفت"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs sm:text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9] truncate",
								children: [
									savedProgress.collectionName,
									" — ",
									savedProgress.bookTitle
								]
							})]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => void openBook(col, {
							number: savedProgress.bookNumber,
							title: savedProgress.bookTitle
						}, {
							visibleLimit: savedProgress.visibleLimit,
							scrollTop: savedProgress.scrollTop
						}),
						className: "px-3.5 py-2 rounded-xl bg-[#14533C] text-white text-xs font-semibold hover:bg-[#0f422f] shrink-0",
						children: "استكمال القراءة"
					})]
				});
			})(),
			/* @__PURE__ */ import_jsx_runtime.jsx("section", {
				className: "hidden sm:block rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 overflow-x-auto",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("table", {
					className: "w-full text-right text-xs sm:text-sm min-w-[600px]",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("thead", {
						className: "bg-[#F8F6F1] dark:bg-[#0D1412] text-[#575A55] dark:text-[#B4B9B3] border-b border-[#181A18]/10 dark:border-white/10",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("tr", { children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("th", {
								className: "py-3 px-4 font-semibold",
								children: "الكتاب"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("th", {
								className: "py-3 px-4 font-semibold",
								children: "الإمام المصنّف"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("th", {
								className: "py-3 px-4 font-semibold text-center",
								children: "عدد الكتب والأبواب"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("th", {
								className: "py-3 px-4 font-semibold text-center",
								children: "عدد الأحاديث"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("th", {
								className: "py-3 px-4 font-semibold text-center",
								children: "فتح الفهرس"
							})
						] })
					}), /* @__PURE__ */ import_jsx_runtime.jsx("tbody", {
						className: "divide-y divide-[#181A18]/8 dark:divide-white/8",
						children: SUNNAH_COLLECTIONS.map((col) => /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
							onClick: () => {
								setSelectedCollection(col);
								setSearchQuery("");
								window.scrollTo({
									top: 0,
									behavior: "auto"
								});
							},
							className: "hover:bg-[#F8F6F1]/80 dark:hover:bg-white/5 cursor-pointer transition-colors",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("td", {
									className: "py-3.5 px-4 font-semibold text-[#14533C] dark:text-[#66C7A3]",
									children: col.name
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("td", {
									className: "py-3.5 px-4 text-[#4F534E] dark:text-[#C5CBC6]",
									children: col.imamName
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("td", {
									className: "py-3.5 px-4 text-center tabular-nums font-medium text-[#181A18] dark:text-[#F2EFE9]",
									children: toArabicIndic(col.booksCount)
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("td", {
									className: "py-3.5 px-4 text-center tabular-nums font-semibold text-[#9A7B3E] dark:text-[#E2C27A]",
									children: toArabicIndic(col.hadithsCount)
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("td", {
									className: "py-3.5 px-4 text-center",
									children: /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "inline-flex items-center gap-1 text-xs font-semibold text-[#14533C] dark:text-[#66C7A3]",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "قراءة" }), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-3.5 h-3.5" })]
									})
								})
							]
						}, col.id))
					})]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
				children: SUNNAH_COLLECTIONS.map((col) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => {
						setSelectedCollection(col);
						setSearchQuery("");
						window.scrollTo({
							top: 0,
							behavior: "auto"
						});
					},
					className: "text-right rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 hover:border-[#14533C]/45 p-5 flex flex-col justify-between gap-4 transition-colors group",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-start justify-between gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "w-10 h-10 rounded-xl bg-[#14533C]/10 dark:bg-[#5DC69F]/15 text-[#14533C] dark:text-[#66C7A3] flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-5 h-5" })
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[11px] font-medium text-[#9A7B3E] dark:text-[#E2C27A]",
									children: col.deathHijri
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
								className: "text-lg font-semibold text-[#181A18] dark:text-[#F2EFE9] group-hover:text-[#14533C] dark:group-hover:text-[#66C7A3] transition-colors",
								children: col.name
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs font-medium text-[#575A55] dark:text-[#B4B9B3]",
								children: col.imamName
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0] leading-relaxed line-clamp-2",
								children: col.description
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "pt-3 border-t border-[#181A18]/8 dark:border-white/8 flex items-center justify-between text-xs",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "text-[#4F534E] dark:text-[#C5CBC6] tabular-nums",
							children: [
								toArabicIndic(col.booksCount),
								" كتاباً · ",
								toArabicIndic(col.hadithsCount),
								" حديثاً"
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "inline-flex items-center gap-1 font-semibold text-[#14533C] dark:text-[#66C7A3]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "فهرس الكتب" }), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-3.5 h-3.5" })]
						})]
					})]
				}, col.id))
			})
		]
	});
}
export { SunnahLibraryView };
