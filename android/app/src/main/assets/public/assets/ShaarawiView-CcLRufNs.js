import { An as CircleAlert, J as require_jsx_runtime, Jt as UserRound, Kt as VolumeX, Ln as BookOpen, Nn as Check, Tn as Download, Un as require_react, Vn as createLucideIcon, Wn as __toESM, Wt as X, Zt as Trash2, bn as Heart, d as getOfflineMediaBlobUrl, dn as Pause, en as Sparkles, g as removeOfflineMedia, h as loadFavorites, ht as audioController, in as Search, kn as CircleCheck, l as downloadMediaOffline, m as listOfflineMediaMap, mt as toAudioProxyUrl, qt as Volume2, sn as RefreshCw, u as formatBytesAr, un as Play, v as toggleFavoriteId, vn as LoaderCircle, xn as HeartHandshake, xt as SURAH_AUDIO_LIST } from "./index-DE9t2BKo.js";
import { t as Copy } from "./copy-BPCVrP20.js";
import { t as ExternalLink } from "./external-link-p1ga8KTu.js";
import { t as Layers } from "./layers-DkETRnX4.js";
import { t as Share2 } from "./share-2-C_Zw-ACc.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Info = createLucideIcon("info", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M12 16v-4",
		key: "1dtifu"
	}],
	["path", {
		d: "M12 8h.01",
		key: "e9boi3"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Quote = createLucideIcon("quote", [["path", {
	d: "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
	key: "rib7q0"
}], ["path", {
	d: "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
	key: "1ymkrd"
}]]);
// src/data/shaarawiArchiveExtras.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var SHAARAWI_SERIES_META = [
	{
		"key": "prophets",
		"archiveId": "Islamic_Tape-250_uP_bY_mUSLEm",
		"section": "lectures",
		"title": "سلسلة قصص الأنبياء",
		"desc": "دروس الإمام في سير وقصص الأنبياء عليهم السلام كما وردت في القرآن الكريم.",
		"count": 44
	},
	{
		"key": "quran-stories",
		"archiveId": "Islamic_Tape-241_uP_bY_mUSLEm",
		"section": "lectures",
		"title": "سلسلة القصص في القرآن الكريم",
		"desc": "تأملات في قصص أهل الإيمان والعبرة في القرآن الكريم.",
		"count": 26
	},
	{
		"key": "prophetic-advice",
		"archiveId": "Islamic_Tape-255_uP_bY_mUSLEm",
		"section": "lectures",
		"title": "سلسلة من وصايا الرسول ﷺ",
		"desc": "شرح ومناقشة الوصايا النبوية الجامعة في الأخلاق والعبادة.",
		"count": 28
	},
	{
		"key": "faith-reflections",
		"archiveId": "Islamic_Tape-248_uP_bY_mUSLEm",
		"section": "khawatir",
		"title": "سلسلة خواطر إيمانية",
		"desc": "خواطر مركّزة في التوحيد والأخلاق ومناسبات رمضان والعيد.",
		"count": 25
	},
	{
		"key": "hadith-shaarawi",
		"archiveId": "Islamic_Tape-246_uP_bY_mUSLEm",
		"section": "khawatir",
		"title": "سلسلة حديث الشيخ الشعراوي",
		"desc": "حوارات ودروس حول قضايا المجتمع والعبادة والعمل والنية.",
		"count": 21
	},
	{
		"key": "meeting-faith",
		"archiveId": "Islamic_Tape-251_uP_bY_mUSLEm",
		"section": "khawatir",
		"title": "سلسلة لقاء الإيمان",
		"desc": "حلقات لقاء الإيمان في الفتوى والسيرة الذاتية والقضايا المعاصرة.",
		"count": 18
	},
	{
		"key": "religion-life",
		"archiveId": "Islamic_Tape-240_uP_bY_mUSLEm",
		"section": "khawatir",
		"title": "سلسلة الدين والحياة",
		"desc": "تأملات متتابعة في تطبيق معاني الدين في واقع الحياة.",
		"count": 32
	},
	{
		"key": "quran-science",
		"archiveId": "Islamic_Tape-244_uP_bY_mUSLEm",
		"section": "lectures",
		"title": "سلسلة بين القرآن والعلم",
		"desc": "لقاءات في الإعجاز الكوني وآيات الخلق والسماوات والأرض.",
		"count": 7
	},
	{
		"key": "qudsi",
		"archiveId": "Islamic_Tape-238_uP_bY_mUSLEm",
		"section": "lectures",
		"title": "سلسلة الأحاديث القدسية",
		"desc": "شرح وتدبّر الأحاديث القدسية بأسلوب الإمام الميسّر.",
		"count": 4
	},
	{
		"key": "khutab",
		"archiveId": "essam1471991_gmail_Sh2_20160621",
		"section": "lectures",
		"title": "محاضرات وخطب متفرقة",
		"desc": "مجموعة خطب ومحاضرات في الأخلاق والعقيدة.",
		"count": 36
	},
	{
		"key": "women-quran",
		"archiveId": "Islamic_Tape-242_uP_bY_mUSLEm",
		"section": "lectures",
		"title": "سلسلة المرأة في القرآن الكريم",
		"desc": "دروس حول مكانة المرأة وتشريعات الأسرة في القرآن.",
		"count": 94
	},
	{
		"key": "pillars",
		"archiveId": "Islamic_Tape-236_uP_bY_mUSLEm",
		"section": "lectures",
		"title": "سلسلة أركان الإسلام",
		"desc": "شروح مفصّلة في التوحيد والعبادات وأركان الإسلام.",
		"count": 139
	}
];
var SHAARAWI_TAFSEER_SPLIT_RAW = [
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"051_Az-Zariyat001_004.mp3",
		51,
		"تفسير سورة الذاريات — الآيات 1–4",
		"خواطر التفسير المفصّلة · الآيات 1–4",
		945,
		2835769
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"051_Az-Zariyat012_020.mp3",
		51,
		"تفسير سورة الذاريات — الآيات 12–20",
		"خواطر التفسير المفصّلة · الآيات 12–20",
		2632,
		7895137
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"051_Az-Zariyat020_030.mp3",
		51,
		"تفسير سورة الذاريات — الآيات 20–30",
		"خواطر التفسير المفصّلة · الآيات 20–30",
		2589,
		7765969
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"051_Az-Zariyat031_041.mp3",
		51,
		"تفسير سورة الذاريات — الآيات 31–41",
		"خواطر التفسير المفصّلة · الآيات 31–41",
		2503,
		7509793
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"051_Az-Zariyat049_056.mp3",
		51,
		"تفسير سورة الذاريات — الآيات 49–56",
		"خواطر التفسير المفصّلة · الآيات 49–56",
		1202,
		3604729
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"051_Az-Zariyat056_060.mp3",
		51,
		"تفسير سورة الذاريات — الآيات 56–60",
		"خواطر التفسير المفصّلة · الآيات 56–60",
		1220,
		3659593
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"052_At-Tur001_006.mp3",
		52,
		"تفسير سورة الطور — الآيات 1–6",
		"خواطر التفسير المفصّلة · الآيات 1–6",
		445,
		1334785
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"052_At-Tur006_021.mp3",
		52,
		"تفسير سورة الطور — الآيات 6–21",
		"خواطر التفسير المفصّلة · الآيات 6–21",
		1534,
		4602649
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"052_At-Tur021_031.mp3",
		52,
		"تفسير سورة الطور — الآيات 21–31",
		"خواطر التفسير المفصّلة · الآيات 21–31",
		1610,
		4829233
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"052_At-Tur031_049.mp3",
		52,
		"تفسير سورة الطور — الآيات 31–49",
		"خواطر التفسير المفصّلة · الآيات 31–49",
		1338,
		4014481
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"053_An-Najm001_002_2.mp3",
		53,
		"تفسير سورة النجم — الآيات 1–2 (جزء 2)",
		"خواطر التفسير المفصّلة · الآيات 1–2",
		1628,
		4882801
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"053_An-Najm001_002.mp3",
		53,
		"تفسير سورة النجم — الآيات 1–2",
		"خواطر التفسير المفصّلة · الآيات 1–2",
		193,
		580081
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"053_An-Najm001_006.mp3",
		53,
		"تفسير سورة النجم — الآيات 1–6",
		"خواطر التفسير المفصّلة · الآيات 1–6",
		1565,
		4695745
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"053_An-Najm004_011.mp3",
		53,
		"تفسير سورة النجم — الآيات 4–11",
		"خواطر التفسير المفصّلة · الآيات 4–11",
		1633,
		4898353
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"053_An-Najm011_023.mp3",
		53,
		"تفسير سورة النجم — الآيات 11–23",
		"خواطر التفسير المفصّلة · الآيات 11–23",
		1675,
		5025361
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"053_An-Najm023_024.mp3",
		53,
		"تفسير سورة النجم — الآيات 23–24",
		"خواطر التفسير المفصّلة · الآيات 23–24",
		1692,
		5075473
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"053_An-Najm024_032.mp3",
		53,
		"تفسير سورة النجم — الآيات 24–32",
		"خواطر التفسير المفصّلة · الآيات 24–32",
		1562,
		4685161
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"053_An-Najm032_042.mp3",
		53,
		"تفسير سورة النجم — الآيات 32–42",
		"خواطر التفسير المفصّلة · الآيات 32–42",
		1574,
		4721881
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"053_An-Najm042_062.mp3",
		53,
		"تفسير سورة النجم — الآيات 42–62",
		"خواطر التفسير المفصّلة · الآيات 42–62",
		1178,
		3532585
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"054_Al-Qamar001_001.mp3",
		54,
		"تفسير سورة القمر — الآية 1",
		"خواطر التفسير المفصّلة · الآية 1",
		429,
		1287913
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"054_Al-Qamar001_007.mp3",
		54,
		"تفسير سورة القمر — الآيات 1–7",
		"خواطر التفسير المفصّلة · الآيات 1–7",
		1621,
		4864009
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"054_Al-Qamar007_017.mp3",
		54,
		"تفسير سورة القمر — الآيات 7–17",
		"خواطر التفسير المفصّلة · الآيات 7–17",
		1502,
		4505881
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"054_Al-Qamar017_042.mp3",
		54,
		"تفسير سورة القمر — الآيات 17–42",
		"خواطر التفسير المفصّلة · الآيات 17–42",
		1540,
		4618633
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"054_Al-Qamar041_055.mp3",
		54,
		"تفسير سورة القمر — الآيات 41–55",
		"خواطر التفسير المفصّلة · الآيات 41–55",
		1366,
		4097209
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"055_Ar-Rahman001_002.mp3",
		55,
		"تفسير سورة الرحمن — الآيات 1–2",
		"خواطر التفسير المفصّلة · الآيات 1–2",
		337,
		0xf6ee9
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"055_Ar-Rahman001_005.mp3",
		55,
		"تفسير سورة الرحمن — الآيات 1–5",
		"خواطر التفسير المفصّلة · الآيات 1–5",
		1639,
		4916065
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"055_Ar-Rahman005_024.mp3",
		55,
		"تفسير سورة الرحمن — الآيات 5–24",
		"خواطر التفسير المفصّلة · الآيات 5–24",
		1666,
		4997713
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"055_Ar-Rahman024_078.mp3",
		55,
		"تفسير سورة الرحمن — الآيات 24–78",
		"خواطر التفسير المفصّلة · الآيات 24–78",
		1637,
		4912177
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"055_Ar-Rahman078_078.mp3",
		55,
		"تفسير سورة الرحمن — الآية 78",
		"خواطر التفسير المفصّلة · الآية 78",
		222,
		665617
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"056_Al-Waqiah001_019.mp3",
		56,
		"تفسير سورة الواقعة — الآيات 1–19",
		"خواطر التفسير المفصّلة · الآيات 1–19",
		1501,
		4504153
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"056_Al-Waqiah017_059.mp3",
		56,
		"تفسير سورة الواقعة — الآيات 17–59",
		"خواطر التفسير المفصّلة · الآيات 17–59",
		1597,
		4791433
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"056_Al-Waqiah057_085.mp3",
		56,
		"تفسير سورة الواقعة — الآيات 57–85",
		"خواطر التفسير المفصّلة · الآيات 57–85",
		1486,
		4457929
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"056_Al-Waqiah075_085.mp3",
		56,
		"تفسير سورة الواقعة — الآيات 75–85",
		"خواطر التفسير المفصّلة · الآيات 75–85",
		1653,
		4958401
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"056_Al-Waqiah083_096.mp3",
		56,
		"تفسير سورة الواقعة — الآيات 83–96",
		"خواطر التفسير المفصّلة · الآيات 83–96",
		935,
		2804017
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"057_Al-Hadid001_001.mp3",
		57,
		"تفسير سورة الحديد — الآية 1",
		"خواطر التفسير المفصّلة · الآية 1",
		674,
		2022313
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"057_Al-Hadid001_005.mp3",
		57,
		"تفسير سورة الحديد — الآيات 1–5",
		"خواطر التفسير المفصّلة · الآيات 1–5",
		1555,
		4666369
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"057_Al-Hadid004_007.mp3",
		57,
		"تفسير سورة الحديد — الآيات 4–7",
		"خواطر التفسير المفصّلة · الآيات 4–7",
		1586,
		4757089
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"057_Al-Hadid007_011.mp3",
		57,
		"تفسير سورة الحديد — الآيات 7–11",
		"خواطر التفسير المفصّلة · الآيات 7–11",
		1650,
		4951273
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"057_Al-Hadid011_020.mp3",
		57,
		"تفسير سورة الحديد — الآيات 11–20",
		"خواطر التفسير المفصّلة · الآيات 11–20",
		1623,
		4870273
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"057_Al-Hadid020_022.mp3",
		57,
		"تفسير سورة الحديد — الآيات 20–22",
		"خواطر التفسير المفصّلة · الآيات 20–22",
		1611,
		4833337
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"057_Al-Hadid022_025.mp3",
		57,
		"تفسير سورة الحديد — الآيات 22–25",
		"خواطر التفسير المفصّلة · الآيات 22–25",
		1763,
		5288233
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"057_Al-Hadid025_029.mp3",
		57,
		"تفسير سورة الحديد — الآيات 25–29",
		"خواطر التفسير المفصّلة · الآيات 25–29",
		1751,
		5254105
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"058_Al-Mujadilah001_005.mp3",
		58,
		"تفسير سورة المجادلة — الآيات 1–5",
		"خواطر التفسير المفصّلة · الآيات 1–5",
		707,
		2121025
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"058_Al-Mujadilah003_006.mp3",
		58,
		"تفسير سورة المجادلة — الآيات 3–6",
		"خواطر التفسير المفصّلة · الآيات 3–6",
		2525,
		7574809
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"058_Al-Mujadilah006_011.mp3",
		58,
		"تفسير سورة المجادلة — الآيات 6–11",
		"خواطر التفسير المفصّلة · الآيات 6–11",
		2564,
		7692097
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"058_Al-Mujadilah012_022.mp3",
		58,
		"تفسير سورة المجادلة — الآيات 12–22",
		"خواطر التفسير المفصّلة · الآيات 12–22",
		2489,
		7466377
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"059_Al-Hashr001_004.mp3",
		59,
		"تفسير سورة الحشر — الآيات 1–4",
		"خواطر التفسير المفصّلة · الآيات 1–4",
		2518,
		7554289
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"059_Al-Hashr004_018.mp3",
		59,
		"تفسير سورة الحشر — الآيات 4–18",
		"خواطر التفسير المفصّلة · الآيات 4–18",
		2494,
		7483009
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"059_Al-Hashr018_022.mp3",
		59,
		"تفسير سورة الحشر — الآيات 18–22",
		"خواطر التفسير المفصّلة · الآيات 18–22",
		2445,
		7336345
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"059_Al-Hashr022_024.mp3",
		59,
		"تفسير سورة الحشر — الآيات 22–24",
		"خواطر التفسير المفصّلة · الآيات 22–24",
		2547,
		7641337
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"059_Al-Hashr024_024.mp3",
		59,
		"تفسير سورة الحشر — الآية 24",
		"خواطر التفسير المفصّلة · الآية 24",
		289,
		868441
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"060_Al-Mumtahinah001_007.mp3",
		60,
		"تفسير سورة الممتحنة — الآيات 1–7",
		"خواطر التفسير المفصّلة · الآيات 1–7",
		2136,
		6407761
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-51a60-Up-By-mUSLEm",
		"060_Al-Mumtahinah007_013.mp3",
		60,
		"تفسير سورة الممتحنة — الآيات 7–13",
		"خواطر التفسير المفصّلة · الآيات 7–13",
		2257,
		6772153
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"078_An-Naba001_002.mp3",
		78,
		"تفسير سورة النبأ — الآيات 1–2",
		"خواطر التفسير المفصّلة · الآيات 1–2",
		3863,
		0xb0d121
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"078_An-Naba001_040.mp3",
		78,
		"تفسير سورة النبأ — الآيات 1–40",
		"خواطر التفسير المفصّلة · الآيات 1–40",
		232,
		697153
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"078_An-Naba012_026.mp3",
		78,
		"تفسير سورة النبأ — الآيات 12–26",
		"خواطر التفسير المفصّلة · الآيات 12–26",
		3350,
		0x9959a1
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"078_An-Naba022_040.mp3",
		78,
		"تفسير سورة النبأ — الآيات 22–40",
		"خواطر التفسير المفصّلة · الآيات 22–40",
		3391,
		0x9b3a91
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"079_An-Naziat001_002.mp3",
		79,
		"تفسير سورة النازعات — الآيات 1–2",
		"خواطر التفسير المفصّلة · الآيات 1–2",
		1303,
		3908425
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"079_An-Naziat003_008.mp3",
		79,
		"تفسير سورة النازعات — الآيات 3–8",
		"خواطر التفسير المفصّلة · الآيات 3–8",
		1581,
		4741537
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"079_An-Naziat009_017.mp3",
		79,
		"تفسير سورة النازعات — الآيات 9–17",
		"خواطر التفسير المفصّلة · الآيات 9–17",
		1768,
		5303353
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"079_An-Naziat017_038.mp3",
		79,
		"تفسير سورة النازعات — الآيات 17–38",
		"خواطر التفسير المفصّلة · الآيات 17–38",
		1741,
		5222569
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"080_Abasa001_002.mp3",
		80,
		"تفسير سورة عبس — الآيات 1–2",
		"خواطر التفسير المفصّلة · الآيات 1–2",
		1780,
		5341369
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"080_Abasa003_020.mp3",
		80,
		"تفسير سورة عبس — الآيات 3–20",
		"خواطر التفسير المفصّلة · الآيات 3–20",
		1754,
		5262529
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"080_Abasa017_025.mp3",
		80,
		"تفسير سورة عبس — الآيات 17–25",
		"خواطر التفسير المفصّلة · الآيات 17–25",
		1375,
		4124641
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"080_Abasa025_042.mp3",
		80,
		"تفسير سورة عبس — الآيات 25–42",
		"خواطر التفسير المفصّلة · الآيات 25–42",
		1319,
		3957889
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"081_At-Takwer001_021.mp3",
		81,
		"تفسير سورة التكوير — الآيات 1–21",
		"خواطر التفسير المفصّلة · الآيات 1–21",
		1850,
		5550025
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"081_At-Takwer021_029.mp3",
		81,
		"تفسير سورة التكوير — الآيات 21–29",
		"خواطر التفسير المفصّلة · الآيات 21–29",
		1806,
		5417401
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"082_Al-Infitar005_009.mp3",
		82,
		"تفسير سورة الانفطار — الآيات 5–9",
		"خواطر التفسير المفصّلة · الآيات 5–9",
		1980,
		5939041
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"082_Al-Infitar009_019.mp3",
		82,
		"تفسير سورة الانفطار — الآيات 9–19",
		"خواطر التفسير المفصّلة · الآيات 9–19",
		1673,
		5018665
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"083_Al-Mutaffifin001_004.mp3",
		83,
		"تفسير سورة المطففين — الآيات 1–4",
		"خواطر التفسير المفصّلة · الآيات 1–4",
		1929,
		5785681
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"083_Al-Mutaffifin004_026.mp3",
		83,
		"تفسير سورة المطففين — الآيات 4–26",
		"خواطر التفسير المفصّلة · الآيات 4–26",
		2002,
		6005785
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"083_Al-Mutaffifin004_031.mp3",
		83,
		"تفسير سورة المطففين — الآيات 4–31",
		"خواطر التفسير المفصّلة · الآيات 4–31",
		1742,
		5224513
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"083_Al-Mutaffifin031_036.mp3",
		83,
		"تفسير سورة المطففين — الآيات 31–36",
		"خواطر التفسير المفصّلة · الآيات 31–36",
		679,
		2036137
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"084_Al-Inshiqaq001_014.mp3",
		84,
		"تفسير سورة الانشقاق — الآيات 1–14",
		"خواطر التفسير المفصّلة · الآيات 1–14",
		1257,
		3769969
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"085_Al-Burj001_014.mp3",
		85,
		"تفسير سورة البروج — الآيات 1–14",
		"خواطر التفسير المفصّلة · الآيات 1–14",
		1867,
		5600569
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"085_Al-Burj014_022.mp3",
		85,
		"تفسير سورة البروج — الآيات 14–22",
		"خواطر التفسير المفصّلة · الآيات 14–22",
		1760,
		5280025
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"086_At-Tareq001_011.mp3",
		86,
		"تفسير سورة الطارق — الآيات 1–11",
		"خواطر التفسير المفصّلة · الآيات 1–11",
		3006,
		9017905
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"086_At-Tareq011_017.mp3",
		86,
		"تفسير سورة الطارق — الآيات 11–17",
		"خواطر التفسير المفصّلة · الآيات 11–17",
		891,
		2671825
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"087_Al-Ala001_002_2.mp3",
		87,
		"تفسير سورة الأعلى — الآيات 1–2 (جزء 2)",
		"خواطر التفسير المفصّلة · الآيات 1–2",
		3004,
		9012289
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"087_Al-Ala001_002.mp3",
		87,
		"تفسير سورة الأعلى — الآيات 1–2",
		"خواطر التفسير المفصّلة · الآيات 1–2",
		2065,
		6194137
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"088_Al-Ghashiyah001_026.mp3",
		88,
		"تفسير سورة الغاشية — الآيات 1–26",
		"خواطر التفسير المفصّلة · الآيات 1–26",
		2819,
		8458033
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"089_Al-Fajr001_001.mp3",
		89,
		"تفسير سورة الفجر — الآية 1",
		"خواطر التفسير المفصّلة · الآية 1",
		147,
		442489
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"089_Al-Fajr001_020.mp3",
		89,
		"تفسير سورة الفجر — الآيات 1–20",
		"خواطر التفسير المفصّلة · الآيات 1–20",
		2922,
		8764537
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"096_Al-Alaq001_006.mp3",
		96,
		"تفسير سورة العلق — الآيات 1–6",
		"خواطر التفسير المفصّلة · الآيات 1–6",
		1911,
		5732545
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"096_Al-Alaq006_019.mp3",
		96,
		"تفسير سورة العلق — الآيات 6–19",
		"خواطر التفسير المفصّلة · الآيات 6–19",
		2092,
		6277081
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"100_Al-Adiyt001_011.mp3",
		100,
		"تفسير سورة العاديات — الآيات 1–11",
		"خواطر التفسير المفصّلة · الآيات 1–11",
		310,
		930865
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"101_Al-Qariah001_005.mp3",
		101,
		"تفسير سورة القارعة — الآيات 1–5",
		"خواطر التفسير المفصّلة · الآيات 1–5",
		2373,
		7117537
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"101_Al-Qariah005_007.mp3",
		101,
		"تفسير سورة القارعة — الآيات 5–7",
		"خواطر التفسير المفصّلة · الآيات 5–7",
		1725,
		5173753
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"103_Al-Asr001_002.mp3",
		103,
		"تفسير سورة العصر — الآيات 1–2",
		"خواطر التفسير المفصّلة · الآيات 1–2",
		2727,
		8179609
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"103_Al-Asr002_003.mp3",
		103,
		"تفسير سورة العصر — الآيات 2–3",
		"خواطر التفسير المفصّلة · الآيات 2–3",
		1540,
		4619929
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"104_Al-Humazah001_003.mp3",
		104,
		"تفسير سورة الهمزة — الآيات 1–3",
		"خواطر التفسير المفصّلة · الآيات 1–3",
		2827,
		8480065
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"104_Al-Humazah003_009.mp3",
		104,
		"تفسير سورة الهمزة — الآيات 3–9",
		"خواطر التفسير المفصّلة · الآيات 3–9",
		406,
		1218145
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"105_Al-Fel001_005.mp3",
		105,
		"تفسير سورة الفيل — الآيات 1–5",
		"خواطر التفسير المفصّلة · الآيات 1–5",
		766,
		2299009
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"106_Quraish001_003.mp3",
		106,
		"تفسير سورة قريش — الآيات 1–3",
		"خواطر التفسير المفصّلة · الآيات 1–3",
		2074,
		6221137
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"106_Quraish003_003.mp3",
		106,
		"تفسير سورة قريش — الآية 3",
		"خواطر التفسير المفصّلة · الآية 3",
		624,
		1871761
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"106_Quraish003_004.mp3",
		106,
		"تفسير سورة قريش — الآيات 3–4",
		"خواطر التفسير المفصّلة · الآيات 3–4",
		709,
		2127937
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"107_Al-Man001_005.mp3",
		107,
		"تفسير سورة الماعون — الآيات 1–5",
		"خواطر التفسير المفصّلة · الآيات 1–5",
		2105,
		6315097
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"107_Al-Man005_007.mp3",
		107,
		"تفسير سورة الماعون — الآيات 5–7",
		"خواطر التفسير المفصّلة · الآيات 5–7",
		574,
		1721209
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"108_Al-Kauthar001_002.mp3",
		108,
		"تفسير سورة الكوثر — الآيات 1–2",
		"خواطر التفسير المفصّلة · الآيات 1–2",
		92,
		277465
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"108_Al-Kauthar002_003_2.mp3",
		108,
		"تفسير سورة الكوثر — الآيات 2–3 (جزء 2)",
		"خواطر التفسير المفصّلة · الآيات 2–3",
		565,
		1696153
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"108_Al-Kauthar002_003.mp3",
		108,
		"تفسير سورة الكوثر — الآيات 2–3",
		"خواطر التفسير المفصّلة · الآيات 2–3",
		1902,
		5707489
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"109_Al-Kafiren001_006.mp3",
		109,
		"تفسير سورة الكافرون — الآيات 1–6",
		"خواطر التفسير المفصّلة · الآيات 1–6",
		200,
		600601
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"110_An-Nasr001_003.mp3",
		110,
		"تفسير سورة النصر — الآيات 1–3",
		"خواطر التفسير المفصّلة · الآيات 1–3",
		789,
		2368345
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"111_Al-Masad001_005.mp3",
		111,
		"تفسير سورة المسد — الآيات 1–5",
		"خواطر التفسير المفصّلة · الآيات 1–5",
		1874,
		5623033
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"112_Al-Ikhlas001_001_2.mp3",
		112,
		"تفسير سورة الإخلاص — الآية 1 (جزء 2)",
		"خواطر التفسير المفصّلة · الآية 1",
		502,
		1506937
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"112_Al-Ikhlas001_001_3.mp3",
		112,
		"تفسير سورة الإخلاص — الآية 1 (جزء 3)",
		"خواطر التفسير المفصّلة · الآية 1",
		1225,
		3674281
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"112_Al-Ikhlas001_001.mp3",
		112,
		"تفسير سورة الإخلاص — الآية 1",
		"خواطر التفسير المفصّلة · الآية 1",
		1918,
		5753497
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"112_Al-Ikhlas001_004.mp3",
		112,
		"تفسير سورة الإخلاص — الآيات 1–4",
		"خواطر التفسير المفصّلة · الآيات 1–4",
		2696,
		8089321
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"113_Al-Falaq001_005.mp3",
		113,
		"تفسير سورة الفلق — الآيات 1–5",
		"خواطر التفسير المفصّلة · الآيات 1–5",
		2477,
		7429873
	],
	[
		"Khwater.El-Sharawy.Fi.Tafsir.EL-Qouran-end-Up-By-mUSLEm",
		"114_An-Nas001_006.mp3",
		114,
		"تفسير سورة الناس — الآيات 1–6",
		"خواطر التفسير المفصّلة · الآيات 1–6",
		258,
		773185
	]
];
var SHAARAWI_SERIES_RAW = [
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"adam_1.mp3",
		"ادم عليه السلام1",
		"lectures",
		"",
		3907,
		0xee7291
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"adam_2.mp3",
		"ادم عليه السلام2",
		"lectures",
		"",
		3740,
		0xe44001
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"ayuob.mp3",
		"أيوب عليه السلام",
		"lectures",
		"",
		911,
		3645233
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"dawood.mp3",
		"داوود عليه السلام",
		"lectures",
		"",
		3207,
		0xc3b951
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"ebraheem_1.mp3",
		"ابراهيم عليه السلام 1",
		"lectures",
		"",
		3612,
		0xdc7291
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"ebraheem_2.mp3",
		"ابراهيم عليه السلام 2",
		"lectures",
		"",
		4147,
		0xfd20a1
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"ebraheem_3.mp3",
		"ابراهيم عليه السلام 3",
		"lectures",
		"",
		4309,
		17235233
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"ebraheem_4.mp3",
		"ابراهيم عليه السلام 4",
		"lectures",
		"",
		4222,
		16886321
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"ebraheem_5.mp3",
		"ابراهيم عليه السلام 5",
		"lectures",
		"",
		3403,
		0xcfbb61
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"ebraheem_6.mp3",
		"ابراهيم عليه السلام 6",
		"lectures",
		"",
		3602,
		0xdbdea1
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"edress.mp3",
		"ادريس عليه السلام",
		"lectures",
		"",
		185,
		741185
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"hud_1.mp3",
		"هود عليه السلام1",
		"lectures",
		"",
		2682,
		0xa3b2e1
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"hud_2.mp3",
		"هود عليه السلام2",
		"lectures",
		"",
		2640,
		0xa12781
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"intro.mp3",
		"مقدمة في قصص الأنبياء",
		"lectures",
		"",
		1998,
		7990577
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"isaa_1.mp3",
		"عيسى عليه السلام1",
		"lectures",
		"",
		4011,
		0xf4d531
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"isaa_2.mp3",
		"عيسى عليه السلام2",
		"lectures",
		"",
		3919,
		0xef39b1
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"isaa_3.mp3",
		"عيسى عليه السلام3",
		"lectures",
		"",
		3658,
		0xdf4b01
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"isaa_4.mp3",
		"عيسى عليه السلام4",
		"lectures",
		"",
		3219,
		0xc47e31
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"isaa_5.mp3",
		"عيسى عليه السلام5",
		"lectures",
		"",
		3191,
		0xc2c921
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"isaa_6.mp3",
		"عيسى عليه السلام6",
		"lectures",
		"",
		2788,
		0xaa2ed1
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"ismaeel.mp3",
		"اسماعيل عليه السلام",
		"lectures",
		"",
		2631,
		0xa09031
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"lout.mp3",
		"لوط عليه السلام",
		"lectures",
		"",
		4427,
		17707553
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"mosaa_haroon_1.mp3",
		"موسى و هارون عليهما السلام1",
		"lectures",
		"",
		3596,
		0xdb8261
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"mosaa_haroon_2.mp3",
		"موسى و هارون عليهما السلام2",
		"lectures",
		"",
		3804,
		0xe83481
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"mosaa_haroon_3.mp3",
		"موسى و هارون عليهما السلام3",
		"lectures",
		"",
		3423,
		0xd0f0c1
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"mosaa_haroon_4.mp3",
		"موسى و هارون عليهما السلام4",
		"lectures",
		"",
		4340,
		17361809
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"mosaa_haroon_5.mp3",
		"موسى و هارون عليهما السلام5",
		"lectures",
		"",
		2987,
		0xb653c1
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"mosaa_haroon_6.mp3",
		"موسى و هارون عليهما السلام6",
		"lectures",
		"",
		3491,
		0xd516c1
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"mosaa_haroon_7.mp3",
		"موسى و هارون عليهما السلام7",
		"lectures",
		"",
		2920,
		0xb24051
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"noha_1.mp3",
		"نوح عليه السلام",
		"lectures",
		"",
		4837,
		19346417
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"noha_2.mp3",
		"نوح عليه السلام",
		"lectures",
		"",
		3081,
		0xbc1101
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"noha_3.mp3",
		"نوح عليه السلام",
		"lectures",
		"",
		5322,
		21286961
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"salah.mp3",
		"صالح عليه السلام",
		"lectures",
		"",
		3491,
		0xd50c11
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"shooeib.mp3",
		"شعيب عليه السلام",
		"lectures",
		"",
		3261,
		0xc71051
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"soliman_1.mp3",
		"سليمان عليه السلام1",
		"lectures",
		"",
		3223,
		0xc4b0d1
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"soliman_2.mp3",
		"سليمان عليه السلام2",
		"lectures",
		"",
		3944,
		0xf0b3b1
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"yuns.mp3",
		"يونس عليه السلام",
		"lectures",
		"",
		3865,
		0xebe071
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"yusf_1.mp3",
		"يوسف عليه السلام1",
		"lectures",
		"",
		4090,
		0xf99af1
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"yusf_2.mp3",
		"يوسف عليه السلام2",
		"lectures",
		"",
		4301,
		17205713
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"yusf_3.mp3",
		"يوسف عليه السلام3",
		"lectures",
		"",
		3663,
		0xdf9811
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"yusf_4.mp3",
		"يوسف عليه السلام4",
		"lectures",
		"",
		4554,
		18217889
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"yusf_5.mp3",
		"يوسف عليه السلام5",
		"lectures",
		"",
		5015,
		20058209
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"zak_yahea.mp3",
		"زكريا و يحيى عليهما السلام",
		"lectures",
		"",
		3576,
		0xda3e61
	],
	[
		"prophets",
		"Islamic_Tape-250_uP_bY_mUSLEm",
		"zoelkfl.mp3",
		"ذو الكفل عليه السلام",
		"lectures",
		"",
		379,
		1515966
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k_intro.mp3",
		"القصص في القرآن الكريم",
		"lectures",
		"",
		237,
		946704
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k10.mp3",
		"أصحاب الاخدود",
		"lectures",
		"",
		1069,
		4275331
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k11.mp3",
		"مؤمن أل يس",
		"lectures",
		"",
		2262,
		9046753
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k12.mp3",
		"قابيل و هابيل",
		"lectures",
		"",
		1410,
		5641221
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k13.mp3",
		"سحرة فرعون",
		"lectures",
		"",
		1062,
		4246074
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k14.mp3",
		"مؤمن أل فرعون",
		"lectures",
		"",
		1155,
		4618684
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k15.mp3",
		"الخضر",
		"lectures",
		"",
		1972,
		7889424
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k16.mp3",
		"العزيز",
		"lectures",
		"",
		1367,
		5466097
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k17_1.mp3",
		"لقمان1",
		"lectures",
		"",
		3923,
		0xef6c59
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k17_2.mp3",
		"لقمان2",
		"lectures",
		"",
		3983,
		0xf3157e
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k18.mp3",
		"ذوالقرنين",
		"lectures",
		"",
		1879,
		7516813
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k19.mp3",
		"أصحاب الكهف",
		"lectures",
		"",
		2130,
		8520960
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k21.mp3",
		"القصص في القرآن الكريم1",
		"lectures",
		"",
		790,
		3161052
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k22.mp3",
		"أم موسى",
		"lectures",
		"",
		1164,
		4655674
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k23.mp3",
		"ملكة سبأ",
		"lectures",
		"",
		3405,
		0xcfd773
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k24_1.mp3",
		"مريم 1",
		"lectures",
		"",
		3528,
		0xd74da7
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k24_2.mp3",
		"مريم 2",
		"lectures",
		"",
		3051,
		0xba3b34
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k25.mp3",
		"سارة",
		"lectures",
		"",
		782,
		5471441
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k31.mp3",
		"تقلبات بنى إسرائيل",
		"lectures",
		"",
		2853,
		0xae1ab7
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k32.mp3",
		"بقرة بنى إسرائيل",
		"lectures",
		"",
		1893,
		7572611
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k33.mp3",
		"قارون",
		"lectures",
		"",
		2070,
		8280007
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k34.mp3",
		"واذ نتقنا الجبل",
		"lectures",
		"",
		780,
		3121554
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k35.mp3",
		"اصحاب السبت",
		"lectures",
		"",
		1462,
		5846857
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k36.mp3",
		"طالوت و جالوت",
		"lectures",
		"",
		3563,
		0xd97f49
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k37.mp3",
		"هاروت و ماروت",
		"lectures",
		"",
		1169,
		4675109
	],
	[
		"quran-stories",
		"Islamic_Tape-241_uP_bY_mUSLEm",
		"k38.mp3",
		"صاحب الجنتين",
		"lectures",
		"",
		2022,
		8088581
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_01.mp3",
		"حديث ـ إسمعْ و أطعْ و لو لعبدٍ مجدوعِ الأنفِ",
		"lectures",
		"",
		631,
		5045956
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_02.mp3",
		"حديث ـ يا معاذ أوصيك بتقوى اللهِ و صدقِ الحديثِ",
		"lectures",
		"",
		1063,
		8507716
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_03.mp3",
		"حديث ـ بحبِ المساكين و أن أدنو منهم و أن أنظرَ إلى من هو أسفلَ",
		"lectures",
		"",
		572,
		4575364
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_04.mp3",
		"حديث ـ زُرِ القبور فإنها تذكر الآخرةَ و غسل الموتى",
		"lectures",
		"",
		374,
		2994820
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_05.mp3",
		"حديث ـ أوصيكم بتقوى اللهِ و السمعِ و الطاعةِ",
		"lectures",
		"",
		611,
		4891300
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_06.mp3",
		"حديث ـ أوصاني ربي بتسعٍ أوصيك بها : أوصاني بالإخلاصِ",
		"lectures",
		"",
		793,
		6346564
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_07.mp3",
		"حديث ـ قلت يا رسول الله إني إذا رأيتُك طابت نفسي",
		"lectures",
		"",
		283,
		2261284
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_08.mp3",
		"حديث ـ يا معاذ واللهِ إني لأحبُك ثم أوصيك يامعاذ",
		"lectures",
		"",
		462,
		3695812
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_09.mp3",
		"حديث ـ من يأخذ عني هؤلاءِ الكلمات فيعملَ بهِن",
		"lectures",
		"",
		518,
		4146820
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_10.mp3",
		"حديث ـ ياغلام إني أُعلمُك كلماتٍ احفظِ الله يحفظك",
		"lectures",
		"",
		257,
		2054500
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_11.mp3",
		"حديث ـ لا تحاسدوا و لا تناجشوا و لا تباغضوا و لا تدابروا",
		"lectures",
		"",
		640,
		5123716
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_12.mp3",
		"حديث ـ بصيامِ ثلاثةِ أيامٍ من كلِ شهرٍ و صلاةِ الضحى",
		"lectures",
		"رمضان والصيام",
		475,
		3799204
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_13.mp3",
		"حديث ـ إن اللهَ عزَّ و جلَّ كتبَ الإحسانَ",
		"lectures",
		"",
		261,
		2088196
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_14.mp3",
		"حديث ـ كلوا و اشربوا و البسوا و تصدقوا",
		"lectures",
		"",
		468,
		3741028
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_15.mp3",
		"حديث ـ اغتنمْ خمساً قبل خمسٍ شبابَك قبل هِرمِك",
		"lectures",
		"",
		204,
		1635172
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_16.mp3",
		"حديث ـ اضمنوا لي ستاً من أنفسِكم أضمنْ لكم الجنةِ",
		"lectures",
		"",
		369,
		2955652
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_17.mp3",
		"حديث ـ السفرُ قطعةٌ من العذاب يمنع أحدَكم نومَه و طعامَه",
		"lectures",
		"",
		436,
		3487588
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_18.mp3",
		"حديث ـ إذا أويت إلى فراشِك فقل اللهم إني أسلمت",
		"lectures",
		"",
		347,
		2772772
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_19.mp3",
		"حديث ـ ما يمنعك أن تسمعي ما أوصيكي به",
		"lectures",
		"",
		505,
		4037380
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_20.mp3",
		"حديث ـ من استعاذكم بالله فأعيذوه و من سألكم بالله",
		"lectures",
		"",
		480,
		3836068
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_21.mp3",
		"حديث ـ المؤمنُ القويُ خيرٌ و أحبُ إلى اللهِ من المؤمنِ الضعيفِ",
		"lectures",
		"",
		615,
		4918948
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_22.mp3",
		"حديث ـ اتقوا الظلمَ فإن الظلمَ ظلماتٌ يومَ القيامةِ",
		"lectures",
		"",
		588,
		4705540
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_23.mp3",
		"حديث ـ اجتنبوا السبعَ الموبقات قالوا يا رسول الله و ما هن",
		"lectures",
		"",
		1274,
		0x9b8324
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_24.mp3",
		"حديث ـ غطوا الإناءَ و أوكئوا السقاءَ و أطفئوا السراجَ",
		"lectures",
		"",
		288,
		2301604
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_25.mp3",
		"حديث ـ بادروا بالأعمالِ سبعاً ما تنتظرون إلا فقراً منسياً",
		"lectures",
		"",
		434,
		3474052
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_26.mp3",
		"حديث ـ يا أبا ذر أحكمْ السفينةَ فإن البحرَ عميقٌ",
		"lectures",
		"",
		364,
		2909860
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_27.mp3",
		"حديث ـ إن أفضلَ أيامِكم يومَ الجمعةِ",
		"lectures",
		"يوم الجمعة",
		660,
		5278084
	],
	[
		"prophetic-advice",
		"Islamic_Tape-255_uP_bY_mUSLEm",
		"mwr_28.mp3",
		"حديث ـ رقم 28",
		"lectures",
		"",
		629,
		5030692
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"accountability.mp3",
		"الحساب",
		"khawatir",
		"",
		559,
		4468612
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"agression.mp3",
		"الحرابة ـ الردة ـ القذف",
		"khawatir",
		"",
		747,
		5973892
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"baghi.mp3",
		"البغى - الدية",
		"khawatir",
		"",
		759,
		6072772
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"bid3a.mp3",
		"النهى عن البدع ـ الحداد ـ النياح على الميت",
		"khawatir",
		"",
		536,
		4291012
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"cooperation.mp3",
		"التعاون على البر و التقوى",
		"khawatir",
		"",
		704,
		5630980
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"eidfitr.mp3",
		"عيد الفطر",
		"khawatir",
		"عيد الفطر",
		359,
		2874436
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"guidance.mp3",
		"الهداية و الضلال - زيارة القبور - عذاب القبر",
		"khawatir",
		"",
		678,
		5425540
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"happiness.mp3",
		"السعادة و الشقاء - عيد الفطر",
		"khawatir",
		"عيد الفطر",
		915,
		7322116
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"khwaterwujud.mp3",
		"الوجود",
		"khawatir",
		"",
		639,
		5108356
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"knowledge.mp3",
		"العلم والمعرفة",
		"khawatir",
		"الحج والأضحى",
		549,
		4392388
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"marriage.mp3",
		"الزواج",
		"khawatir",
		"",
		732,
		5859076
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"messengers.mp3",
		"الإيمان بالرسل - ليلة القدر",
		"khawatir",
		"ليلة القدر",
		688,
		5507716
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"moderationinworship.mp3",
		"الاقتصاد فى العبادة ـ طــــه ـ اليوم الاخر",
		"khawatir",
		"",
		696,
		5567044
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"patience.mp3",
		"الصبر و الصيام",
		"khawatir",
		"رمضان والصيام",
		948,
		7587844
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"promise.mp3",
		"الوعد - التعاون على البر والتقوى - جنتان",
		"khawatir",
		"",
		732,
		5859076
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"proofoffaith.mp3",
		"دليل الايمان - وتربية اليتيم",
		"khawatir",
		"",
		506,
		4048324
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"quarel.mp3",
		"الخصومة ـ وعمرة رمضان",
		"khawatir",
		"رمضان والصيام",
		713,
		5703556
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"repentance.mp3",
		"التوبة ـ وتشييع الفاحشة",
		"khawatir",
		"",
		741,
		5924164
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"revelation.mp3",
		"الوحي",
		"khawatir",
		"",
		756,
		6048196
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"selfstruggle.mp3",
		"مجاهدة النفس",
		"khawatir",
		"",
		671,
		5364292
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"sincerety.mp3",
		"الزهد - وفدينه بذبح عظيم",
		"khawatir",
		"الحج والأضحى",
		713,
		5706436
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"sunna.mp3",
		"اتباع السنة - وماينطق عن الهوى ـ الشفاعة",
		"khawatir",
		"الهدي النبوي",
		918,
		7344196
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"takleef.mp3",
		"التكليف ـ وبالولدين أحسانا",
		"khawatir",
		"",
		779,
		6235204
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"tawheed.mp3",
		"التوحيد ـ النفخة الاولى",
		"khawatir",
		"",
		822,
		6573124
	],
	[
		"faith-reflections",
		"Islamic_Tape-248_uP_bY_mUSLEm",
		"trust.mp3",
		"الأمانة - عقوبة السارق",
		"khawatir",
		"",
		731,
		5847172
	],
	[
		"hadith-shaarawi",
		"Islamic_Tape-246_uP_bY_mUSLEm",
		"1_marragie_and_divorce.mp3",
		"الزواج والطلاق",
		"khawatir",
		"",
		928,
		7426180
	],
	[
		"hadith-shaarawi",
		"Islamic_Tape-246_uP_bY_mUSLEm",
		"2_Diff_in_opinin_1.mp3",
		"الاختلاف فى الرأى جزء 1",
		"khawatir",
		"",
		895,
		7161988
	],
	[
		"hadith-shaarawi",
		"Islamic_Tape-246_uP_bY_mUSLEm",
		"3_Diff_in_opinin_2.mp3",
		"الاختلاف فى الرأى جزء 2",
		"khawatir",
		"",
		846,
		6767236
	],
	[
		"hadith-shaarawi",
		"Islamic_Tape-246_uP_bY_mUSLEm",
		"4_banks.mp3",
		"البنوك",
		"khawatir",
		"",
		943,
		7544452
	],
	[
		"hadith-shaarawi",
		"Islamic_Tape-246_uP_bY_mUSLEm",
		"5_small_different.mp3",
		"المسائل الخلافية بين المسلمين",
		"khawatir",
		"",
		917,
		7339012
	],
	[
		"hadith-shaarawi",
		"Islamic_Tape-246_uP_bY_mUSLEm",
		"6_islam_system_1.mp3",
		"الاسلام كنظام حياة جزء 1",
		"khawatir",
		"",
		636,
		5088388
	],
	[
		"hadith-shaarawi",
		"Islamic_Tape-246_uP_bY_mUSLEm",
		"7_islam_system_2.mp3",
		"الاسلام كنظام حياة جزء 2",
		"khawatir",
		"",
		611,
		4889284
	],
	[
		"hadith-shaarawi",
		"Islamic_Tape-246_uP_bY_mUSLEm",
		"8_taken_by_resons.mp3",
		"الاخذ بالاسباب",
		"khawatir",
		"",
		619,
		4948420
	],
	[
		"hadith-shaarawi",
		"Islamic_Tape-246_uP_bY_mUSLEm",
		"9_islam_for_all_times.mp3",
		"الاسلام دين لكل زمان ومكان",
		"khawatir",
		"",
		658,
		5264836
	],
	[
		"hadith-shaarawi",
		"Islamic_Tape-246_uP_bY_mUSLEm",
		"10_human_religon.mp3",
		"الانسان والدين",
		"khawatir",
		"",
		605,
		4841668
	],
	[
		"hadith-shaarawi",
		"Islamic_Tape-246_uP_bY_mUSLEm",
		"11_youth_growup.mp3",
		"تربية النشأ",
		"khawatir",
		"",
		659,
		5272708
	],
	[
		"hadith-shaarawi",
		"Islamic_Tape-246_uP_bY_mUSLEm",
		"12_creation.mp3",
		"الخلق",
		"khawatir",
		"",
		652,
		5213956
	],
	[
		"hadith-shaarawi",
		"Islamic_Tape-246_uP_bY_mUSLEm",
		"13_human_energy.mp3",
		"غذاء الانسان",
		"khawatir",
		"",
		639,
		5109508
	],
	[
		"hadith-shaarawi",
		"Islamic_Tape-246_uP_bY_mUSLEm",
		"14_eleman.mp3",
		"الايمان بالله",
		"khawatir",
		"",
		636,
		5085316
	],
	[
		"hadith-shaarawi",
		"Islamic_Tape-246_uP_bY_mUSLEm",
		"15_fasting.mp3",
		"الصوم",
		"khawatir",
		"رمضان والصيام",
		606,
		4851460
	],
	[
		"hadith-shaarawi",
		"Islamic_Tape-246_uP_bY_mUSLEm",
		"16_working.mp3",
		"العمل",
		"khawatir",
		"",
		588,
		4699972
	],
	[
		"hadith-shaarawi",
		"Islamic_Tape-246_uP_bY_mUSLEm",
		"17_reda.mp3",
		"الخوف والرضا",
		"khawatir",
		"",
		640,
		5119108
	],
	[
		"hadith-shaarawi",
		"Islamic_Tape-246_uP_bY_mUSLEm",
		"18_behavior.mp3",
		"سلوك المسلمين",
		"khawatir",
		"",
		712,
		5693572
	],
	[
		"hadith-shaarawi",
		"Islamic_Tape-246_uP_bY_mUSLEm",
		"19_ramadan.mp3",
		"شهر رمضان",
		"khawatir",
		"رمضان والصيام",
		708,
		5666308
	],
	[
		"hadith-shaarawi",
		"Islamic_Tape-246_uP_bY_mUSLEm",
		"20_demo_dect.mp3",
		"الديمقراطية والديكتاتورية",
		"khawatir",
		"",
		911,
		7291588
	],
	[
		"hadith-shaarawi",
		"Islamic_Tape-246_uP_bY_mUSLEm",
		"21_working2.mp3",
		"النية فى العمل",
		"khawatir",
		"",
		890,
		7122628
	],
	[
		"meeting-faith",
		"Islamic_Tape-251_uP_bY_mUSLEm",
		"leqa2_eliman_1.mp3",
		"الاضطرار للسفر والكسب الحرام",
		"khawatir",
		"",
		715,
		5721220
	],
	[
		"meeting-faith",
		"Islamic_Tape-251_uP_bY_mUSLEm",
		"leqa2_eliman_2.mp3",
		"العلاج بالقرأن",
		"khawatir",
		"",
		655,
		5237380
	],
	[
		"meeting-faith",
		"Islamic_Tape-251_uP_bY_mUSLEm",
		"leqa2_eliman_3.mp3",
		"حديث الافك",
		"khawatir",
		"",
		595,
		4762180
	],
	[
		"meeting-faith",
		"Islamic_Tape-251_uP_bY_mUSLEm",
		"leqa2_eliman_4.mp3",
		"الاستعانة بالجن",
		"khawatir",
		"",
		722,
		5774212
	],
	[
		"meeting-faith",
		"Islamic_Tape-251_uP_bY_mUSLEm",
		"leqa2_eliman_5.mp3",
		"السيدة نفيسة",
		"khawatir",
		"",
		829,
		6628228
	],
	[
		"meeting-faith",
		"Islamic_Tape-251_uP_bY_mUSLEm",
		"leqa2_eliman_6.mp3",
		"الربا",
		"khawatir",
		"",
		766,
		6129028
	],
	[
		"meeting-faith",
		"Islamic_Tape-251_uP_bY_mUSLEm",
		"leqa2_eliman_7.mp3",
		"سيدنا شعيب",
		"khawatir",
		"",
		784,
		6270532
	],
	[
		"meeting-faith",
		"Islamic_Tape-251_uP_bY_mUSLEm",
		"leqa2_eliman_8.mp3",
		"الروح",
		"khawatir",
		"",
		703,
		5620804
	],
	[
		"meeting-faith",
		"Islamic_Tape-251_uP_bY_mUSLEm",
		"leqa2_eliman_9.mp3",
		"ترك الصلاة",
		"khawatir",
		"",
		701,
		5611588
	],
	[
		"meeting-faith",
		"Islamic_Tape-251_uP_bY_mUSLEm",
		"leqa2_eliman_10.mp3",
		"صلاة الجمعة",
		"khawatir",
		"يوم الجمعة",
		655,
		5243716
	],
	[
		"meeting-faith",
		"Islamic_Tape-251_uP_bY_mUSLEm",
		"leqa2_eliman_11.mp3",
		"السيرة الذاتية للشيخ الشعراوى",
		"khawatir",
		"",
		658,
		5261764
	],
	[
		"meeting-faith",
		"Islamic_Tape-251_uP_bY_mUSLEm",
		"leqa2_eliman_12.mp3",
		"الطلاق",
		"khawatir",
		"",
		603,
		4823044
	],
	[
		"meeting-faith",
		"Islamic_Tape-251_uP_bY_mUSLEm",
		"leqa2_eliman_13.mp3",
		"الابتلاء",
		"khawatir",
		"",
		597,
		4772740
	],
	[
		"meeting-faith",
		"Islamic_Tape-251_uP_bY_mUSLEm",
		"leqa2_eliman_14.mp3",
		"طاعة الوالدين",
		"khawatir",
		"",
		521,
		4165252
	],
	[
		"meeting-faith",
		"Islamic_Tape-251_uP_bY_mUSLEm",
		"leqa2_eliman_15.mp3",
		"عذاب القبر",
		"khawatir",
		"",
		495,
		3960004
	],
	[
		"meeting-faith",
		"Islamic_Tape-251_uP_bY_mUSLEm",
		"leqa2_eliman_16.mp3",
		"العلمانية",
		"khawatir",
		"",
		871,
		6968836
	],
	[
		"meeting-faith",
		"Islamic_Tape-251_uP_bY_mUSLEm",
		"leqa2_eliman_17.mp3",
		"الرزق",
		"khawatir",
		"",
		581,
		4646980
	],
	[
		"meeting-faith",
		"Islamic_Tape-251_uP_bY_mUSLEm",
		"leqa2_eliman_18.mp3",
		"الصوم",
		"khawatir",
		"رمضان والصيام",
		615,
		4919428
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_1_1.mp3",
		"الدين و الحياة1",
		"khawatir",
		"",
		1186,
		4742627
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_1_2.mp3",
		"الدين و الحياة2",
		"khawatir",
		"",
		895,
		3578243
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_1_3.mp3",
		"الدين و الحياة3",
		"khawatir",
		"",
		1195,
		4779059
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_1_4.mp3",
		"الدين و الحياة4",
		"khawatir",
		"",
		1156,
		4622819
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_2_1.mp3",
		"الدين و الحياة5",
		"khawatir",
		"",
		1248,
		4991747
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_2_2.mp3",
		"الدين و الحياة6",
		"khawatir",
		"",
		1105,
		4418627
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_2_3.mp3",
		"الدين و الحياة7",
		"khawatir",
		"",
		1076,
		4302800
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_2_4.mp3",
		"الدين و الحياة8",
		"khawatir",
		"",
		1141,
		4564592
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_3_1.mp3",
		"الدين و الحياة9",
		"khawatir",
		"",
		1016,
		4063616
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_3_2.mp3",
		"الدين و الحياة10",
		"khawatir",
		"",
		1081,
		4324400
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_3_3.mp3",
		"الدين و الحياة11",
		"khawatir",
		"",
		1107,
		4427648
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_3_4.mp3",
		"الدين و الحياة12",
		"khawatir",
		"",
		1150,
		4599296
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_4_1.mp3",
		"الدين و الحياة13",
		"khawatir",
		"",
		1198,
		4790672
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_4_2.mp3",
		"الدين و الحياة14",
		"khawatir",
		"",
		1216,
		4863536
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_4_3.mp3",
		"الدين و الحياة15",
		"khawatir",
		"",
		1030,
		4120208
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_4_4.mp3",
		"الدين و الحياة16",
		"khawatir",
		"",
		1157,
		4628384
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_5_1.mp3",
		"الدين و الحياة17",
		"khawatir",
		"",
		1209,
		4834448
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_5_2.mp3",
		"الدين و الحياة18",
		"khawatir",
		"",
		1105,
		4419584
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_5_3.mp3",
		"الدين و الحياة19",
		"khawatir",
		"",
		1043,
		4171040
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_5_4.mp3",
		"الدين و الحياة20",
		"khawatir",
		"",
		1131,
		4523408
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_6_1.mp3",
		"الدين و الحياة21",
		"khawatir",
		"",
		1204,
		4815872
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_6_2.mp3",
		"الدين و الحياة22",
		"khawatir",
		"",
		1093,
		4371200
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_6_3.mp3",
		"الدين و الحياة23",
		"khawatir",
		"",
		1034,
		4137200
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_6_4.mp3",
		"الدين و الحياة24",
		"khawatir",
		"",
		994,
		3975920
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_7_1.mp3",
		"الدين و الحياة25",
		"khawatir",
		"",
		1102,
		4407632
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_7_2.mp3",
		"الدين و الحياة26",
		"khawatir",
		"",
		1185,
		4738688
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_7_3.mp3",
		"الدين و الحياة27",
		"khawatir",
		"",
		1095,
		4378832
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_7_4.mp3",
		"الدين و الحياة28",
		"khawatir",
		"",
		992,
		3967136
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_8_1.mp3",
		"الدين و الحياة29",
		"khawatir",
		"",
		1180,
		4719536
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_8_2.mp3",
		"الدين و الحياة30",
		"khawatir",
		"",
		945,
		3779792
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_8_3.mp3",
		"الدين و الحياة31",
		"khawatir",
		"",
		1049,
		4195808
	],
	[
		"religion-life",
		"Islamic_Tape-240_uP_bY_mUSLEm",
		"tape_8_4.mp3",
		"الدين و الحياة32",
		"khawatir",
		"",
		1108,
		4431968
	],
	[
		"quran-science",
		"Islamic_Tape-244_uP_bY_mUSLEm",
		"quran_and_science_1.mp3",
		"الرياح لواقح",
		"lectures",
		"",
		1807,
		0xdc9e04
	],
	[
		"quran-science",
		"Islamic_Tape-244_uP_bY_mUSLEm",
		"quran_and_science_2.mp3",
		"طاقة الشمس",
		"lectures",
		"",
		1492,
		0xb61e44
	],
	[
		"quran-science",
		"Islamic_Tape-244_uP_bY_mUSLEm",
		"quran_and_science_3.mp3",
		"خلق السماوات و الأرض1",
		"lectures",
		"",
		1733,
		0xd39384
	],
	[
		"quran-science",
		"Islamic_Tape-244_uP_bY_mUSLEm",
		"quran_and_science_4.mp3",
		"خلق السماوات و الأرض2",
		"lectures",
		"",
		1868,
		0xe41204
	],
	[
		"quran-science",
		"Islamic_Tape-244_uP_bY_mUSLEm",
		"quran_and_science_5.mp3",
		"كسونا العظام لحما",
		"lectures",
		"",
		1664,
		0xcb1244
	],
	[
		"quran-science",
		"Islamic_Tape-244_uP_bY_mUSLEm",
		"quran_and_science_6.mp3",
		"خلق الذكر و الأنثى",
		"lectures",
		"",
		1690,
		0xce5204
	],
	[
		"quran-science",
		"Islamic_Tape-244_uP_bY_mUSLEm",
		"quran_and_science_7.mp3",
		"حركات الشمس",
		"lectures",
		"",
		1622,
		0xc60244
	],
	[
		"qudsi",
		"Islamic_Tape-238_uP_bY_mUSLEm",
		"qodisi_1.mp3",
		"الأحاديث القدسية1",
		"lectures",
		"",
		1455,
		0xb199c4
	],
	[
		"qudsi",
		"Islamic_Tape-238_uP_bY_mUSLEm",
		"qodisi_2.mp3",
		"الأحاديث القدسية2",
		"lectures",
		"",
		1612,
		0xc4b904
	],
	[
		"qudsi",
		"Islamic_Tape-238_uP_bY_mUSLEm",
		"qodisi_3.mp3",
		"الأحاديث القدسية3",
		"lectures",
		"",
		1598,
		0xc30fc4
	],
	[
		"qudsi",
		"Islamic_Tape-238_uP_bY_mUSLEm",
		"qodisi_4.mp3",
		"الأحاديث القدسية4",
		"lectures",
		"",
		1583,
		0xc13384
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh1_1.mp3",
		"طبيعة الانسان وتعريف الأخلاق",
		"lectures",
		"",
		573,
		1734544
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh1_2.mp3",
		"الأخلاق الغريزية والأخلاق المكتسبة",
		"lectures",
		"",
		249,
		762556
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh1_3.mp3",
		"الأخلاق بين الوحي واستحسان العقل",
		"lectures",
		"",
		404,
		1227600
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh1_4.mp3",
		"من مميزات الأخلاق الاسلامية",
		"lectures",
		"",
		693,
		2094542
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh1_5.mp3",
		"بين أخلاق التخلية وأخلاق التحلية",
		"lectures",
		"",
		841,
		2538576
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh1.mp3",
		"طبيعة الاخلاق في الاسلام",
		"lectures",
		"",
		2760,
		8296760
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh2_1.mp3",
		"المنهج سلوك من فكر عقدي",
		"lectures",
		"",
		1179,
		3552547
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh2_2.mp3",
		"تعقل واجب الوجود وتصوره",
		"lectures",
		"",
		618,
		1869547
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh2_3.mp3",
		"بين منهج الله ومناهج البشر",
		"lectures",
		"",
		507,
		1536540
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh2_4.mp3",
		"مهمة الرسل في الحياة",
		"lectures",
		"",
		675,
		2040541
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh2_5.mp3",
		"الإيمان الحق وتضامناته",
		"lectures",
		"",
		903,
		2724545
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh2_6.mp3",
		"الإيمان ضرورة نفسية واجتماعية",
		"lectures",
		"",
		2627,
		7896594
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh2_7.mp3",
		"استقبال القدر وفهم قضية الموت",
		"lectures",
		"",
		804,
		2427546
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh2_8.mp3",
		"بين صفات الله وصفات العبد",
		"lectures",
		"",
		1145,
		3450598
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh2.mp3",
		"قطوف من العقيدة الاسلامية",
		"lectures",
		"",
		8459,
		25391434
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh3_1.mp3",
		"ميزة الإنسان وأساس الاصطفاءات",
		"lectures",
		"",
		488,
		1479606
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh3_2.mp3",
		"الرسالة المحمدية وفائدة العبادات",
		"lectures",
		"",
		455,
		1380600
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh3_3.mp3",
		"توقيفية العبادات ومجالات العقل",
		"lectures",
		"",
		1006,
		3033572
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh3_4.mp3",
		"الحج مثال التقييد والتوقيف والانقياد",
		"lectures",
		"الحج والأضحى",
		1821,
		5478573
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh3_5.mp3",
		"بناء البيت ودوائره المقدسة",
		"lectures",
		"",
		525,
		1590540
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh3_6.mp3",
		"من شبهات المشككين في الحج",
		"lectures",
		"الحج والأضحى",
		1068,
		3219538
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh3_7.mp3",
		"من منافع الحج ودروسه المستفادة",
		"lectures",
		"الحج والأضحى",
		1776,
		5343548
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh3.mp3",
		"فريضة الحج شعائر و مشاعر",
		"lectures",
		"الحج والأضحى",
		7140,
		21434096
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh4_1.mp3",
		"الأجناس والأنواع وتكاملها",
		"lectures",
		"",
		650,
		1965599
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh4_2.mp3",
		"سيادة الإنسان ومهمة العقل",
		"lectures",
		"",
		899,
		2712599
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh4_3.mp3",
		"الوجود الإنساني في القرآن",
		"lectures",
		"",
		595,
		1800575
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh4_4.mp3",
		"بين مهمة الرجل والمرأة",
		"lectures",
		"",
		2219,
		6672580
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh4_5.mp3",
		"أهمية حفظ المرأة لأصالتها",
		"lectures",
		"",
		2731,
		8208562
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh4_6.mp3",
		"المرأة هدف لأعداء الإسلام",
		"lectures",
		"",
		516,
		1563538
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh4.mp3",
		"الأجناس و الأنواع و مهمة المرأة",
		"lectures",
		"",
		7611,
		22847182
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh5_1.mp3",
		"\"معنى \"لا تقربا هذه الشجرة",
		"lectures",
		"",
		658,
		1989577
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh5_2.mp3",
		"المعصية تكشف عورة الفرد والمجتمع",
		"lectures",
		"",
		233,
		714613
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh5_3.mp3",
		"معصية آدم بين الغفلة والإغواء",
		"lectures",
		"",
		482,
		1461594
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh5_4.mp3",
		"مخالفة المنهج تفسد آخرتنا",
		"lectures",
		"",
		326,
		993599
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh5_5.mp3",
		"منهج الشيطان في الإغواء",
		"lectures",
		"",
		496,
		1503558
	],
	[
		"khutab",
		"essam1471991_gmail_Sh2_20160621",
		"sh5.mp3",
		"في ظلال قصة آدم عليه السلام",
		"lectures",
		"",
		2196,
		6602030
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw1_1.mp3",
		"تشريع الزواج بين الجاهليه والاسلام",
		"lectures",
		"",
		259,
		0xfceb1
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw1_2.mp3",
		"الموقف السلبي من إنجاب الاناث",
		"lectures",
		"",
		560,
		2239937
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw1_3.mp3",
		"لوم الأباء فى وأد البنات",
		"lectures",
		"",
		260,
		0xfde71
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw1_4.mp3",
		"ولاتكرهوا فتياتكم على البغاء",
		"lectures",
		"",
		190,
		759905
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw2_1.mp3",
		"الزوجية سنة الله فى الكون",
		"lectures",
		"",
		867,
		3467969
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw2_2.mp3",
		"مشروعية الزواج وأثره",
		"lectures",
		"",
		209,
		835937
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw2_3.mp3",
		"صفات الزوجة الصالحة",
		"lectures",
		"",
		799,
		3195953
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw2_4.mp3",
		"ضوابط خطبة المرأة",
		"lectures",
		"",
		153,
		611873
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw2_5.mp3",
		"جواز التعريض للخطبة",
		"lectures",
		"",
		223,
		891953
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw2_6.mp3",
		"معنى لفظ النكاح",
		"lectures",
		"",
		336,
		1343969
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw2_7.mp3",
		"مايحل للمسلم من الزيجات",
		"lectures",
		"",
		1117,
		4467905
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw2_8.mp3",
		"شرط العزم على عقد النكاح",
		"lectures",
		"",
		405,
		1619873
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw2_9.mp3",
		"صدقات النساء وأريحية الطبع",
		"lectures",
		"",
		445,
		1780001
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw2_10.mp3",
		"مهر المرأة وغلظة الميثاق",
		"lectures",
		"",
		776,
		3103937
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw2_11.mp3",
		"نكاح ملك اليمين",
		"lectures",
		"",
		1283,
		5131889
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw2_12.mp3",
		"زواج الزانية",
		"lectures",
		"",
		208,
		831905
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw2_13.mp3",
		"إباحة زواج الكتابيات وشروطه",
		"lectures",
		"",
		268,
		1071953
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw2_14.mp3",
		"زواج المسلمة من غير المسلم",
		"lectures",
		"",
		336,
		1343969
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw2_15.mp3",
		"طبيعة زوجة الدنيا فى الجنة",
		"lectures",
		"",
		171,
		683873
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw2_16.mp3",
		"إتيان الزوجة",
		"lectures",
		"",
		566,
		2263985
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw2_17.mp3",
		"علاج نشوز الزوجة",
		"lectures",
		"",
		718,
		2871953
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw2_18.mp3",
		"جواز الصلح عند نشوز الزوج",
		"lectures",
		"",
		1153,
		4611905
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw3_1.mp3",
		"عظمة الاسلام في تشريع الطلاق",
		"lectures",
		"",
		171,
		683873
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw3_2.mp3",
		"طبيعة حديث القرآن عن الطلاق",
		"lectures",
		"",
		271,
		1083905
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw3_3.mp3",
		"الطلاق مرتان",
		"lectures",
		"",
		366,
		1463921
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw3_4.mp3",
		"الزوج أحق برد طليقته",
		"lectures",
		"",
		417,
		1667969
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw3_5.mp3",
		"أنواع عدة المطلقة",
		"lectures",
		"",
		189,
		755873
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw3_6.mp3",
		"مدة عدة المطلقة",
		"lectures",
		"",
		401,
		1603889
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw3_7.mp3",
		"عدة المتوفى عنها زوجها",
		"lectures",
		"",
		272,
		1087937
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw3_8.mp3",
		"حقوق المطلقة غير المدخول بها",
		"lectures",
		"",
		1395,
		5579873
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw3_9.mp3",
		"المعاملة بالفضل عند الطلاق",
		"lectures",
		"",
		800,
		3199985
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw3_10.mp3",
		"حرمة كتمان المطلقة لحملها",
		"lectures",
		"",
		591,
		2363921
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw3_11.mp3",
		"الاستبراء شرط لزواج المطلقة",
		"lectures",
		"",
		309,
		1235969
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw3_12.mp3",
		"متى يتزوج الرجل طليقته",
		"lectures",
		"",
		206,
		823985
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw3_13.mp3",
		"حكم الخلع",
		"lectures",
		"",
		140,
		559889
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw3_14.mp3",
		"المرأة و الطلاق",
		"lectures",
		"",
		272,
		1087937
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw4_1.mp3",
		"القواعد متى يضعن ثيابهن",
		"lectures",
		"",
		216,
		863873
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw4_2.mp3",
		"المحرمات من النساء",
		"lectures",
		"",
		2236,
		8944001
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw4_3.mp3",
		"المحيض وأحكامه",
		"lectures",
		"",
		518,
		2071889
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw4_4.mp3",
		"حقوق يتامى النساء",
		"lectures",
		"",
		352,
		1407905
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw4_5.mp3",
		"حملته أمه وهنا على وهن",
		"lectures",
		"",
		673,
		2691953
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw4_6.mp3",
		"حيثيات الاحسان إلى الأم",
		"lectures",
		"",
		106,
		423953
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw4_7.mp3",
		"رمى المحصنات",
		"lectures",
		"",
		467,
		1867985
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw4_8.mp3",
		"طبيعة المرأة تتناسب مع مهمتها",
		"lectures",
		"",
		1047,
		4187969
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw4_9.mp3",
		"ظهور زينة المرأة",
		"lectures",
		"",
		1081,
		4323905
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw4_10.mp3",
		"عدالة الاسلام فى ميراث المرأة",
		"lectures",
		"",
		1286,
		5143985
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw4_11.mp3",
		"عقوبة إتيان الأمة الفاحشة",
		"lectures",
		"",
		358,
		1431953
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw4_12.mp3",
		"من تكريم الاسلام للمرأة",
		"lectures",
		"",
		276,
		1103921
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw4_13.mp3",
		"نماذج المرأة الناجحة فى ميدانها",
		"lectures",
		"",
		463,
		1852001
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw4_14.mp3",
		"نماذج لعلاقات النساء",
		"lectures",
		"",
		1141,
		4563953
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw5_1.mp3",
		"أثر النظر الى المرأة",
		"lectures",
		"",
		638,
		2551985
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw5_2.mp3",
		"أصول التقاء الرجل بالمرأة",
		"lectures",
		"",
		366,
		1463921
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw5_3.mp3",
		"الايلاء والحكمة منه",
		"lectures",
		"",
		503,
		2011985
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw5_4.mp3",
		"التعدد للرجل لا للمرأة",
		"lectures",
		"",
		229,
		916001
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw5_5.mp3",
		"الرجال قوامون على النساء",
		"lectures",
		"",
		545,
		2179889
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw5_6.mp3",
		"الرجل والمرأة اختلاف وتكامل",
		"lectures",
		"",
		1229,
		4915889
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw5_7.mp3",
		"المرأة سكن للرجل",
		"lectures",
		"",
		409,
		1636001
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw5_8.mp3",
		"المرأة لا تحدد نوع المولود",
		"lectures",
		"",
		259,
		0xfceb1
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw5_9.mp3",
		"الملاعنة",
		"lectures",
		"",
		315,
		1259873
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw5_10.mp3",
		"حرمة وراثة النساء كرها",
		"lectures",
		"",
		556,
		2223953
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw5_11.mp3",
		"حكم التعدد وحكمته",
		"lectures",
		"",
		541,
		2163905
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw5_12.mp3",
		"سبب كراهيه النساء للتعدد",
		"lectures",
		"",
		425,
		1699937
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw5_13.mp3",
		"طبيعة العدل بين الزوجات",
		"lectures",
		"",
		228,
		911969
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw5_14.mp3",
		"علاج الشقاق بين الزوجين",
		"lectures",
		"",
		471,
		1883969
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw5_15.mp3",
		"معنى الأجل وحرمة ظلم النساء",
		"lectures",
		"",
		816,
		3263921
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw5_16.mp3",
		"معنى مثنى وثلاث ورباع",
		"lectures",
		"",
		272,
		1087937
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw5_17.mp3",
		"معنى ولن تستطيعوا أن تعدلوا",
		"lectures",
		"",
		518,
		2071889
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw5_18.mp3",
		"نكاح اليتيمة",
		"lectures",
		"",
		183,
		731969
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw5_19.mp3",
		"نتيجة عدم العدل بين الزوجات",
		"lectures",
		"",
		264,
		1055969
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw5_20.mp3",
		"وعشروهن بالمعروف",
		"lectures",
		"",
		608,
		2431889
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw5_21.mp3",
		"وللرجال عليهن درجة",
		"lectures",
		"",
		88,
		351953
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw5_22.mp3",
		"ولهن مثل الذى عليهن",
		"lectures",
		"",
		123,
		491921
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw6_1.mp3",
		"سارة",
		"lectures",
		"",
		537,
		2148754
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw6_2.mp3",
		"هاجر",
		"lectures",
		"",
		336,
		1343765
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw6_3_1.mp3",
		"أمرأة العزيز1",
		"lectures",
		"",
		2350,
		9399719
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw6_3_2.mp3",
		"أمرأة العزيز2",
		"lectures",
		"",
		2431,
		9724056
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw6_4.mp3",
		"زوجة موسى وأختها",
		"lectures",
		"",
		1424,
		5694511
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw6_5.mp3",
		"أم موسى",
		"lectures",
		"",
		1111,
		4445858
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw6_6.mp3",
		"أمرأة فرعون",
		"lectures",
		"",
		974,
		3895615
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw6_7.mp3",
		"ملكة سبأ",
		"lectures",
		"",
		1972,
		7886707
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw6_8.mp3",
		"أمرأة عمرأن",
		"lectures",
		"",
		836,
		3344118
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw6_9_1.mp3",
		"مريم 1",
		"lectures",
		"",
		2525,
		0x9a1844
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw6_9_2.mp3",
		"مريم 2",
		"lectures",
		"",
		2962,
		0xb4c263
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw6_10.mp3",
		"عائشة",
		"lectures",
		"",
		973,
		3890808
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw6_11.mp3",
		"زينب بنت جحش",
		"lectures",
		"",
		1982,
		7926622
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw6_12.mp3",
		"خولة بنت ثعلبة",
		"lectures",
		"",
		523,
		2092121
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw6_13.mp3",
		"أمرأة لوط و أمرأة نوح",
		"lectures",
		"",
		323,
		1293819
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw6_14.mp3",
		"أمرأة أبى لهب",
		"lectures",
		"",
		396,
		1582629
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw7_1.mp3",
		"الأدب مع أمهات المؤمنين",
		"lectures",
		"",
		827,
		3307985
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw7_2.mp3",
		"القرآن يحدد النهج لأمهات المؤمنين",
		"lectures",
		"",
		2033,
		8131985
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw7_3.mp3",
		"تخيير زوجات النبي",
		"lectures",
		"الهدي النبوي",
		750,
		2999969
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw7_4.mp3",
		"تعدد زوجات النبي",
		"lectures",
		"الهدي النبوي",
		345,
		1379969
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw7_5.mp3",
		"تكريم الله لأمهات المؤمنين",
		"lectures",
		"",
		665,
		2659985
	],
	[
		"women-quran",
		"Islamic_Tape-242_uP_bY_mUSLEm",
		"qw7_6.mp3",
		"هبة خالصة للنبى",
		"lectures",
		"",
		411,
		1643921
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa11_1.mp3",
		"مفهوم الوحدانية",
		"lectures",
		"",
		452,
		1807937
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa11_2.mp3",
		"قسم الله على وحدانيته",
		"lectures",
		"",
		579,
		2315969
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa11_3.mp3",
		"التوحيد قمة القضايا العقدية",
		"lectures",
		"",
		1567,
		6267905
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa11_4.mp3",
		"أدلة قاطعة تشهد بالوحدانية",
		"lectures",
		"",
		986,
		3943889
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa11_5.mp3",
		"دلالة الفطرة على الله",
		"lectures",
		"",
		659,
		2635937
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa11_6.mp3",
		"القدرة على الخلق",
		"lectures",
		"",
		1002,
		4007969
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa11_7.mp3",
		"الله وحده هو المشرع",
		"lectures",
		"",
		300,
		1199969
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa11_8.mp3",
		"شهادة الله لذاته",
		"lectures",
		"",
		235,
		939905
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa11_9.mp3",
		"شهادة الملائكة",
		"lectures",
		"",
		118,
		471905
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa11_10.mp3",
		"القيومية بالقسط",
		"lectures",
		"",
		379,
		1515905
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa11_11.mp3",
		"حقيقة دعوى الألوهية",
		"lectures",
		"",
		614,
		2455937
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa11_12.mp3",
		"المباهلة ودعوة التوحيد",
		"lectures",
		"",
		260,
		0xfde71
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa11_13.mp3",
		"دلائل الآلوهية واضحة ميسورة",
		"lectures",
		"",
		268,
		1071953
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa11_14.mp3",
		"مقتضيات الوحدانية",
		"lectures",
		"",
		684,
		2735873
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa11_15.mp3",
		"معنى لا إله إلا الله",
		"lectures",
		"",
		245,
		979937
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa11_16.mp3",
		"مطلوبات لا إله إلا الله",
		"lectures",
		"",
		94,
		376001
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa11_17.mp3",
		"فضل لا إله إلا الله",
		"lectures",
		"",
		110,
		439937
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa11_18.mp3",
		"من ثمرات لا إله إلا الله",
		"lectures",
		"",
		79,
		315953
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa12_1.mp3",
		"الرسول قبل الرسالة",
		"lectures",
		"الهدي النبوي",
		600,
		2399921
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa12_2.mp3",
		"الرسول الخاتم",
		"lectures",
		"الهدي النبوي",
		357,
		1427921
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa12_3.mp3",
		"السراج المنير",
		"lectures",
		"",
		138,
		551969
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa12_4.mp3",
		"خصال خمس للرسول",
		"lectures",
		"",
		654,
		2615921
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa12_5.mp3",
		"صور من تكريم الله له",
		"lectures",
		"",
		866,
		3463937
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa12_6.mp3",
		"تكريمه حتى فى ندائه",
		"lectures",
		"",
		286,
		1143953
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa12_7.mp3",
		"وجوب الايمان بمحمد",
		"lectures",
		"",
		104,
		415889
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa12_8.mp3",
		"تحكيم الرسول من الايمان",
		"lectures",
		"الهدي النبوي",
		1037,
		4147937
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa12_9.mp3",
		"الايمان به خلق العصبية له",
		"lectures",
		"",
		201,
		803969
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa12_10.mp3",
		"النبي والرسول",
		"lectures",
		"الهدي النبوي",
		149,
		595889
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa12_11.mp3",
		"الرسول بشر يوحى إليه",
		"lectures",
		"الهدي النبوي",
		169,
		675953
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa12_12.mp3",
		"الرسول لايعلم الغيب",
		"lectures",
		"الهدي النبوي",
		235,
		939905
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa12_13.mp3",
		"عموم الرساله الحمدية",
		"lectures",
		"",
		625,
		2500001
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa12_14.mp3",
		"معجزة الرساله الحمدية",
		"lectures",
		"",
		610,
		2439953
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa12_15.mp3",
		"شهادة الرسول على الناس",
		"lectures",
		"الهدي النبوي",
		315,
		1259873
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa21_1.mp3",
		"معنى الصلاة",
		"lectures",
		"",
		416,
		1663937
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa21_2.mp3",
		"الحض على إقامتها",
		"lectures",
		"",
		1021,
		4084001
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa21_3.mp3",
		"إقامتها",
		"lectures",
		"",
		815,
		3259889
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa21_4.mp3",
		"مواقيتها",
		"lectures",
		"",
		1017,
		4067873
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa21_5.mp3",
		"الأذان",
		"lectures",
		"",
		108,
		431873
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa21_6.mp3",
		"القبلة",
		"lectures",
		"",
		986,
		3943889
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa21_7.mp3",
		"من أدب الصلاة",
		"lectures",
		"",
		270,
		1079873
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa21_8.mp3",
		"الصلاة عماد الدين",
		"lectures",
		"",
		237,
		947969
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa21_9.mp3",
		"الصلاة و الذكر",
		"lectures",
		"",
		355,
		1420001
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa22_1.mp3",
		"الوضوء",
		"lectures",
		"",
		1421,
		5683985
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa22_2.mp3",
		"التيمم",
		"lectures",
		"",
		868,
		3472001
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa22_3.mp3",
		"الغسل",
		"lectures",
		"",
		108,
		431873
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa22_4.mp3",
		"من ثمار التطهر",
		"lectures",
		"",
		211,
		844001
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa23_1.mp3",
		"من أركان الصلاة",
		"lectures",
		"",
		339,
		1355921
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa23_2.mp3",
		"فاتحة الكتاب 1",
		"lectures",
		"",
		2194,
		8775953
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa23_3.mp3",
		"فاتحة الكتاب 2",
		"lectures",
		"",
		1068,
		4271921
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa24_1.mp3",
		"الصلاة تكفر الذنوب",
		"lectures",
		"",
		380,
		1519937
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa24_2.mp3",
		"الصلاة تنهى عن الفحشاء والمنكر",
		"lectures",
		"",
		382,
		1528001
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa24_3.mp3",
		"الصلاة عون للمؤمن",
		"lectures",
		"",
		411,
		1643921
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa24_4.mp3",
		"الصلاة مطلب الأنبياء",
		"lectures",
		"",
		64,
		255905
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa24_5.mp3",
		"الصلاة دعوة الله لنا",
		"lectures",
		"",
		276,
		1103921
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa24_6.mp3",
		"الصلاة بركة للوقت",
		"lectures",
		"",
		198,
		791873
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa24_7.mp3",
		"الصلاة وعاء الزكاة",
		"lectures",
		"",
		104,
		415889
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa24_8.mp3",
		"الصلاة تربية ربانية",
		"lectures",
		"",
		596,
		2383937
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa25_1.mp3",
		"صلاة الليل آداب وفوائد",
		"lectures",
		"",
		1702,
		6807905
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa25_2.mp3",
		"صلاة رسول الله بالليل",
		"lectures",
		"",
		372,
		1487969
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa26_1.mp3",
		"من صفات المصلين",
		"lectures",
		"",
		416,
		1663937
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa26_2.mp3",
		"الخشوع فى الصلاة",
		"lectures",
		"",
		941,
		3763889
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa26_3.mp3",
		"الشيطان والصلاة",
		"lectures",
		"",
		784,
		3135905
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa26_4.mp3",
		"الأسرة المسلمة والصلاة",
		"lectures",
		"",
		306,
		1223873
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa26_5.mp3",
		"المحافظة على الصلاة",
		"lectures",
		"",
		511,
		2043953
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa26_6.mp3",
		"حكم تارك الصلاة",
		"lectures",
		"",
		259,
		0xfceb1
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa27_1.mp3",
		"مسجد الضرار",
		"lectures",
		"",
		907,
		3627953
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa27_2.mp3",
		"صلاة المنافق",
		"lectures",
		"",
		53,
		211985
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa28_1.mp3",
		"تحويل القبلة دروس وعبر",
		"lectures",
		"",
		1865,
		7459937
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa28_2.mp3",
		"تحويل القبلة وأهل الكتاب",
		"lectures",
		"",
		504,
		2015873
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa29_1.mp3",
		"مساجد الله مكانتها وحرمتها",
		"lectures",
		"",
		2082,
		8327969
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa29_2.mp3",
		"المسجد الحرام",
		"lectures",
		"",
		1422,
		5687873
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa29_3.mp3",
		"بين المسجد الحرام والمسجد الأقصى",
		"lectures",
		"",
		294,
		1175921
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa31_1.mp3",
		"الصيام تكليف محبة",
		"lectures",
		"رمضان والصيام",
		251,
		0xf51d1
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa31_2.mp3",
		"الصيام فرض على الأمم السابقة",
		"lectures",
		"رمضان والصيام",
		170,
		679985
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa31_3.mp3",
		"التدرج فى فرض الصيام",
		"lectures",
		"رمضان والصيام",
		404,
		1615985
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa31_4.mp3",
		"حكمة فرض الصيام",
		"lectures",
		"رمضان والصيام",
		434,
		1735937
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa32_1.mp3",
		"ضرورات تطرأ على الصائم",
		"lectures",
		"",
		706,
		2824001
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa32_2.mp3",
		"الطعام والجماع فى الصيام",
		"lectures",
		"رمضان والصيام",
		968,
		3871889
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa33_1.mp3",
		"أحكام الاعتكاف",
		"lectures",
		"",
		705,
		2819969
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa33_2.mp3",
		"فضل ليلة القدر",
		"lectures",
		"ليلة القدر",
		1885,
		7540001
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa35_1.mp3",
		"الزكاة ووسطية التشريع",
		"lectures",
		"",
		770,
		3079889
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa35_2.mp3",
		"من حكمة الزكاة",
		"lectures",
		"",
		1958,
		7831889
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa35_3.mp3",
		"الزكاة طهارة ونماء",
		"lectures",
		"",
		306,
		1223873
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa35_4.mp3",
		"الزكاة ثمرة للايمان",
		"lectures",
		"",
		218,
		871937
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa35_5.mp3",
		"الزكاة حق الفقير",
		"lectures",
		"",
		338,
		1351889
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa35_6.mp3",
		"مصارف الزكاة",
		"lectures",
		"",
		1279,
		5115905
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa35_7.mp3",
		"زكاة الزروع",
		"lectures",
		"",
		290,
		1159937
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa36_1.mp3",
		"أداب الصدقة وثمارها 1",
		"lectures",
		"",
		644,
		2575889
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa36_2.mp3",
		"أداب الصدقة وثمارها 2",
		"lectures",
		"",
		1808,
		7231985
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa36_3.mp3",
		"أداب الصدقة وثمارها 3",
		"lectures",
		"",
		770,
		3079889
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa36_4.mp3",
		"مصارف الصدقات 1",
		"lectures",
		"",
		1154,
		4615937
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa36_5.mp3",
		"مصارف الصدقات 2",
		"lectures",
		"",
		1403,
		5611985
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa36_6.mp3",
		"موقف المنافقين من الصدقات",
		"lectures",
		"",
		1595,
		6379937
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa36_7.mp3",
		"موقف المنافقين من المتصدقين",
		"lectures",
		"",
		1476,
		5903873
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa36_8.mp3",
		"صدقة التوبة",
		"lectures",
		"",
		1236,
		4943969
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa37_1.mp3",
		"قاعدة الرزق",
		"lectures",
		"",
		350,
		1399985
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa37_2.mp3",
		"المال معناه ومكانته",
		"lectures",
		"",
		1611,
		6443873
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa37_3.mp3",
		"سياسة الانفاق فى الاسلام",
		"lectures",
		"",
		564,
		2255921
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa37_4.mp3",
		"الحث على الانفاق",
		"lectures",
		"",
		1373,
		5491889
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa37_5.mp3",
		"وجوه من الانفاق",
		"lectures",
		"",
		789,
		3155921
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa37_6.mp3",
		"صنوف من المنفقين",
		"lectures",
		"",
		598,
		2392001
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa37_7.mp3",
		"تجارة رابحة",
		"lectures",
		"",
		491,
		1963889
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa37_8.mp3",
		"القرض الحسن",
		"lectures",
		"",
		508,
		2032001
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa37_9.mp3",
		"جزاء المنفقين",
		"lectures",
		"",
		390,
		1559969
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa37_10.mp3",
		"من ثمرات الانفاق",
		"lectures",
		"",
		930,
		3719969
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa38_1.mp3",
		"الكنز وعقوبة منع الزكاة",
		"lectures",
		"",
		1537,
		6147953
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa38_2.mp3",
		"البخل والزكاة",
		"lectures",
		"",
		1971,
		7883873
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa38_3.mp3",
		"زكاة المنافق",
		"lectures",
		"",
		1054,
		4215905
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa38_4.mp3",
		"زكاة المرائى",
		"lectures",
		"",
		1698,
		6791921
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa38_5.mp3",
		"مانعو الزكاة",
		"lectures",
		"",
		798,
		3191921
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa38_6.mp3",
		"بين الزكاة والربا",
		"lectures",
		"",
		1820,
		7279937
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa38_7.mp3",
		"دستور الزكاة",
		"lectures",
		"",
		2157,
		8627921
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa51_1.mp3",
		"رفع القواعد وبناء البيت",
		"lectures",
		"",
		1471,
		5884001
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa51_2.mp3",
		"مافى البيت من الأيات",
		"lectures",
		"",
		637,
		2547953
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa51_3.mp3",
		"تعلق القلوب بالبيت",
		"lectures",
		"",
		716,
		2863889
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa51_4.mp3",
		"مقومات الأمن فى البيت",
		"lectures",
		"",
		862,
		3447953
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa52_1.mp3",
		"لله على الناس حج البيت",
		"lectures",
		"",
		439,
		1755953
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa52_2.mp3",
		"وأذن فى الناس بالحج",
		"lectures",
		"الحج والأضحى",
		1932,
		7727921
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa52_3.mp3",
		"الحج الكبير والحج الأكبر",
		"lectures",
		"الحج والأضحى",
		421,
		1683953
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa52_4.mp3",
		"خير الزاد",
		"lectures",
		"",
		423,
		1691873
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa52_5.mp3",
		"متى يكون الحج لله",
		"lectures",
		"الحج والأضحى",
		208,
		831905
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa53_1.mp3",
		"حرمة المسجد الحرام على المشركين",
		"lectures",
		"",
		803,
		3211937
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa53_2.mp3",
		"من حكمة الأشهر الحرم",
		"lectures",
		"",
		253,
		0xf70c1
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa53_3.mp3",
		"كفارة صيد الحرم",
		"lectures",
		"",
		1365,
		5459921
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa53_4.mp3",
		"من المحرمات فى الحج",
		"lectures",
		"الحج والأضحى",
		862,
		3447953
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa53_5.mp3",
		"العمل أثناء الحج",
		"lectures",
		"الحج والأضحى",
		242,
		967985
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa53_6.mp3",
		"حكمة الله فى شعائر الحج",
		"lectures",
		"الحج والأضحى",
		1269,
		5075873
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa53_7.mp3",
		"السعى بين الصفاة والمروة",
		"lectures",
		"",
		1259,
		5035985
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa53_8.mp3",
		"الحج عرفة",
		"lectures",
		"الحج والأضحى",
		697,
		2788001
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa53_9.mp3",
		"الحج ذكر لله وحده",
		"lectures",
		"الحج والأضحى",
		970,
		3879953
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa53_10.mp3",
		"الذكر فى أيام التشريق",
		"lectures",
		"",
		289,
		1155905
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa53_11.mp3",
		"هدي الحرم",
		"lectures",
		"",
		465,
		1859921
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa53_12.mp3",
		"تقديم الهدي فى الحج والعمرة",
		"lectures",
		"الحج والأضحى",
		895,
		3580001
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa53_13.mp3",
		"الحج دروس وعبر",
		"lectures",
		"الحج والأضحى",
		1790,
		7160008
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa210_1.mp3",
		"سجدة التلاوة",
		"lectures",
		"",
		143,
		571985
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa210_2.mp3",
		"الكون يصلى لله",
		"lectures",
		"",
		597,
		2387969
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa210_3.mp3",
		"صلاة الجمعة",
		"lectures",
		"يوم الجمعة",
		117,
		467873
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa210_4.mp3",
		"صلاة الخوف والسفر",
		"lectures",
		"",
		1497,
		5987969
	],
	[
		"pillars",
		"Islamic_Tape-236_uP_bY_mUSLEm",
		"qa210_5.mp3",
		"الصلاة على الميت",
		"lectures",
		"",
		85,
		340001
	]
];
var SHAARAWI_GROUPED_ONLY_SURAHS = [
	61,
	62,
	63,
	64,
	65,
	66,
	67,
	68,
	69,
	70,
	71,
	72,
	73,
	74,
	75,
	76,
	77,
	90,
	91,
	92,
	93,
	94,
	95,
	97,
	98,
	99,
	102
];
// src/data/shaarawiData.ts
var SHAARAWI_CATEGORIES = [
	{
		id: "all",
		label: "الكل"
	},
	{
		id: "intro",
		label: "مقدمات ومداخل"
	},
	{
		id: "tawal",
		label: "السور الطوال"
	},
	{
		id: "stories",
		label: "قصص الأنبياء والآيات"
	},
	{
		id: "guidance",
		label: "الهداية والتدبّر"
	},
	{
		id: "juz-amma",
		label: "المفصّل وجزء عمّ"
	}
];
var SHAARAWI_BIO = {
	fullName: "الإمام الشيخ محمد متولي الشعراوي",
	title: "إمام الدعاة ومفسّر القرآن الكريم",
	years: "1911م – 1998م (1329هـ – 1419هـ)",
	birthplace: "قرية دقادوس، مركز ميت غمر، محافظة الدقهلية، مصر",
	summary: "عالم أزهري وداعية إسلامي مصري، يُعدّ من أشهر مفسّري معاني القرآن الكريم في العصر الحديث بأسلوبٍ سلسٍ يجمع بين عمق اللغة العربية وبساطة الطرح التي تصل إلى قلب العامّي والمتخصّص على حدٍّ سواء. حفظ القرآن الكريم صغيراً في الحادية عشرة من عمره، وترك إرثاً خالداً من «خواطره حول القرآن الكريم» والأدعية الإيمانية واللقاءات العلمية.",
	milestones: [
		{
			year: "1911م",
			title: "المولد والنشأة",
			detail: "وُلد في قرية دقادوس بميت غمر، وأتمّ حفظ القرآن الكريم في سن الحادية عشرة."
		},
		{
			year: "1941م",
			title: "التخرّج في الأزهر الشريف",
			detail: "تخرّج في كلية اللغة العربية بجامعة الأزهر، ثم نال العالمية مع إجازة التدريس عام 1943م."
		},
		{
			year: "1950م",
			title: "التدريس في الحجاز ومصر",
			detail: "درّس في معهد طنطا والزقازيق والإسكندرية، ثم أُعير للتدريس في كلية الشريعة بجامعة أم القرى بمكة المكرمة."
		},
		{
			year: "1976م",
			title: "وزارة الأوقاف وشؤون الأزهر",
			detail: "تولّى وزارة الأوقاف وشؤون الأزهر في مصر، ثم واصل مسيرته الدعوية والعلمية الحرة."
		},
		{
			year: "1980م",
			title: "انتشار خواطر تفسير القرآن",
			detail: "ذاعت شهرته في العالم الإسلامي عبر حلقاته الصوتية والمرئية في خواطر تفسير القرآن الكريم."
		},
		{
			year: "1998م",
			title: "الوفاة وخلود الأثر",
			detail: "تُوفّي رحمه الله في 22 صفر 1419هـ (17 يونيو 1998م) عن عمر ناهز 87 عاماً، ودُفن في قريته دقادوس."
		}
	],
	works: [
		"خواطري حول القرآن الكريم (موسوعة التفسير)",
		"معجزة القرآن",
		"الإسلام والفكر المعاصر",
		"أسرار بسم الله الرحمن الرحيم",
		"القضاء والقدر",
		"الأدعية المختارة والمناجاة الإيمانية"
	],
	quotes: [
		"«إذا أخذ الله منك ما لم تتوقع ضياعه، فسوف يعطيك ما لم تتوقع تملّكه.»",
		"«لا تقلق من تدابير البشر، فأقصى ما يستطيعون فعله معك هو تنفيذ إرادة الله.»",
		"«إن الله يدبّر لك الأمر في الغيب وأنت غافل، فسلّم أمرك لصاحب الأمر.»",
		"«إذا رأيت نفسك في نعمة فقل الحمد لله، وإذا رأيت نفسك في ابتلاء فقل إنّا لله وإنّا إليه راجعون.»"
	]
};
function archiveDownload(identifier, filename) {
	return `https://archive.org/download/${identifier}/${encodeURIComponent(filename)}`;
}
var TAFSEER_ID = "Khwater.El-Sharawy.Fi.Tafsir.EL-Quran-Karim-Up-By-mUSLEm";
var DUAS_ID = "Islamic_Tape-258_uP_bY_mUSLEm";
var SHAARAWI_LESSONS = [
	{
		file: "000_Intro.mp3",
		title: "مقدمة خواطر التفسير",
		subtitle: "مدخل عام إلى منهج الشيخ في تدبّر القرآن الكريم",
		category: "intro",
		size: 28567513,
		len: 9523
	},
	{
		file: "001_Al-Fatihah.mp3",
		title: "تفسير سورة الفاتحة",
		subtitle: "أمّ الكتاب والسبع المثاني كاملة",
		category: "intro",
		size: 17340049,
		len: 5780
	},
	{
		file: "002_Al-Baqarah.mp3",
		title: "تفسير سورة البقرة",
		subtitle: "سلسلة الخواطر الكاملة لسورة البقرة",
		category: "tawal",
		size: 676795826,
		len: 225599
	},
	{
		file: "003_Al-Imran.mp3",
		title: "تفسير سورة آل عمران",
		subtitle: "الخواطر الكاملة لسورة آل عمران",
		category: "tawal",
		size: 297077800,
		len: 99026
	},
	{
		file: "004_An-Nisa.mp3",
		title: "تفسير سورة النساء",
		subtitle: "الأحكام والتشريعات والأسرة المسلمة",
		category: "tawal",
		size: 431997232,
		len: 143999
	},
	{
		file: "005_Al-Maidah.mp3",
		title: "تفسير سورة المائدة",
		subtitle: "الوفاء بالعقود وآيات الحلال والحرام",
		category: "tawal",
		size: 322100713,
		len: 107367
	},
	{
		file: "006_Al-Anam.mp3",
		title: "تفسير سورة الأنعام",
		subtitle: "التوحيد ودلائل القدرة في الكون",
		category: "tawal",
		size: 348309937,
		len: 116103
	},
	{
		file: "007_Al-Araf.mp3",
		title: "تفسير سورة الأعراف",
		subtitle: "سنن الأمم السابقة ومصارع الظالمين",
		category: "tawal",
		size: 291899377,
		len: 97300
	},
	{
		file: "008_Al-Anfal.mp3",
		title: "تفسير سورة الأنفال",
		subtitle: "دروس غزوة بدر الكبرى وأسباب النصر",
		category: "guidance",
		size: 0x6761da9,
		len: 36135
	},
	{
		file: "009_At-Taubah.mp3",
		title: "تفسير سورة التوبة",
		subtitle: "الصبر والتوبة والصدق مع الله",
		category: "guidance",
		size: 0x9838141,
		len: 53204
	},
	{
		file: "010_Yunus.mp3",
		title: "تفسير سورة يونس",
		subtitle: "رحلة اليقين والدعوة والصبر",
		category: "stories",
		size: 0xf4dfef9,
		len: 85590
	},
	{
		file: "011_Hud.mp3",
		title: "تفسير سورة هود",
		subtitle: "قصص الأنبياء والاستقامة",
		category: "stories",
		size: 0xaf0ae09,
		len: 61182
	},
	{
		file: "012_Yusuf.mp3",
		title: "تفسير سورة يوسف",
		subtitle: "أحسن القصص وتدبير الله لعباده",
		category: "stories",
		size: 0x643ddd9,
		len: 35037
	},
	{
		file: "013_Ar-Rad.mp3",
		title: "تفسير سورة الرعد",
		subtitle: "طمأنينة القلوب بذكر الله",
		category: "guidance",
		size: 93014785,
		len: 31005
	},
	{
		file: "014_Ibrahim.mp3",
		title: "تفسير سورة إبراهيم",
		subtitle: "الشكر والنعمة ودعوات الخليل",
		category: "stories",
		size: 89561809,
		len: 29854
	},
	{
		file: "015_Al-Hijr.mp3",
		title: "تفسير سورة الحجر",
		subtitle: "حفظ القرآن وبشائر المؤمنين",
		category: "guidance",
		size: 72508609,
		len: 24170
	},
	{
		file: "016_An-Nahl.mp3",
		title: "تفسير سورة النحل",
		subtitle: "سورة النعم والدعوة بالحكمة",
		category: "guidance",
		size: 0xbce6a29,
		len: 66026
	},
	{
		file: "017_Al-Isra.mp3",
		title: "تفسير سورة الإسراء",
		subtitle: "الإسراء والبر ومقام المحمود",
		category: "guidance",
		size: 0xc291c79,
		len: 68007
	},
	{
		file: "018_Al-Kahf.mp3",
		title: "تفسير سورة الكهف",
		subtitle: "أصحاب الكهف والخضر وذو القرنين",
		category: "stories",
		size: 79889977,
		len: 26630
	},
	{
		file: "019_Maryam.mp3",
		title: "تفسير سورة مريم",
		subtitle: "الرحمة الإلهية وقصص زكريا ومريم",
		category: "stories",
		size: 77717449,
		len: 25906
	},
	{
		file: "020_Ta-Ha.mp3",
		title: "تفسير سورة طه",
		subtitle: "مناجاة موسى عليه السلام والسكينة",
		category: "stories",
		size: 0x6dffc09,
		len: 38447
	},
	{
		file: "021_Al-Anbiya.mp3",
		title: "تفسير سورة الأنبياء",
		subtitle: "استجابة دعاء الأنبياء في الكربات",
		category: "stories",
		size: 96064273,
		len: 32021
	},
	{
		file: "022_Al-Haj.mp3",
		title: "تفسير سورة الحج",
		subtitle: "تعظيم شعائر الله ومناسك الحج",
		category: "guidance",
		size: 0x69bc659,
		len: 36957
	},
	{
		file: "023_Al-Muminen.mp3",
		title: "تفسير سورة المؤمنون",
		subtitle: "صفات المؤمنين المفلحين",
		category: "guidance",
		size: 0x62dfb59,
		len: 34559
	},
	{
		file: "024_An-Nur.mp3",
		title: "تفسير سورة النور",
		subtitle: "الآداب الاجتماعية وآية النور",
		category: "guidance",
		size: 80558281,
		len: 26853
	},
	{
		file: "025_Al-Furqan.mp3",
		title: "تفسير سورة الفرقان",
		subtitle: "صفات عباد الرحمن",
		category: "guidance",
		size: 85940785,
		len: 28647
	},
	{
		file: "026_Ash-Shuara.mp3",
		title: "تفسير سورة الشعراء",
		subtitle: "ثبات الأنبياء في مواجهة التكذيب",
		category: "stories",
		size: 84264193,
		len: 28088
	},
	{
		file: "027_An-Naml.mp3",
		title: "تفسير سورة النمل",
		subtitle: "قصة سليمان عليه السلام والهدهد",
		category: "stories",
		size: 56302993,
		len: 18768
	},
	{
		file: "028_Al-Qasas.mp3",
		title: "تفسير سورة القصص",
		subtitle: "لطف الله بموسى وعبرة قارون",
		category: "stories",
		size: 91922041,
		len: 30641
	},
	{
		file: "029_Al-Ankabot.mp3",
		title: "تفسير سورة العنكبوت",
		subtitle: "سنة الابتلاء واليقين والمجاهدة",
		category: "guidance",
		size: 0x7b60c79,
		len: 43124
	},
	{
		file: "030_Ar-Rum.mp3",
		title: "تفسير سورة الروم",
		subtitle: "آيات الله في الأنفس والآفاق",
		category: "guidance",
		size: 0x929e459,
		len: 51247
	},
	{
		file: "031_Luqman.mp3",
		title: "تفسير سورة لقمان",
		subtitle: "وصايا لقمان الحكيم لابنه",
		category: "stories",
		size: 0x6704b99,
		len: 36008
	},
	{
		file: "032_As-Sajdah.mp3",
		title: "تفسير سورة السجدة",
		subtitle: "خلق الإنسان والخشوع لآيات الله",
		category: "guidance",
		size: 51483601,
		len: 17161
	},
	{
		file: "033_Al-Ahzab.mp3",
		title: "تفسير سورة الأحزاب",
		subtitle: "آداب بيت النبوة ومقام الصلاة على النبي ﷺ",
		category: "guidance",
		size: 0x8b700e9,
		len: 48737
	},
	{
		file: "034_Saba.mp3",
		title: "تفسير سورة سبأ",
		subtitle: "فضل الشكر وعبرة سبأ",
		category: "stories",
		size: 89853553,
		len: 29951
	},
	{
		file: "035_Fatir.mp3",
		title: "تفسير سورة فاطر",
		subtitle: "بديع خلق الله وسعة رحمته",
		category: "guidance",
		size: 68662081,
		len: 22887
	},
	{
		file: "036_Ya-Sen.mp3",
		title: "تفسير سورة يس",
		subtitle: "دلائل البعث وقصة أصحاب القرية",
		category: "guidance",
		size: 85947913,
		len: 28649
	},
	{
		file: "037_As-Saffat.mp3",
		title: "تفسير سورة الصافات",
		subtitle: "الأنبياء وتضحية إبراهيم وإسماعيل",
		category: "stories",
		size: 64782505,
		len: 21594
	},
	{
		file: "038_Sad.mp3",
		title: "تفسير سورة ص",
		subtitle: "قصص داود وسليمان وأيوب عليهم السلام",
		category: "stories",
		size: 60568129,
		len: 20189
	},
	{
		file: "039_Az-Zumar.mp3",
		title: "تفسير سورة الزمر",
		subtitle: "الإخلاص وباب التوبة المفتوح",
		category: "guidance",
		size: 0x65d3eb9,
		len: 35591
	},
	{
		file: "040_Ghafir.mp3",
		title: "تفسير سورة غافر",
		subtitle: "مؤمن آل فرعون وأدعية الرحمة",
		category: "stories",
		size: 77409217,
		len: 25803
	},
	{
		file: "041_Fussilat.mp3",
		title: "تفسير سورة فصلت",
		subtitle: "إعجاز القرآن وثبات المستقيمين",
		category: "guidance",
		size: 83010313,
		len: 27670
	},
	{
		file: "042_Ash-Shura.mp3",
		title: "تفسير سورة الشورى",
		subtitle: "وحدة الوحي والشورى والعفو",
		category: "guidance",
		size: 77283289,
		len: 25761
	},
	{
		file: "043_Az-Zukhruf.mp3",
		title: "تفسير سورة الزخرف",
		subtitle: "حقيقة الدنيا ومكانة الوحي",
		category: "guidance",
		size: 60829273,
		len: 20276
	},
	{
		file: "044_Ad-Dukhan.mp3",
		title: "تفسير سورة الدخان",
		subtitle: "الليلة المباركة وعاقبة الكبر",
		category: "guidance",
		size: 56418553,
		len: 18806
	},
	{
		file: "045_Al-Jathiya.mp3",
		title: "تفسير سورة الجاثية",
		subtitle: "التفكّر في الكون ويوم الحساب",
		category: "guidance",
		size: 29025217,
		len: 9675
	},
	{
		file: "046_Al-Ahqaf.mp3",
		title: "تفسير سورة الأحقاف",
		subtitle: "بر الوالدين وإيمان الجن",
		category: "stories",
		size: 61566265,
		len: 20522
	},
	{
		file: "047_Muhammad.mp3",
		title: "تفسير سورة محمد",
		subtitle: "نصرة الحق وتدبّر القرآن",
		category: "guidance",
		size: 44308945,
		len: 14770
	},
	{
		file: "048_Al-Fath.mp3",
		title: "تفسير سورة الفتح",
		subtitle: "صلح الحديبية والسكينة في قلوب المؤمنين",
		category: "guidance",
		size: 31044817,
		len: 10348
	},
	{
		file: "049_Al-Hujurat.mp3",
		title: "تفسير سورة الحجرات",
		subtitle: "أخلاق المجتمع المسلم والتثبّت من الأخبار",
		category: "guidance",
		size: 28650889,
		len: 9550
	},
	{
		file: "050_Qaf.mp3",
		title: "تفسير سورة ق",
		subtitle: "عالم الغيب والبعث والرقابة الإلهية",
		category: "juz-amma",
		size: 40801969,
		len: 13601
	},
	{
		file: "051_a_060.mp3",
		title: "تفسير السور من الذاريات إلى الممتحنة",
		subtitle: "مجموعة سور المفصّل (51–60)",
		category: "juz-amma",
		size: 0xed5e669,
		len: 82966
	},
	{
		file: "061_a_114.mp3",
		title: "تفسير السور من الصف إلى الناس",
		subtitle: "مجموعة قصار السور وجزء عمّ (61–114)",
		category: "juz-amma",
		size: 282124729,
		len: 94042
	}
].map((item, idx) => {
	const numMatch = item.file.match(/^(\d{3})_/);
	const surahNum = numMatch && item.file !== "000_Intro.mp3" && item.file !== "051_a_060.mp3" && item.file !== "061_a_114.mp3" ? Number(numMatch[1]) : void 0;
	return {
		id: `shaarawi-lesson-${String(idx).padStart(2, "0")}`,
		kind: "lesson",
		section: "tafseer",
		category: item.category,
		title: item.title,
		subtitle: item.subtitle,
		surahNumber: surahNum,
		seriesKey: "khawatir-tafseer",
		seriesTitle: "خواطر تفسير القرآن الكريم",
		durationSec: item.len,
		sizeBytes: item.size,
		url: archiveDownload(TAFSEER_ID, item.file),
		archiveUrl: `https://archive.org/details/${TAFSEER_ID}`,
		sourceLabel: "أرشيف الإنترنت (صوت أصلي)"
	};
});
var SHAARAWI_SPLIT_LESSONS = SHAARAWI_TAFSEER_SPLIT_RAW.map(([archiveId, fileName, surahNumber, title, subtitle, durationSec, sizeBytes], idx) => ({
	id: `shaarawi-split-${String(idx).padStart(3, "0")}`,
	kind: "lesson",
	section: "tafseer",
	category: "juz-amma",
	title,
	subtitle,
	surahNumber,
	seriesKey: surahNumber <= 60 ? "tafseer-51-60" : "tafseer-juz-amma",
	seriesTitle: surahNumber <= 60 ? "تفسير السور 51–60 (مقسّمة آيات)" : "تفسير جزء عمّ وقصار السور (مقسّمة آيات)",
	durationSec,
	sizeBytes,
	url: archiveDownload(archiveId, fileName),
	archiveUrl: `https://archive.org/details/${archiveId}`,
	sourceLabel: "أرشيف الإنترنت (صوت أصلي)"
}));
var SHAARAWI_ALL_TAFSEER = [...SHAARAWI_LESSONS, ...SHAARAWI_SPLIT_LESSONS];
var SERIES_TITLE_BY_KEY = Object.fromEntries(SHAARAWI_SERIES_META.map((s) => [s.key, s.title]));
var SHAARAWI_SERIES_TRACKS = SHAARAWI_SERIES_RAW.map(([seriesKey, archiveId, fileName, title, section, occasion, durationSec, sizeBytes], idx) => ({
	id: `shaarawi-ser-${seriesKey}-${String(idx).padStart(3, "0")}`,
	kind: "lesson",
	section,
	category: section === "khawatir" ? "khawatir" : "lectures",
	title,
	subtitle: occasion ? `${SERIES_TITLE_BY_KEY[seriesKey] || seriesKey} · ${occasion}` : SERIES_TITLE_BY_KEY[seriesKey] || seriesKey,
	seriesKey,
	seriesTitle: SERIES_TITLE_BY_KEY[seriesKey] || seriesKey,
	occasion: occasion || void 0,
	durationSec,
	sizeBytes,
	url: archiveDownload(archiveId, fileName),
	archiveUrl: `https://archive.org/details/${archiveId}`,
	sourceLabel: "أرشيف الإنترنت (صوت أصلي)"
}));
var SHAARAWI_LECTURES = SHAARAWI_SERIES_TRACKS.filter((t) => t.section === "lectures");
var SHAARAWI_KHAWATIR = SHAARAWI_SERIES_TRACKS.filter((t) => t.section === "khawatir");
var SHAARAWI_DUAS = [...[
	{
		num: "01",
		title: "الدعاء الأول — من أدعية الشيخ الشعراوي",
		subtitle: "مناجاة خاشعة بصوت الإمام رحمه الله",
		size: 417361,
		len: 104
	},
	{
		num: "02",
		title: "الدعاء الثاني — الثناء واللجوء إلى الله",
		subtitle: "دعاء قصير مؤثر",
		size: 260588,
		len: 65
	},
	{
		num: "03",
		title: "الدعاء الثالث — سؤال الرضا والستر",
		subtitle: "من الأدعية المأثورة للشيخ",
		size: 323320,
		len: 81
	},
	{
		num: "04",
		title: "الدعاء الرابع — التضرّع والتسليم",
		subtitle: "دعاء كامل بصوت الإمام",
		size: 431131,
		len: 108
	},
	{
		num: "05",
		title: "الدعاء الخامس — دعاء الفرج وتيسير الأمر",
		subtitle: "مناجاة للقلوب المتعبة",
		size: 390167,
		len: 98
	},
	{
		num: "06",
		title: "الدعاء السادس — حمد النعم وطلب البركة",
		subtitle: "تسجيل أصلي قصير",
		size: 369287,
		len: 92
	},
	{
		num: "07",
		title: "الدعاء السابع — دعاء المغفرة والرحمة",
		subtitle: "ابتهال ومناجاة خاشعة",
		size: 470863,
		len: 118
	},
	{
		num: "08",
		title: "الدعاء الثامن — دعاء الهداية والثبات",
		subtitle: "تسجيل صوتي أصلي",
		size: 256400,
		len: 64
	},
	{
		num: "09",
		title: "الدعاء التاسع — دعاء السكينة والطمأنينة",
		subtitle: "دعاء قصير للخشوع",
		size: 232161,
		len: 58
	},
	{
		num: "10",
		title: "الدعاء العاشر — سؤال العفو والعافية",
		subtitle: "تسجيل أصلي للشيخ الشعراوي",
		size: 322476,
		len: 81
	},
	{
		num: "11",
		title: "الدعاء الحادي عشر — دعاء الصلاح والقبول",
		subtitle: "مناجاة خاشعة",
		size: 326195,
		len: 82
	},
	{
		num: "12",
		title: "الدعاء الثاني عشر — دعاء الستر في الدنيا والآخرة",
		subtitle: "تسجيل صوتي أصلي",
		size: 265611,
		len: 66
	},
	{
		num: "13",
		title: "الدعاء الثالث عشر — دعاء اللطف في القضاء",
		subtitle: "دعاء قصير مؤثر",
		size: 261830,
		len: 65
	},
	{
		num: "14",
		title: "الدعاء الرابع عشر — دعاء حسن الخاتمة",
		subtitle: "من أدعية الشيخ الشعراوي",
		size: 285667,
		len: 71
	},
	{
		num: "15",
		title: "الدعاء الخامس عشر — دعاء الرزق الحلال والبركة",
		subtitle: "تسجيل صوتي أصلي",
		size: 281508,
		len: 70
	},
	{
		num: "16",
		title: "الدعاء السادس عشر — دعاء التوفيق والسداد",
		subtitle: "دعاء قصير كامل",
		size: 256840,
		len: 64
	},
	{
		num: "17",
		title: "الدعاء السابع عشر — دعاء جبر الخواطر",
		subtitle: "مناجاة بصوت الإمام رحمه الله",
		size: 300702,
		len: 75
	},
	{
		num: "18",
		title: "الدعاء الثامن عشر — دعاء الحفظ والأمان",
		subtitle: "تسجيل صوتي أصلي",
		size: 250157,
		len: 63
	},
	{
		num: "19",
		title: "الدعاء التاسع عشر — دعاء التوبة والإنابة",
		subtitle: "مناجاة خاشعة مؤثرة",
		size: 400192,
		len: 100
	},
	{
		num: "20",
		title: "الدعاء العشرون — دعاء العلم النافع والعمل الصالح",
		subtitle: "تسجيل صوتي أصلي",
		size: 330811,
		len: 83
	},
	{
		num: "21",
		title: "الدعاء الحادي والعشرون — دعاء كشف الغم والكرب",
		subtitle: "دعاء مؤثر بصوت الإمام",
		size: 313245,
		len: 78
	},
	{
		num: "22",
		title: "الدعاء الثاني والعشرون — دعاء الإخلاص والقبول",
		subtitle: "ابتهال ومناجاة كاملة",
		size: 487114,
		len: 122
	},
	{
		num: "23",
		title: "الدعاء الثالث والعشرون — سلسلة أدعية ومناجاة مطوّلة",
		subtitle: "تسجيل مطوّل (25 دقيقة) من أدعية الإمام",
		size: 6152530,
		len: 1538
	},
	{
		num: "24",
		title: "الدعاء الرابع والعشرون — دعاء ما بعد الأذان",
		subtitle: "دعاء ما بعد الأذان بصوت الشيخ الشعراوي (موثّق في أرشيف الإنترنت)",
		size: 352947,
		len: 68
	}
].map((d) => ({
	id: `shaarawi-dua-${d.num}`,
	kind: "dua",
	section: "duas",
	category: "duas",
	title: d.title,
	subtitle: d.subtitle,
	durationSec: d.len,
	sizeBytes: d.size,
	url: archiveDownload(DUAS_ID, `sharawy_doaa_${d.num}.mp3`),
	archiveUrl: `https://archive.org/details/${DUAS_ID}`,
	sourceLabel: "أرشيف الإنترنت (صوت أصلي)"
})), {
	id: "shaarawi-dua-25",
	kind: "dua",
	section: "duas",
	category: "duas",
	title: "دعاء ختم الأذان للشعراوي",
	subtitle: "تسجيل قصير لدعاء ختم الأذان بصوت الإمام رحمه الله",
	occasion: "الأذان والصلاة",
	durationSec: 16,
	sizeBytes: 65620,
	url: archiveDownload("hanyelbaik1971_hotmail_201602", "دعاء ختم الأذان للشعراوي.mp3"),
	archiveUrl: "https://archive.org/details/hanyelbaik1971_hotmail_201602",
	sourceLabel: "أرشيف الإنترنت (صوت أصلي)"
}];
var SHAARAWI_ALL_TRACKS = [
	...SHAARAWI_ALL_TAFSEER,
	...SHAARAWI_SERIES_TRACKS,
	...SHAARAWI_DUAS
];
function formatShaarawiDuration(seconds) {
	const s = Math.max(0, Math.floor(seconds || 0));
	const h = Math.floor(s / 3600);
	const m = Math.floor(s % 3600 / 60);
	const rem = s % 60;
	if (h > 0) return `${h} س ${m} د`;
	return `${m}:${String(rem).padStart(2, "0")}`;
}
function formatShaarawiSize(bytes) {
	if (!bytes || bytes <= 0) return "";
	const mb = bytes / 1048576;
	if (mb >= 100) return `${Math.round(mb)} م.ب`;
	if (mb >= 1) return `${mb.toFixed(1)} م.ب`;
	return `${Math.round(bytes / 1024)} ك.ب`;
}
// src/components/ShaarawiView.tsx
var import_jsx_runtime = require_jsx_runtime();
var SOURCE_ID = "shaarawi";
var LOAD_TIMEOUT_MS = 6500;
var POSITIONS_KEY = "yaqeen_shaarawi_positions_v1";
var BATCH_SIZE = 40;
function loadPositions() {
	try {
		const raw = localStorage.getItem(POSITIONS_KEY);
		return raw ? JSON.parse(raw) : {};
	} catch {
		return {};
	}
}
function savePosition(trackId, sec) {
	try {
		const map = loadPositions();
		if (sec > 3) map[trackId] = Math.floor(sec);
		else delete map[trackId];
		localStorage.setItem(POSITIONS_KEY, JSON.stringify(map));
	} catch {}
}
function ShaarawiView() {
	const [activeTab, setActiveTab] = import_react.useState("lessons");
	const [category, setCategory] = import_react.useState("all");
	const [selectedSurah, setSelectedSurah] = import_react.useState("all");
	const [selectedSeries, setSelectedSeries] = import_react.useState("all");
	const [selectedOccasion, setSelectedOccasion] = import_react.useState("all");
	const [showSurahGrid, setShowSurahGrid] = import_react.useState(false);
	const [query, setQuery] = import_react.useState("");
	const [visibleCount, setVisibleCount] = import_react.useState(BATCH_SIZE);
	const [copiedId, setCopiedId] = import_react.useState(null);
	const audioRef = import_react.useRef(null);
	const blobUrlRef = import_react.useRef(null);
	const abortRefs = import_react.useRef({});
	const lastSavedPosRef = import_react.useRef(0);
	const attemptRef = import_react.useRef(null);
	const [currentTrack, setCurrentTrack] = import_react.useState(null);
	const [isPlaying, setIsPlaying] = import_react.useState(false);
	const [isLoading, setIsLoading] = import_react.useState(false);
	const [errorMsg, setErrorMsg] = import_react.useState(null);
	const [currentTime, setCurrentTime] = import_react.useState(0);
	const [duration, setDuration] = import_react.useState(0);
	const [muted, setMuted] = import_react.useState(false);
	const [favorites, setFavorites] = import_react.useState(() => loadFavorites("shaarawi"));
	const [positions, setPositions] = import_react.useState(() => loadPositions());
	const [offlineMap, setOfflineMap] = import_react.useState({});
	const [dlProgress, setDlProgress] = import_react.useState({});
	const [dlErrors, setDlErrors] = import_react.useState({});
	import_react.useEffect(() => {
		setVisibleCount(BATCH_SIZE);
	}, [
		activeTab,
		category,
		selectedSurah,
		selectedSeries,
		selectedOccasion,
		query
	]);
	const stopSelf = () => {
		attemptRef.current = null;
		audioController.abortElement(audioRef.current, SOURCE_ID);
		setIsPlaying(false);
		setIsLoading(false);
	};
	import_react.useEffect(() => {
		listOfflineMediaMap("shaarawi").then(setOfflineMap);
		audioController.register(SOURCE_ID, {
			element: audioRef.current,
			onStop: () => {
				attemptRef.current = null;
				audioController.clearTimeout(SOURCE_ID);
				setIsPlaying(false);
				setIsLoading(false);
			}
		});
		return () => {
			Object.values(abortRefs.current).forEach((c) => c.abort());
			if (blobUrlRef.current) {
				URL.revokeObjectURL(blobUrlRef.current);
				blobUrlRef.current = null;
			}
			stopSelf();
			audioController.unregister(SOURCE_ID);
		};
	}, []);
	import_react.useEffect(() => {
		if (audioRef.current) audioRef.current.muted = muted;
	}, [muted]);
	const tryCandidate = (attempt, idx) => {
		const audio = audioRef.current;
		if (!audio || attemptRef.current !== attempt || !audioController.isCurrentAttempt(SOURCE_ID, attempt.id)) return;
		audioController.clearTimeout(SOURCE_ID);
		if (idx >= attempt.candidates.length) {
			setIsPlaying(false);
			setIsLoading(false);
			setErrorMsg("تعذّر تشغيل هذا المقطع حالياً — تأكد من الاتصال بالإنترنت أو احفظه للاستماع دون إنترنت.");
			return;
		}
		attempt.idx = idx;
		audioController.abortElement(audio, SOURCE_ID);
		audio.preload = "auto";
		audio.src = attempt.candidates[idx];
		audioController.setTimeout(SOURCE_ID, () => {
			if (attemptRef.current !== attempt || attempt.idx !== idx) return;
			tryCandidate(attempt, idx + 1);
		}, LOAD_TIMEOUT_MS);
		audio.play().then(() => {
			if (attemptRef.current !== attempt || !audioController.isCurrentAttempt(SOURCE_ID, attempt.id)) return;
			audioController.clearTimeout(SOURCE_ID);
			if (attempt.seekTo && attempt.seekTo > 3) try {
				audio.currentTime = attempt.seekTo;
			} catch {}
			setIsPlaying(true);
			setIsLoading(false);
			setErrorMsg(null);
		}).catch((err) => {
			if (err?.name === "AbortError" || attemptRef.current !== attempt) return;
			audioController.clearTimeout(SOURCE_ID);
			tryCandidate(attempt, idx + 1);
		});
	};
	const handlePlayTrack = (track) => {
		const audio = audioRef.current;
		if (!audio) return;
		if (currentTrack?.id === track.id) {
			if (isPlaying || isLoading) {
				audioController.clearTimeout(SOURCE_ID);
				audio.pause();
				setIsPlaying(false);
				setIsLoading(false);
				return;
			}
			if (audio.getAttribute("src") && !errorMsg) {
				audioController.stopAll(SOURCE_ID);
				setIsLoading(true);
				audio.play().then(() => {
					setIsPlaying(true);
					setIsLoading(false);
				}).catch(() => {
					const attemptId = audioController.prepare(SOURCE_ID, audio);
					const attempt = {
						trackId: track.id,
						candidates: [track.url, toAudioProxyUrl(track.url)],
						idx: 0,
						id: attemptId,
						seekTo: positions[track.id] || 0
					};
					attemptRef.current = attempt;
					tryCandidate(attempt, 0);
				});
				return;
			}
		}
		const savedPos = positions[track.id] || 0;
		const attemptId = audioController.prepare(SOURCE_ID, audio);
		setCurrentTrack(track);
		setErrorMsg(null);
		setCurrentTime(savedPos);
		setDuration(track.durationSec || 0);
		setIsLoading(true);
		setIsPlaying(false);
		getOfflineMediaBlobUrl(track.url).then((blobUrl) => {
			if (!audioController.isCurrentAttempt(SOURCE_ID, attemptId)) {
				if (blobUrl) URL.revokeObjectURL(blobUrl);
				return;
			}
			if (blobUrlRef.current) {
				URL.revokeObjectURL(blobUrlRef.current);
				blobUrlRef.current = null;
			}
			const candidates = blobUrl ? [
				blobUrl,
				track.url,
				toAudioProxyUrl(track.url)
			] : [track.url, toAudioProxyUrl(track.url)];
			if (blobUrl) blobUrlRef.current = blobUrl;
			const attempt = {
				trackId: track.id,
				candidates,
				idx: 0,
				id: attemptId,
				seekTo: savedPos
			};
			attemptRef.current = attempt;
			tryCandidate(attempt, 0);
		});
	};
	const handleToggleFavorite = (id) => {
		setFavorites(toggleFavoriteId("shaarawi", id));
	};
	const handleCopyTrack = async (track) => {
		const text = `${track.title}\n${track.subtitle}\nالشيخ محمد متولي الشعراوي — ${track.archiveUrl || track.url}`;
		try {
			await navigator.clipboard.writeText(text);
			setCopiedId(track.id);
			window.setTimeout(() => setCopiedId((prev) => prev === track.id ? null : prev), 1800);
		} catch {}
	};
	const handleShareTrack = async (track) => {
		const shareText = `${track.title}\n${track.subtitle}\nالشيخ محمد متولي الشعراوي`;
		const shareUrl = track.archiveUrl || track.url;
		if (navigator.share) try {
			await navigator.share({
				title: track.title,
				text: shareText,
				url: shareUrl
			});
			return;
		} catch {}
		await handleCopyTrack(track);
	};
	const handleDownloadTrack = async (track) => {
		if (dlProgress[track.id]) {
			abortRefs.current[track.id]?.abort();
			delete abortRefs.current[track.id];
			setDlProgress((prev) => {
				const next = { ...prev };
				delete next[track.id];
				return next;
			});
			return;
		}
		const ctrl = new AbortController();
		abortRefs.current[track.id] = ctrl;
		setDlErrors((prev) => {
			const next = { ...prev };
			delete next[track.id];
			return next;
		});
		setDlProgress((prev) => ({
			...prev,
			[track.id]: {
				loadedBytes: 0,
				totalBytes: track.sizeBytes || 0,
				percent: 2
			}
		}));
		try {
			const rec = await downloadMediaOffline({
				id: track.id,
				kind: "shaarawi",
				title: track.title,
				subtitle: track.subtitle,
				category: track.seriesKey || track.category,
				url: track.url,
				expectedSizeBytes: track.sizeBytes,
				defaultMimeType: "audio/mpeg",
				license: track.sourceLabel,
				artist: "الشيخ محمد متولي الشعراوي"
			}, (p) => setDlProgress((prev) => ({
				...prev,
				[track.id]: p
			})), ctrl.signal);
			setOfflineMap((prev) => ({
				...prev,
				[track.id]: rec
			}));
		} catch (err) {
			if (!ctrl.signal.aborted) setDlErrors((prev) => ({
				...prev,
				[track.id]: err instanceof Error ? err.message : "تعذّر التنزيل."
			}));
		} finally {
			delete abortRefs.current[track.id];
			setDlProgress((prev) => {
				const next = { ...prev };
				delete next[track.id];
				return next;
			});
		}
	};
	const handleRemoveOffline = async (track) => {
		const rec = offlineMap[track.id];
		if (!rec) return;
		await removeOfflineMedia(rec);
		setOfflineMap((prev) => {
			const next = { ...prev };
			delete next[track.id];
			return next;
		});
	};
	const handleClosePlayer = () => {
		stopSelf();
		setCurrentTrack(null);
		setErrorMsg(null);
		setCurrentTime(0);
		setDuration(0);
	};
	const groupedSurahSet = import_react.useMemo(() => new Set(SHAARAWI_GROUPED_ONLY_SURAHS), []);
	const lectureSeriesMeta = import_react.useMemo(() => SHAARAWI_SERIES_META.filter((s) => s.section === "lectures"), []);
	const khawatirSeriesMeta = import_react.useMemo(() => SHAARAWI_SERIES_META.filter((s) => s.section === "khawatir"), []);
	const lectureOccasions = import_react.useMemo(() => {
		const s = /* @__PURE__ */ new Set();
		for (const t of SHAARAWI_LECTURES) if (t.occasion) s.add(t.occasion);
		return [...s];
	}, []);
	const khawatirOccasions = import_react.useMemo(() => {
		const s = /* @__PURE__ */ new Set();
		for (const t of SHAARAWI_KHAWATIR) if (t.occasion) s.add(t.occasion);
		return [...s];
	}, []);
	const matchesQuery = (item, q) => {
		if (!q) return true;
		const surahName = item.surahNumber ? SURAH_AUDIO_LIST.find((s) => s.number === item.surahNumber)?.name || "" : "";
		return item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q) || (item.seriesTitle || "").toLowerCase().includes(q) || (item.occasion || "").toLowerCase().includes(q) || surahName.toLowerCase().includes(q);
	};
	const filteredTafseer = import_react.useMemo(() => {
		const q = query.trim().toLowerCase();
		return SHAARAWI_ALL_TAFSEER.filter((item) => {
			if (selectedSurah !== "all") {
				if (groupedSurahSet.has(selectedSurah)) return item.id === "shaarawi-lesson-52";
				return item.surahNumber === selectedSurah;
			}
			if (category !== "all" && item.category !== category) return false;
			return matchesQuery(item, q);
		});
	}, [
		category,
		selectedSurah,
		query,
		groupedSurahSet
	]);
	const filteredLectures = import_react.useMemo(() => {
		const q = query.trim().toLowerCase();
		return SHAARAWI_LECTURES.filter((item) => {
			if (selectedSeries !== "all" && item.seriesKey !== selectedSeries) return false;
			if (selectedOccasion !== "all" && item.occasion !== selectedOccasion) return false;
			return matchesQuery(item, q);
		});
	}, [
		selectedSeries,
		selectedOccasion,
		query
	]);
	const filteredKhawatir = import_react.useMemo(() => {
		const q = query.trim().toLowerCase();
		return SHAARAWI_KHAWATIR.filter((item) => {
			if (selectedSeries !== "all" && item.seriesKey !== selectedSeries) return false;
			if (selectedOccasion !== "all" && item.occasion !== selectedOccasion) return false;
			return matchesQuery(item, q);
		});
	}, [
		selectedSeries,
		selectedOccasion,
		query
	]);
	const filteredDuas = import_react.useMemo(() => {
		const q = query.trim().toLowerCase();
		return SHAARAWI_DUAS.filter((item) => matchesQuery(item, q));
	}, [query]);
	const favoriteTracks = import_react.useMemo(() => {
		const favSet = new Set(favorites);
		return SHAARAWI_ALL_TRACKS.filter((t) => favSet.has(t.id));
	}, [favorites]);
	const offlineTracks = import_react.useMemo(() => {
		return SHAARAWI_ALL_TRACKS.filter((t) => Boolean(offlineMap[t.id]));
	}, [offlineMap]);
	const switchTab = (tab) => {
		setActiveTab(tab);
		setQuery("");
		setSelectedSeries("all");
		setSelectedOccasion("all");
		if (tab !== "lessons") {
			setSelectedSurah("all");
			setCategory("all");
		}
	};
	const renderTrackCard = (track, showCopyShare = false) => {
		const active = currentTrack?.id === track.id;
		const playingNow = active && isPlaying;
		const loadingNow = active && isLoading;
		const failedNow = active && Boolean(errorMsg);
		const isFav = favorites.includes(track.id);
		const isOffline = Boolean(offlineMap[track.id]);
		const savedSec = positions[track.id] || 0;
		const prog = dlProgress[track.id];
		const dlErr = dlErrors[track.id];
		return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: `rounded-2xl border p-3.5 transition-colors flex flex-col gap-2 ${active ? "bg-[#14533C]/10 dark:bg-[#1E3B30]/70 border-[#14533C]/40 dark:border-[#D4B46E]/55" : "bg-white dark:bg-[#0F1B20] border-[#181A18]/10 dark:border-[#D4B46E]/15 hover:border-[#14533C]/35 dark:hover:border-[#D4B46E]/40"}`,
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
								className: "text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9] leading-snug",
								children: track.title
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#5B5F59] dark:text-[#A5B0AA] mt-1 leading-relaxed",
								children: track.subtitle
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap items-center gap-2 mt-2 text-[11px] text-[#6B6E68] dark:text-[#8F9A94]",
								children: [
									track.durationSec > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["المدة: ", formatShaarawiDuration(track.durationSec)] }),
									track.sizeBytes > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["· ", formatShaarawiSize(track.sizeBytes)] }),
									track.occasion && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "px-2 py-0.5 rounded-full bg-[#D4B46E]/18 text-[#7C5F1E] dark:text-[#E2C27A] font-medium",
										children: track.occasion
									}),
									isOffline && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-3 h-3" }),
											"محفوظ (",
											formatBytesAr(offlineMap[track.id].sizeBytes),
											")"
										]
									}),
									savedSec > 3 && !active && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "text-[#9A7B3E] dark:text-[#E2C27A] font-semibold",
										children: ["· استئناف من ", formatShaarawiDuration(savedSec)]
									})
								]
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-1 shrink-0 flex-wrap justify-end max-w-[160px]",
						children: [
							showCopyShare && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => void handleCopyTrack(track),
								title: "نسخ بيانات الدعاء",
								"aria-label": "نسخ بيانات الدعاء",
								className: "w-8 h-8 rounded-xl flex items-center justify-center border border-[#181A18]/10 dark:border-white/10 text-[#6B6E68] dark:text-[#C5CCC7] hover:bg-[#EFECE5] dark:hover:bg-white/10",
								children: copiedId === track.id ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5 text-emerald-600" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Copy, { className: "w-3.5 h-3.5" })
							}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => void handleShareTrack(track),
								title: "مشاركة",
								"aria-label": "مشاركة",
								className: "w-8 h-8 rounded-xl flex items-center justify-center border border-[#181A18]/10 dark:border-white/10 text-[#6B6E68] dark:text-[#C5CCC7] hover:bg-[#EFECE5] dark:hover:bg-white/10",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Share2, { className: "w-3.5 h-3.5" })
							})] }),
							track.archiveUrl && /* @__PURE__ */ import_jsx_runtime.jsx("a", {
								href: track.archiveUrl,
								target: "_blank",
								rel: "noopener noreferrer",
								title: "فتح المصدر على أرشيف الإنترنت",
								"aria-label": "فتح المصدر على أرشيف الإنترنت",
								className: "w-8 h-8 rounded-xl flex items-center justify-center border border-[#181A18]/10 dark:border-white/10 text-[#6B6E68] dark:text-[#C5CCC7] hover:bg-[#EFECE5] dark:hover:bg-white/10",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(ExternalLink, { className: "w-3.5 h-3.5" })
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => handleToggleFavorite(track.id),
								"aria-label": isFav ? "إزالة من المفضلة" : "إضافة للمفضلة",
								className: `w-8 h-8 rounded-xl flex items-center justify-center transition-colors border ${isFav ? "text-rose-600 bg-rose-50 border-rose-200 dark:bg-rose-950/30 dark:border-rose-800/40" : "text-[#6B6E68] border-[#181A18]/10 dark:border-white/10 hover:bg-[#EFECE5] dark:hover:bg-white/10"}`,
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Heart, { className: `w-3.5 h-3.5 ${isFav ? "fill-current" : ""}` })
							}),
							isOffline ? /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => void handleRemoveOffline(track),
								title: "حذف من الجهاز",
								"aria-label": "حذف النسخة المحفوظة",
								className: "w-8 h-8 rounded-xl border border-rose-200 dark:border-rose-800/40 text-rose-600 flex items-center justify-center hover:bg-rose-50 dark:hover:bg-rose-950/30",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" })
							}) : /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => void handleDownloadTrack(track),
								title: "تنزيل للاستماع دون إنترنت",
								"aria-label": prog ? "إلغاء التنزيل" : "تنزيل دون إنترنت",
								className: "w-8 h-8 rounded-xl border border-[#14533C]/25 dark:border-[#D4B46E]/35 text-[#14533C] dark:text-[#E2C27A] flex items-center justify-center hover:bg-[#14533C]/10",
								children: prog ? /* @__PURE__ */ import_jsx_runtime.jsx(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" })
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => handlePlayTrack(track),
								"aria-label": playingNow ? `إيقاف ${track.title}` : `تشغيل ${track.title}`,
								className: `shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${active ? "bg-[#14533C] text-white dark:bg-[#D4B46E] dark:text-[#0B1C24]" : "bg-[#14533C]/10 text-[#14533C] dark:bg-[#D4B46E]/15 dark:text-[#E2C27A] hover:bg-[#14533C] hover:text-white dark:hover:bg-[#D4B46E] dark:hover:text-[#0B1C24]"}`,
								children: loadingNow ? /* @__PURE__ */ import_jsx_runtime.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : playingNow ? /* @__PURE__ */ import_jsx_runtime.jsx(Pause, { className: "w-4 h-4" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "w-4 h-4 translate-x-[-1px]" })
							})
						]
					})]
				}),
				prog && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "h-1.5 rounded-full bg-[#EFECE5] dark:bg-white/10 overflow-hidden",
						children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "h-full bg-[#14533C] dark:bg-[#E2C27A] transition-all",
							style: { width: `${prog.percent}%` }
						})
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "text-[10px] text-[#6B6E68] tabular-nums",
						children: [
							"جارٍ التنزيل للاستماع دون إنترنت... ",
							prog.percent,
							"%"
						]
					})]
				}),
				dlErr && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-[11px] text-rose-600 dark:text-rose-300",
					children: dlErr
				}),
				failedNow && errorMsg && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					role: "alert",
					className: "flex items-center justify-between gap-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-700/40 px-3 py-2 text-[11px] text-rose-800 dark:text-rose-200",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
						className: "inline-flex items-center gap-1.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleAlert, { className: "w-3.5 h-3.5 shrink-0" }), errorMsg]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => handlePlayTrack(track),
						className: "shrink-0 inline-flex items-center gap-1 font-semibold underline",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(RefreshCw, { className: "w-3 h-3" }), "إعادة"]
					})]
				})
			]
		}, track.id);
	};
	const renderPaginatedList = (items, emptyMsg, showCopyShare = false) => {
		if (items.length === 0) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "rounded-2xl border border-dashed border-[#181A18]/15 dark:border-white/15 p-8 text-center text-sm text-[#6B6E68] dark:text-[#9CA5A0]",
			children: emptyMsg
		});
		const visible = items.slice(0, visibleCount);
		return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "space-y-4",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-3",
				children: visible.map((t) => renderTrackCard(t, showCopyShare))
			}), items.length > visible.length && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "flex justify-center",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => setVisibleCount((n) => n + BATCH_SIZE),
					className: "px-5 py-2.5 rounded-xl bg-white dark:bg-[#0F1B20] border border-[#14533C]/30 dark:border-[#D4B46E]/35 text-xs sm:text-sm font-semibold text-[#14533C] dark:text-[#E2C27A] hover:bg-[#14533C]/5 transition-colors",
					children: [
						"عرض المزيد (",
						items.length - visible.length,
						" متبقٍ)"
					]
				})
			})]
		});
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		className: "max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 pb-28",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("audio", {
				ref: audioRef,
				preload: "none",
				onPlaying: () => {
					audioController.clearTimeout(SOURCE_ID);
					setIsPlaying(true);
					setIsLoading(false);
					setErrorMsg(null);
				},
				onPause: () => {
					audioController.clearTimeout(SOURCE_ID);
					setIsPlaying(false);
				},
				onWaiting: () => setIsLoading(true),
				onCanPlay: () => {
					audioController.clearTimeout(SOURCE_ID);
					setIsLoading(false);
				},
				onTimeUpdate: (e) => {
					const t = e.currentTarget.currentTime || 0;
					setCurrentTime(t);
					if (currentTrack && Math.abs(t - lastSavedPosRef.current) >= 5) {
						lastSavedPosRef.current = t;
						savePosition(currentTrack.id, t);
						setPositions((prev) => ({
							...prev,
							[currentTrack.id]: Math.floor(t)
						}));
					}
				},
				onLoadedMetadata: (e) => {
					if (Number.isFinite(e.currentTarget.duration) && e.currentTarget.duration > 0) setDuration(e.currentTarget.duration);
					const seekTo = attemptRef.current?.seekTo;
					if (seekTo && seekTo > 3 && e.currentTarget.duration > seekTo + 5) e.currentTarget.currentTime = seekTo;
				},
				onEnded: () => {
					if (currentTrack) {
						savePosition(currentTrack.id, 0);
						setPositions((prev) => {
							const next = { ...prev };
							delete next[currentTrack.id];
							return next;
						});
					}
					setIsPlaying(false);
					setIsLoading(false);
				},
				onError: () => {
					audioController.clearTimeout(SOURCE_ID);
					const attempt = attemptRef.current;
					if (!attempt) return;
					tryCandidate(attempt, attempt.idx + 1);
				}
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("header", {
				className: "relative overflow-hidden rounded-3xl bg-gradient-to-l from-[#091820] via-[#0E2E23] to-[#14533C] text-white p-6 sm:p-8 shadow-lg border border-[#E2C27A]/35",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "relative z-10 max-w-3xl space-y-3",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "inline-flex items-center gap-1.5 text-xs font-medium text-[#F3D999]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: SHAARAWI_BIO.title })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
							className: "text-2xl sm:text-3xl font-bold leading-tight",
							children: SHAARAWI_BIO.fullName
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-sm text-white/85 leading-relaxed",
							children: [
								SHAARAWI_BIO.years,
								" · ",
								SHAARAWI_BIO.birthplace,
								". موسوعة صوتية موثّقة من تسجيلات أرشيف الإنترنت الأصلية تشمل خواطر التفسير، السلاسل والدروس، الخواطر الإيمانية، والأدعية الخاشعة."
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap gap-2.5 pt-1 text-xs text-white/95",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "px-3 py-1 rounded-full bg-white/12 border border-white/15",
									children: [SHAARAWI_ALL_TAFSEER.length, " تسجيل تفسير"]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "px-3 py-1 rounded-full bg-white/12 border border-white/15",
									children: [SHAARAWI_LECTURES.length, " درس ومحاضرة"]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "px-3 py-1 rounded-full bg-white/12 border border-white/15",
									children: [SHAARAWI_KHAWATIR.length, " خاطرة وتأمل"]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "px-3 py-1 rounded-full bg-[#E2C27A]/25 border border-[#E2C27A]/45 text-[#FCE7B2]",
									children: [SHAARAWI_DUAS.length, " دعاء أصلي"]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "px-3 py-1 rounded-full bg-white/10 border border-white/15",
									children: [
										"الإجمالي: ",
										SHAARAWI_ALL_TRACKS.length,
										" تسجيلاً موثّقاً"
									]
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-wrap gap-2 bg-[#EFECE5] dark:bg-[#0D1A20] p-1.5 rounded-2xl border border-[#181A18]/8 dark:border-[#D4B46E]/15",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => switchTab("lessons"),
						className: `inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${activeTab === "lessons" ? "bg-white dark:bg-[#162930] text-[#14533C] dark:text-[#E2C27A] shadow-sm" : "text-[#575A55] dark:text-[#B4B9B3]"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
							"تفسير القرآن (",
							SHAARAWI_ALL_TAFSEER.length,
							")"
						] })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => switchTab("lectures"),
						className: `inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${activeTab === "lectures" ? "bg-white dark:bg-[#162930] text-[#14533C] dark:text-[#E2C27A] shadow-sm" : "text-[#575A55] dark:text-[#B4B9B3]"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Layers, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
							"الدروس والمحاضرات (",
							SHAARAWI_LECTURES.length,
							")"
						] })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => switchTab("khawatir"),
						className: `inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${activeTab === "khawatir" ? "bg-white dark:bg-[#162930] text-[#14533C] dark:text-[#E2C27A] shadow-sm" : "text-[#575A55] dark:text-[#B4B9B3]"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
							"الخواطر والتأملات (",
							SHAARAWI_KHAWATIR.length,
							")"
						] })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => switchTab("duas"),
						className: `inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${activeTab === "duas" ? "bg-white dark:bg-[#162930] text-[#14533C] dark:text-[#E2C27A] shadow-sm" : "text-[#575A55] dark:text-[#B4B9B3]"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(HeartHandshake, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
							"الأدعية (",
							SHAARAWI_DUAS.length,
							")"
						] })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => switchTab("favorites"),
						className: `inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${activeTab === "favorites" ? "bg-white dark:bg-[#162930] text-rose-600 shadow-sm" : "text-[#575A55] dark:text-[#B4B9B3]"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Heart, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
							"المفضلة (",
							favorites.length,
							")"
						] })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => switchTab("offline"),
						className: `inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${activeTab === "offline" ? "bg-white dark:bg-[#162930] text-[#9A7B3E] dark:text-[#E2C27A] shadow-sm" : "text-[#575A55] dark:text-[#B4B9B3]"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
							"بدون نت (",
							offlineTracks.length,
							")"
						] })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => switchTab("bio"),
						className: `inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${activeTab === "bio" ? "bg-white dark:bg-[#162930] text-[#14533C] dark:text-[#E2C27A] shadow-sm" : "text-[#575A55] dark:text-[#B4B9B3]"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(UserRound, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "السيرة الذاتية" })]
					})
				]
			}),
			activeTab === "lessons" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl bg-[#FBF8F1] dark:bg-[#0E1E24] border border-[#D4B46E]/30 px-4 py-3 text-xs text-[#4F4736] dark:text-[#D5CEB8] flex items-start gap-2.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Info, { className: "w-4 h-4 text-[#9A7B3E] dark:text-[#E2C27A] shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "leading-relaxed",
							children: [
								"تغطية السور من المصادر الموثقة: تتوفر تسجيلات منفردة لـ ",
								/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "٨٧ سورة" }),
								" (السور ١–٥٠ كاملة، والسور ٥١–٦٠ مقسّمة آيات، وسور جزء عمّ ٧٨–٨٩ و٩٦ و١٠٠–١٠١ و١٠٣–١١٤ مقسّمة آيات). السور الـ ٢٧ الباقية (٦١–٧٧، ٩٠–٩٥، ٩٧–٩٩، ١٠٢) متوفرة ضمن التسجيل المجمّع «من الصف إلى الناس»."
							]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-col sm:flex-row gap-3",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "relative flex-1",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6E68]" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "search",
									value: query,
									onChange: (e) => {
										setQuery(e.target.value);
										setSelectedSurah("all");
									},
									placeholder: "ابحث باسم السورة أو رقم الآية أو موضوع الدرس...",
									className: "w-full pr-9 pl-4 py-2.5 rounded-xl bg-white dark:bg-[#0F1B20] border border-[#181A18]/12 dark:border-white/12 text-sm focus:outline-none focus:ring-2 focus:ring-[#14533C]/40"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("select", {
								value: selectedSurah,
								onChange: (e) => setSelectedSurah(e.target.value === "all" ? "all" : Number(e.target.value)),
								"aria-label": "الانتقال إلى سورة",
								className: "px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0F1B20] border border-[#181A18]/12 dark:border-white/12 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#14533C]/40",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "all",
									children: "جميع السور (١–١١٤)"
								}), SURAH_AUDIO_LIST.map((s) => /* @__PURE__ */ import_jsx_runtime.jsxs("option", {
									value: s.number,
									children: [
										s.number,
										". سورة ",
										s.name,
										" ",
										groupedSurahSet.has(s.number) ? "(مجمّع)" : ""
									]
								}, s.number))]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setShowSurahGrid((v) => !v),
								className: "px-4 py-2.5 rounded-xl border border-[#14533C]/25 dark:border-[#D4B46E]/35 bg-white dark:bg-[#0F1B20] text-xs font-semibold text-[#14533C] dark:text-[#E2C27A] hover:bg-[#14533C]/5 shrink-0",
								children: showSurahGrid ? "إخفاء فهرس السور" : "فهرس السور ١–١١٤"
							})
						]
					}),
					showSurahGrid && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl bg-white dark:bg-[#0F1B20] border border-[#181A18]/10 dark:border-[#D4B46E]/20 p-3 grid grid-cols-3 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-1.5 max-h-60 overflow-y-auto",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => {
								setSelectedSurah("all");
								setShowSurahGrid(false);
							},
							className: `px-2 py-1.5 rounded-lg text-[11px] font-semibold border ${selectedSurah === "all" ? "bg-[#14533C] text-white border-[#14533C]" : "bg-[#F8F6F1] dark:bg-[#16272E] border-transparent"}`,
							children: "الكل"
						}), SURAH_AUDIO_LIST.map((s) => {
							const isGrouped = groupedSurahSet.has(s.number);
							return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => {
									setSelectedSurah(s.number);
									setShowSurahGrid(false);
								},
								title: isGrouped ? `${s.name} (ضمن التسجيل المجمّع)` : s.name,
								className: `px-2 py-1.5 rounded-lg text-[11px] font-medium border truncate ${selectedSurah === s.number ? "bg-[#14533C] text-white border-[#14533C] dark:bg-[#D4B46E] dark:text-[#0B1C24]" : isGrouped ? "bg-amber-50/70 dark:bg-amber-950/20 text-amber-800 dark:text-amber-300 border-amber-200/60 dark:border-amber-800/40" : "bg-[#F8F6F1] dark:bg-[#16272E] text-[#2C302C] dark:text-[#DCE1DD] border-transparent hover:border-[#14533C]/40"}`,
								children: [
									s.number,
									". ",
									s.name
								]
							}, s.number);
						})]
					}),
					selectedSurah === "all" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "flex flex-wrap gap-2",
						children: SHAARAWI_CATEGORIES.map((cat) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => setCategory(cat.id),
							className: `px-3 py-1.5 rounded-full text-xs font-medium transition-colors border ${category === cat.id ? "bg-[#14533C] text-white border-[#14533C] dark:bg-[#D4B46E] dark:text-[#0B1C24] dark:border-[#D4B46E]" : "bg-white dark:bg-[#0F1B20] text-[#3F433E] dark:text-[#C5CCC7] border-[#181A18]/12 dark:border-white/12 hover:border-[#14533C]/40"}`,
							children: cat.label
						}, cat.id))
					}),
					renderPaginatedList(filteredTafseer, "لا توجد حلقات تفسير مطابقة لاختيارك.")
				]
			}),
			activeTab === "lectures" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "relative",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6E68]" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "search",
							value: query,
							onChange: (e) => setQuery(e.target.value),
							placeholder: "ابحث في الدروس والمحاضرات والسلاسل...",
							className: "w-full pr-9 pl-4 py-2.5 rounded-xl bg-white dark:bg-[#0F1B20] border border-[#181A18]/12 dark:border-white/12 text-sm focus:outline-none focus:ring-2 focus:ring-[#14533C]/40"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => setSelectedSeries("all"),
							className: `px-3 py-1.5 rounded-full text-xs font-medium border ${selectedSeries === "all" ? "bg-[#14533C] text-white border-[#14533C] dark:bg-[#D4B46E] dark:text-[#0B1C24] dark:border-[#D4B46E]" : "bg-white dark:bg-[#0F1B20] border-[#181A18]/12 dark:border-white/12"}`,
							children: [
								"جميع السلاسل (",
								SHAARAWI_LECTURES.length,
								")"
							]
						}), lectureSeriesMeta.map((s) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => setSelectedSeries(s.key),
							className: `px-3 py-1.5 rounded-full text-xs font-medium border ${selectedSeries === s.key ? "bg-[#14533C] text-white border-[#14533C] dark:bg-[#D4B46E] dark:text-[#0B1C24] dark:border-[#D4B46E]" : "bg-white dark:bg-[#0F1B20] border-[#181A18]/12 dark:border-white/12 hover:border-[#14533C]/40"}`,
							children: [
								s.title,
								" (",
								s.count,
								")"
							]
						}, s.key))]
					}),
					lectureOccasions.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-center gap-1.5 text-[11px]",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-[#6B6E68] dark:text-[#9CA5A0] ml-1",
								children: "تصفية بالمناسبة:"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setSelectedOccasion("all"),
								className: `px-2.5 py-1 rounded-lg border ${selectedOccasion === "all" ? "bg-[#D4B46E] text-[#0B1C24] border-[#D4B46E] font-semibold" : "bg-transparent border-[#181A18]/12 dark:border-white/12"}`,
								children: "الكل"
							}),
							lectureOccasions.map((occ) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setSelectedOccasion(occ),
								className: `px-2.5 py-1 rounded-lg border ${selectedOccasion === occ ? "bg-[#D4B46E] text-[#0B1C24] border-[#D4B46E] font-semibold" : "bg-transparent border-[#181A18]/12 dark:border-white/12"}`,
								children: occ
							}, occ))
						]
					}),
					renderPaginatedList(filteredLectures, "لا توجد دروس أو محاضرات مطابقة لبحثك.")
				]
			}),
			activeTab === "khawatir" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "relative",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6E68]" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "search",
							value: query,
							onChange: (e) => setQuery(e.target.value),
							placeholder: "ابحث في الخواطر والتأملات والمناسبات...",
							className: "w-full pr-9 pl-4 py-2.5 rounded-xl bg-white dark:bg-[#0F1B20] border border-[#181A18]/12 dark:border-white/12 text-sm focus:outline-none focus:ring-2 focus:ring-[#14533C]/40"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => setSelectedSeries("all"),
							className: `px-3 py-1.5 rounded-full text-xs font-medium border ${selectedSeries === "all" ? "bg-[#14533C] text-white border-[#14533C] dark:bg-[#D4B46E] dark:text-[#0B1C24] dark:border-[#D4B46E]" : "bg-white dark:bg-[#0F1B20] border-[#181A18]/12 dark:border-white/12"}`,
							children: [
								"جميع الخواطر (",
								SHAARAWI_KHAWATIR.length,
								")"
							]
						}), khawatirSeriesMeta.map((s) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => setSelectedSeries(s.key),
							className: `px-3 py-1.5 rounded-full text-xs font-medium border ${selectedSeries === s.key ? "bg-[#14533C] text-white border-[#14533C] dark:bg-[#D4B46E] dark:text-[#0B1C24] dark:border-[#D4B46E]" : "bg-white dark:bg-[#0F1B20] border-[#181A18]/12 dark:border-white/12 hover:border-[#14533C]/40"}`,
							children: [
								s.title,
								" (",
								s.count,
								")"
							]
						}, s.key))]
					}),
					khawatirOccasions.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-center gap-1.5 text-[11px]",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-[#6B6E68] dark:text-[#9CA5A0] ml-1",
								children: "تصفية بالمناسبة:"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setSelectedOccasion("all"),
								className: `px-2.5 py-1 rounded-lg border ${selectedOccasion === "all" ? "bg-[#D4B46E] text-[#0B1C24] border-[#D4B46E] font-semibold" : "bg-transparent border-[#181A18]/12 dark:border-white/12"}`,
								children: "الكل"
							}),
							khawatirOccasions.map((occ) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setSelectedOccasion(occ),
								className: `px-2.5 py-1 rounded-lg border ${selectedOccasion === occ ? "bg-[#D4B46E] text-[#0B1C24] border-[#D4B46E] font-semibold" : "bg-transparent border-[#181A18]/12 dark:border-white/12"}`,
								children: occ
							}, occ))
						]
					}),
					renderPaginatedList(filteredKhawatir, "لا توجد خواطر أو تأملات مطابقة لبحثك.")
				]
			}),
			activeTab === "duas" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "relative max-w-md",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6E68]" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
						type: "search",
						value: query,
						onChange: (e) => setQuery(e.target.value),
						placeholder: "ابحث في أدعية الشيخ الشعراوي...",
						className: "w-full pr-9 pl-4 py-2.5 rounded-xl bg-white dark:bg-[#0F1B20] border border-[#181A18]/12 dark:border-white/12 text-sm focus:outline-none focus:ring-2 focus:ring-[#14533C]/40"
					})]
				}), renderPaginatedList(filteredDuas, "لا توجد أدعية مطابقة لبحثك.", true)]
			}),
			activeTab === "favorites" && renderPaginatedList(favoriteTracks, "لم تضف أي درس أو دعاء إلى المفضلة بعد. اضغط على أيقونة القلب لحفظه هنا.", true),
			activeTab === "offline" && renderPaginatedList(offlineTracks, "لا توجد تسجيلات محفوظة للاستماع دون إنترنت بعد. اضغط على أيقونة التنزيل بجانب أي مقطع لحفظه.", true),
			activeTab === "bio" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-5",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl bg-white dark:bg-[#0F1B20] border border-[#181A18]/10 dark:border-[#D4B46E]/20 p-5 sm:p-6 space-y-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "text-lg font-bold text-[#14533C] dark:text-[#E2C27A]",
							children: "نبذة عن إمام الدعاة"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm leading-loose text-[#2C302C] dark:text-[#DCE1DD]",
							children: SHAARAWI_BIO.summary
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl bg-white dark:bg-[#0F1B20] border border-[#181A18]/10 dark:border-[#D4B46E]/20 p-5 sm:p-6 space-y-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "text-lg font-bold text-[#14533C] dark:text-[#E2C27A]",
							children: "محطات مضيئة في حياته"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-3",
							children: SHAARAWI_BIO.milestones.map((m) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-xl bg-[#F8F6F1] dark:bg-[#15252B] border border-[#181A18]/8 dark:border-white/8 p-3.5 space-y-1",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "inline-block text-xs font-bold text-[#9A7B3E] dark:text-[#E2C27A]",
										children: m.year
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
										className: "text-sm font-semibold text-[#181A18] dark:text-[#F2EFE9]",
										children: m.title
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs leading-relaxed text-[#575A55] dark:text-[#A5B0AA]",
										children: m.detail
									})
								]
							}, m.year))
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-1 md:grid-cols-2 gap-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-2xl bg-white dark:bg-[#0F1B20] border border-[#181A18]/10 dark:border-[#D4B46E]/20 p-5 space-y-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "text-base font-bold text-[#14533C] dark:text-[#E2C27A]",
								children: "أبرز مؤلفاته وأعماله"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("ul", {
								className: "space-y-2 text-sm text-[#2C302C] dark:text-[#DCE1DD] list-disc pr-5",
								children: SHAARAWI_BIO.works.map((w) => /* @__PURE__ */ import_jsx_runtime.jsx("li", { children: w }, w))
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-2xl bg-white dark:bg-[#0F1B20] border border-[#181A18]/10 dark:border-[#D4B46E]/20 p-5 space-y-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
								className: "text-base font-bold text-[#14533C] dark:text-[#E2C27A] inline-flex items-center gap-1.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Quote, { className: "w-4 h-4" }), "من درر أقواله"]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "space-y-2.5",
								children: SHAARAWI_BIO.quotes.map((q) => /* @__PURE__ */ import_jsx_runtime.jsx("blockquote", {
									className: "rounded-xl bg-[#F8F6F1] dark:bg-[#15252B] border-r-2 border-[#D4B46E] px-3 py-2 text-xs sm:text-sm leading-relaxed text-[#2C302C] dark:text-[#DCE1DD]",
									children: q
								}, q))
							})]
						})]
					})
				]
			}),
			currentTrack && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "fixed bottom-4 left-4 right-4 max-w-2xl mx-auto z-40 rounded-2xl bg-[#0B1C24] text-white border border-[#E2C27A]/45 shadow-2xl p-3.5 space-y-2",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-3",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => handlePlayTrack(currentTrack),
							className: "w-10 h-10 rounded-xl bg-[#E2C27A] text-[#0B1C24] flex items-center justify-center shrink-0",
							"aria-label": isPlaying ? "إيقاف مؤقت" : "تشغيل",
							children: isLoading ? /* @__PURE__ */ import_jsx_runtime.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : isPlaying ? /* @__PURE__ */ import_jsx_runtime.jsx(Pause, { className: "w-4 h-4" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "w-4 h-4 translate-x-[-1px]" })
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs sm:text-sm font-semibold truncate",
								children: currentTrack.title
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-white/75 truncate",
								children: errorMsg || `${formatShaarawiDuration(currentTime)} / ${formatShaarawiDuration(duration)}`
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => setMuted((m) => !m),
							className: "w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center shrink-0",
							"aria-label": muted ? "تشغيل الصوت" : "كتم الصوت",
							children: muted ? /* @__PURE__ */ import_jsx_runtime.jsx(VolumeX, { className: "w-4 h-4" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Volume2, { className: "w-4 h-4" })
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: handleClosePlayer,
							className: "w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center shrink-0",
							"aria-label": "إغلاق المشغل",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-4 h-4" })
						})
					]
				}), duration > 0 && !errorMsg && /* @__PURE__ */ import_jsx_runtime.jsx("input", {
					type: "range",
					min: 0,
					max: duration,
					value: Math.min(currentTime, duration),
					onChange: (e) => {
						const next = Number(e.target.value);
						if (audioRef.current && Number.isFinite(next)) {
							audioRef.current.currentTime = next;
							setCurrentTime(next);
						}
					},
					className: "w-full accent-[#E2C27A] h-1.5 cursor-pointer",
					"aria-label": "شريط التقدم"
				})]
			})
		]
	});
}
export { ShaarawiView };
