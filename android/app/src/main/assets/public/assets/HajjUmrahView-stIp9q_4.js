import { En as Compass, J as require_jsx_runtime, Ln as BookOpen, Mn as ChevronDown, On as Circle, Un as require_react, Vn as createLucideIcon, Wn as __toESM, Xt as TriangleAlert, an as RotateCcw, en as Sparkles, kn as CircleCheck } from "./index-DE9t2BKo.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronUp = createLucideIcon("chevron-up", [["path", {
	d: "m18 15-6-6-6 6",
	key: "153udz"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ShieldAlert = createLucideIcon("shield-alert", [
	["path", {
		d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
		key: "oel41y"
	}],
	["path", {
		d: "M12 8v4",
		key: "1got3b"
	}],
	["path", {
		d: "M12 16h.01",
		key: "1drbdi"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Undo2 = createLucideIcon("undo-2", [["path", {
	d: "M9 14 4 9l5-5",
	key: "102s5s"
}], ["path", {
	d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",
	key: "f3b9sd"
}]]);
// src/data/hajjUmrahData.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var HAJJ_TYPES = [
	{
		id: "tamattu",
		name: "حج التمتّع",
		badge: "الأفضل عند الجمهور لغير من ساق الهدي",
		summary: "أن تحرم بالعمرة وحدها في أشهر الحج، فتؤديها كاملة وتتحلّل منها وتبقى حلالاً حتى يوم التروية (٨ ذي الحجة)، ثم تحرم بالحج وحده.",
		steps: "إحرام بالعمرة ← طواف ← سعي ← حلق/تقصير ← تحلّل تام ← إحرام بالحج في ٨ ذي الحجة ← مناسك الحج كاملة مع طواف الإفاضة وسعي الحج.",
		hadyRequired: "يجب فيه هدي شكرٍ لله تعالى (شاة أو سُبع بدنة/بقرة). فإن لم يجد صام ٣ أيام في الحج و٧ إذا رجع."
	},
	{
		id: "qiran",
		name: "حج القِران",
		badge: "يجمع بين العمرة والحج في نسك واحد",
		summary: "أن تحرم بالعمرة والحج معاً من الميقات (أو تحرم بالعمرة ثم تدخل الحج عليها قبل الشروع في الطواف)، وتبقى على إحرامك حتى يوم النحر.",
		steps: "إحرام بالعمرة والحج معاً ← طواف القدوم (سنة) ← سعي واحد يكفي للعمرة والحج ← البقاء محرماً ← مناسك الحج يوم ٨–١٣ ذي الحجة.",
		hadyRequired: "يجب فيه هدي مثل التمتع."
	},
	{
		id: "ifrad",
		name: "حج الإفراد",
		badge: "لأهل مكة أو لمن أراد الحج وحده",
		summary: "أن تحرم بالحج وحده دون عمرة، وتبقى على إحرامك حتى يوم النحر فتؤدي مناسك الحج كاملة.",
		steps: "إحرام بالحج وحده ← طواف القدوم (سنة) ← سعي الحج ← البقاء محرماً ← مناسك الحج كاملة.",
		hadyRequired: "لا يجب فيه هدي، وإنما يُستحب تطوعاً."
	}
];
var UMRAH_STEPS = [
	{
		id: "umrah-ihram",
		order: 1,
		title: "الإحرام من الميقات والتلبية",
		subtitle: "الدخول في نسك العمرة بالنية من الميقات المعتبر لبلدك",
		howTo: [
			"قبل الوصول للميقات أو عنده: يُسنّ الاغتسال والتطيب في البدن فقط (لا في ملابس الإحرام)، وقص الأظافر وتهذيب ما يُستحب تنظيفه.",
			"الرجل يلبس إزاراً ورداءً أبيضين غير مخيطين، ويكشف رأسه. والمرأة تلبس ما شاءت من الملابس الساترة غير المتبرجة بدون نقاب (تغطي وجهها بغطاء يُسدل عند مرور الرجال الأجانب) وبدون قفازين.",
			"تنوي بقلبك الدخول في العمرة وتقول: «لَبَّيْكَ اللَّهُمَّ عُمْرَةً». وإن خفت مانعاً (كمرض شديد أو عذر قاهر) قلت: «وإن حبسني حابس فمحلّي حيث حبستني».",
			"ابدأ فوراً بالتلبية بصوت مسموع للرجل وخافت للمرأة، وأكثر منها في طريقك إلى مكة.",
			"متى تتوقف التلبية؟ في العمرة تتوقف عن التلبية عند البدء بطواف العمرة (عند استلام الحجر الأسود في الشوط الأول)."
		],
		adhkar: [{
			label: "صيغة التلبية الصحيحة",
			text: "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ."
		}, {
			label: "نية الإحرام بالعمرة",
			text: "لَبَّيْكَ اللَّهُمَّ عُمْرَةً."
		}],
		commonMistakes: [
			"تجاوز الميقات (في الطائرة أو البر) بدون إحرام؛ فمن جاوزه وجب عليه الرجوع إليه إن أمكن، أو استشارة أهل العلم في الفدية.",
			"اعتقاد أن الإحرام هو لبس الثوب الأبيض فقط؛ الصحيح أن الإحرام هو نية الدخول في النسك.",
			"وضع الطيب أو العطر على ملابس الإحرام أو استعمال صابون معطر شديد بعد عقد النية.",
			"تغطية الرجل لرأسه أو لبس القميص والسراويل بعد عقد نية الإحرام."
		],
		prohibitions: [
			"أخذ شيء من الشعر أو تقليم الأظافر.",
			"استعمال الطيب والعطور في البدن أو الثوب بعد الإحرام.",
			"لبس المخيط (المفصل على قدر العضو) للرجل، وتغطية الرأس بشيء ملاصق.",
			"الرفث والجماع ومقدماته، والجدال والخصام.",
			"النقاب والقفازان للمرأة."
		],
		scholarNote: "في مسائل الاشتراط أو تجاوز الميقات عن جهل أو نسيان تختلف التفصيلات بين المذاهب، فاسأل أهل العلم عند وقوعها."
	},
	{
		id: "umrah-entering-haram",
		order: 2,
		title: "دخول المسجد الحرام ورؤية الكعبة",
		subtitle: "الخشوع والسكينة وأدعية دخول المسجد",
		howTo: [
			"ادخل المسجد الحرام برجلك اليمنى بهدوء وسكينة وتواضع لله تعالى.",
			"قل دعاء دخول المسجد وأكثر من استشعار عظمة البيت الحرام.",
			"عند رؤية الكعبة المشرفة استقبلها بخشوع وادعُ الله بما شئت من خيري الدنيا والآخرة.",
			"لا يوجد ذكر مخصوص ثابت لكل جدار أو باب من أبواب المسجد، بل اذكر الله بما تيسر من الأدعية المأثورة."
		],
		adhkar: [{
			label: "دعاء دخول المسجد",
			text: "بِسْمِ اللهِ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ."
		}, {
			label: "عند رؤية الكعبة",
			text: "اللَّهُمَّ زِدْ هَذَا الْبَيْتَ تَشْرِيفاً وَتَعْظِيماً وَتَكْرِيماً وَمَهَابَةً، وَزِدْ مَنْ شَرَّفَهُ وَكَرَّمَهُ مِمَّنْ حَجَّهُ أَوِ اعْتَمَرَهُ تَشْرِيفاً وَتَكْرِيماً وَتَعْظِيماً وَبِرّاً."
		}],
		commonMistakes: ["التزاحم والتدافع أو إيذاء الآخرين في الأبواب أو أثناء السير نحو المطاف.", "رفع الصوت بالدعاء الجماعي بما يشوّش على المصلين والطائفين."],
		prohibitions: ["تستمر جميع محظورات الإحرام حتى الحلق أو التقصير."]
	},
	{
		id: "umrah-tawaf",
		order: 3,
		title: "طواف العمرة (٧ أشواط) وركعتا المقام وزمزم",
		subtitle: "الطواف حول الكعبة سبعة أشواط ثم الصلاة عند مقام إبراهيم والشرب من زمزم",
		howTo: [
			"يُشترط للطواف الطهارة من الحدث الأكبر والأصغر (الوضوء)، وستر العورة، وأن يكون الطواف داخل المسجد الحرام حول الكعبة كاملةً خارج حِجر إسماعيل.",
			"للرجال فقط في طواف العمرة (الاضطباع): اجعل وسط الرداء تحت إبطك الأيمن وطرفيه على كتفك الأيسر طوال أشواط الطواف فقط، ثم أعده على كتفيك بعد الانتهاء.",
			"اجعل الكعبة عن يسارك، وابدأ من محاذاة الحجر الأسود (الخط المضيء أو العلامة الخضراء). استلم الحجر بيدك وقبّله إن تيسر بلا مزاحمة، فإن لم يتيسر فأشِر إليه بيدك اليمنى وقل: «بسم الله والله أكبر».",
			"يُسن للرجال فقط في الأشواط الثلاثة الأولى (الرَّمَل): الإسراع الخفيف مع تقارب الخطى دون جري أو إيذاء، ويمشي في الأشواط الأربعة الباقية مشياً عادياً.",
			"عند محاذاة الركن اليماني (الذي قبل الحجر الأسود): استلمه بيدك اليمنى إن تيسر بلا تقبيل ولا إشارة إن لم تبلغه.",
			"بين الركن اليماني والحجر الأسود قل الدعاء المأثور: «ربنا آتنا في الدنيا حسنة...». وباقي الشوط ادعُ بما شئت من القرآن والدعاء والاستغفار.",
			"كلما عدت لمحاذاة الحجر الأسود تمّ شوطٌ واحد، فأتمّ ٧ أشواط كاملة متصلة.",
			"بعد الفراغ من الشوط السابع، ارجع بردائك على كتفيك، وتوجّه خلف مقام إبراهيم (أو في أي مكان بالمسجد الحرام إن زحم المكان) فصلِّ ركعتين خفيفتين، يُسن قراءة «الكافرون» في الأولى و«الإخلاص» في الثانية بعد الفاتحة.",
			"بعد الركعتين توجّه إلى ماء زمزم واشرب منه وتضلّع وادعُ الله بما تحب."
		],
		adhkar: [
			{
				label: "عند استلام أو الإشارة للحجر الأسود",
				text: "بِسْمِ اللهِ وَاللهُ أَكْبَرُ."
			},
			{
				label: "بين الركن اليماني والحجر الأسود",
				text: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ."
			},
			{
				label: "عند التوجه لمقام إبراهيم",
				text: "وَاتَّخِذُوا مِنْ مَقَامِ إِبْرَاهِيمَ مُصَلًّى."
			}
		],
		commonMistakes: [
			"الدخول داخل حجر إسماعيل أثناء الطواف؛ لأنه جزء من الكعبة، فيبطل ذلك الشوط.",
			"الإشارة باليد إلى الركن اليماني من بعيد أو تقبيله؛ السنة مسحه باليد فقط إن تيسر.",
			"الوقوف الطويل والمزاحمة الشديدة لتقبيل الحجر الأسود وإيذاء المسلمين.",
			"الظن بوجوب صلاة الركعتين ملاصقتين لمقام إبراهيم مباشرة مما يسبب الزحام؛ بل تجوز في أي مكان بالمسجد.",
			"استمرار الاضطباع أثناء الصلاة؛ الصحيح تغطية الكتفين في الصلاة."
		],
		prohibitions: ["تستمر جميع محظورات الإحرام لأنك لم تتحلّل بعد."],
		scholarNote: "في حكم نقض الوضوء أثناء الطواف أو الشك في عدد الأشواط أقوال للمذاهب، والأحوط البناء على اليقين (الأقل)."
	},
	{
		id: "umrah-sai",
		order: 4,
		title: "السعي بين الصفا والمروة (٧ أشواط)",
		subtitle: "من الصفا إلى المروة شوط، والعودة من المروة إلى الصفا شوط",
		howTo: [
			"اتجه إلى جبل الصفا؛ وعند القرب منه اقرأ قوله تعالى: «إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ»، ثم قل: «أبدأ بما بدأ الله به».",
			"اصعد على الصفا (أو قف حيث ترى الكعبة) فاستقبل الكعبة وارفع يديك واحمد الله وكبّره وادعُ ثلاث مرات مع التهليل المأثور.",
			"انزل متجهاً إلى المروة؛ فإذا وصلت بين العلمين الأخضرين (الإضاءة الخضراء) يُسن للرجل الإسراع بالهرولة الخفيفة، أما المرأة فتمشي مشياً عادياً دائماً.",
			"إذا وصلت للمروة فقد أتممت شوطاً واحداً. قف مستقبلاً الكعبة وارفع يديك وكرر الذكر والدعاء كما فعلت على الصفا.",
			"ارجع من المروة إلى الصفا (هذا الشوط الثاني)، وهكذا حتى تتم ٧ أشواط تنتهي عند المروة.",
			"لا يُشترط الوضوء للسعي عند جمهور أهل العلم (لكنه أفضل وأكمل)."
		],
		adhkar: [{
			label: "عند الاقتراب من الصفا أول مرة",
			text: "إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ... نبدأ بما بدأ الله به."
		}, {
			label: "على الصفا والمروة مستقبلاً القبلة (ثلاث مرات)",
			text: "اللهُ أَكْبَرُ، اللهُ أَكْبَرُ، اللهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ. (ثم ادعُ بما شئت)."
		}],
		commonMistakes: [
			"حسبان الذهاب والعودة شوطاً واحداً؛ الصحيح أن الذهاب شوط والعودة شوط فتنتهي بالمروة في الشوط السابع.",
			"هرولة النساء بين العلمين الأخضرين؛ الإسراع للرجال فقط.",
			"إعادة قراءة «إن الصفا والمروة...» في كل شوط؛ هي تُقرأ مرة واحدة عند أول الصعود للصفا فقط."
		],
		prohibitions: ["تستمر محظورات الإحرام حتى الحلق أو التقصير."]
	},
	{
		id: "umrah-halq",
		order: 5,
		title: "الحلق أو التقصير (إتمام العمرة والتحلل)",
		subtitle: "ختام العمرة وحلّ جميع محظورات الإحرام",
		howTo: [
			"للرجل: يحلق شعر رأسه كاملاً بالموس (وهو أفضل لأن النبي ﷺ دعا للمحلّقين ثلاثاً وللمقصّرين مرة)، أو يقصّر من جميع جوانب الرأس بالتساوي.",
			"للمرأة: لا يجوز لها الحلق؛ وإنما تجمع أطراف شعرها وتقص من طرفه قدر أنملة (نحو ١–٢ سم تقريباً) من كل ضفيرة أو من جميع الشعر.",
			"بمجرد الحلق أو التقصير تكون قد أتممت العمرة بحمد الله وتحلّلت تحللاً كاملاً، فيباح لك لبس الملابس العادية والطيب وكل ما كان محظوراً عليك بالإحرام."
		],
		adhkar: [{
			label: "دعاء القبول بعد الفراغ من العمرة",
			text: "اللَّهُمَّ تَقَبَّلْ مِنِّي عُمْرَتِي، وَاغْفِرْ لِي ذَنْبِي، وَاجْعَلْهَا عُمْرَةً مَبْرُورَةً وَسَعْياً مَشْكُوراً."
		}],
		commonMistakes: ["تقصير الرجل لبضع شعرات من جانب واحد فقط؛ الصحيح تعميم التقصير على جميع الرأس.", "حلق المرأة أو تقصيرها أكثر من قدر الأنملة."],
		prohibitions: ["انتهت محظورات الإحرام بالكامل بعد الحلق أو التقصير."]
	}
];
var HAJJ_STEPS = [
	{
		id: "hajj-tarwiyah",
		order: 1,
		title: "يوم التروية (٨ ذي الحجة) والمبيت بمنى",
		subtitle: "الإحرام بالحج للمتمتع والتوجه إلى منى",
		howTo: [
			"إن كنت متمتعاً وقد تحللت من عمرتك: تُحرم بالحج من مكانك في مكة صباح ٨ ذي الحجة (اغتسل وتطيب والبس الإحرام ثم قل: «لبيك اللهم حجاً»). أما القارن والمفرد فهما باقيان على إحرامهما أصلاً.",
			"توجّه إلى منى قبل الظهر وصلِّ فيها الظهر والعصر والمغرب والعشاء وفجر التاسع، كل صلاة في وقتها مع قصر الصلاة الرباعية (ركعتين) بدون جمع.",
			"يُسنّ المبيت بمنى ليلة التاسع من ذي الحجة والإكثار من التلبية والذكر والدعاء والاستغفار.",
			"في صباح ٩ ذي الحجة وبعد طلوع الشمس تبدأ التحرك نحو عرفة بهدوء وتلبية."
		],
		adhkar: [{
			label: "نية الإحرام بالحج (للمتمتع)",
			text: "لَبَّيْكَ اللَّهُمَّ حَجّاً."
		}, {
			label: "التلبية المستمرة",
			text: "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ."
		}],
		commonMistakes: ["الجمع بين الصلوات في منى يوم التروية؛ السنة القصر بلا جمع.", "الاعتقاد بأن من لم يبت في منى ليلة ٩ بطل حجه؛ المبيت بمنى سنة وليس ركناً ولا واجباً."],
		prohibitions: ["تستمر جميع محظورات الإحرام للمحرمين."]
	},
	{
		id: "hajj-arafah",
		order: 2,
		title: "يوم عرفة (٩ ذي الحجة) — الركن الأعظم",
		subtitle: "«الحج عرفة» — الصلاة جمعاً وقصراً والوقوف حتى غروب الشمس",
		howTo: [
			"تأكد أنك داخل حدود عرفة الشرعية (لا داخل مسجد نمرة المتقدم خارج الحدود إن كان جزء منه في عرنة — انتبه للوحات الإرشادية).",
			"عند الزوال (وقت الظهر) صلِّ الظهر والعصر جمع تقديم وقصراً (ركعتين لكل منهما) بأذان واحد وإقامتين.",
			"تفرّغ بعد الصلاة للوقوف بعرفة والذكر والدعاء بإلحاح وخشوع مستقبلاً القبلة رافعاً يديك (ولا يلزم الصعود إلى جبل الرحمة أبداً).",
			"أكثر من التهليل والتكبير والاستغفار والدعاء لنفسك ووالديك وأهلك والمسلمين.",
			"لا تخرج من حدود عرفة قبل غروب الشمس! فمن خرج قبل الغروب ثم لم يعد إليها فعليه استشارة أهل العلم في الفدية.",
			"بعد غروب الشمس انفر بهدوء وسكينة نحو مزدلفة مع التلبية ولا تؤخّر الناس بالتدافع."
		],
		adhkar: [{
			label: "خير الدعاء يوم عرفة",
			text: "لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ."
		}],
		commonMistakes: [
			"الوقوف خارج حدود عرفة ظناً أنه من عرفة.",
			"المغادرة من عرفة قبل غروب الشمس.",
			"الاعتقاد بوجوب صعود جبل الرحمة والتمسّح به أو بالعمود؛ ذلك ليس من السنة.",
			"انشغال بعض الحجاج بالتصوير واللغو وتضييع أعظم ساعات الدعاء."
		],
		prohibitions: ["تستمر جميع محظورات الإحرام."],
		scholarNote: "من وصل عرفة ليلة العاشر قبل فجر يوم النحر فقد أدرك ركن الوقوف بعرفة، لكن يختلف الحكم في وجوب الدم لترك الجمع بين الليل والنهار."
	},
	{
		id: "hajj-muzdalifah",
		order: 3,
		title: "المبيت بمزدلفة ليلة العاشر وجمع الحصى",
		subtitle: "صلاة المغرب والعشاء جمعاً والمبيت ثم جمع الحصيات",
		howTo: [
			"عند الوصول إلى مزدلفة صلِّ المغرب (٣ ركعات) والعشاء قصراً (ركعتين) جمع تأخير (أو جمع تقديم حسب وقت الوصول) بأذان واحد وإقامتين.",
			"بتْ في مزدلفة ونمْ لترتاح لما ينتظرك في يوم النحر. ويُرخّص للضعفة والنساء وكبار السن ومن معهم المغادرة بعد غياب القمر أو منتصف الليل.",
			"التقط حصيات رمي جمرة العقبة (٧ حصيات لليوم العاشر، ويمكن التقاط باقي الحصى من منى أو مزدلفة). حجم الحصاة صغير مثل حبة الحمص أو البندق الصغير تقريباً.",
			"لا يلزم غسل الحصى بالماء ولا يشترط أن تكون كلها من مزدلفة.",
			"صلِّ الفجر في مزدلفة مبكراً وقف بالمشعر الحرام مستقبلاً القبلة تدعو وتكبّر حتى يُسفر الجو جداً قبل طلوع الشمس، ثم توجه إلى منى."
		],
		adhkar: [{
			label: "الذكر عند المشعر الحرام بعد الفجر",
			text: "اللهُ أَكْبَرُ، الْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ... (ودعاء طويل حتى يسفر الجو)."
		}],
		commonMistakes: [
			"رمي الحجارة الكبيرة أو النعال أو غسل الحصى بالماء أو العطور.",
			"مغادرة الأصحاء الأقوياء مزدلفة قبل منتصف الليل بلا عذر.",
			"صلاة المغرب والعشاء قبل الوصول إلى مزدلفة ثم إعادتها أو إضاعة وقتها."
		],
		prohibitions: ["تستمر محظورات الإحرام حتى التحلل الأول يوم النحر."]
	},
	{
		id: "hajj-nahr",
		order: 4,
		title: "يوم النحر (١٠ ذي الحجة) والتحلّل الأول والثاني",
		subtitle: "أعمال يوم العيد بالترتيب: الرمي ← الهدي ← الحلق/التقصير ← طواف الإفاضة ← السعي",
		howTo: [
			"العمل ١ — رمي جمرة العقبة الكبرى فقط: تقطع التلبية عند البدء برميها. ارمِ ٧ حصيات متعاقبات بيدك اليمنى، وكبّر مع كل حصاة قائلاً: «الله أكبر». اجعل مكة عن يسارك ومنى عن يمينك إن أمكن.",
			"العمل ٢ — الهدي (للمتمتع والقارن): ذبح شاة أو سُبع بدنة/بقرة (ويمكن التوكيل عبر البنوك والجهات الرسمية المعتمدة).",
			"العمل ٣ — الحلق أو التقصير: الحلق للرجل أفضل من التقصير، والمرأة تقصّر قدر أنملة من أطراف شعرها.",
			"التحلّل الأول (الأصغر): يحصل عند الجمهور بفعل اثنين من ثلاثة (الرمي، الحلق/التقصير، طواف الإفاضة). وبعده يحل لك كل شيء من محظورات الإحرام إلا الجماع ومقدماته.",
			"العمل ٤ — طواف الإفاضة (ركن الحج): انزل إلى مكة وطُف بالبيت ٧ أشواط (بدون رمل وبدون اضطباع لأنك تحللت)، وصلِّ ركعتين خلف المقام.",
			"العمل ٥ — السعي بين الصفا والمروة (٧ أشواط): واجب/ركن على المتمتع، وعلى القارن والمفرد إن لم يكونا قد سعيا بعد طواف القدوم.",
			"التحلّل الثاني (الأكبر): يحصل بإتمام الرمي والحلق وطواف الإفاضة والسعي (إن كان عليه سعي)، وبذلك تحلّ جميع محظورات الإحرام حتى العلاقة الزوجية."
		],
		adhkar: [{
			label: "التكبير مع كل حصاة",
			text: "اللهُ أَكْبَرُ."
		}, {
			label: "تكبيرات العيد المبارك",
			text: "اللهُ أَكْبَرُ، اللهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللهُ، وَاللهُ أَكْبَرُ، اللهُ أَكْبَرُ وَلِلَّهِ الْحَمْدُ."
		}],
		commonMistakes: [
			"الاعتقاد بأن تقديم عمل على آخر يوم النحر يبطل الحج؛ الصحيح أنه لا حرج مع الترتيب الأفضل لحديث «افعل ولا حرج».",
			"رمي الحصيات السبع دفعة واحدة؛ الصحيح رميها واحدة تلو الأخرى مع التكبير، وإلا لا تحسب إلا واحدة.",
			"الاضطباع أو الرمل في طواف الإفاضة بعد التحلل."
		],
		prohibitions: ["بعد التحلّل الأول: يباح اللبس والطيب والشعر والأظافر، ويظل الجماع محظوراً فقط.", "بعد التحلّل الثاني: تنتهي جميع محظورات الإحرام."],
		scholarNote: "تختلف المذاهب في تحديد أقل ما يحصل به التحلّل الأول (فالحنفية والحنابلة والشافعية لهم تفصيل في الرمي والحلق والطواف)، فمن قدّم وأخّر في غير يسير فليسأل أهل العلم."
	},
	{
		id: "hajj-tashriq",
		order: 5,
		title: "أيام التشريق (١١، ١٢، ١٣ ذي الحجة)",
		subtitle: "المبيت بمنى ورمي الجمرات الثلاث بعد الزوال — والتعجل أو التأخر",
		howTo: [
			"المبيت بمنى: يجب عند الجمهور المبيت في منى معظم الليل ليلتي ١١ و١٢ (وليلة ١٣ لمن لم يتعجل).",
			"وقت الرمي في أيام التشريق: يبدأ بعد زوال الشمس (دخول وقت الظهر) ولا يصح قبل الزوال عند الجمهور.",
			"الترتيب الواجب كل يوم: ابدأ بـ الجمرة الصغرى (٧ حصيات، تكبر مع كل حصاة)، ثم تقدم قليلاً واستقبل القبلة وادعُ دعاءً طويلاً ← ثم الجمرة الوسطى (٧ حصيات، تكبر مع كل حصاة)، ثم قف يساراً واستقبل القبلة وادعُ دعاءً طويلاً ← ثم الجمرة الكبرى / العقبة (٧ حصيات، تكبر مع كل حصاة) وتنصرف فوراً ولا تقف للدعاء بعدها.",
			"التعجّل في يوم ١٢ ذي الحجة: يجوز لمن أتم رمي يوم ١٢ أن يتعجل ويخرج من منى قبل غروب الشمس (مجموع الحصيات الكلي = ٧ + ٢١ + ٢١ = ٤٩ حصاة).",
			"التأخّر ليوم ١٣ ذي الحجة (أفضل): إن أدركتك الشمس وأنت بمنى يوم ١٢ وجب أن تبيت ليلة ١٣ وترمي الجمرات الثلاث بعد الزوال يوم ١٣ (مجموع الحصيات الكلي = ٧ + ٢١ + ٢١ + ٢١ = ٧٠ حصاة)."
		],
		adhkar: [{
			label: "التكبير في أيام التشريق",
			text: "اللهُ أَكْبَرُ، اللهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللهُ، وَاللهُ أَكْبَرُ، اللهُ أَكْبَرُ وَلِلَّهِ الْحَمْدُ."
		}, {
			label: "مع كل حصاة",
			text: "اللهُ أَكْبَرُ."
		}],
		commonMistakes: [
			"الرمي قبل زوال الشمس في أيام التشريق.",
			"الوقوف للدعاء بعد رمي الجمرة الكبرى (العقبة)؛ السنة الانصراف بعدها مباشرة.",
			"البدء بالجمرة الكبرى ثم الوسطى فالصغرى؛ الصحيح البدء بالصغرى ثم الوسطى ثم الكبرى.",
			"المتعجل يخرج بعد غروب شمس يوم ١٢؛ إن غابت الشمس وهو في منى لزمه المبيت ورمي يوم ١٣."
		],
		prohibitions: ["لا محظورات إحرام متبقية بعد التحلل الثاني، لكن تبقى حرمة مكة والمناسك وآدابها."]
	},
	{
		id: "hajj-wada",
		order: 6,
		title: "طواف الوداع وحكم الحائض والنفساء",
		subtitle: "آخر عهد الحاج بالبيت الحرام قبل السفر",
		howTo: [
			"بعد الانتهاء من جميع المناسك وعند إرادة السفر من مكة، تطوف بالبيت الحرام ٧ أشواط (بدون اضطباع وبدون رمل وبدون سعي بعده)، وتصلي ركعتين.",
			"اجعل طواف الوداع آخر عهدك بالبيت ولا تمكث بعده في مكة إلا لحاجة السفر اليسيرة.",
			"حكم الحائض والنفساء: يسقط عنهما طواف الوداع تماماً ولا دم عليهما ولا إثم، بدليل أمر النبي ﷺ بالتخفيف عن الحائض."
		],
		adhkar: [{
			label: "دعاء ختام الحج",
			text: "اللَّهُمَّ اجْعَلْهُ حَجّاً مَبْرُوراً، وَسَعْياً مَشْكُوراً، وَذَنْباً مَغْفُوراً، اللَّهُمَّ لَا تَجْعَلْهُ آخِرَ الْعَهْدِ بِبَيْتِكَ الْحَرَامِ."
		}],
		commonMistakes: ["السعي بعد طواف الوداع؛ لا سعي بعده.", "بقاء المرأة الحائض تنتظر في مكة أو تحملها مشقة الذهاب للطواف وهي معذورة شرعاً."],
		prohibitions: ["انتهت المناسك بالكامل — تقبّل الله منكم."]
	}
];
var JAMARAAT_DETAIL = {
	namesOrder: [
		"١. الجمرة الصغرى (الأقرب لمسجد الخيف) — يُرمى لها ٧ حصيات ثم يُوقف للدعاء مستقبلاً القبلة.",
		"٢. الجمرة الوسطى — يُرمى لها ٧ حصيات ثم يُوقف للدعاء مستقبلاً القبلة.",
		"٣. الجمرة الكبرى (جمرة العقبة) — يُرمى لها ٧ حصيات ثم يُنصرف مباشرة دون وقوف للدعاء."
	],
	pebbleCounts: [
		{
			day: "يوم النحر (١٠ ذي الحجة)",
			count: "٧ حصيات (العقبة الكبرى فقط)"
		},
		{
			day: "يوم ١١ ذي الحجة",
			count: "٢١ حصاة (٧ صغرى + ٧ وسطى + ٧ كبرى)"
		},
		{
			day: "يوم ١٢ ذي الحجة",
			count: "٢١ حصاة (٧ صغرى + ٧ وسطى + ٧ كبرى)"
		},
		{
			day: "يوم ١٣ ذي الحجة (للمتأخر)",
			count: "٢١ حصاة (٧ صغرى + ٧ وسطى + ٧ كبرى)"
		},
		{
			day: "المجموع للمتعجّل (حتى ١٢)",
			count: "٤٩ حصاة"
		},
		{
			day: "المجموع للمتأخّر (حتى ١٣)",
			count: "٧٠ حصاة"
		}
	],
	pebbleSize: "بحجم حبة الحمص أو البندق الصغير تقريباً (أكبر قليلاً من نواة التمر وأصغر من الجوزة). لا يُرمى بحجر كبير ولا حذاء ولا خشب.",
	howToThrow: "تُرمى كل حصاة على حدة بيدك اليمنى داخل الحوض (ليس شرطاً ضرب الشاخص/الجدار)، وتقول «الله أكبر» مع رمي كل حصاة. وإن سقطت خارج الحوض أُعيدت بحصاة أخرى.",
	timing: "يوم النحر: يُسنّ ضحىً ويجوز بعده. أيام التشريق (١١–١٣): يبدأ بعد زوال الشمس (أذان الظهر) ويمتد حتى المساء والليل للزحام.",
	proxyRule: "حكم التوكيل: يجوز التوكيل في الرمي لمن لا يستطيع الرمي بنفسه لعذر شرعي (كالشيخ الكبير العاجز، أو المريض، أو الحامل التي تخشى الضرر). ويرمي الوكيل عن نفسه أولاً ثم عن موكله عند كل جمرة في الوقت نفسه."
};
// src/components/HajjUmrahView.tsx
var import_jsx_runtime = require_jsx_runtime();
var STORAGE_KEY = "yaqeen_hajj_umrah_state_v1";
var DEFAULT_STATE = {
	checkedSteps: [],
	tawafCount: 0,
	tawafHistory: [],
	saiCount: 0,
	saiHistory: [],
	jamrahCounts: {
		small: 0,
		middle: 0,
		large: 0
	},
	jamrahTodayTotal: 0,
	jamrahHistory: [],
	tasbihCount: 0,
	tasbihHistory: []
};
function lightVibrate(ms = 22) {
	try {
		if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") navigator.vibrate(ms);
	} catch {}
}
function HajjUmrahView() {
	const [activeTab, setActiveTab] = import_react.useState("umrah");
	const [expandedIds, setExpandedIds] = import_react.useState({
		"umrah-ihram": true,
		"hajj-tarwiyah": true
	});
	const [selectedJamrah, setSelectedJamrah] = import_react.useState("small");
	const [confirmReset, setConfirmReset] = import_react.useState(null);
	const [state, setState] = import_react.useState(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			if (!raw) return DEFAULT_STATE;
			const parsed = JSON.parse(raw);
			return {
				checkedSteps: Array.isArray(parsed.checkedSteps) ? parsed.checkedSteps : [],
				tawafCount: Number.isFinite(parsed.tawafCount) ? Math.min(7, Math.max(0, Number(parsed.tawafCount))) : 0,
				tawafHistory: Array.isArray(parsed.tawafHistory) ? parsed.tawafHistory : [],
				saiCount: Number.isFinite(parsed.saiCount) ? Math.min(7, Math.max(0, Number(parsed.saiCount))) : 0,
				saiHistory: Array.isArray(parsed.saiHistory) ? parsed.saiHistory : [],
				jamrahCounts: parsed.jamrahCounts ?? {
					small: 0,
					middle: 0,
					large: 0
				},
				jamrahTodayTotal: Number.isFinite(parsed.jamrahTodayTotal) ? Number(parsed.jamrahTodayTotal) : 0,
				jamrahHistory: Array.isArray(parsed.jamrahHistory) ? parsed.jamrahHistory : [],
				tasbihCount: Number.isFinite(parsed.tasbihCount) ? Math.max(0, Number(parsed.tasbihCount)) : 0,
				tasbihHistory: Array.isArray(parsed.tasbihHistory) ? parsed.tasbihHistory : []
			};
		} catch {
			return DEFAULT_STATE;
		}
	});
	import_react.useEffect(() => {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
		} catch {}
	}, [state]);
	const toggleExpand = (id) => {
		setExpandedIds((prev) => ({
			...prev,
			[id]: !prev[id]
		}));
	};
	const toggleChecked = (id) => {
		lightVibrate(16);
		setState((prev) => {
			const exists = prev.checkedSteps.includes(id);
			return {
				...prev,
				checkedSteps: exists ? prev.checkedSteps.filter((x) => x !== id) : [...prev.checkedSteps, id]
			};
		});
	};
	const stepTawaf = () => {
		if (state.tawafCount >= 7) return;
		lightVibrate(25);
		setState((prev) => ({
			...prev,
			tawafHistory: [...prev.tawafHistory.slice(-15), prev.tawafCount],
			tawafCount: Math.min(7, prev.tawafCount + 1)
		}));
	};
	const undoTawaf = () => {
		setState((prev) => {
			if (prev.tawafHistory.length === 0) return prev;
			const last = prev.tawafHistory[prev.tawafHistory.length - 1];
			return {
				...prev,
				tawafCount: last,
				tawafHistory: prev.tawafHistory.slice(0, -1)
			};
		});
	};
	const stepSai = () => {
		if (state.saiCount >= 7) return;
		lightVibrate(25);
		setState((prev) => ({
			...prev,
			saiHistory: [...prev.saiHistory.slice(-15), prev.saiCount],
			saiCount: Math.min(7, prev.saiCount + 1)
		}));
	};
	const undoSai = () => {
		setState((prev) => {
			if (prev.saiHistory.length === 0) return prev;
			const last = prev.saiHistory[prev.saiHistory.length - 1];
			return {
				...prev,
				saiCount: last,
				saiHistory: prev.saiHistory.slice(0, -1)
			};
		});
	};
	const stepJamrah = () => {
		if (state.jamrahCounts[selectedJamrah] >= 7) return;
		lightVibrate(25);
		setState((prev) => ({
			...prev,
			jamrahHistory: [...prev.jamrahHistory.slice(-25), {
				id: selectedJamrah,
				prevCount: prev.jamrahCounts[selectedJamrah],
				prevTotal: prev.jamrahTodayTotal
			}],
			jamrahCounts: {
				...prev.jamrahCounts,
				[selectedJamrah]: Math.min(7, prev.jamrahCounts[selectedJamrah] + 1)
			},
			jamrahTodayTotal: prev.jamrahTodayTotal + 1
		}));
	};
	const undoJamrah = () => {
		setState((prev) => {
			if (prev.jamrahHistory.length === 0) return prev;
			const last = prev.jamrahHistory[prev.jamrahHistory.length - 1];
			return {
				...prev,
				jamrahCounts: {
					...prev.jamrahCounts,
					[last.id]: last.prevCount
				},
				jamrahTodayTotal: last.prevTotal,
				jamrahHistory: prev.jamrahHistory.slice(0, -1)
			};
		});
	};
	const stepTasbih = () => {
		lightVibrate(18);
		setState((prev) => ({
			...prev,
			tasbihHistory: [...prev.tasbihHistory.slice(-30), prev.tasbihCount],
			tasbihCount: prev.tasbihCount + 1
		}));
	};
	const undoTasbih = () => {
		setState((prev) => {
			if (prev.tasbihHistory.length === 0) return prev;
			const last = prev.tasbihHistory[prev.tasbihHistory.length - 1];
			return {
				...prev,
				tasbihCount: last,
				tasbihHistory: prev.tasbihHistory.slice(0, -1)
			};
		});
	};
	const performConfirmedReset = (target) => {
		lightVibrate(30);
		setState((prev) => {
			if (target === "tawaf") return {
				...prev,
				tawafCount: 0,
				tawafHistory: []
			};
			if (target === "sai") return {
				...prev,
				saiCount: 0,
				saiHistory: []
			};
			if (target === "jamrah") return {
				...prev,
				jamrahCounts: {
					small: 0,
					middle: 0,
					large: 0
				},
				jamrahTodayTotal: 0,
				jamrahHistory: []
			};
			return {
				...prev,
				tasbihCount: 0,
				tasbihHistory: []
			};
		});
		setConfirmReset(null);
	};
	const activeSteps = activeTab === "umrah" ? UMRAH_STEPS : HAJJ_STEPS;
	const doneCount = activeSteps.filter((s) => state.checkedSteps.includes(s.id)).length;
	const saiDirection = state.saiCount >= 7 ? "اكتمل السعي (٧ أشواط — انتهى عند المروة)" : state.saiCount % 2 === 0 ? `الشوط ${state.saiCount + 1}: من الصفا ← إلى المروة` : `الشوط ${state.saiCount + 1}: من المروة ← إلى الصفا`;
	const jamrahLabel = {
		small: "الصغرى",
		middle: "الوسطى",
		large: "الكبرى (العقبة)"
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		className: "max-w-5xl mx-auto space-y-6 pb-12",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
				className: "rounded-3xl bg-gradient-to-l from-[#0B2A20] via-[#14533C] to-[#1D6A4E] text-white p-6 sm:p-8 border border-[#E2C27A]/35 shadow-lg space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-wrap items-start justify-between gap-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-2 max-w-2xl",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "inline-flex items-center gap-2 text-xs font-semibold text-[#F4D996]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Compass, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "دليل عملي خطوة بخطوة · يحفظ تقدمك وعداداتك تلقائياً" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
								className: "text-2xl sm:text-3xl font-bold",
								children: "الحج والعمرة"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs sm:text-sm text-white/85 leading-relaxed",
								children: "شرح مبسّط ومفصّل لكل منسك بالترتيب مع الأدعية والأذكار، الأخطاء الشائعة، محظورات الإحرام، قائمة متابعة الإتمام، وعدّادات تفاعلية للطواف والسعي والجمرات والتسبيح."
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl bg-black/25 border border-white/15 px-4 py-3 text-center min-w-[120px]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-[11px] text-[#F4D996]",
							children: "المنجز في التبويب"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-2xl font-bold tabular-nums mt-0.5",
							children: [
								doneCount,
								"/",
								activeSteps.length
							]
						})]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-2 gap-2 bg-black/20 p-1.5 rounded-2xl max-w-md",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => setActiveTab("umrah"),
						className: `py-2.5 px-4 rounded-xl text-sm font-bold transition-colors ${activeTab === "umrah" ? "bg-[#E2C27A] text-[#0E241C] shadow-sm" : "text-white/85 hover:bg-white/10"}`,
						children: "العمرة"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => setActiveTab("hajj"),
						className: `py-2.5 px-4 rounded-xl text-sm font-bold transition-colors ${activeTab === "hajj" ? "bg-[#E2C27A] text-[#0E241C] shadow-sm" : "text-white/85 hover:bg-white/10"}`,
						children: "الحج"
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-5 space-y-3",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
									className: "text-base font-bold text-[#181A18] dark:text-[#F2EFE9]",
									children: "عداد الطواف (١ إلى ٧)"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
									children: state.tawafCount >= 7 ? "تقبّل الله طوافك — اكتملت السبعة أشواط." : "ابدأ من محاذاة الحجر الأسود وأتمّ ٧ أشواط."
								})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "text-2xl font-bold text-[#14533C] dark:text-[#66C7A3] tabular-nums",
									children: [state.tawafCount, "/7"]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex gap-1.5",
								children: [
									1,
									2,
									3,
									4,
									5,
									6,
									7
								].map((n) => /* @__PURE__ */ import_jsx_runtime.jsx("div", { className: `h-2 flex-1 rounded-full transition-colors ${n <= state.tawafCount ? "bg-[#14533C] dark:bg-[#66C7A3]" : "bg-[#181A18]/10 dark:bg-white/10"}` }, n))
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										disabled: state.tawafCount >= 7,
										onClick: stepTawaf,
										className: "flex-1 py-2.5 rounded-xl bg-[#14533C] text-white text-sm font-bold hover:bg-[#0f422f] disabled:opacity-50",
										children: state.tawafCount >= 7 ? "تم إتمام الطواف ✓" : "تسجيل شوط طواف +١"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: undoTawaf,
										disabled: state.tawafHistory.length === 0,
										"aria-label": "تراجع عن آخر شوط طواف",
										className: "px-3 py-2.5 rounded-xl border border-[#181A18]/15 dark:border-white/15 disabled:opacity-40",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Undo2, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setConfirmReset("tawaf"),
										"aria-label": "تصفير عداد الطواف",
										className: "px-3 py-2.5 rounded-xl border border-rose-300/60 text-rose-700 dark:text-rose-300",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-4 h-4" })
									})
								]
							}),
							confirmReset === "tawaf" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 p-2.5 flex items-center justify-between gap-2 text-xs",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تأكيد تصفير عداد الطواف؟" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex gap-1.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => performConfirmedReset("tawaf"),
										className: "px-2.5 py-1 rounded-lg bg-rose-600 text-white font-semibold",
										children: "نعم، صفّر"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setConfirmReset(null),
										className: "px-2.5 py-1 rounded-lg border border-[#181A18]/20",
										children: "إلغاء"
									})]
								})]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-5 space-y-3",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
									className: "text-base font-bold text-[#181A18] dark:text-[#F2EFE9]",
									children: "عداد السعي (١ إلى ٧)"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs font-medium text-[#9A7B3E] dark:text-[#E2C27A]",
									children: saiDirection
								})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "text-2xl font-bold text-[#14533C] dark:text-[#66C7A3] tabular-nums",
									children: [state.saiCount, "/7"]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex gap-1.5",
								children: [
									1,
									2,
									3,
									4,
									5,
									6,
									7
								].map((n) => /* @__PURE__ */ import_jsx_runtime.jsx("div", { className: `h-2 flex-1 rounded-full transition-colors ${n <= state.saiCount ? "bg-[#9A7B3E] dark:bg-[#E2C27A]" : "bg-[#181A18]/10 dark:bg-white/10"}` }, n))
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										disabled: state.saiCount >= 7,
										onClick: stepSai,
										className: "flex-1 py-2.5 rounded-xl bg-[#9A7B3E] text-white text-sm font-bold hover:bg-[#826731] disabled:opacity-50",
										children: state.saiCount >= 7 ? "تم إتمام السعي ✓" : "تسجيل شوط سعي +١"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: undoSai,
										disabled: state.saiHistory.length === 0,
										"aria-label": "تراجع عن آخر شوط سعي",
										className: "px-3 py-2.5 rounded-xl border border-[#181A18]/15 dark:border-white/15 disabled:opacity-40",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Undo2, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setConfirmReset("sai"),
										"aria-label": "تصفير عداد السعي",
										className: "px-3 py-2.5 rounded-xl border border-rose-300/60 text-rose-700 dark:text-rose-300",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-4 h-4" })
									})
								]
							}),
							confirmReset === "sai" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 p-2.5 flex items-center justify-between gap-2 text-xs",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تأكيد تصفير عداد السعي؟" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex gap-1.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => performConfirmedReset("sai"),
										className: "px-2.5 py-1 rounded-lg bg-rose-600 text-white font-semibold",
										children: "نعم، صفّر"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setConfirmReset(null),
										className: "px-2.5 py-1 rounded-lg border border-[#181A18]/20",
										children: "إلغاء"
									})]
								})]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-5 space-y-3",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
									className: "text-base font-bold text-[#181A18] dark:text-[#F2EFE9]",
									children: "عداد الجمرات"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
									children: [
										"مجموع اليوم: ",
										/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
											className: "tabular-nums text-[#14533C] dark:text-[#66C7A3]",
											children: state.jamrahTodayTotal
										}),
										" حصاة"
									]
								})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "text-2xl font-bold text-[#14533C] dark:text-[#66C7A3] tabular-nums",
									children: [state.jamrahCounts[selectedJamrah], "/7"]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "grid grid-cols-3 gap-1.5",
								children: [
									"small",
									"middle",
									"large"
								].map((jid) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => setSelectedJamrah(jid),
									className: `py-1.5 px-2 rounded-xl text-[11px] font-bold border transition-colors ${selectedJamrah === jid ? "bg-[#14533C] text-white border-[#14533C]" : "bg-[#F8F6F1] dark:bg-[#0D1512] border-[#181A18]/12 dark:border-white/12"}`,
									children: [
										jamrahLabel[jid],
										" (",
										state.jamrahCounts[jid],
										"/7)"
									]
								}, jid))
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										disabled: state.jamrahCounts[selectedJamrah] >= 7,
										onClick: stepJamrah,
										className: "flex-1 py-2.5 rounded-xl bg-[#14533C] text-white text-sm font-bold hover:bg-[#0f422f] disabled:opacity-50",
										children: state.jamrahCounts[selectedJamrah] >= 7 ? `تمت ${jamrahLabel[selectedJamrah]} ✓` : `رمي حصاة في ${jamrahLabel[selectedJamrah]} +١`
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: undoJamrah,
										disabled: state.jamrahHistory.length === 0,
										"aria-label": "تراجع عن آخر حصاة",
										className: "px-3 py-2.5 rounded-xl border border-[#181A18]/15 dark:border-white/15 disabled:opacity-40",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Undo2, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setConfirmReset("jamrah"),
										"aria-label": "تصفير عداد الجمرات",
										className: "px-3 py-2.5 rounded-xl border border-rose-300/60 text-rose-700 dark:text-rose-300",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-4 h-4" })
									})
								]
							}),
							confirmReset === "jamrah" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 p-2.5 flex items-center justify-between gap-2 text-xs",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تأكيد تصفير عداد الجمرات؟" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex gap-1.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => performConfirmedReset("jamrah"),
										className: "px-2.5 py-1 rounded-lg bg-rose-600 text-white font-semibold",
										children: "نعم، صفّر"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setConfirmReset(null),
										className: "px-2.5 py-1 rounded-lg border border-[#181A18]/20",
										children: "إلغاء"
									})]
								})]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl bg-[#FBF6EA] dark:bg-[#191710] border border-[#C9B382]/45 p-5 space-y-3",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
									className: "text-base font-bold text-[#1E1A12] dark:text-[#F2EAD8]",
									children: "عداد التسبيح والتلبية العام"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-[#6B5D3E] dark:text-[#CFC2A5]",
									children: "يحفظ العدد تلقائياً بعد إغلاق التطبيق"
								})] }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-3xl font-bold text-[#9A7B3E] dark:text-[#E2C27A] tabular-nums",
									children: state.tasbihCount
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: stepTasbih,
										className: "flex-1 py-2.5 rounded-xl bg-[#9A7B3E] text-white text-sm font-bold hover:bg-[#826731]",
										children: "تسبيح / تلبية +١"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: undoTasbih,
										disabled: state.tasbihHistory.length === 0,
										"aria-label": "تراجع عن آخر تسبيحة",
										className: "px-3 py-2.5 rounded-xl border border-[#C9B382]/50 disabled:opacity-40",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Undo2, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setConfirmReset("tasbih"),
										"aria-label": "تصفير عداد التسبيح",
										className: "px-3 py-2.5 rounded-xl border border-rose-300/60 text-rose-700 dark:text-rose-300",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-4 h-4" })
									})
								]
							}),
							confirmReset === "tasbih" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 p-2.5 flex items-center justify-between gap-2 text-xs",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تأكيد تصفير عداد التسبيح؟" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex gap-1.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => performConfirmedReset("tasbih"),
										className: "px-2.5 py-1 rounded-lg bg-rose-600 text-white font-semibold",
										children: "نعم، صفّر"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setConfirmReset(null),
										className: "px-2.5 py-1 rounded-lg border border-[#181A18]/20",
										children: "إلغاء"
									})]
								})]
							})
						]
					})
				]
			}),
			activeTab === "hajj" && /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
					className: "text-lg font-bold text-[#181A18] dark:text-[#F2EFE9] inline-flex items-center gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-5 h-5 text-[#14533C] dark:text-[#66C7A3]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "أنواع الحج الثلاثة والفرق بينها" })]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-1 md:grid-cols-3 gap-4",
					children: HAJJ_TYPES.map((ht) => /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
						className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-5 space-y-2.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
								className: "text-base font-bold text-[#14533C] dark:text-[#66C7A3]",
								children: ht.name
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] font-semibold text-[#9A7B3E] dark:text-[#E2C27A]",
								children: ht.badge
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs leading-relaxed text-[#3F433E] dark:text-[#C5CCC7]",
								children: ht.summary
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs leading-relaxed bg-[#F8F6F1] dark:bg-[#0D1512] rounded-xl p-2.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "الخطوات: " }), ht.steps]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs leading-relaxed text-[#5E625D] dark:text-[#A5AEA8]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "الهدي: " }), ht.hadyRequired]
							})
						]
					}, ht.id))
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "text-lg font-bold text-[#181A18] dark:text-[#F2EFE9]",
						children: activeTab === "umrah" ? "مناسك العمرة بالترتيب خطوة بخطوة" : "مناسك الحج بالترتيب خطوة بخطوة"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0]",
						children: "اضغط على الدائرة لتعليم المنسك المتمّ"
					})]
				}), activeSteps.map((step) => {
					const isOpen = Boolean(expandedIds[step.id]);
					const isDone = state.checkedSteps.includes(step.id);
					return /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
						className: `rounded-2xl bg-white dark:bg-[#121A17] border transition-colors overflow-hidden ${isDone ? "border-[#14533C]/45 dark:border-[#66C7A3]/45" : "border-[#181A18]/10 dark:border-white/10"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-3 p-4 sm:p-5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => toggleChecked(step.id),
								"aria-label": isDone ? `إلغاء إتمام ${step.title}` : `تعليم إتمام ${step.title}`,
								className: "shrink-0 text-[#14533C] dark:text-[#66C7A3]",
								children: isDone ? /* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-6 h-6" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Circle, { className: "w-6 h-6 opacity-40" })
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => toggleExpand(step.id),
								className: "flex-1 flex items-center justify-between gap-3 text-right",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
									className: `text-base font-bold ${isDone ? "text-[#14533C] dark:text-[#66C7A3]" : "text-[#181A18] dark:text-[#F2EFE9]"}`,
									children: [
										step.order,
										". ",
										step.title
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0] mt-0.5",
									children: step.subtitle
								})] }), isOpen ? /* @__PURE__ */ import_jsx_runtime.jsx(ChevronUp, { className: "w-5 h-5 shrink-0 opacity-60" }) : /* @__PURE__ */ import_jsx_runtime.jsx(ChevronDown, { className: "w-5 h-5 shrink-0 opacity-60" })]
							})]
						}), isOpen && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "px-5 pb-5 pt-2 border-t border-[#181A18]/8 dark:border-white/8 space-y-4 text-sm leading-relaxed",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
										className: "text-xs font-bold text-[#14533C] dark:text-[#66C7A3]",
										children: "كيفية الأداء بالتفصيل:"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("ul", {
										className: "space-y-2 list-disc pr-5 text-[#2E3330] dark:text-[#D9DFDB]",
										children: step.howTo.map((line, i) => /* @__PURE__ */ import_jsx_runtime.jsx("li", { children: line }, i))
									})]
								}),
								step.adhkar.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h4", {
										className: "text-xs font-bold text-[#9A7B3E] dark:text-[#E2C27A] inline-flex items-center gap-1.5",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "الأدعية والأذكار المأثورة:" })]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "space-y-2",
										children: step.adhkar.map((d, i) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "rounded-xl bg-[#FBF6EA] dark:bg-[#1A1711] border border-[#C9B382]/40 p-3.5",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-[11px] font-bold text-[#9A7B3E] dark:text-[#E2C27A] mb-1",
												children: d.label
											}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-sm font-medium text-[#1F1B14] dark:text-[#F4EBD5] leading-8",
												children: d.text
											})]
										}, i))
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "grid grid-cols-1 md:grid-cols-2 gap-3",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-300/40 p-3.5 space-y-1.5",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h4", {
											className: "text-xs font-bold text-amber-800 dark:text-amber-300 inline-flex items-center gap-1.5",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(TriangleAlert, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "أخطاء شائعة يُنبَّه عليها:" })]
										}), /* @__PURE__ */ import_jsx_runtime.jsx("ul", {
											className: "space-y-1 list-disc pr-4 text-xs text-amber-950/90 dark:text-amber-100/85",
											children: step.commonMistakes.map((m, i) => /* @__PURE__ */ import_jsx_runtime.jsx("li", { children: m }, i))
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "rounded-xl bg-[#F8F6F1] dark:bg-[#0D1512] border border-[#181A18]/10 dark:border-white/10 p-3.5 space-y-1.5",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h4", {
											className: "text-xs font-bold text-[#14533C] dark:text-[#66C7A3] inline-flex items-center gap-1.5",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShieldAlert, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "محظورات الإحرام في هذه المرحلة:" })]
										}), /* @__PURE__ */ import_jsx_runtime.jsx("ul", {
											className: "space-y-1 list-disc pr-4 text-xs text-[#3F433E] dark:text-[#C5CCC7]",
											children: step.prohibitions.map((p, i) => /* @__PURE__ */ import_jsx_runtime.jsx("li", { children: p }, i))
										})]
									})]
								}),
								step.scholarNote && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs bg-[#14533C]/6 dark:bg-[#192923] border border-[#14533C]/20 rounded-xl p-3 text-[#2B463B] dark:text-[#C2DDD2]",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "تنبيه فقهي لطيف: " }), step.scholarNote]
								})
							]
						})]
					}, step.id);
				})]
			}),
			activeTab === "hajj" && /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-6 space-y-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "text-lg font-bold text-[#14533C] dark:text-[#66C7A3]",
						children: "رمي الجمرات مفصّلاً"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-1.5 text-sm",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "text-xs font-bold text-[#9A7B3E] dark:text-[#E2C27A]",
							children: "أسماء الجمرات وترتيبها:"
						}), JAMARAAT_DETAIL.namesOrder.map((n, i) => /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-[#2E3330] dark:text-[#D9DFDB]",
							children: n
						}, i))]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("table", {
							className: "w-full text-xs sm:text-sm text-right border-collapse",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("thead", { children: /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
								className: "bg-[#F3F0EA] dark:bg-[#18241F] border-b border-[#181A18]/10 dark:border-white/10",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									className: "py-2.5 px-3 font-bold",
									children: "اليوم / الحالة"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("th", {
									className: "py-2.5 px-3 font-bold",
									children: "عدد الحصيات"
								})]
							}) }), /* @__PURE__ */ import_jsx_runtime.jsx("tbody", { children: JAMARAAT_DETAIL.pebbleCounts.map((row) => /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
								className: "border-b border-[#181A18]/6 dark:border-white/6",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("td", {
									className: "py-2 px-3 font-medium",
									children: row.day
								}), /* @__PURE__ */ import_jsx_runtime.jsx("td", {
									className: "py-2 px-3 text-[#14533C] dark:text-[#66C7A3] font-semibold",
									children: row.count
								})]
							}, row.day)) })]
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-xl bg-[#F8F6F1] dark:bg-[#0D1512] p-3.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
									className: "block mb-1 text-[#14533C] dark:text-[#66C7A3]",
									children: "حجم الحصاة:"
								}), JAMARAAT_DETAIL.pebbleSize]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-xl bg-[#F8F6F1] dark:bg-[#0D1512] p-3.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
									className: "block mb-1 text-[#14533C] dark:text-[#66C7A3]",
									children: "كيفية الرمي والتكبير:"
								}), JAMARAAT_DETAIL.howToThrow]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-xl bg-[#F8F6F1] dark:bg-[#0D1512] p-3.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
									className: "block mb-1 text-[#14533C] dark:text-[#66C7A3]",
									children: "وقت الرمي:"
								}), JAMARAAT_DETAIL.timing]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-xl bg-[#F8F6F1] dark:bg-[#0D1512] p-3.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
									className: "block mb-1 text-[#14533C] dark:text-[#66C7A3]",
									children: "حكم التوكيل:"
								}), JAMARAAT_DETAIL.proxyRule]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-2xl bg-[#FBF6EA] dark:bg-[#1A1711] border border-[#C9B382]/45 p-4 text-xs leading-relaxed text-[#5A503C] dark:text-[#DFD5BE]",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "تنويه علمي: " }), "عرضنا هنا الراجح والمشهور من مناسك الحج والعمرة بلغة ميسّرة. وبما أن لبعض الفروع مسائل خلافية معتبرة بين المذاهب الأربعة (كحكم بعض الواجبات والفدية)، فنرجو منك عند وجود حالة خاصة أو ظرف طارئ سؤال أهل العلم الموثوقين أو مفتي بلدك."]
			})
		]
	});
}
export { HajjUmrahView };
