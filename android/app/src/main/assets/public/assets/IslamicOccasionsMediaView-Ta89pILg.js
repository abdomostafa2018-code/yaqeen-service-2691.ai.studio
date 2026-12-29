import { J as require_jsx_runtime, Tn as Download, Un as require_react, Wn as __toESM, Wt as X, Zt as Trash2, bn as Heart, d as getOfflineMediaBlobUrl, g as removeOfflineMedia, h as loadFavorites, in as Search, kn as CircleCheck, l as downloadMediaOffline, m as listOfflineMediaMap, u as formatBytesAr, un as Play, v as toggleFavoriteId, vn as LoaderCircle, y as triggerBrowserSaveFile } from "./index-DE9t2BKo.js";
import { t as Film } from "./film-CiCDHS-4.js";
// src/data/islamicOccasionsMediaData.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var OCCASION_MEDIA_CATEGORIES = [
	{
		id: "all",
		label: "الكل"
	},
	{
		id: "ramadan",
		label: "رمضان والاستعداد له"
	},
	{
		id: "qadr",
		label: "ليلة القدر والعشر الأواخر"
	},
	{
		id: "eid-fitr",
		label: "عيد الفطر"
	},
	{
		id: "eid-adha",
		label: "عيد الأضحى"
	},
	{
		id: "arafah",
		label: "يوم عرفة"
	},
	{
		id: "dhul-hijjah",
		label: "العشر الأوائل من ذي الحجة"
	},
	{
		id: "mawlid",
		label: "المولد النبوي"
	},
	{
		id: "hijrah",
		label: "الهجرة النبوية"
	},
	{
		id: "isra",
		label: "الإسراء والمعراج"
	},
	{
		id: "friday",
		label: "يوم الجمعة"
	},
	{
		id: "other",
		label: "مناسبات إسلامية أخرى"
	}
];
var ISLAMIC_OCCASION_MEDIA = [
	{
		"id": "isl-ramadan-01",
		"category": "ramadan",
		"kind": "motion",
		"title": "أجواء رمضان وفوانيس الشهر 1",
		"subtitle": "Lanterns from below",
		"keywords": [
			"رمضان والاستعداد له",
			"رمضان",
			"Lanterns from below"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Lanterns_from_below.JPG/960px-Lanterns_from_below.JPG",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Lanterns_from_below.JPG",
		"width": 1280,
		"height": 1914,
		"sizeBytes": 2478525,
		"license": "CC BY 3.0",
		"artist": "B. Simpson Cairocamels",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ALanterns_from_below.JPG"
	},
	{
		"id": "isl-ramadan-02",
		"category": "ramadan",
		"kind": "image",
		"title": "أجواء رمضان وفوانيس الشهر 2",
		"subtitle": "Fanous Ramadan",
		"keywords": [
			"رمضان والاستعداد له",
			"رمضان",
			"Fanous Ramadan"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Fanous_Ramadan.jpg/960px-Fanous_Ramadan.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/79/Fanous_Ramadan.jpg",
		"width": 2600,
		"height": 1542,
		"sizeBytes": 1862923,
		"license": "CC BY-SA 3.0",
		"artist": "Ibrahim.ID",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AFanous_Ramadan.jpg"
	},
	{
		"id": "isl-ramadan-03",
		"category": "ramadan",
		"kind": "image",
		"title": "أجواء رمضان وفوانيس الشهر 3",
		"subtitle": "Traditional Lamp 2",
		"keywords": [
			"رمضان والاستعداد له",
			"رمضان",
			"Traditional Lamp 2"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Traditional_Lamp_2.jpg/960px-Traditional_Lamp_2.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c0/Traditional_Lamp_2.jpg",
		"width": 1960,
		"height": 3008,
		"sizeBytes": 1497871,
		"license": "CC BY-SA 4.0",
		"artist": "Abdul Shafeek Alayan",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ATraditional_Lamp_2.jpg"
	},
	{
		"id": "isl-ramadan-04",
		"category": "ramadan",
		"kind": "image",
		"title": "أجواء رمضان وفوانيس الشهر 4",
		"subtitle": "زينة رمضان أو أضواء رمضان",
		"keywords": [
			"رمضان والاستعداد له",
			"رمضان",
			"زينة رمضان أو أضواء رمضان"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/%D8%B2%D9%8A%D9%86%D8%A9_%D8%B1%D9%85%D8%B6%D8%A7%D9%86_%D8%A3%D9%88_%D8%A3%D8%B6%D9%88%D8%A7%D8%A1_%D8%B1%D9%85%D8%B6%D8%A7%D9%86.jpg/960px-%D8%B2%D9%8A%D9%86%D8%A9_%D8%B1%D9%85%D8%B6%D8%A7%D9%86_%D8%A3%D9%88_%D8%A3%D8%B6%D9%88%D8%A7%D8%A1_%D8%B1%D9%85%D8%B6%D8%A7%D9%86.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3f/%D8%B2%D9%8A%D9%86%D8%A9_%D8%B1%D9%85%D8%B6%D8%A7%D9%86_%D8%A3%D9%88_%D8%A3%D8%B6%D9%88%D8%A7%D8%A1_%D8%B1%D9%85%D8%B6%D8%A7%D9%86.jpg",
		"width": 2780,
		"height": 3287,
		"sizeBytes": 1330802,
		"license": "CC BY-SA 4.0",
		"artist": "M sh شراونة محمد",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A%D8%B2%D9%8A%D9%86%D8%A9_%D8%B1%D9%85%D8%B6%D8%A7%D9%86_%D8%A3%D9%88_%D8%A3%D8%B6%D9%88%D8%A7%D8%A1_%D8%B1%D9%85%D8%B6%D8%A7%D9%86.jpg"
	},
	{
		"id": "isl-ramadan-05",
		"category": "ramadan",
		"kind": "image",
		"title": "أجواء رمضان وفوانيس الشهر 5",
		"subtitle": "The Ramadan Crescent Shining in the Sky with a Lantern",
		"keywords": [
			"رمضان والاستعداد له",
			"رمضان",
			"The Ramadan Crescent Shining in the Sky with a Lantern"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/The_Ramadan_Crescent_Shining_in_the_Sky_with_a_Lantern.jpg/960px-The_Ramadan_Crescent_Shining_in_the_Sky_with_a_Lantern.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b1/The_Ramadan_Crescent_Shining_in_the_Sky_with_a_Lantern.jpg",
		"width": 3904,
		"height": 2928,
		"sizeBytes": 3800212,
		"license": "CC BY-SA 4.0",
		"artist": "Montzr 1",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AThe_Ramadan_Crescent_Shining_in_the_Sky_with_a_Lantern.jpg"
	},
	{
		"id": "isl-ramadan-06",
		"category": "ramadan",
		"kind": "image",
		"title": "أجواء رمضان وفوانيس الشهر 6",
		"subtitle": "Ramadan Lantern in the Rain Near the Ur Ziggurat",
		"keywords": [
			"رمضان والاستعداد له",
			"رمضان",
			"Ramadan Lantern in the Rain Near the Ur Ziggurat"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Ramadan_Lantern_in_the_Rain_Near_the_Ur_Ziggurat.jpg/960px-Ramadan_Lantern_in_the_Rain_Near_the_Ur_Ziggurat.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/04/Ramadan_Lantern_in_the_Rain_Near_the_Ur_Ziggurat.jpg",
		"width": 4032,
		"height": 3024,
		"sizeBytes": 5150270,
		"license": "CC BY-SA 4.0",
		"artist": "Montzr 1",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ARamadan_Lantern_in_the_Rain_Near_the_Ur_Ziggurat.jpg"
	},
	{
		"id": "isl-ramadan-07",
		"category": "ramadan",
		"kind": "image",
		"title": "أجواء رمضان وفوانيس الشهر 7",
		"subtitle": "A Ramadan Crescent Decorating the City of Nasiriyah",
		"keywords": [
			"رمضان والاستعداد له",
			"رمضان",
			"A Ramadan Crescent Decorating the City of Nasiriyah"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/A_Ramadan_Crescent_Decorating_the_City_of_Nasiriyah.jpg/960px-A_Ramadan_Crescent_Decorating_the_City_of_Nasiriyah.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/56/A_Ramadan_Crescent_Decorating_the_City_of_Nasiriyah.jpg",
		"width": 3024,
		"height": 4032,
		"sizeBytes": 7238811,
		"license": "CC BY-SA 4.0",
		"artist": "Montzr 1",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AA_Ramadan_Crescent_Decorating_the_City_of_Nasiriyah.jpg"
	},
	{
		"id": "isl-ramadan-08",
		"category": "ramadan",
		"kind": "image",
		"title": "أجواء رمضان وفوانيس الشهر 8",
		"subtitle": "فوانيس رمضان النحاسية",
		"keywords": [
			"رمضان والاستعداد له",
			"رمضان",
			"فوانيس رمضان النحاسية"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/%D9%81%D9%88%D8%A7%D9%86%D9%8A%D8%B3_%D8%B1%D9%85%D8%B6%D8%A7%D9%86_%D8%A7%D9%84%D9%86%D8%AD%D8%A7%D8%B3%D9%8A%D8%A9.jpg/960px-%D9%81%D9%88%D8%A7%D9%86%D9%8A%D8%B3_%D8%B1%D9%85%D8%B6%D8%A7%D9%86_%D8%A7%D9%84%D9%86%D8%AD%D8%A7%D8%B3%D9%8A%D8%A9.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a1/%D9%81%D9%88%D8%A7%D9%86%D9%8A%D8%B3_%D8%B1%D9%85%D8%B6%D8%A7%D9%86_%D8%A7%D9%84%D9%86%D8%AD%D8%A7%D8%B3%D9%8A%D8%A9.jpg",
		"width": 1318,
		"height": 1958,
		"sizeBytes": 2351398,
		"license": "CC BY-SA 4.0",
		"artist": "Alaazzpov",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A%D9%81%D9%88%D8%A7%D9%86%D9%8A%D8%B3_%D8%B1%D9%85%D8%B6%D8%A7%D9%86_%D8%A7%D9%84%D9%86%D8%AD%D8%A7%D8%B3%D9%8A%D8%A9.jpg"
	},
	{
		"id": "isl-ramadan-09",
		"category": "ramadan",
		"kind": "image",
		"title": "أجواء رمضان وفوانيس الشهر 9",
		"subtitle": "Decorations in Nablus 142 - Aug 2011",
		"keywords": [
			"رمضان والاستعداد له",
			"رمضان",
			"Decorations in Nablus 142 - Aug 2011"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Decorations_in_Nablus_142_-_Aug_2011.jpg/960px-Decorations_in_Nablus_142_-_Aug_2011.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/67/Decorations_in_Nablus_142_-_Aug_2011.jpg",
		"width": 4256,
		"height": 2832,
		"sizeBytes": 9829918,
		"license": "CC BY 3.0",
		"artist": "Guillaume Paumier",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ADecorations_in_Nablus_142_-_Aug_2011.jpg"
	},
	{
		"id": "isl-ramadan-10",
		"category": "ramadan",
		"kind": "image",
		"title": "أجواء رمضان وفوانيس الشهر 10",
		"subtitle": "An alley in Muizz street.",
		"keywords": [
			"رمضان والاستعداد له",
			"رمضان",
			"An alley in Muizz street."
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/An_alley_in_Muizz_street..JPG/960px-An_alley_in_Muizz_street..JPG",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0b/An_alley_in_Muizz_street..JPG",
		"width": 1200,
		"height": 1600,
		"sizeBytes": 282729,
		"license": "CC BY-SA 3.0",
		"artist": "SalmaMSan",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAn_alley_in_Muizz_street..JPG"
	},
	{
		"id": "isl-ramadan-11",
		"category": "ramadan",
		"kind": "image",
		"title": "أجواء رمضان وفوانيس الشهر 11",
		"subtitle": "Sherrym 06",
		"keywords": [
			"رمضان والاستعداد له",
			"رمضان",
			"Sherrym 06"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Sherrym_06.jpg/960px-Sherrym_06.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/10/Sherrym_06.jpg",
		"width": 1600,
		"height": 1066,
		"sizeBytes": 277890,
		"license": "CC BY-SA 4.0",
		"artist": "Sherry Abdelfatah Elnagar",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ASherrym_06.jpg"
	},
	{
		"id": "isl-ramadan-12",
		"category": "ramadan",
		"kind": "image",
		"title": "أجواء رمضان وفوانيس الشهر 12",
		"subtitle": "Ramadan Mubarak to my all friends (5995908117)",
		"keywords": [
			"رمضان والاستعداد له",
			"رمضان",
			"Ramadan Mubarak to my all friends (5995908117)"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b0/Ramadan_Mubarak_to_my_all_friends_%285995908117%29.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b0/Ramadan_Mubarak_to_my_all_friends_%285995908117%29.jpg",
		"width": 960,
		"height": 1440,
		"sizeBytes": 714064,
		"license": "CC BY 2.0",
		"artist": "^ Missi ^ from Mississauga, Canada",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ARamadan_Mubarak_to_my_all_friends_(5995908117).jpg"
	},
	{
		"id": "isl-ramadan-13",
		"category": "ramadan",
		"kind": "image",
		"title": "أجواء رمضان وفوانيس الشهر 13",
		"subtitle": "Ramadan atmosphere in the streets of Alexandria",
		"keywords": [
			"رمضان والاستعداد له",
			"رمضان",
			"Ramadan atmosphere in the streets of Alexandria"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Ramadan_atmosphere_in_the_streets_of_Alexandria.jpg/960px-Ramadan_atmosphere_in_the_streets_of_Alexandria.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/04/Ramadan_atmosphere_in_the_streets_of_Alexandria.jpg",
		"width": 3421,
		"height": 4563,
		"sizeBytes": 9922910,
		"license": "CC BY-SA 4.0",
		"artist": "Rawan.Ashraf19",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ARamadan_atmosphere_in_the_streets_of_Alexandria.jpg"
	},
	{
		"id": "isl-ramadan-14",
		"category": "ramadan",
		"kind": "image",
		"title": "أجواء رمضان وفوانيس الشهر 14",
		"subtitle": "Ramadan lighting in Alexandria 03",
		"keywords": [
			"رمضان والاستعداد له",
			"رمضان",
			"Ramadan lighting in Alexandria 03"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Ramadan_lighting_in_Alexandria_03.jpg/960px-Ramadan_lighting_in_Alexandria_03.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/be/Ramadan_lighting_in_Alexandria_03.jpg",
		"width": 3024,
		"height": 4032,
		"sizeBytes": 3793033,
		"license": "CC BY 4.0",
		"artist": "Marsupium",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ARamadan_lighting_in_Alexandria_03.jpg"
	},
	{
		"id": "isl-qadr-01",
		"category": "qadr",
		"kind": "motion",
		"title": "سكينة الليالي المباركة والتهجّد 1",
		"subtitle": "2009-01-03-Kauno mecete",
		"keywords": [
			"ليلة القدر والعشر الأواخر",
			"ليلة القدر",
			"2009-01-03-Kauno mecete"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/1/16/2009-01-03-Kauno_mecete.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/16/2009-01-03-Kauno_mecete.jpg",
		"width": 945,
		"height": 630,
		"sizeBytes": 156714,
		"license": "CC BY-SA 3.0",
		"artist": "Valerij_Gvozd",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A2009-01-03-Kauno_mecete.jpg"
	},
	{
		"id": "isl-qadr-02",
		"category": "qadr",
		"kind": "image",
		"title": "سكينة الليالي المباركة والتهجّد 2",
		"subtitle": "Kauno mecete - Mosque of Kaunas",
		"keywords": [
			"ليلة القدر والعشر الأواخر",
			"ليلة القدر",
			"Kauno mecete - Mosque of Kaunas"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Kauno_mecete_-_Mosque_of_Kaunas.jpg/960px-Kauno_mecete_-_Mosque_of_Kaunas.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0f/Kauno_mecete_-_Mosque_of_Kaunas.jpg",
		"width": 1600,
		"height": 1200,
		"sizeBytes": 194043,
		"license": "CC BY-SA 4.0",
		"artist": "Sofian Okat",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AKauno_mecete_-_Mosque_of_Kaunas.jpg"
	},
	{
		"id": "isl-qadr-03",
		"category": "qadr",
		"kind": "image",
		"title": "سكينة الليالي المباركة والتهجّد 3",
		"subtitle": "Korto de la Blua moskeo en Erevano 07",
		"keywords": [
			"ليلة القدر والعشر الأواخر",
			"ليلة القدر",
			"Korto de la Blua moskeo en Erevano 07"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Korto_de_la_Blua_moskeo_en_Erevano_07.jpg/960px-Korto_de_la_Blua_moskeo_en_Erevano_07.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/69/Korto_de_la_Blua_moskeo_en_Erevano_07.jpg",
		"width": 4608,
		"height": 2592,
		"sizeBytes": 3166749,
		"license": "CC BY-SA 4.0",
		"artist": "RG72",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AKorto_de_la_Blua_moskeo_en_Erevano_07.jpg"
	},
	{
		"id": "isl-qadr-04",
		"category": "qadr",
		"kind": "image",
		"title": "سكينة الليالي المباركة والتهجّد 4",
		"subtitle": "Mosque night view",
		"keywords": [
			"ليلة القدر والعشر الأواخر",
			"ليلة القدر",
			"Mosque night view"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Mosque_night_view.jpg/960px-Mosque_night_view.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3e/Mosque_night_view.jpg",
		"width": 1879,
		"height": 2735,
		"sizeBytes": 751702,
		"license": "CC BY-SA 4.0",
		"artist": "Abdul Shafeek Alayan",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AMosque_night_view.jpg"
	},
	{
		"id": "isl-qadr-05",
		"category": "qadr",
		"kind": "image",
		"title": "سكينة الليالي المباركة والتهجّد 5",
		"subtitle": "Picture of a mosque taken in the middle of the night",
		"keywords": [
			"ليلة القدر والعشر الأواخر",
			"ليلة القدر",
			"Picture of a mosque taken in the middle of the night"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Picture_of_a_mosque_taken_in_the_middle_of_the_night.jpg/960px-Picture_of_a_mosque_taken_in_the_middle_of_the_night.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/64/Picture_of_a_mosque_taken_in_the_middle_of_the_night.jpg",
		"width": 3024,
		"height": 4032,
		"sizeBytes": 3119305,
		"license": "CC BY-SA 4.0",
		"artist": "Hunger23",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3APicture_of_a_mosque_taken_in_the_middle_of_the_night.jpg"
	},
	{
		"id": "isl-qadr-06",
		"category": "qadr",
		"kind": "image",
		"title": "سكينة الليالي المباركة والتهجّد 6",
		"subtitle": "A picture of a mosque taken in the middle of the Night",
		"keywords": [
			"ليلة القدر والعشر الأواخر",
			"ليلة القدر",
			"A picture of a mosque taken in the middle of the Night"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/A_picture_of_a_mosque_taken_in_the_middle_of_the_Night.jpg/960px-A_picture_of_a_mosque_taken_in_the_middle_of_the_Night.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/38/A_picture_of_a_mosque_taken_in_the_middle_of_the_Night.jpg",
		"width": 3024,
		"height": 4032,
		"sizeBytes": 2314993,
		"license": "CC BY-SA 4.0",
		"artist": "Hunger23",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AA_picture_of_a_mosque_taken_in_the_middle_of_the_Night.jpg"
	},
	{
		"id": "isl-qadr-07",
		"category": "qadr",
		"kind": "image",
		"title": "سكينة الليالي المباركة والتهجّد 7",
		"subtitle": "Ghana National Mosque night view inside corridor",
		"keywords": [
			"ليلة القدر والعشر الأواخر",
			"ليلة القدر",
			"Ghana National Mosque night view inside corridor"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Ghana_National_Mosque_night_view_inside_corridor.jpg/960px-Ghana_National_Mosque_night_view_inside_corridor.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/bc/Ghana_National_Mosque_night_view_inside_corridor.jpg",
		"width": 3024,
		"height": 4032,
		"sizeBytes": 3669797,
		"license": "CC BY-SA 4.0",
		"artist": "Warmglow",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AGhana_National_Mosque_night_view_inside_corridor.jpg"
	},
	{
		"id": "isl-qadr-08",
		"category": "qadr",
		"kind": "image",
		"title": "سكينة الليالي المباركة والتهجّد 8",
		"subtitle": "Ghana National Mosque, Kanda at night",
		"keywords": [
			"ليلة القدر والعشر الأواخر",
			"ليلة القدر",
			"Ghana National Mosque, Kanda at night"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Ghana_National_Mosque%2C_Kanda_at_night.jpg/960px-Ghana_National_Mosque%2C_Kanda_at_night.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/cc/Ghana_National_Mosque%2C_Kanda_at_night.jpg",
		"width": 3024,
		"height": 4032,
		"sizeBytes": 2726605,
		"license": "CC BY-SA 4.0",
		"artist": "Warmglow",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AGhana_National_Mosque%2C_Kanda_at_night.jpg"
	},
	{
		"id": "isl-qadr-09",
		"category": "qadr",
		"kind": "image",
		"title": "سكينة الليالي المباركة والتهجّد 9",
		"subtitle": "Imam Zadeh Saleh, Téhéran (3)",
		"keywords": [
			"ليلة القدر والعشر الأواخر",
			"ليلة القدر",
			"Imam Zadeh Saleh, Téhéran (3)"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Imam_Zadeh_Saleh%2C_T%C3%A9h%C3%A9ran_%283%29.jpg/960px-Imam_Zadeh_Saleh%2C_T%C3%A9h%C3%A9ran_%283%29.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/53/Imam_Zadeh_Saleh%2C_T%C3%A9h%C3%A9ran_%283%29.jpg",
		"width": 6e3,
		"height": 4e3,
		"sizeBytes": 6694614,
		"license": "CC BY-SA 4.0",
		"artist": "ZarlokX",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AImam_Zadeh_Saleh%2C_T%C3%A9h%C3%A9ran_(3).jpg"
	},
	{
		"id": "isl-qadr-10",
		"category": "qadr",
		"kind": "image",
		"title": "سكينة الليالي المباركة والتهجّد 10",
		"subtitle": "Abu dhabi, Moschea dello Sceicco Zayed, atrio della sala di preghiera 01",
		"keywords": [
			"ليلة القدر والعشر الأواخر",
			"ليلة القدر",
			"Abu dhabi, Moschea dello Sceicco Zayed, atrio della sala di preghiera 01"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Abu_dhabi%2C_Moschea_dello_Sceicco_Zayed%2C_atrio_della_sala_di_preghiera_01.jpg/960px-Abu_dhabi%2C_Moschea_dello_Sceicco_Zayed%2C_atrio_della_sala_di_preghiera_01.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/72/Abu_dhabi%2C_Moschea_dello_Sceicco_Zayed%2C_atrio_della_sala_di_preghiera_01.jpg",
		"width": 5580,
		"height": 4480,
		"sizeBytes": 0xa240ad,
		"license": "CC BY-SA 4.0",
		"artist": "Francesco Bini",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAbu_dhabi%2C_Moschea_dello_Sceicco_Zayed%2C_atrio_della_sala_di_preghiera_01.jpg"
	},
	{
		"id": "isl-eid-fitr-01",
		"category": "eid-fitr",
		"kind": "motion",
		"title": "بهجة وصلاة عيد الفطر المبارك 1",
		"subtitle": "Eid-saeed-1",
		"keywords": [
			"عيد الفطر",
			"عيد الفطر",
			"Eid-saeed-1"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Eid-saeed-1.png/960px-Eid-saeed-1.png",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/97/Eid-saeed-1.png",
		"width": 1006,
		"height": 907,
		"sizeBytes": 325718,
		"license": "Public domain",
		"artist": "إبن البيطار",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AEid-saeed-1.png"
	},
	{
		"id": "isl-eid-fitr-02",
		"category": "eid-fitr",
		"kind": "image",
		"title": "بهجة وصلاة عيد الفطر المبارك 2",
		"subtitle": "ASC Leiden - Rietveld Collection - Nigeria 1970 - 1973 - 01 - 048 A road",
		"keywords": [
			"عيد الفطر",
			"عيد الفطر",
			"ASC Leiden - Rietveld Collection - Nigeria 1970 - 1973 - 01 - 048 A road in a bare landscape, a tree, a truck with students - Bauchi"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/ASC_Leiden_-_Rietveld_Collection_-_Nigeria_1970_-_1973_-_01_-_048_A_road_in_a_bare_landscape%2C_a_tree%2C_a_truck_with_students_-_Bauchi.jpg/960px-ASC_Leiden_-_Rietveld_Collection_-_Nigeria_1970_-_1973_-_01_-_048_A_road_in_a_bare_landscape%2C_a_tree%2C_a_truck_with_students_-_Bauchi.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/ef/ASC_Leiden_-_Rietveld_Collection_-_Nigeria_1970_-_1973_-_01_-_048_A_road_in_a_bare_landscape%2C_a_tree%2C_a_truck_with_students_-_Bauchi.jpg",
		"width": 6716,
		"height": 4347,
		"sizeBytes": 7491255,
		"license": "CC BY-SA 4.0",
		"artist": "Aart Rietveld",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AASC_Leiden_-_Rietveld_Collection_-_Nigeria_1970_-_1973_-_01_-_048_A_road_in_a_bare_landscape%2C_a_tree%2C_a_truck_with_students_-_Bauchi.jpg"
	},
	{
		"id": "isl-eid-fitr-03",
		"category": "eid-fitr",
		"kind": "image",
		"title": "بهجة وصلاة عيد الفطر المبارك 3",
		"subtitle": "Raan (whole lamb leg)",
		"keywords": [
			"عيد الفطر",
			"عيد الفطر",
			"Raan (whole lamb leg)"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Raan_%28whole_lamb_leg%29.jpg/960px-Raan_%28whole_lamb_leg%29.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/ac/Raan_%28whole_lamb_leg%29.jpg",
		"width": 4160,
		"height": 3120,
		"sizeBytes": 1863533,
		"license": "CC BY-SA 4.0",
		"artist": "Gauvdhami",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ARaan_(whole_lamb_leg).jpg"
	},
	{
		"id": "isl-eid-fitr-04",
		"category": "eid-fitr",
		"kind": "image",
		"title": "بهجة وصلاة عيد الفطر المبارك 4",
		"subtitle": "Mesmerising natural beauty - the milky way and the desert at Al Quaa",
		"keywords": [
			"عيد الفطر",
			"عيد الفطر",
			"Mesmerising natural beauty - the milky way and the desert at Al Quaa"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Mesmerising_natural_beauty_-_the_milky_way_and_the_desert_at_Al_Quaa.jpg/960px-Mesmerising_natural_beauty_-_the_milky_way_and_the_desert_at_Al_Quaa.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/89/Mesmerising_natural_beauty_-_the_milky_way_and_the_desert_at_Al_Quaa.jpg",
		"width": 8256,
		"height": 5504,
		"sizeBytes": 24159805,
		"license": "CC BY-SA 4.0",
		"artist": "Chrdoerr",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AMesmerising_natural_beauty_-_the_milky_way_and_the_desert_at_Al_Quaa.jpg"
	},
	{
		"id": "isl-eid-fitr-05",
		"category": "eid-fitr",
		"kind": "image",
		"title": "بهجة وصلاة عيد الفطر المبارك 5",
		"subtitle": "Kigamboni Make-up Aid al-Fitr 2021",
		"keywords": [
			"عيد الفطر",
			"عيد الفطر",
			"Kigamboni Make-up Aid al-Fitr 2021"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Kigamboni_Make-up_Aid_al-Fitr_2021.jpg/960px-Kigamboni_Make-up_Aid_al-Fitr_2021.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0e/Kigamboni_Make-up_Aid_al-Fitr_2021.jpg",
		"width": 2615,
		"height": 1440,
		"sizeBytes": 1951829,
		"license": "CC BY-SA 4.0",
		"artist": "ZeroSpleen",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AKigamboni_Make-up_Aid_al-Fitr_2021.jpg"
	},
	{
		"id": "isl-eid-fitr-06",
		"category": "eid-fitr",
		"kind": "image",
		"title": "بهجة وصلاة عيد الفطر المبارك 6",
		"subtitle": "20210513 eid al fitr jpeg 17",
		"keywords": [
			"عيد الفطر",
			"عيد الفطر",
			"20210513 eid al fitr jpeg 17"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/20210513_eid_al_fitr_jpeg_17.jpg/960px-20210513_eid_al_fitr_jpeg_17.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/cb/20210513_eid_al_fitr_jpeg_17.jpg",
		"width": 6e3,
		"height": 4e3,
		"sizeBytes": 0xed19f7,
		"license": "CC0",
		"artist": "Seandaros",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A20210513_eid_al_fitr_jpeg_17.jpg"
	},
	{
		"id": "isl-eid-fitr-07",
		"category": "eid-fitr",
		"kind": "image",
		"title": "بهجة وصلاة عيد الفطر المبارك 7",
		"subtitle": "20210513 eid al fitr jpeg 18",
		"keywords": [
			"عيد الفطر",
			"عيد الفطر",
			"20210513 eid al fitr jpeg 18"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/20210513_eid_al_fitr_jpeg_18.jpg/960px-20210513_eid_al_fitr_jpeg_18.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/af/20210513_eid_al_fitr_jpeg_18.jpg",
		"width": 6e3,
		"height": 4e3,
		"sizeBytes": 18317189,
		"license": "CC0",
		"artist": "Seandaros",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A20210513_eid_al_fitr_jpeg_18.jpg"
	},
	{
		"id": "isl-eid-fitr-08",
		"category": "eid-fitr",
		"kind": "image",
		"title": "بهجة وصلاة عيد الفطر المبارك 8",
		"subtitle": "20210513 eid al fitr jpeg 19",
		"keywords": [
			"عيد الفطر",
			"عيد الفطر",
			"20210513 eid al fitr jpeg 19"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/20210513_eid_al_fitr_jpeg_19.jpg/960px-20210513_eid_al_fitr_jpeg_19.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/58/20210513_eid_al_fitr_jpeg_19.jpg",
		"width": 6e3,
		"height": 4e3,
		"sizeBytes": 0xffbb85,
		"license": "CC0",
		"artist": "Seandaros",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A20210513_eid_al_fitr_jpeg_19.jpg"
	},
	{
		"id": "isl-eid-fitr-09",
		"category": "eid-fitr",
		"kind": "image",
		"title": "بهجة وصلاة عيد الفطر المبارك 9",
		"subtitle": "20210513 eid al fitr jpeg 24",
		"keywords": [
			"عيد الفطر",
			"عيد الفطر",
			"20210513 eid al fitr jpeg 24"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/20210513_eid_al_fitr_jpeg_24.jpg/960px-20210513_eid_al_fitr_jpeg_24.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5b/20210513_eid_al_fitr_jpeg_24.jpg",
		"width": 6e3,
		"height": 4e3,
		"sizeBytes": 0xe545a0,
		"license": "CC0",
		"artist": "Seandaros",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A20210513_eid_al_fitr_jpeg_24.jpg"
	},
	{
		"id": "isl-eid-fitr-10",
		"category": "eid-fitr",
		"kind": "image",
		"title": "بهجة وصلاة عيد الفطر المبارك 10",
		"subtitle": "20210513 eid al fitr jpeg 25",
		"keywords": [
			"عيد الفطر",
			"عيد الفطر",
			"20210513 eid al fitr jpeg 25"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/20210513_eid_al_fitr_jpeg_25.jpg/960px-20210513_eid_al_fitr_jpeg_25.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c2/20210513_eid_al_fitr_jpeg_25.jpg",
		"width": 6e3,
		"height": 4e3,
		"sizeBytes": 0xf13052,
		"license": "CC0",
		"artist": "Seandaros",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A20210513_eid_al_fitr_jpeg_25.jpg"
	},
	{
		"id": "isl-eid-fitr-11",
		"category": "eid-fitr",
		"kind": "image",
		"title": "بهجة وصلاة عيد الفطر المبارك 11",
		"subtitle": "Kids Wearing Eid Clothes",
		"keywords": [
			"عيد الفطر",
			"عيد الفطر",
			"Kids Wearing Eid Clothes"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Kids_Wearing_Eid_Clothes.jpg/960px-Kids_Wearing_Eid_Clothes.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/63/Kids_Wearing_Eid_Clothes.jpg",
		"width": 4032,
		"height": 3024,
		"sizeBytes": 3944067,
		"license": "CC BY-SA 2.0",
		"artist": "AndLikeThings",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AKids_Wearing_Eid_Clothes.jpg"
	},
	{
		"id": "isl-eid-fitr-12",
		"category": "eid-fitr",
		"kind": "image",
		"title": "بهجة وصلاة عيد الفطر المبارك 12",
		"subtitle": "Eid Al-Fittr Prayer",
		"keywords": [
			"عيد الفطر",
			"عيد الفطر",
			"Eid Al-Fittr Prayer"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Eid_Al-Fittr_Prayer.JPG/960px-Eid_Al-Fittr_Prayer.JPG",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/80/Eid_Al-Fittr_Prayer.JPG",
		"width": 3456,
		"height": 4608,
		"sizeBytes": 3625790,
		"license": "CC BY-SA 4.0",
		"artist": "Artbermiss",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AEid_Al-Fittr_Prayer.JPG"
	},
	{
		"id": "isl-eid-adha-01",
		"category": "eid-adha",
		"kind": "motion",
		"title": "شعائر وصلاة عيد الأضحى المبارك 1",
		"subtitle": "Cairo,kids Id ul-Adha",
		"keywords": [
			"عيد الأضحى",
			"عيد الأضحى",
			"Cairo,kids Id ul-Adha"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Cairo%2Ckids_Id_ul-Adha.jpg/960px-Cairo%2Ckids_Id_ul-Adha.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/56/Cairo%2Ckids_Id_ul-Adha.jpg",
		"width": 1920,
		"height": 1342,
		"sizeBytes": 328359,
		"license": "CC BY 3.0",
		"artist": "Bertramz",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ACairo%2Ckids_Id_ul-Adha.jpg"
	},
	{
		"id": "isl-eid-adha-02",
		"category": "eid-adha",
		"kind": "image",
		"title": "شعائر وصلاة عيد الأضحى المبارك 2",
		"subtitle": "Numbering before the sacrifice - Flickr - Al Jazeera English",
		"keywords": [
			"عيد الأضحى",
			"عيد الأضحى",
			"Numbering before the sacrifice - Flickr - Al Jazeera English"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Numbering_before_the_sacrifice_-_Flickr_-_Al_Jazeera_English.jpg/960px-Numbering_before_the_sacrifice_-_Flickr_-_Al_Jazeera_English.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/20/Numbering_before_the_sacrifice_-_Flickr_-_Al_Jazeera_English.jpg",
		"width": 2136,
		"height": 3216,
		"sizeBytes": 2723130,
		"license": "CC BY-SA 2.0",
		"artist": "Fadi El Benni of Al Jazeera English",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ANumbering_before_the_sacrifice_-_Flickr_-_Al_Jazeera_English.jpg"
	},
	{
		"id": "isl-eid-adha-03",
		"category": "eid-adha",
		"kind": "image",
		"title": "شعائر وصلاة عيد الأضحى المبارك 3",
		"subtitle": "Idul Adha Suara Rakyat 2 Sep 1952 p2",
		"keywords": [
			"عيد الأضحى",
			"عيد الأضحى",
			"Idul Adha Suara Rakyat 2 Sep 1952 p2"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Idul_Adha_Suara_Rakyat_2_Sep_1952_p2.JPG/960px-Idul_Adha_Suara_Rakyat_2_Sep_1952_p2.JPG",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Idul_Adha_Suara_Rakyat_2_Sep_1952_p2.JPG",
		"width": 1066,
		"height": 695,
		"sizeBytes": 215901,
		"license": "Public domain",
		"artist": "Ksatria Photos",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AIdul_Adha_Suara_Rakyat_2_Sep_1952_p2.JPG"
	},
	{
		"id": "isl-eid-adha-04",
		"category": "eid-adha",
		"kind": "image",
		"title": "شعائر وصلاة عيد الأضحى المبارك 4",
		"subtitle": "Flickr - DVIDSHUB - International brothers, sisters in faith gather at K",
		"keywords": [
			"عيد الأضحى",
			"عيد الأضحى",
			"Flickr - DVIDSHUB - International brothers, sisters in faith gather at Kandahar Air Field for Eid al-Adha (Image 1 of 10)"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Flickr_-_DVIDSHUB_-_International_brothers%2C_sisters_in_faith_gather_at_Kandahar_Air_Field_for_Eid_al-Adha_%28Image_1_of_10%29.jpg/960px-Flickr_-_DVIDSHUB_-_International_brothers%2C_sisters_in_faith_gather_at_Kandahar_Air_Field_for_Eid_al-Adha_%28Image_1_of_10%29.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/13/Flickr_-_DVIDSHUB_-_International_brothers%2C_sisters_in_faith_gather_at_Kandahar_Air_Field_for_Eid_al-Adha_%28Image_1_of_10%29.jpg",
		"width": 1400,
		"height": 1e3,
		"sizeBytes": 343043,
		"license": "Public domain",
		"artist": "DVIDSHUB",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AFlickr_-_DVIDSHUB_-_International_brothers%2C_sisters_in_faith_gather_at_Kandahar_Air_Field_for_Eid_al-Adha_(Image_1_of_10).jpg"
	},
	{
		"id": "isl-eid-adha-05",
		"category": "eid-adha",
		"kind": "image",
		"title": "شعائر وصلاة عيد الأضحى المبارك 5",
		"subtitle": "Congratulations, Shubra",
		"keywords": [
			"عيد الأضحى",
			"عيد الأضحى",
			"Congratulations, Shubra"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Congratulations%2C_Shubra.JPG/960px-Congratulations%2C_Shubra.JPG",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/17/Congratulations%2C_Shubra.JPG",
		"width": 3964,
		"height": 3042,
		"sizeBytes": 0xaa57c7,
		"license": "CC BY-SA 3.0",
		"artist": "Faris El-Gwely",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ACongratulations%2C_Shubra.JPG"
	},
	{
		"id": "isl-eid-adha-06",
		"category": "eid-adha",
		"kind": "image",
		"title": "شعائر وصلاة عيد الأضحى المبارك 6",
		"subtitle": "PikiWiki Israel 28887 Eid al-Adha Homemade Cookies",
		"keywords": [
			"عيد الأضحى",
			"عيد الأضحى",
			"PikiWiki Israel 28887 Eid al-Adha Homemade Cookies"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e9/PikiWiki_Israel_28887_Eid_al-Adha_Homemade_Cookies.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e9/PikiWiki_Israel_28887_Eid_al-Adha_Homemade_Cookies.jpg",
		"width": 960,
		"height": 717,
		"sizeBytes": 125570,
		"license": "CC BY 2.5",
		"artist": "שריף עסאקלה",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3APikiWiki_Israel_28887_Eid_al-Adha_Homemade_Cookies.jpg"
	},
	{
		"id": "isl-eid-adha-07",
		"category": "eid-adha",
		"kind": "image",
		"title": "شعائر وصلاة عيد الأضحى المبارك 7",
		"subtitle": "PikiWiki Israel 29572 Home made cookies Eid el adha",
		"keywords": [
			"عيد الأضحى",
			"عيد الأضحى",
			"PikiWiki Israel 29572 Home made cookies Eid el adha"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/8/81/PikiWiki_Israel_29572_Home_made_cookies_Eid_el_adha.JPG",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/81/PikiWiki_Israel_29572_Home_made_cookies_Eid_el_adha.JPG",
		"width": 800,
		"height": 600,
		"sizeBytes": 175535,
		"license": "CC BY 2.5",
		"artist": "מלאק אבו גוש",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3APikiWiki_Israel_29572_Home_made_cookies_Eid_el_adha.JPG"
	},
	{
		"id": "isl-eid-adha-08",
		"category": "eid-adha",
		"kind": "image",
		"title": "شعائر وصلاة عيد الأضحى المبارك 8",
		"subtitle": "Ceklilərin qurbanlıq ətləri paylaması (2)",
		"keywords": [
			"عيد الأضحى",
			"عيد الأضحى",
			"Ceklilərin qurbanlıq ətləri paylaması (2)"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Ceklil%C9%99rin_qurbanl%C4%B1q_%C9%99tl%C9%99ri_paylamas%C4%B1_%282%29.jpg/960px-Ceklil%C9%99rin_qurbanl%C4%B1q_%C9%99tl%C9%99ri_paylamas%C4%B1_%282%29.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Ceklil%C9%99rin_qurbanl%C4%B1q_%C9%99tl%C9%99ri_paylamas%C4%B1_%282%29.jpg",
		"width": 1920,
		"height": 2560,
		"sizeBytes": 618887,
		"license": "CC BY-SA 3.0",
		"artist": "Tərxan Paşazadə",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ACeklil%C9%99rin_qurbanl%C4%B1q_%C9%99tl%C9%99ri_paylamas%C4%B1_(2).jpg"
	},
	{
		"id": "isl-eid-adha-09",
		"category": "eid-adha",
		"kind": "image",
		"title": "شعائر وصلاة عيد الأضحى المبارك 9",
		"subtitle": "Falja e Kurban Bajramit",
		"keywords": [
			"عيد الأضحى",
			"عيد الأضحى",
			"Falja e Kurban Bajramit"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Falja_e_Kurban_Bajramit.jpg/960px-Falja_e_Kurban_Bajramit.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/83/Falja_e_Kurban_Bajramit.jpg",
		"width": 3600,
		"height": 2400,
		"sizeBytes": 3545461,
		"license": "CC BY-SA 3.0",
		"artist": "Bleron Çaka",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AFalja_e_Kurban_Bajramit.jpg"
	},
	{
		"id": "isl-eid-adha-10",
		"category": "eid-adha",
		"kind": "image",
		"title": "شعائر وصلاة عيد الأضحى المبارك 10",
		"subtitle": "Falja e Kurban Bajramit, Vushtrri",
		"keywords": [
			"عيد الأضحى",
			"عيد الأضحى",
			"Falja e Kurban Bajramit, Vushtrri"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Falja_e_Kurban_Bajramit%2C_Vushtrri.jpg/960px-Falja_e_Kurban_Bajramit%2C_Vushtrri.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/59/Falja_e_Kurban_Bajramit%2C_Vushtrri.jpg",
		"width": 5184,
		"height": 3456,
		"sizeBytes": 0xa89d5a,
		"license": "CC BY-SA 3.0",
		"artist": "Bleron Çaka",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AFalja_e_Kurban_Bajramit%2C_Vushtrri.jpg"
	},
	{
		"id": "isl-eid-adha-11",
		"category": "eid-adha",
		"kind": "image",
		"title": "شعائر وصلاة عيد الأضحى المبارك 11",
		"subtitle": "Folk Festival at Kurban Bayram in Tashkent. Tea Stand WDL10773",
		"keywords": [
			"عيد الأضحى",
			"عيد الأضحى",
			"Folk Festival at Kurban Bayram in Tashkent. Tea Stand WDL10773"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Folk_Festival_at_Kurban_Bayram_in_Tashkent._Tea_Stand_WDL10773.png/960px-Folk_Festival_at_Kurban_Bayram_in_Tashkent._Tea_Stand_WDL10773.png",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Folk_Festival_at_Kurban_Bayram_in_Tashkent._Tea_Stand_WDL10773.png",
		"width": 1024,
		"height": 1468,
		"sizeBytes": 2889413,
		"license": "Public domain",
		"artist": "Kun, Aleksandr L., 1840-1888",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AFolk_Festival_at_Kurban_Bayram_in_Tashkent._Tea_Stand_WDL10773.png"
	},
	{
		"id": "isl-eid-adha-12",
		"category": "eid-adha",
		"kind": "image",
		"title": "شعائر وصلاة عيد الأضحى المبارك 12",
		"subtitle": "Masjidil Haram (Umroh Ramadhan 2023)-3",
		"keywords": [
			"عيد الأضحى",
			"عيد الأضحى",
			"Masjidil Haram (Umroh Ramadhan 2023)-3"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Masjidil_Haram_%28Umroh_Ramadhan_2023%29-3.jpg/960px-Masjidil_Haram_%28Umroh_Ramadhan_2023%29-3.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/13/Masjidil_Haram_%28Umroh_Ramadhan_2023%29-3.jpg",
		"width": 1280,
		"height": 960,
		"sizeBytes": 215748,
		"license": "CC BY 4.0",
		"artist": "Indonesiagood",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AMasjidil_Haram_(Umroh_Ramadhan_2023)-3.jpg"
	},
	{
		"id": "isl-arafah-01",
		"category": "arafah",
		"kind": "image",
		"title": "رحاب جبل عرفة والمشاعر المقدسة 1",
		"subtitle": "Arafat pilgrims",
		"keywords": [
			"يوم عرفة",
			"يوم عرفة",
			"Arafat pilgrims"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Arafat_pilgrims.jpg/960px-Arafat_pilgrims.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/02/Arafat_pilgrims.jpg",
		"width": 1408,
		"height": 907,
		"sizeBytes": 914458,
		"license": "CC BY-SA 4.0",
		"artist": "Karim Manji",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AArafat_pilgrims.jpg"
	},
	{
		"id": "isl-arafah-02",
		"category": "arafah",
		"kind": "image",
		"title": "رحاب جبل عرفة والمشاعر المقدسة 2",
		"subtitle": "The site is where the Prophet Muhammed gave his last sermon - Flickr - A",
		"keywords": [
			"يوم عرفة",
			"يوم عرفة",
			"The site is where the Prophet Muhammed gave his last sermon - Flickr - Al Jazeera English"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/The_site_is_where_the_Prophet_Muhammed_gave_his_last_sermon_-_Flickr_-_Al_Jazeera_English.jpg/960px-The_site_is_where_the_Prophet_Muhammed_gave_his_last_sermon_-_Flickr_-_Al_Jazeera_English.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b3/The_site_is_where_the_Prophet_Muhammed_gave_his_last_sermon_-_Flickr_-_Al_Jazeera_English.jpg",
		"width": 2136,
		"height": 3216,
		"sizeBytes": 3823504,
		"license": "CC BY-SA 2.0",
		"artist": "Fadi El Binni of Al Jazeera English",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AThe_site_is_where_the_Prophet_Muhammed_gave_his_last_sermon_-_Flickr_-_Al_Jazeera_English.jpg"
	},
	{
		"id": "isl-arafah-03",
		"category": "arafah",
		"kind": "image",
		"title": "رحاب جبل عرفة والمشاعر المقدسة 3",
		"subtitle": "A pilgrim's Hajj is considered invalid if they do not spend the afternoo",
		"keywords": [
			"يوم عرفة",
			"يوم عرفة",
			"A pilgrim's Hajj is considered invalid if they do not spend the afternoon at Arafat. - Flickr - Al Jazeera English"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/A_pilgrim%27s_Hajj_is_considered_invalid_if_they_do_not_spend_the_afternoon_at_Arafat._-_Flickr_-_Al_Jazeera_English.jpg/960px-A_pilgrim%27s_Hajj_is_considered_invalid_if_they_do_not_spend_the_afternoon_at_Arafat._-_Flickr_-_Al_Jazeera_English.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/66/A_pilgrim%27s_Hajj_is_considered_invalid_if_they_do_not_spend_the_afternoon_at_Arafat._-_Flickr_-_Al_Jazeera_English.jpg",
		"width": 2136,
		"height": 3216,
		"sizeBytes": 3751253,
		"license": "CC BY-SA 2.0",
		"artist": "Fadi El Binni of Al Jazeera English",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AA_pilgrim's_Hajj_is_considered_invalid_if_they_do_not_spend_the_afternoon_at_Arafat._-_Flickr_-_Al_Jazeera_English.jpg"
	},
	{
		"id": "isl-arafah-04",
		"category": "arafah",
		"kind": "image",
		"title": "رحاب جبل عرفة والمشاعر المقدسة 4",
		"subtitle": "A white-clad mountain - Flickr - Al Jazeera English",
		"keywords": [
			"يوم عرفة",
			"يوم عرفة",
			"A white-clad mountain - Flickr - Al Jazeera English"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/A_white-clad_mountain_-_Flickr_-_Al_Jazeera_English.jpg/960px-A_white-clad_mountain_-_Flickr_-_Al_Jazeera_English.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e6/A_white-clad_mountain_-_Flickr_-_Al_Jazeera_English.jpg",
		"width": 1024,
		"height": 684,
		"sizeBytes": 345091,
		"license": "CC BY-SA 2.0",
		"artist": "Omar Chatriwala of Al Jazeera English",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AA_white-clad_mountain_-_Flickr_-_Al_Jazeera_English.jpg"
	},
	{
		"id": "isl-arafah-05",
		"category": "arafah",
		"kind": "image",
		"title": "رحاب جبل عرفة والمشاعر المقدسة 5",
		"subtitle": "Praying - Flickr - Al Jazeera English",
		"keywords": [
			"يوم عرفة",
			"يوم عرفة",
			"Praying - Flickr - Al Jazeera English"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Praying_-_Flickr_-_Al_Jazeera_English.jpg/960px-Praying_-_Flickr_-_Al_Jazeera_English.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/59/Praying_-_Flickr_-_Al_Jazeera_English.jpg",
		"width": 1024,
		"height": 684,
		"sizeBytes": 316931,
		"license": "CC BY-SA 2.0",
		"artist": "Al Jazeera English",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3APraying_-_Flickr_-_Al_Jazeera_English.jpg"
	},
	{
		"id": "isl-arafah-06",
		"category": "arafah",
		"kind": "image",
		"title": "رحاب جبل عرفة والمشاعر المقدسة 6",
		"subtitle": "One man prays on Mt Arafat - Flickr - Al Jazeera English",
		"keywords": [
			"يوم عرفة",
			"يوم عرفة",
			"One man prays on Mt Arafat - Flickr - Al Jazeera English"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/One_man_prays_on_Mt_Arafat_-_Flickr_-_Al_Jazeera_English.jpg/960px-One_man_prays_on_Mt_Arafat_-_Flickr_-_Al_Jazeera_English.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c2/One_man_prays_on_Mt_Arafat_-_Flickr_-_Al_Jazeera_English.jpg",
		"width": 1024,
		"height": 684,
		"sizeBytes": 269096,
		"license": "CC BY-SA 2.0",
		"artist": "Omar Chatriwala of Al Jazeera English",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AOne_man_prays_on_Mt_Arafat_-_Flickr_-_Al_Jazeera_English.jpg"
	},
	{
		"id": "isl-arafah-07",
		"category": "arafah",
		"kind": "image",
		"title": "رحاب جبل عرفة والمشاعر المقدسة 7",
		"subtitle": "Scarce space - Flickr - Al Jazeera English",
		"keywords": [
			"يوم عرفة",
			"يوم عرفة",
			"Scarce space - Flickr - Al Jazeera English"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Scarce_space_-_Flickr_-_Al_Jazeera_English.jpg/960px-Scarce_space_-_Flickr_-_Al_Jazeera_English.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c9/Scarce_space_-_Flickr_-_Al_Jazeera_English.jpg",
		"width": 1024,
		"height": 684,
		"sizeBytes": 232684,
		"license": "CC BY-SA 2.0",
		"artist": "Omar Chatriwala of Al Jazeera English",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AScarce_space_-_Flickr_-_Al_Jazeera_English.jpg"
	},
	{
		"id": "isl-arafah-08",
		"category": "arafah",
		"kind": "image",
		"title": "رحاب جبل عرفة والمشاعر المقدسة 8",
		"subtitle": "The day of Arafat is for reflection - Flickr - Al Jazeera English",
		"keywords": [
			"يوم عرفة",
			"يوم عرفة",
			"The day of Arafat is for reflection - Flickr - Al Jazeera English"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/The_day_of_Arafat_is_for_reflection_-_Flickr_-_Al_Jazeera_English.jpg/960px-The_day_of_Arafat_is_for_reflection_-_Flickr_-_Al_Jazeera_English.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a3/The_day_of_Arafat_is_for_reflection_-_Flickr_-_Al_Jazeera_English.jpg",
		"width": 1024,
		"height": 683,
		"sizeBytes": 252906,
		"license": "CC BY-SA 2.0",
		"artist": "Omar Chatriwala of Al Jazeera English",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AThe_day_of_Arafat_is_for_reflection_-_Flickr_-_Al_Jazeera_English.jpg"
	},
	{
		"id": "isl-arafah-09",
		"category": "arafah",
		"kind": "image",
		"title": "رحاب جبل عرفة والمشاعر المقدسة 9",
		"subtitle": "Covering the mountain - Flickr - Al Jazeera English",
		"keywords": [
			"يوم عرفة",
			"يوم عرفة",
			"Covering the mountain - Flickr - Al Jazeera English"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Covering_the_mountain_-_Flickr_-_Al_Jazeera_English.jpg/960px-Covering_the_mountain_-_Flickr_-_Al_Jazeera_English.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/1d/Covering_the_mountain_-_Flickr_-_Al_Jazeera_English.jpg",
		"width": 1024,
		"height": 683,
		"sizeBytes": 504550,
		"license": "CC BY-SA 2.0",
		"artist": "Omar Chatriwala of Al Jazeera English",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ACovering_the_mountain_-_Flickr_-_Al_Jazeera_English.jpg"
	},
	{
		"id": "isl-arafah-10",
		"category": "arafah",
		"kind": "image",
		"title": "رحاب جبل عرفة والمشاعر المقدسة 10",
		"subtitle": "Praying at Arafat - Flickr - Al Jazeera English",
		"keywords": [
			"يوم عرفة",
			"يوم عرفة",
			"Praying at Arafat - Flickr - Al Jazeera English"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Praying_at_Arafat_-_Flickr_-_Al_Jazeera_English.jpg/960px-Praying_at_Arafat_-_Flickr_-_Al_Jazeera_English.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a6/Praying_at_Arafat_-_Flickr_-_Al_Jazeera_English.jpg",
		"width": 1024,
		"height": 684,
		"sizeBytes": 362804,
		"license": "CC BY-SA 2.0",
		"artist": "Al Jazeera English",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3APraying_at_Arafat_-_Flickr_-_Al_Jazeera_English.jpg"
	},
	{
		"id": "isl-dhul-hijjah-01",
		"category": "dhul-hijjah",
		"kind": "motion",
		"title": "الكعبة المشرفة والمسجد الحرام 1",
		"subtitle": "Kaaba, Masjid Al Haram, Mecca",
		"keywords": [
			"العشر الأوائل من ذي الحجة",
			"ذي الحجة",
			"Kaaba, Masjid Al Haram, Mecca"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/4/42/Kaaba%2C_Masjid_Al_Haram%2C_Mecca.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/42/Kaaba%2C_Masjid_Al_Haram%2C_Mecca.jpg",
		"width": 800,
		"height": 1065,
		"sizeBytes": 563231,
		"license": "CC BY 2.0",
		"artist": "Shahin Olakara",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AKaaba%2C_Masjid_Al_Haram%2C_Mecca.jpg"
	},
	{
		"id": "isl-dhul-hijjah-02",
		"category": "dhul-hijjah",
		"kind": "image",
		"title": "الكعبة المشرفة والمسجد الحرام 2",
		"subtitle": "Qibla Kaaba Orientation nach Fabris",
		"keywords": [
			"العشر الأوائل من ذي الحجة",
			"ذي الحجة",
			"Qibla Kaaba Orientation nach Fabris"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Qibla_Kaaba_Orientation_nach_Fabris.jpg/960px-Qibla_Kaaba_Orientation_nach_Fabris.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/cd/Qibla_Kaaba_Orientation_nach_Fabris.jpg",
		"width": 2244,
		"height": 2485,
		"sizeBytes": 2692938,
		"license": "CC BY-SA 3.0",
		"artist": "Sergio Fabris",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AQibla_Kaaba_Orientation_nach_Fabris.jpg"
	},
	{
		"id": "isl-dhul-hijjah-03",
		"category": "dhul-hijjah",
		"kind": "image",
		"title": "الكعبة المشرفة والمسجد الحرام 3",
		"subtitle": "Kaba - panoramio (2)",
		"keywords": [
			"العشر الأوائل من ذي الحجة",
			"ذي الحجة",
			"Kaba - panoramio (2)"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Kaba_-_panoramio_%282%29.jpg/960px-Kaba_-_panoramio_%282%29.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6f/Kaba_-_panoramio_%282%29.jpg",
		"width": 1944,
		"height": 2592,
		"sizeBytes": 2637194,
		"license": "CC BY 3.0",
		"artist": "Najamuddin Shahwani",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AKaba_-_panoramio_(2).jpg"
	},
	{
		"id": "isl-dhul-hijjah-04",
		"category": "dhul-hijjah",
		"kind": "image",
		"title": "الكعبة المشرفة والمسجد الحرام 4",
		"subtitle": "Kaaba and tower behind",
		"keywords": [
			"العشر الأوائل من ذي الحجة",
			"ذي الحجة",
			"Kaaba and tower behind"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Kaaba_and_tower_behind.jpg/960px-Kaaba_and_tower_behind.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/35/Kaaba_and_tower_behind.jpg",
		"width": 1536,
		"height": 2048,
		"sizeBytes": 933711,
		"license": "CC BY-SA 4.0",
		"artist": "Md iet",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AKaaba_and_tower_behind.jpg"
	},
	{
		"id": "isl-dhul-hijjah-05",
		"category": "dhul-hijjah",
		"kind": "image",
		"title": "الكعبة المشرفة والمسجد الحرام 5",
		"subtitle": "Mecca, ca. 1910. (The Kaaba) LOC matpc.04658",
		"keywords": [
			"العشر الأوائل من ذي الحجة",
			"ذي الحجة",
			"Mecca, ca. 1910. (The Kaaba) LOC matpc.04658"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Mecca%2C_ca._1910._%28The_Kaaba%29_LOC_matpc.04658.jpg/960px-Mecca%2C_ca._1910._%28The_Kaaba%29_LOC_matpc.04658.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b6/Mecca%2C_ca._1910._%28The_Kaaba%29_LOC_matpc.04658.jpg",
		"width": 3346,
		"height": 4903,
		"sizeBytes": 2293748,
		"license": "Public domain",
		"artist": "Matson Collection",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AMecca%2C_ca._1910._(The_Kaaba)_LOC_matpc.04658.jpg"
	},
	{
		"id": "isl-dhul-hijjah-06",
		"category": "dhul-hijjah",
		"kind": "image",
		"title": "الكعبة المشرفة والمسجد الحرام 6",
		"subtitle": "Kaaba 2 (30922761)",
		"keywords": [
			"العشر الأوائل من ذي الحجة",
			"ذي الحجة",
			"Kaaba 2 (30922761)"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Kaaba_2_%2830922761%29.jpeg/960px-Kaaba_2_%2830922761%29.jpeg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Kaaba_2_%2830922761%29.jpeg",
		"width": 1e3,
		"height": 750,
		"sizeBytes": 257850,
		"license": "CC BY-SA 3.0",
		"artist": "Engin Asil",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AKaaba_2_(30922761).jpeg"
	},
	{
		"id": "isl-dhul-hijjah-07",
		"category": "dhul-hijjah",
		"kind": "image",
		"title": "الكعبة المشرفة والمسجد الحرام 7",
		"subtitle": "Kaaba 44",
		"keywords": [
			"العشر الأوائل من ذي الحجة",
			"ذي الحجة",
			"Kaaba 44"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Kaaba_44.jpg/960px-Kaaba_44.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/56/Kaaba_44.jpg",
		"width": 2266,
		"height": 1251,
		"sizeBytes": 1565964,
		"license": "CC BY-SA 4.0",
		"artist": "saudipics",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AKaaba_44.jpg"
	},
	{
		"id": "isl-dhul-hijjah-08",
		"category": "dhul-hijjah",
		"kind": "image",
		"title": "الكعبة المشرفة والمسجد الحرام 8",
		"subtitle": "Khalili Collection Hajj and Arts of Pilgrimage arc.mx 0267.1",
		"keywords": [
			"العشر الأوائل من ذي الحجة",
			"ذي الحجة",
			"Khalili Collection Hajj and Arts of Pilgrimage arc.mx 0267.1"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.mx_0267.1.jpg/960px-Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.mx_0267.1.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/14/Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.mx_0267.1.jpg",
		"width": 3533,
		"height": 2500,
		"sizeBytes": 399220,
		"license": "CC BY-SA 3.0 igo",
		"artist": "Khalili Collections",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AKhalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.mx_0267.1.jpg"
	},
	{
		"id": "isl-dhul-hijjah-09",
		"category": "dhul-hijjah",
		"kind": "image",
		"title": "الكعبة المشرفة والمسجد الحرام 9",
		"subtitle": "Khalili Collection Hajj and Arts of Pilgrimage arc.mx 0267.2",
		"keywords": [
			"العشر الأوائل من ذي الحجة",
			"ذي الحجة",
			"Khalili Collection Hajj and Arts of Pilgrimage arc.mx 0267.2"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.mx_0267.2.jpg/960px-Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.mx_0267.2.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.mx_0267.2.jpg",
		"width": 4369,
		"height": 2500,
		"sizeBytes": 438043,
		"license": "CC BY-SA 3.0 igo",
		"artist": "Khalili Collections",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AKhalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.mx_0267.2.jpg"
	},
	{
		"id": "isl-dhul-hijjah-10",
		"category": "dhul-hijjah",
		"kind": "image",
		"title": "الكعبة المشرفة والمسجد الحرام 10",
		"subtitle": "Khalili Collection Hajj and Arts of Pilgrimage arc.mx 0267 new",
		"keywords": [
			"العشر الأوائل من ذي الحجة",
			"ذي الحجة",
			"Khalili Collection Hajj and Arts of Pilgrimage arc.mx 0267 new"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.mx_0267_new.jpg/960px-Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.mx_0267_new.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e4/Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.mx_0267_new.jpg",
		"width": 3114,
		"height": 2500,
		"sizeBytes": 362301,
		"license": "CC BY-SA 3.0 igo",
		"artist": "Khalili Collections",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AKhalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.mx_0267_new.jpg"
	},
	{
		"id": "isl-dhul-hijjah-11",
		"category": "dhul-hijjah",
		"kind": "image",
		"title": "الكعبة المشرفة والمسجد الحرام 11",
		"subtitle": "Arah-kiblat",
		"keywords": [
			"العشر الأوائل من ذي الحجة",
			"ذي الحجة",
			"Arah-kiblat"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Arah-kiblat.jpg/960px-Arah-kiblat.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/de/Arah-kiblat.jpg",
		"width": 4160,
		"height": 2340,
		"sizeBytes": 5018343,
		"license": "CC BY-SA 4.0",
		"artist": "User:Cagritasarim",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AArah-kiblat.jpg"
	},
	{
		"id": "isl-dhul-hijjah-12",
		"category": "dhul-hijjah",
		"kind": "image",
		"title": "الكعبة المشرفة والمسجد الحرام 12",
		"subtitle": "Appearance of Mecca during the time period of Guru Nanak's visit",
		"keywords": [
			"العشر الأوائل من ذي الحجة",
			"ذي الحجة",
			"Appearance of Mecca during the time period of Guru Nanak's visit"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Appearance_of_Mecca_during_the_time_period_of_Guru_Nanak%27s_visit.jpg/960px-Appearance_of_Mecca_during_the_time_period_of_Guru_Nanak%27s_visit.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/56/Appearance_of_Mecca_during_the_time_period_of_Guru_Nanak%27s_visit.jpg",
		"width": 2172,
		"height": 1384,
		"sizeBytes": 1204191,
		"license": "Public domain",
		"artist": "Unknown author Unknown author",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAppearance_of_Mecca_during_the_time_period_of_Guru_Nanak's_visit.jpg"
	},
	{
		"id": "isl-mawlid-01",
		"category": "mawlid",
		"kind": "image",
		"title": "المسجد النبوي الشريف والقبة الخضراء 1",
		"subtitle": "Outsideofmasjedolnabi2",
		"keywords": [
			"المولد النبوي",
			"المولد النبوي",
			"Outsideofmasjedolnabi2"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Outsideofmasjedolnabi2.JPG/960px-Outsideofmasjedolnabi2.JPG",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/32/Outsideofmasjedolnabi2.JPG",
		"width": 2048,
		"height": 1536,
		"sizeBytes": 930622,
		"license": "CC BY-SA 3.0",
		"artist": "Mardetanha",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AOutsideofmasjedolnabi2.JPG"
	},
	{
		"id": "isl-mawlid-02",
		"category": "mawlid",
		"kind": "image",
		"title": "المسجد النبوي الشريف والقبة الخضراء 2",
		"subtitle": "MASJID NABAVI dome Minaret 12122008209",
		"keywords": [
			"المولد النبوي",
			"المولد النبوي",
			"MASJID NABAVI dome Minaret 12122008209"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/MASJID_NABAVI_dome_Minaret_12122008209.jpg/960px-MASJID_NABAVI_dome_Minaret_12122008209.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/44/MASJID_NABAVI_dome_Minaret_12122008209.jpg",
		"width": 1944,
		"height": 2592,
		"sizeBytes": 886203,
		"license": "Public domain",
		"artist": "Bluemangoa2z at Malayalam Wikipedia",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AMASJID_NABAVI_dome_Minaret_12122008209.jpg"
	},
	{
		"id": "isl-mawlid-03",
		"category": "mawlid",
		"kind": "image",
		"title": "المسجد النبوي الشريف والقبة الخضراء 3",
		"subtitle": "Masjid Nabawi. Medina, Saudi Arabia",
		"keywords": [
			"المولد النبوي",
			"المولد النبوي",
			"Masjid Nabawi. Medina, Saudi Arabia"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Masjid_Nabawi._Medina%2C_Saudi_Arabia.jpg/960px-Masjid_Nabawi._Medina%2C_Saudi_Arabia.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f6/Masjid_Nabawi._Medina%2C_Saudi_Arabia.jpg",
		"width": 1600,
		"height": 1200,
		"sizeBytes": 238388,
		"license": "CC BY-SA 2.5",
		"artist": "Wikimedia Commons",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AMasjid_Nabawi._Medina%2C_Saudi_Arabia.jpg"
	},
	{
		"id": "isl-mawlid-04",
		"category": "mawlid",
		"kind": "image",
		"title": "المسجد النبوي الشريف والقبة الخضراء 4",
		"subtitle": "Masjid-e-Nabawi During Sunrise May 2016",
		"keywords": [
			"المولد النبوي",
			"المولد النبوي",
			"Masjid-e-Nabawi During Sunrise May 2016"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Masjid-e-Nabawi_During_Sunrise_May_2016.jpg/960px-Masjid-e-Nabawi_During_Sunrise_May_2016.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b5/Masjid-e-Nabawi_During_Sunrise_May_2016.jpg",
		"width": 6742,
		"height": 4740,
		"sizeBytes": 2145866,
		"license": "CC BY-SA 4.0",
		"artist": "Ibuz4u",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AMasjid-e-Nabawi_During_Sunrise_May_2016.jpg"
	},
	{
		"id": "isl-mawlid-05",
		"category": "mawlid",
		"kind": "image",
		"title": "المسجد النبوي الشريف والقبة الخضراء 5",
		"subtitle": "Masjid-Al-Nabawi Madinah",
		"keywords": [
			"المولد النبوي",
			"المولد النبوي",
			"Masjid-Al-Nabawi Madinah"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Masjid-Al-Nabawi_Madinah.jpg/960px-Masjid-Al-Nabawi_Madinah.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Masjid-Al-Nabawi_Madinah.jpg",
		"width": 4928,
		"height": 3280,
		"sizeBytes": 9481175,
		"license": "CC BY-SA 4.0",
		"artist": "HUTA Group photographer",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AMasjid-Al-Nabawi_Madinah.jpg"
	},
	{
		"id": "isl-mawlid-06",
		"category": "mawlid",
		"kind": "image",
		"title": "المسجد النبوي الشريف والقبة الخضراء 6",
		"subtitle": "Medina Hoff (Südostecke) der heiligen Moschee mit dem Garten der Fâṭme. ",
		"keywords": [
			"المولد النبوي",
			"المولد النبوي",
			"Medina Hoff (Südostecke) der heiligen Moschee mit dem Garten der Fâṭme. LCCN2002715729"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Medina_Hoff_%28S%C3%BCdostecke%29_der_heiligen_Moschee_mit_dem_Garten_der_F%C3%A2%E1%B9%ADme._LCCN2002715729.jpg/960px-Medina_Hoff_%28S%C3%BCdostecke%29_der_heiligen_Moschee_mit_dem_Garten_der_F%C3%A2%E1%B9%ADme._LCCN2002715729.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0f/Medina_Hoff_%28S%C3%BCdostecke%29_der_heiligen_Moschee_mit_dem_Garten_der_F%C3%A2%E1%B9%ADme._LCCN2002715729.jpg",
		"width": 1024,
		"height": 719,
		"sizeBytes": 395549,
		"license": "Public domain",
		"artist": "Moritz, B. (Bernhard), 1859-1939.",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AMedina_Hoff_(S%C3%BCdostecke)_der_heiligen_Moschee_mit_dem_Garten_der_F%C3%A2%E1%B9%ADme._LCCN2002715729.jpg"
	},
	{
		"id": "isl-mawlid-07",
		"category": "mawlid",
		"kind": "image",
		"title": "المسجد النبوي الشريف والقبة الخضراء 7",
		"subtitle": "Khalili Collection Hajj and Arts of Pilgrimage txt-0373",
		"keywords": [
			"المولد النبوي",
			"المولد النبوي",
			"Khalili Collection Hajj and Arts of Pilgrimage txt-0373"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_txt-0373.jpg/960px-Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_txt-0373.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/71/Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_txt-0373.jpg",
		"width": 1920,
		"height": 2508,
		"sizeBytes": 1538403,
		"license": "CC BY-SA 3.0 igo",
		"artist": "Khalili Collections",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AKhalili_Collection_Hajj_and_Arts_of_Pilgrimage_txt-0373.jpg"
	},
	{
		"id": "isl-mawlid-08",
		"category": "mawlid",
		"kind": "image",
		"title": "المسجد النبوي الشريف والقبة الخضراء 8",
		"subtitle": "Al-Masjid an Nabawi",
		"keywords": [
			"المولد النبوي",
			"المولد النبوي",
			"Al-Masjid an Nabawi"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Al-Masjid_an_Nabawi.jpg/960px-Al-Masjid_an_Nabawi.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Al-Masjid_an_Nabawi.jpg",
		"width": 1944,
		"height": 2896,
		"sizeBytes": 3417311,
		"license": "CC BY 4.0",
		"artist": "Meshari Alawfi",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAl-Masjid_an_Nabawi.jpg"
	},
	{
		"id": "isl-mawlid-09",
		"category": "mawlid",
		"kind": "image",
		"title": "المسجد النبوي الشريف والقبة الخضراء 9",
		"subtitle": "Khalili Collection Hajj and Arts of Pilgrimage arc.pp 0211.02",
		"keywords": [
			"المولد النبوي",
			"المولد النبوي",
			"Khalili Collection Hajj and Arts of Pilgrimage arc.pp 0211.02"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.pp_0211.02.jpg/960px-Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.pp_0211.02.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/50/Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.pp_0211.02.jpg",
		"width": 4672,
		"height": 2500,
		"sizeBytes": 524483,
		"license": "CC BY-SA 3.0 igo",
		"artist": "Khalili Collections",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AKhalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.pp_0211.02.jpg"
	},
	{
		"id": "isl-mawlid-10",
		"category": "mawlid",
		"kind": "image",
		"title": "المسجد النبوي الشريف والقبة الخضراء 10",
		"subtitle": "Khalili Collection Hajj and Arts of Pilgrimage arc.pp 0211.09",
		"keywords": [
			"المولد النبوي",
			"المولد النبوي",
			"Khalili Collection Hajj and Arts of Pilgrimage arc.pp 0211.09"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.pp_0211.09.jpg/960px-Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.pp_0211.09.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d7/Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.pp_0211.09.jpg",
		"width": 3458,
		"height": 2500,
		"sizeBytes": 381139,
		"license": "CC BY-SA 3.0 igo",
		"artist": "Khalili Collections",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AKhalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.pp_0211.09.jpg"
	},
	{
		"id": "isl-hijrah-01",
		"category": "hijrah",
		"kind": "image",
		"title": "المدينة المنورة ومسجد قباء 1",
		"subtitle": "Front Quba Mosque",
		"keywords": [
			"الهجرة النبوية",
			"الهجرة",
			"Front Quba Mosque"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Front_Quba_Mosque.JPG/960px-Front_Quba_Mosque.JPG",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/23/Front_Quba_Mosque.JPG",
		"width": 1632,
		"height": 1232,
		"sizeBytes": 359438,
		"license": "CC BY-SA 3.0",
		"artist": "Shipmaster",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AFront_Quba_Mosque.JPG"
	},
	{
		"id": "isl-hijrah-02",
		"category": "hijrah",
		"kind": "image",
		"title": "المدينة المنورة ومسجد قباء 2",
		"subtitle": "Masjid al-Quba",
		"keywords": [
			"الهجرة النبوية",
			"الهجرة",
			"Masjid al-Quba"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/8/88/Masjid_al-Quba.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/88/Masjid_al-Quba.jpg",
		"width": 810,
		"height": 589,
		"sizeBytes": 60886,
		"license": "CC BY-SA 3.0",
		"artist": "Abdelrhman 1990",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AMasjid_al-Quba.jpg"
	},
	{
		"id": "isl-hijrah-03",
		"category": "hijrah",
		"kind": "image",
		"title": "المدينة المنورة ومسجد قباء 3",
		"subtitle": "MQuba 091109-0146",
		"keywords": [
			"الهجرة النبوية",
			"الهجرة",
			"MQuba 091109-0146"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/MQuba_091109-0146.jpg/960px-MQuba_091109-0146.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/92/MQuba_091109-0146.jpg",
		"width": 1e3,
		"height": 699,
		"sizeBytes": 513823,
		"license": "CC BY-SA 3.0",
		"artist": "Wibowo Djatmiko ( Wie146 )",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AMQuba_091109-0146.jpg"
	},
	{
		"id": "isl-hijrah-04",
		"category": "hijrah",
		"kind": "image",
		"title": "المدينة المنورة ومسجد قباء 4",
		"subtitle": "Masjid khuba puram",
		"keywords": [
			"الهجرة النبوية",
			"الهجرة",
			"Masjid khuba puram"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Masjid_khuba_puram.JPG/960px-Masjid_khuba_puram.JPG",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/df/Masjid_khuba_puram.JPG",
		"width": 2048,
		"height": 1536,
		"sizeBytes": 800685,
		"license": "CC BY-SA 2.5",
		"artist": "Bluemangoa2z at ml.wikipedia",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AMasjid_khuba_puram.JPG"
	},
	{
		"id": "isl-hijrah-05",
		"category": "hijrah",
		"kind": "image",
		"title": "المدينة المنورة ومسجد قباء 5",
		"subtitle": "Masjid khuba",
		"keywords": [
			"الهجرة النبوية",
			"الهجرة",
			"Masjid khuba"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Masjid_khuba.JPG/960px-Masjid_khuba.JPG",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Masjid_khuba.JPG",
		"width": 2048,
		"height": 1536,
		"sizeBytes": 787904,
		"license": "CC BY-SA 2.5",
		"artist": "Bluemangoa2z at Malayalam Wikipedia",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AMasjid_khuba.JPG"
	},
	{
		"id": "isl-hijrah-06",
		"category": "hijrah",
		"kind": "image",
		"title": "المدينة المنورة ومسجد قباء 6",
		"subtitle": "Masjid quba",
		"keywords": [
			"الهجرة النبوية",
			"الهجرة",
			"Masjid quba"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Masjid_quba.JPG/960px-Masjid_quba.JPG",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b1/Masjid_quba.JPG",
		"width": 5184,
		"height": 3456,
		"sizeBytes": 5520287,
		"license": "CC BY-SA 3.0",
		"artist": "Imansafinas",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AMasjid_quba.JPG"
	},
	{
		"id": "isl-hijrah-07",
		"category": "hijrah",
		"kind": "image",
		"title": "المدينة المنورة ومسجد قباء 7",
		"subtitle": "Masjid al-Quba (6171318123)",
		"keywords": [
			"الهجرة النبوية",
			"الهجرة",
			"Masjid al-Quba (6171318123)"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Masjid_al-Quba_%286171318123%29.jpg/960px-Masjid_al-Quba_%286171318123%29.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/aa/Masjid_al-Quba_%286171318123%29.jpg",
		"width": 3769,
		"height": 2157,
		"sizeBytes": 4097831,
		"license": "CC BY 2.0",
		"artist": "Basheer Olakara",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AMasjid_al-Quba_(6171318123).jpg"
	},
	{
		"id": "isl-hijrah-08",
		"category": "hijrah",
		"kind": "image",
		"title": "المدينة المنورة ومسجد قباء 8",
		"subtitle": "MadinaMosque",
		"keywords": [
			"الهجرة النبوية",
			"الهجرة",
			"MadinaMosque"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/MadinaMosque.JPG/960px-MadinaMosque.JPG",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4d/MadinaMosque.JPG",
		"width": 1919,
		"height": 1400,
		"sizeBytes": 706176,
		"license": "CC BY-SA 4.0",
		"artist": "Aboluay",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AMadinaMosque.JPG"
	},
	{
		"id": "isl-hijrah-09",
		"category": "hijrah",
		"kind": "image",
		"title": "المدينة المنورة ومسجد قباء 9",
		"subtitle": "Mosquée 2017",
		"keywords": [
			"الهجرة النبوية",
			"الهجرة",
			"Mosquée 2017"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Mosqu%C3%A9e_2017.jpg/960px-Mosqu%C3%A9e_2017.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/af/Mosqu%C3%A9e_2017.jpg",
		"width": 2560,
		"height": 1920,
		"sizeBytes": 839070,
		"license": "CC BY-SA 4.0",
		"artist": "MAZARI Fadhila",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AMosqu%C3%A9e_2017.jpg"
	},
	{
		"id": "isl-hijrah-10",
		"category": "hijrah",
		"kind": "image",
		"title": "المدينة المنورة ومسجد قباء 10",
		"subtitle": "Masjid Quba MADİNAH - panoramio",
		"keywords": [
			"الهجرة النبوية",
			"الهجرة",
			"Masjid Quba MADİNAH - panoramio"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Masjid_Quba_MAD%C4%B0NAH_-_panoramio.jpg/960px-Masjid_Quba_MAD%C4%B0NAH_-_panoramio.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0b/Masjid_Quba_MAD%C4%B0NAH_-_panoramio.jpg",
		"width": 1280,
		"height": 960,
		"sizeBytes": 584524,
		"license": "CC BY-SA 3.0",
		"artist": "collage bird's eye v…",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AMasjid_Quba_MAD%C4%B0NAH_-_panoramio.jpg"
	},
	{
		"id": "isl-isra-01",
		"category": "isra",
		"kind": "image",
		"title": "المسجد الأقصى وقبة الصخرة 1",
		"subtitle": "Cladding panel, al-Aqsa Mosque, c. 715, Jerusalem",
		"keywords": [
			"الإسراء والمعراج",
			"الإسراء والمعراج",
			"Cladding panel, al-Aqsa Mosque, c. 715, Jerusalem"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Cladding_panel%2C_al-Aqsa_Mosque%2C_c._715%2C_Jerusalem.jpg/960px-Cladding_panel%2C_al-Aqsa_Mosque%2C_c._715%2C_Jerusalem.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/20/Cladding_panel%2C_al-Aqsa_Mosque%2C_c._715%2C_Jerusalem.jpg",
		"width": 1856,
		"height": 2304,
		"sizeBytes": 3271342,
		"license": "CC BY-SA 4.0",
		"artist": "Gennadii Saus i Segura",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ACladding_panel%2C_al-Aqsa_Mosque%2C_c._715%2C_Jerusalem.jpg"
	},
	{
		"id": "isl-isra-02",
		"category": "isra",
		"kind": "image",
		"title": "المسجد الأقصى وقبة الصخرة 2",
		"subtitle": "Vegetal cladding panel, from Jerusalem, al-Aqsa Mosque, c. 715, Jerusale",
		"keywords": [
			"الإسراء والمعراج",
			"الإسراء والمعراج",
			"Vegetal cladding panel, from Jerusalem, al-Aqsa Mosque, c. 715, Jerusalem"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Vegetal_cladding_panel%2C_from_Jerusalem%2C_al-Aqsa_Mosque%2C_c._715%2C_Jerusalem.jpg/960px-Vegetal_cladding_panel%2C_from_Jerusalem%2C_al-Aqsa_Mosque%2C_c._715%2C_Jerusalem.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0d/Vegetal_cladding_panel%2C_from_Jerusalem%2C_al-Aqsa_Mosque%2C_c._715%2C_Jerusalem.jpg",
		"width": 1856,
		"height": 2304,
		"sizeBytes": 3275194,
		"license": "CC BY-SA 4.0",
		"artist": "Gennadii Saus i Segura",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AVegetal_cladding_panel%2C_from_Jerusalem%2C_al-Aqsa_Mosque%2C_c._715%2C_Jerusalem.jpg"
	},
	{
		"id": "isl-isra-03",
		"category": "isra",
		"kind": "image",
		"title": "المسجد الأقصى وقبة الصخرة 3",
		"subtitle": "شاهنشاه در حال زیارت اماکن متبرکه بیت‌المقدس",
		"keywords": [
			"الإسراء والمعراج",
			"الإسراء والمعراج",
			"شاهنشاه در حال زیارت اماکن متبرکه بیت‌المقدس"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/%D8%B4%D8%A7%D9%87%D9%86%D8%B4%D8%A7%D9%87_%D8%AF%D8%B1_%D8%AD%D8%A7%D9%84_%D8%B2%DB%8C%D8%A7%D8%B1%D8%AA_%D8%A7%D9%85%D8%A7%DA%A9%D9%86_%D9%85%D8%AA%D8%A8%D8%B1%DA%A9%D9%87_%D8%A8%DB%8C%D8%AA%E2%80%8C%D8%A7%D9%84%D9%85%D9%82%D8%AF%D8%B3.jpg/960px-%D8%B4%D8%A7%D9%87%D9%86%D8%B4%D8%A7%D9%87_%D8%AF%D8%B1_%D8%AD%D8%A7%D9%84_%D8%B2%DB%8C%D8%A7%D8%B1%D8%AA_%D8%A7%D9%85%D8%A7%DA%A9%D9%86_%D9%85%D8%AA%D8%A8%D8%B1%DA%A9%D9%87_%D8%A8%DB%8C%D8%AA%E2%80%8C%D8%A7%D9%84%D9%85%D9%82%D8%AF%D8%B3.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fd/%D8%B4%D8%A7%D9%87%D9%86%D8%B4%D8%A7%D9%87_%D8%AF%D8%B1_%D8%AD%D8%A7%D9%84_%D8%B2%DB%8C%D8%A7%D8%B1%D8%AA_%D8%A7%D9%85%D8%A7%DA%A9%D9%86_%D9%85%D8%AA%D8%A8%D8%B1%DA%A9%D9%87_%D8%A8%DB%8C%D8%AA%E2%80%8C%D8%A7%D9%84%D9%85%D9%82%D8%AF%D8%B3.jpg",
		"width": 2639,
		"height": 3460,
		"sizeBytes": 772754,
		"license": "Public domain",
		"artist": "Unknown author Unknown author",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A%D8%B4%D8%A7%D9%87%D9%86%D8%B4%D8%A7%D9%87_%D8%AF%D8%B1_%D8%AD%D8%A7%D9%84_%D8%B2%DB%8C%D8%A7%D8%B1%D8%AA_%D8%A7%D9%85%D8%A7%DA%A9%D9%86_%D9%85%D8%AA%D8%A8%D8%B1%DA%A9%D9%87_%D8%A8%DB%8C%D8%AA%E2%80%8C%D8%A7%D9%84%D9%85%D9%82%D8%AF%D8%B3.jpg"
	},
	{
		"id": "isl-isra-04",
		"category": "isra",
		"kind": "image",
		"title": "المسجد الأقصى وقبة الصخرة 4",
		"subtitle": "Dome of the Rock 2022",
		"keywords": [
			"الإسراء والمعراج",
			"الإسراء والمعراج",
			"Dome of the Rock 2022"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Dome_of_the_Rock_2022.jpg/960px-Dome_of_the_Rock_2022.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/22/Dome_of_the_Rock_2022.jpg",
		"width": 4032,
		"height": 3024,
		"sizeBytes": 2485294,
		"license": "CC BY 4.0",
		"artist": "Middle East Minorities",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ADome_of_the_Rock_2022.jpg"
	},
	{
		"id": "isl-isra-05",
		"category": "isra",
		"kind": "image",
		"title": "المسجد الأقصى وقبة الصخرة 5",
		"subtitle": "Western Wall plaza and Dome of the Rock from above 2022",
		"keywords": [
			"الإسراء والمعراج",
			"الإسراء والمعراج",
			"Western Wall plaza and Dome of the Rock from above 2022"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Western_Wall_plaza_and_Dome_of_the_Rock_from_above_2022.jpg/960px-Western_Wall_plaza_and_Dome_of_the_Rock_from_above_2022.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Western_Wall_plaza_and_Dome_of_the_Rock_from_above_2022.jpg",
		"width": 3983,
		"height": 2987,
		"sizeBytes": 2900957,
		"license": "CC BY 4.0",
		"artist": "Middle East Minorities",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AWestern_Wall_plaza_and_Dome_of_the_Rock_from_above_2022.jpg"
	},
	{
		"id": "isl-isra-06",
		"category": "isra",
		"kind": "image",
		"title": "المسجد الأقصى وقبة الصخرة 6",
		"subtitle": "Dome of the Rock and Dome of the Chain 2022",
		"keywords": [
			"الإسراء والمعراج",
			"الإسراء والمعراج",
			"Dome of the Rock and Dome of the Chain 2022"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Dome_of_the_Rock_and_Dome_of_the_Chain_2022.jpg/960px-Dome_of_the_Rock_and_Dome_of_the_Chain_2022.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/60/Dome_of_the_Rock_and_Dome_of_the_Chain_2022.jpg",
		"width": 3918,
		"height": 2457,
		"sizeBytes": 2333802,
		"license": "CC BY 4.0",
		"artist": "Middle East Minorities",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ADome_of_the_Rock_and_Dome_of_the_Chain_2022.jpg"
	},
	{
		"id": "isl-isra-07",
		"category": "isra",
		"kind": "image",
		"title": "المسجد الأقصى وقبة الصخرة 7",
		"subtitle": "Arches and Dome of the Rock Jerusalem 2022",
		"keywords": [
			"الإسراء والمعراج",
			"الإسراء والمعراج",
			"Arches and Dome of the Rock Jerusalem 2022"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Arches_and_Dome_of_the_Rock_Jerusalem_2022.jpg/960px-Arches_and_Dome_of_the_Rock_Jerusalem_2022.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/08/Arches_and_Dome_of_the_Rock_Jerusalem_2022.jpg",
		"width": 4032,
		"height": 3024,
		"sizeBytes": 2262762,
		"license": "CC BY 4.0",
		"artist": "Middle East Minorities",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AArches_and_Dome_of_the_Rock_Jerusalem_2022.jpg"
	},
	{
		"id": "isl-isra-08",
		"category": "isra",
		"kind": "image",
		"title": "المسجد الأقصى وقبة الصخرة 8",
		"subtitle": "2014-06 East Jerusalem 090 (14936890061)",
		"keywords": [
			"الإسراء والمعراج",
			"الإسراء والمعراج",
			"2014-06 East Jerusalem 090 (14936890061)"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/2014-06_East_Jerusalem_090_%2814936890061%29.jpg/960px-2014-06_East_Jerusalem_090_%2814936890061%29.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f6/2014-06_East_Jerusalem_090_%2814936890061%29.jpg",
		"width": 4752,
		"height": 3168,
		"sizeBytes": 19143728,
		"license": "CC BY-SA 2.0",
		"artist": "Edmund Gall",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A2014-06_East_Jerusalem_090_(14936890061).jpg"
	},
	{
		"id": "isl-isra-09",
		"category": "isra",
		"kind": "image",
		"title": "المسجد الأقصى وقبة الصخرة 9",
		"subtitle": "106339 the old city of jerusalem PikiWiki Israel",
		"keywords": [
			"الإسراء والمعراج",
			"الإسراء والمعراج",
			"106339 the old city of jerusalem PikiWiki Israel"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/106339_the_old_city_of_jerusalem_PikiWiki_Israel.jpg/960px-106339_the_old_city_of_jerusalem_PikiWiki_Israel.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d1/106339_the_old_city_of_jerusalem_PikiWiki_Israel.jpg",
		"width": 2338,
		"height": 1559,
		"sizeBytes": 1187342,
		"license": "CC BY 2.5",
		"artist": "זאב שטיין",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A106339_the_old_city_of_jerusalem_PikiWiki_Israel.jpg"
	},
	{
		"id": "isl-isra-10",
		"category": "isra",
		"kind": "image",
		"title": "المسجد الأقصى وقبة الصخرة 10",
		"subtitle": "20171019 125603 October 2017 in Jerusalem",
		"keywords": [
			"الإسراء والمعراج",
			"الإسراء والمعراج",
			"20171019 125603 October 2017 in Jerusalem"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/20171019_125603_October_2017_in_Jerusalem.jpg/960px-20171019_125603_October_2017_in_Jerusalem.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5b/20171019_125603_October_2017_in_Jerusalem.jpg",
		"width": 4608,
		"height": 2592,
		"sizeBytes": 4478351,
		"license": "CC0",
		"artist": "Rakoon",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A20171019_125603_October_2017_in_Jerusalem.jpg"
	},
	{
		"id": "isl-friday-01",
		"category": "friday",
		"kind": "motion",
		"title": "رحاب المساجد الجامعة يوم الجمعة 1",
		"subtitle": "Al Azhar Mosque (2346942587)",
		"keywords": [
			"يوم الجمعة",
			"الجمعة",
			"Al Azhar Mosque (2346942587)"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Al_Azhar_Mosque_%282346942587%29.jpg/960px-Al_Azhar_Mosque_%282346942587%29.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/ac/Al_Azhar_Mosque_%282346942587%29.jpg",
		"width": 2304,
		"height": 3034,
		"sizeBytes": 7518734,
		"license": "CC BY 2.0",
		"artist": "Francisco Anzola",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAl_Azhar_Mosque_(2346942587).jpg"
	},
	{
		"id": "isl-friday-02",
		"category": "friday",
		"kind": "image",
		"title": "رحاب المساجد الجامعة يوم الجمعة 2",
		"subtitle": "Al-Azhar Mosque 01",
		"keywords": [
			"يوم الجمعة",
			"الجمعة",
			"Al-Azhar Mosque 01"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Al-Azhar_Mosque_01.jpg/960px-Al-Azhar_Mosque_01.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/26/Al-Azhar_Mosque_01.jpg",
		"width": 1500,
		"height": 829,
		"sizeBytes": 732328,
		"license": "CC BY-SA 4.0",
		"artist": "Ahmedalbadawy",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAl-Azhar_Mosque_01.jpg"
	},
	{
		"id": "isl-friday-03",
		"category": "friday",
		"kind": "image",
		"title": "رحاب المساجد الجامعة يوم الجمعة 3",
		"subtitle": "Al Azhar Al Sharif mosque and university, Minaret of Qunsah al Ghuri on ",
		"keywords": [
			"يوم الجمعة",
			"الجمعة",
			"Al Azhar Al Sharif mosque and university, Minaret of Qunsah al Ghuri on the right (14608637098)"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Al_Azhar_Al_Sharif_mosque_and_university%2C_Minaret_of_Qunsah_al_Ghuri_on_the_right_%2814608637098%29.jpg/960px-Al_Azhar_Al_Sharif_mosque_and_university%2C_Minaret_of_Qunsah_al_Ghuri_on_the_right_%2814608637098%29.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b0/Al_Azhar_Al_Sharif_mosque_and_university%2C_Minaret_of_Qunsah_al_Ghuri_on_the_right_%2814608637098%29.jpg",
		"width": 4288,
		"height": 2848,
		"sizeBytes": 1706147,
		"license": "CC BY 2.0",
		"artist": "Jorge Láscar from Melbourne, Australia",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAl_Azhar_Al_Sharif_mosque_and_university%2C_Minaret_of_Qunsah_al_Ghuri_on_the_right_(14608637098).jpg"
	},
	{
		"id": "isl-friday-04",
		"category": "friday",
		"kind": "image",
		"title": "رحاب المساجد الجامعة يوم الجمعة 4",
		"subtitle": "Al Azhar Al Sharif Mosque and university - al-Ghuri double-finail minare",
		"keywords": [
			"يوم الجمعة",
			"الجمعة",
			"Al Azhar Al Sharif Mosque and university - al-Ghuri double-finail minaret on the right (14795273695)"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Al_Azhar_Al_Sharif_Mosque_and_university_-_al-Ghuri_double-finail_minaret_on_the_right_%2814795273695%29.jpg/960px-Al_Azhar_Al_Sharif_Mosque_and_university_-_al-Ghuri_double-finail_minaret_on_the_right_%2814795273695%29.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6f/Al_Azhar_Al_Sharif_Mosque_and_university_-_al-Ghuri_double-finail_minaret_on_the_right_%2814795273695%29.jpg",
		"width": 4057,
		"height": 2695,
		"sizeBytes": 860212,
		"license": "CC BY 2.0",
		"artist": "Jorge Láscar from Melbourne, Australia",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAl_Azhar_Al_Sharif_Mosque_and_university_-_al-Ghuri_double-finail_minaret_on_the_right_(14795273695).jpg"
	},
	{
		"id": "isl-friday-05",
		"category": "friday",
		"kind": "image",
		"title": "رحاب المساجد الجامعة يوم الجمعة 5",
		"subtitle": "Al Azhar Al Sharif mosque and university (14608567479)",
		"keywords": [
			"يوم الجمعة",
			"الجمعة",
			"Al Azhar Al Sharif mosque and university (14608567479)"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Al_Azhar_Al_Sharif_mosque_and_university_%2814608567479%29.jpg/960px-Al_Azhar_Al_Sharif_mosque_and_university_%2814608567479%29.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/83/Al_Azhar_Al_Sharif_mosque_and_university_%2814608567479%29.jpg",
		"width": 4288,
		"height": 2848,
		"sizeBytes": 1246509,
		"license": "CC BY 2.0",
		"artist": "Jorge Láscar from Melbourne, Australia",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAl_Azhar_Al_Sharif_mosque_and_university_(14608567479).jpg"
	},
	{
		"id": "isl-friday-06",
		"category": "friday",
		"kind": "image",
		"title": "رحاب المساجد الجامعة يوم الجمعة 6",
		"subtitle": "Al-Azhar mosque",
		"keywords": [
			"يوم الجمعة",
			"الجمعة",
			"Al-Azhar mosque"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Al-Azhar_mosque.jpg/960px-Al-Azhar_mosque.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/7f/Al-Azhar_mosque.jpg",
		"width": 3968,
		"height": 2976,
		"sizeBytes": 5019625,
		"license": "CC BY-SA 4.0",
		"artist": "Ashashyou",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAl-Azhar_mosque.jpg"
	},
	{
		"id": "isl-friday-07",
		"category": "friday",
		"kind": "image",
		"title": "رحاب المساجد الجامعة يوم الجمعة 7",
		"subtitle": "Al Azhar Mosque",
		"keywords": [
			"يوم الجمعة",
			"الجمعة",
			"Al Azhar Mosque"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Al_Azhar_Mosque.jpg/960px-Al_Azhar_Mosque.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/69/Al_Azhar_Mosque.jpg",
		"width": 2841,
		"height": 4261,
		"sizeBytes": 2117785,
		"license": "CC BY-SA 4.0",
		"artist": "Ahmed Yousry Mahfouz",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAl_Azhar_Mosque.jpg"
	},
	{
		"id": "isl-friday-08",
		"category": "friday",
		"kind": "image",
		"title": "رحاب المساجد الجامعة يوم الجمعة 8",
		"subtitle": "Al-azhar floor plan",
		"keywords": [
			"يوم الجمعة",
			"الجمعة",
			"Al-azhar floor plan"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Al-azhar_floor_plan.jpg/960px-Al-azhar_floor_plan.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/42/Al-azhar_floor_plan.jpg",
		"width": 993,
		"height": 925,
		"sizeBytes": 194076,
		"license": "CC BY-SA 4.0",
		"artist": "Original: Nableezy Modifications: Robert Prazeres",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAl-azhar_floor_plan.jpg"
	},
	{
		"id": "isl-friday-09",
		"category": "friday",
		"kind": "image",
		"title": "رحاب المساجد الجامعة يوم الجمعة 9",
		"subtitle": "Al-Azhar Mosque (8)",
		"keywords": [
			"يوم الجمعة",
			"الجمعة",
			"Al-Azhar Mosque (8)"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Al-Azhar_Mosque_%288%29.jpg/960px-Al-Azhar_Mosque_%288%29.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/74/Al-Azhar_Mosque_%288%29.jpg",
		"width": 2161,
		"height": 3240,
		"sizeBytes": 4136954,
		"license": "CC BY-SA 4.0",
		"artist": "Myousry6666",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAl-Azhar_Mosque_(8).jpg"
	},
	{
		"id": "isl-friday-10",
		"category": "friday",
		"kind": "image",
		"title": "رحاب المساجد الجامعة يوم الجمعة 10",
		"subtitle": "Al-Azhar roof view DSCF5473",
		"keywords": [
			"يوم الجمعة",
			"الجمعة",
			"Al-Azhar roof view DSCF5473"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Al-Azhar_roof_view_DSCF5473.jpg/960px-Al-Azhar_roof_view_DSCF5473.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/55/Al-Azhar_roof_view_DSCF5473.jpg",
		"width": 4608,
		"height": 3456,
		"sizeBytes": 2075819,
		"license": "CC BY-SA 4.0",
		"artist": "R Prazeres",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAl-Azhar_roof_view_DSCF5473.jpg"
	},
	{
		"id": "isl-other-01",
		"category": "other",
		"kind": "image",
		"title": "زخارف ومآذن وخط عربي أصيل 1",
		"subtitle": "Arabic-Cup-Syria",
		"keywords": [
			"مناسبات إسلامية أخرى",
			"مناسبات",
			"Arabic-Cup-Syria"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Arabic-Cup-Syria.JPG/960px-Arabic-Cup-Syria.JPG",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a7/Arabic-Cup-Syria.JPG",
		"width": 1536,
		"height": 2048,
		"sizeBytes": 1252608,
		"license": "Public domain",
		"artist": "Wikimedia Commons",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AArabic-Cup-Syria.JPG"
	},
	{
		"id": "isl-other-02",
		"category": "other",
		"kind": "image",
		"title": "زخارف ومآذن وخط عربي أصيل 2",
		"subtitle": "Arabic-writing",
		"keywords": [
			"مناسبات إسلامية أخرى",
			"مناسبات",
			"Arabic-writing"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Arabic-writing.JPG/960px-Arabic-writing.JPG",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3f/Arabic-writing.JPG",
		"width": 2048,
		"height": 1536,
		"sizeBytes": 1471827,
		"license": "Public domain",
		"artist": "Wikimedia Commons",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AArabic-writing.JPG"
	},
	{
		"id": "isl-other-03",
		"category": "other",
		"kind": "image",
		"title": "زخارف ومآذن وخط عربي أصيل 3",
		"subtitle": "Allah-o-akbar-1",
		"keywords": [
			"مناسبات إسلامية أخرى",
			"مناسبات",
			"Allah-o-akbar-1"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Allah-o-akbar-1.jpg/960px-Allah-o-akbar-1.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e5/Allah-o-akbar-1.jpg",
		"width": 1280,
		"height": 1024,
		"sizeBytes": 173980,
		"license": "Public domain",
		"artist": "Muhammadusmanbashir",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAllah-o-akbar-1.jpg"
	},
	{
		"id": "isl-other-04",
		"category": "other",
		"kind": "image",
		"title": "زخارف ومآذن وخط عربي أصيل 4",
		"subtitle": "Abdurrahman Hilmi - Meşk (calligraphy exercise) - Google Art Project",
		"keywords": [
			"مناسبات إسلامية أخرى",
			"مناسبات",
			"Abdurrahman Hilmi - Meşk (calligraphy exercise) - Google Art Project"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Abdurrahman_Hilmi_-_Me%C5%9Fk_%28calligraphy_exercise%29_-_Google_Art_Project.jpg/960px-Abdurrahman_Hilmi_-_Me%C5%9Fk_%28calligraphy_exercise%29_-_Google_Art_Project.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/74/Abdurrahman_Hilmi_-_Me%C5%9Fk_%28calligraphy_exercise%29_-_Google_Art_Project.jpg",
		"width": 2601,
		"height": 1823,
		"sizeBytes": 1936467,
		"license": "Public domain",
		"artist": "Abdurrahman Hilmi 1805 Details on Google Art Project",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAbdurrahman_Hilmi_-_Me%C5%9Fk_(calligraphy_exercise)_-_Google_Art_Project.jpg"
	},
	{
		"id": "isl-other-05",
		"category": "other",
		"kind": "image",
		"title": "زخارف ومآذن وخط عربي أصيل 5",
		"subtitle": "11th Century Calligraphy",
		"keywords": [
			"مناسبات إسلامية أخرى",
			"مناسبات",
			"11th Century Calligraphy"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/11th_Century_Calligraphy.jpg/960px-11th_Century_Calligraphy.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/21/11th_Century_Calligraphy.jpg",
		"width": 1e3,
		"height": 750,
		"sizeBytes": 124088,
		"license": "CC BY 2.0",
		"artist": "Hussein Alazaat",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A11th_Century_Calligraphy.jpg"
	},
	{
		"id": "isl-other-06",
		"category": "other",
		"kind": "image",
		"title": "زخارف ومآذن وخط عربي أصيل 6",
		"subtitle": "3 57f164e4e53a250b04a756e2 copy",
		"keywords": [
			"مناسبات إسلامية أخرى",
			"مناسبات",
			"3 57f164e4e53a250b04a756e2 copy"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/3_57f164e4e53a250b04a756e2_copy.jpg/960px-3_57f164e4e53a250b04a756e2_copy.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/66/3_57f164e4e53a250b04a756e2_copy.jpg",
		"width": 3e3,
		"height": 1547,
		"sizeBytes": 1810856,
		"license": "CC BY-SA 4.0",
		"artist": "محمد علمي",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A3_57f164e4e53a250b04a756e2_copy.jpg"
	},
	{
		"id": "isl-other-07",
		"category": "other",
		"kind": "image",
		"title": "زخارف ومآذن وخط عربي أصيل 7",
		"subtitle": "Arabic calligraphy in calendar 03",
		"keywords": [
			"مناسبات إسلامية أخرى",
			"مناسبات",
			"Arabic calligraphy in calendar 03"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Arabic_calligraphy_in_calendar_03.jpg/960px-Arabic_calligraphy_in_calendar_03.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6f/Arabic_calligraphy_in_calendar_03.jpg",
		"width": 3096,
		"height": 3469,
		"sizeBytes": 8091913,
		"license": "CC BY-SA 4.0",
		"artist": "কামরুল ইসলাম শাহীন",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AArabic_calligraphy_in_calendar_03.jpg"
	},
	{
		"id": "isl-other-08",
		"category": "other",
		"kind": "image",
		"title": "زخارف ومآذن وخط عربي أصيل 8",
		"subtitle": "Arabic calligraphy in calendar 02",
		"keywords": [
			"مناسبات إسلامية أخرى",
			"مناسبات",
			"Arabic calligraphy in calendar 02"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Arabic_calligraphy_in_calendar_02.jpg/960px-Arabic_calligraphy_in_calendar_02.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d9/Arabic_calligraphy_in_calendar_02.jpg",
		"width": 3241,
		"height": 3514,
		"sizeBytes": 8194029,
		"license": "CC BY-SA 4.0",
		"artist": "কামরুল ইসলাম শাহীন",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AArabic_calligraphy_in_calendar_02.jpg"
	},
	{
		"id": "isl-other-09",
		"category": "other",
		"kind": "image",
		"title": "زخارف ومآذن وخط عربي أصيل 9",
		"subtitle": "Arabic calligraphy in calendar 01",
		"keywords": [
			"مناسبات إسلامية أخرى",
			"مناسبات",
			"Arabic calligraphy in calendar 01"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Arabic_calligraphy_in_calendar_01.jpg/960px-Arabic_calligraphy_in_calendar_01.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Arabic_calligraphy_in_calendar_01.jpg",
		"width": 3382,
		"height": 3670,
		"sizeBytes": 0x9bfeb2,
		"license": "CC BY-SA 4.0",
		"artist": "কামরুল ইসলাম শাহীন",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AArabic_calligraphy_in_calendar_01.jpg"
	},
	{
		"id": "isl-other-10",
		"category": "other",
		"kind": "image",
		"title": "زخارف ومآذن وخط عربي أصيل 10",
		"subtitle": "Arabic calligraphy in calendar 04",
		"keywords": [
			"مناسبات إسلامية أخرى",
			"مناسبات",
			"Arabic calligraphy in calendar 04"
		],
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Arabic_calligraphy_in_calendar_04.jpg/960px-Arabic_calligraphy_in_calendar_04.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Arabic_calligraphy_in_calendar_04.jpg",
		"width": 3376,
		"height": 3745,
		"sizeBytes": 9132993,
		"license": "CC BY-SA 4.0",
		"artist": "কামরুল ইসলাম শাহীন",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AArabic_calligraphy_in_calendar_04.jpg"
	}
];
// src/components/IslamicOccasionsMediaView.tsx
var import_jsx_runtime = require_jsx_runtime();
var PAGE_SIZE = 24;
function SilentMotionPreview({ item, src }) {
	const canvasRef = import_react.useRef(null);
	const [recording, setRecording] = import_react.useState(false);
	import_react.useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const img = new Image();
		img.crossOrigin = "anonymous";
		let rafId = 0;
		const start = performance.now();
		const particles = Array.from({ length: 24 }, (_, i) => ({
			x: i * 47 % 100,
			y: i * 73 % 100,
			r: 1.5 + i % 3,
			s: .25 + i % 5 * .12
		}));
		const draw = (now) => {
			const t = (now - start) / 1e3;
			const w = canvas.width;
			const h = canvas.height;
			ctx.fillStyle = "#0C231B";
			ctx.fillRect(0, 0, w, h);
			if (img.complete && img.naturalWidth > 0) {
				const scale = 1.05 + Math.sin(t * .4) * .05;
				const dx = Math.sin(t * .28) * 14;
				const dy = Math.cos(t * .22) * 8;
				const dw = w * scale;
				const dh = h * scale;
				ctx.drawImage(img, (w - dw) / 2 + dx, (h - dh) / 2 + dy, dw, dh);
			}
			const grad = ctx.createLinearGradient(0, 0, 0, h);
			grad.addColorStop(0, "rgba(6, 22, 16, 0.25)");
			grad.addColorStop(1, "rgba(6, 22, 16, 0.72)");
			ctx.fillStyle = grad;
			ctx.fillRect(0, 0, w, h);
			for (const p of particles) {
				const px = (p.x + t * p.s * 3) % 100 * (w / 100);
				const py = (100 + p.y - t * p.s * 7) % 100 * (h / 100);
				ctx.beginPath();
				ctx.arc(px, py, p.r, 0, Math.PI * 2);
				ctx.fillStyle = "rgba(242, 214, 139, 0.55)";
				ctx.fill();
			}
			ctx.fillStyle = "#F6E2A6";
			ctx.font = "bold 26px \"IBM Plex Sans Arabic\", sans-serif";
			ctx.textAlign = "center";
			ctx.fillText(item.title, w / 2, h - 42);
			rafId = requestAnimationFrame(draw);
		};
		img.src = src;
		rafId = requestAnimationFrame(draw);
		return () => cancelAnimationFrame(rafId);
	}, [item.title, src]);
	const handleRecordWebm = () => {
		const canvas = canvasRef.current;
		if (!canvas || typeof MediaRecorder === "undefined") return;
		try {
			const stream = canvas.captureStream(24);
			const recorder = new MediaRecorder(stream, { mimeType: "video/webm" });
			const chunks = [];
			setRecording(true);
			recorder.ondataavailable = (e) => {
				if (e.data.size > 0) chunks.push(e.data);
			};
			recorder.onstop = () => {
				const blob = new Blob(chunks, { type: "video/webm" });
				const url = URL.createObjectURL(blob);
				triggerBrowserSaveFile(url, `${item.id}-silent.webm`);
				window.setTimeout(() => URL.revokeObjectURL(url), 2500);
				setRecording(false);
			};
			recorder.start();
			window.setTimeout(() => recorder.stop(), 5e3);
		} catch {
			setRecording(false);
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("canvas", {
			ref: canvasRef,
			width: 960,
			height: 540,
			className: "w-full rounded-xl bg-[#0C231B]"
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex flex-wrap items-center justify-between gap-2 text-xs text-white/80",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "مقطع مرئي صامت بدون موسيقى (حركة هادئة)" }), typeof MediaRecorder !== "undefined" && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
				type: "button",
				disabled: recording,
				onClick: handleRecordWebm,
				className: "px-3 py-1.5 rounded-lg bg-[#E2C27A] text-[#0E241C] font-bold disabled:opacity-60",
				children: recording ? "جارٍ تسجيل ٥ ثوانٍ..." : "تنزيل فيديو صامت (WebM)"
			})]
		})]
	});
}
function IslamicOccasionsMediaView() {
	const [category, setCategory] = import_react.useState("all");
	const [query, setQuery] = import_react.useState("");
	const [visibleCount, setVisibleCount] = import_react.useState(PAGE_SIZE);
	const [favorites, setFavorites] = import_react.useState(() => loadFavorites("occasion"));
	const [offlineMap, setOfflineMap] = import_react.useState({});
	const [blobUrls, setBlobUrls] = import_react.useState({});
	const [progressMap, setProgressMap] = import_react.useState({});
	const [errorMap, setErrorMap] = import_react.useState({});
	const [previewItem, setPreviewItem] = import_react.useState(null);
	const [toast, setToast] = import_react.useState(null);
	const abortRefs = import_react.useRef({});
	import_react.useEffect(() => {
		listOfflineMediaMap("occasion").then(setOfflineMap);
		return () => {
			Object.values(abortRefs.current).forEach((c) => c.abort());
		};
	}, []);
	import_react.useEffect(() => {
		let cancelled = false;
		const missing = Object.values(offlineMap).filter((rec) => !blobUrls[rec.id]);
		if (missing.length === 0) return;
		(async () => {
			const next = {};
			for (const rec of missing.slice(0, 30)) {
				const b = await getOfflineMediaBlobUrl(rec.url);
				if (b && !cancelled) next[rec.id] = b;
			}
			if (!cancelled && Object.keys(next).length > 0) setBlobUrls((prev) => ({
				...prev,
				...next
			}));
		})();
		return () => {
			cancelled = true;
		};
	}, [offlineMap, blobUrls]);
	const showToast = (msg) => {
		setToast(msg);
		window.setTimeout(() => setToast(null), 2800);
	};
	const filtered = import_react.useMemo(() => {
		const q = query.trim().toLowerCase();
		const favSet = new Set(favorites);
		return ISLAMIC_OCCASION_MEDIA.filter((item) => {
			if (category === "motion" && item.kind !== "motion") return false;
			if (category === "favorites" && !favSet.has(item.id)) return false;
			if (category === "offline" && !offlineMap[item.id]) return false;
			if (category !== "all" && category !== "motion" && category !== "favorites" && category !== "offline" && item.category !== category) return false;
			if (!q) return true;
			return item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q) || item.keywords.some((k) => k.toLowerCase().includes(q));
		});
	}, [
		category,
		query,
		favorites,
		offlineMap
	]);
	const visibleItems = filtered.slice(0, visibleCount);
	const offlineCount = Object.keys(offlineMap).length;
	const motionCount = ISLAMIC_OCCASION_MEDIA.filter((x) => x.kind === "motion").length;
	const handleDownload = async (item) => {
		if (progressMap[item.id]) {
			abortRefs.current[item.id]?.abort();
			delete abortRefs.current[item.id];
			setProgressMap((prev) => {
				const next = { ...prev };
				delete next[item.id];
				return next;
			});
			return;
		}
		const ctrl = new AbortController();
		abortRefs.current[item.id] = ctrl;
		setErrorMap((prev) => {
			const next = { ...prev };
			delete next[item.id];
			return next;
		});
		setProgressMap((prev) => ({
			...prev,
			[item.id]: {
				loadedBytes: 0,
				totalBytes: 0,
				percent: 5
			}
		}));
		try {
			const rec = await downloadMediaOffline({
				id: item.id,
				kind: "occasion",
				title: item.title,
				subtitle: item.subtitle,
				category: item.category,
				url: item.thumbUrl,
				thumbUrl: item.thumbUrl,
				defaultMimeType: "image/jpeg",
				license: item.license,
				artist: item.artist
			}, (p) => setProgressMap((prev) => ({
				...prev,
				[item.id]: p
			})), ctrl.signal);
			setOfflineMap((prev) => ({
				...prev,
				[item.id]: rec
			}));
			const bUrl = await getOfflineMediaBlobUrl(rec.url);
			if (bUrl) setBlobUrls((prev) => ({
				...prev,
				[item.id]: bUrl
			}));
			showToast(`تم حفظ «${item.title}» للعمل دون إنترنت.`);
		} catch (err) {
			if (!ctrl.signal.aborted) setErrorMap((prev) => ({
				...prev,
				[item.id]: err instanceof Error ? err.message : "تعذّر التنزيل."
			}));
		} finally {
			delete abortRefs.current[item.id];
			setProgressMap((prev) => {
				const next = { ...prev };
				delete next[item.id];
				return next;
			});
		}
	};
	const handleDeleteOffline = async (item) => {
		const rec = offlineMap[item.id];
		if (!rec) return;
		await removeOfflineMedia(rec);
		if (blobUrls[item.id]) {
			URL.revokeObjectURL(blobUrls[item.id]);
			setBlobUrls((prev) => {
				const next = { ...prev };
				delete next[item.id];
				return next;
			});
		}
		setOfflineMap((prev) => {
			const next = { ...prev };
			delete next[item.id];
			return next;
		});
		showToast("تم حذف النسخة المحفوظة.");
	};
	const handleSaveToDevice = async (item) => {
		const cached = blobUrls[item.id];
		if (cached) {
			triggerBrowserSaveFile(cached, `${item.id}.jpg`);
			return;
		}
		try {
			const blob = await (await fetch(item.thumbUrl, { mode: "cors" })).blob();
			const tmp = URL.createObjectURL(blob);
			triggerBrowserSaveFile(tmp, `${item.id}.jpg`);
			window.setTimeout(() => URL.revokeObjectURL(tmp), 2e3);
		} catch {
			showToast("تعذّر حفظ الملف — تأكد من الاتصال بالإنترنت.");
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		className: "max-w-6xl mx-auto space-y-6 pb-10",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
				className: "rounded-3xl bg-gradient-to-l from-[#0B261E] via-[#14533C] to-[#1E6A4E] text-white p-6 sm:p-8 border border-[#E2C27A]/35 shadow-lg space-y-3",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "inline-flex items-center gap-2 text-xs font-semibold text-[#F4D996]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Film, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "محتوى مرخّص · بدون موسيقى · تشغيل وتنزيل دون إنترنت" })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
						className: "text-2xl sm:text-3xl font-bold",
						children: "مكتبة المناسبات الإسلامية (١٢٠)"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs sm:text-sm text-white/85 leading-relaxed max-w-3xl",
						children: "١٢٠ مادة مرئية حقيقية ومختلفة تغطي رمضان، ليلة القدر، عيد الفطر، عيد الأضحى، يوم عرفة، العشر من ذي الحجة، المولد النبوي، الهجرة، الإسراء والمعراج، يوم الجمعة، والمناسبات الأخرى — تتضمن صورًا ومشاهد مرئية متحركة صامتة (بدون موسيقى)."
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap gap-2 text-xs pt-1",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "px-3 py-1 rounded-full bg-white/15 border border-white/15 tabular-nums",
								children: [ISLAMIC_OCCASION_MEDIA.length, " مادة مختلفة"]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "px-3 py-1 rounded-full bg-white/15 border border-white/15 tabular-nums",
								children: [motionCount, " مقاطع متحركة صامتة"]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "px-3 py-1 rounded-full bg-[#E2C27A]/25 border border-[#E2C27A]/40 text-[#FCE7B2] tabular-nums",
								children: [offlineCount, " محفوظة بدون نت"]
							})
						]
					})
				]
			}),
			toast && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "rounded-xl bg-[#14533C]/10 dark:bg-[#2F8B69]/20 border border-[#14533C]/30 px-4 py-2.5 text-xs font-medium text-[#14533C] dark:text-[#84D4B5]",
				children: toast
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "relative max-w-md",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6E68]" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
						type: "search",
						value: query,
						onChange: (e) => {
							setQuery(e.target.value);
							setVisibleCount(PAGE_SIZE);
						},
						placeholder: "ابحث حسب المناسبة (رمضان، عرفة، عيد...)",
						className: "w-full pr-9 pl-4 py-2.5 rounded-xl bg-white dark:bg-[#121A17] border border-[#181A18]/12 dark:border-white/12 text-sm focus:outline-none focus:ring-2 focus:ring-[#14533C]/35"
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-wrap gap-2",
					children: [
						OCCASION_MEDIA_CATEGORIES.map((cat) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => {
								setCategory(cat.id);
								setVisibleCount(PAGE_SIZE);
							},
							className: `px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${category === cat.id ? "bg-[#14533C] text-white border-[#14533C]" : "bg-white dark:bg-[#121A17] text-[#3F433E] dark:text-[#C5CCC7] border-[#181A18]/12 dark:border-white/12 hover:border-[#14533C]/40"}`,
							children: cat.label
						}, cat.id)),
						/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => {
								setCategory("motion");
								setVisibleCount(PAGE_SIZE);
							},
							className: `px-3 py-1.5 rounded-xl text-xs font-semibold border inline-flex items-center gap-1 ${category === "motion" ? "bg-[#14533C] text-white border-[#14533C]" : "bg-white dark:bg-[#121A17] text-[#3F433E] dark:text-[#C5CCC7] border-[#181A18]/12 dark:border-white/12"}`,
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
								"متحركة (",
								motionCount,
								")"
							] })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => {
								setCategory("favorites");
								setVisibleCount(PAGE_SIZE);
							},
							className: `px-3 py-1.5 rounded-xl text-xs font-semibold border inline-flex items-center gap-1 ${category === "favorites" ? "bg-rose-600 text-white border-rose-600" : "bg-white dark:bg-[#121A17] text-[#3F433E] dark:text-[#C5CCC7] border-[#181A18]/12 dark:border-white/12"}`,
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Heart, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
								"المفضلة (",
								favorites.length,
								")"
							] })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => {
								setCategory("offline");
								setVisibleCount(PAGE_SIZE);
							},
							className: `px-3 py-1.5 rounded-xl text-xs font-semibold border inline-flex items-center gap-1 ${category === "offline" ? "bg-[#9A7B3E] text-white border-[#9A7B3E]" : "bg-white dark:bg-[#121A17] text-[#3F433E] dark:text-[#C5CCC7] border-[#181A18]/12 dark:border-white/12"}`,
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
								"دون إنترنت (",
								offlineCount,
								")"
							] })]
						})
					]
				})]
			}),
			visibleItems.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "rounded-2xl border border-dashed border-[#181A18]/15 dark:border-white/15 p-10 text-center text-sm text-[#6B6E68]",
				children: "لا توجد مواد مطابقة لبحثك."
			}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
				children: visibleItems.map((item) => {
					const imgSrc = blobUrls[item.id] || item.thumbUrl;
					const isFav = favorites.includes(item.id);
					const isOffline = Boolean(offlineMap[item.id]);
					const prog = progressMap[item.id];
					const err = errorMap[item.id];
					return /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
						className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 overflow-hidden flex flex-col",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => setPreviewItem(item),
							className: "relative aspect-[16/10] bg-[#16211C] overflow-hidden text-right group",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("img", {
									src: imgSrc,
									alt: item.title,
									loading: "lazy",
									decoding: "async",
									className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
								}),
								item.kind === "motion" && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "absolute inset-0 bg-black/20 flex items-center justify-center",
									children: /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "w-11 h-11 rounded-full bg-[#E2C27A]/95 text-[#0E241C] flex items-center justify-center shadow-lg",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "w-5 h-5 translate-x-[-1px]" })
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "absolute top-2.5 left-2.5 flex items-center gap-1.5",
									children: [item.kind === "motion" && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "px-2 py-0.5 rounded-md bg-[#0E241C]/85 text-[#F4D996] text-[10px] font-bold",
										children: "متحرك صامت"
									}), isOffline && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "px-2 py-0.5 rounded-md bg-emerald-700/90 text-white text-[10px] font-bold",
										children: "محفوظة"
									})]
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "p-3.5 space-y-2.5 flex-1 flex flex-col justify-between",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
										className: "text-sm font-bold text-[#181A18] dark:text-[#F2EFE9] leading-snug",
										children: item.title
									}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setFavorites(toggleFavoriteId("occasion", item.id)),
										"aria-label": isFav ? "إزالة من المفضلة" : "إضافة للمفضلة",
										className: `shrink-0 p-1.5 rounded-lg transition-colors ${isFav ? "text-rose-600 bg-rose-50 dark:bg-rose-950/30" : "text-[#6B6E68] hover:bg-[#EFECE5] dark:hover:bg-white/10"}`,
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Heart, { className: `w-4 h-4 ${isFav ? "fill-current" : ""}` })
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-[11px] text-[#6B6E68] dark:text-[#9CA5A0] truncate mt-0.5",
									children: [
										item.license,
										" · ",
										item.artist
									]
								})] }),
								prog && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "h-1.5 rounded-full bg-[#EFECE5] dark:bg-white/10 overflow-hidden",
										children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "h-full bg-[#14533C] dark:bg-[#66C7A3] transition-all",
											style: { width: `${prog.percent}%` }
										})
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-[10px] text-[#6B6E68] tabular-nums",
										children: [
											"جارٍ التنزيل... ",
											prog.percent,
											"%"
										]
									})]
								}),
								err && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-[11px] text-rose-600 dark:text-rose-300",
									children: err
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-2 pt-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setPreviewItem(item),
										className: "flex-1 px-3 py-1.5 rounded-xl bg-[#14533C] text-white text-xs font-semibold hover:bg-[#0f422f]",
										children: item.kind === "motion" ? "تشغيل ومعاينة" : "معاينة"
									}), isOffline ? /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => void handleDeleteOffline(item),
										title: "حذف النسخة المحفوظة",
										className: "px-2.5 py-1.5 rounded-xl border border-rose-300 dark:border-rose-700/50 text-rose-600 dark:text-rose-300 text-xs",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" })
									}) : /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => void handleDownload(item),
										title: "حفظ للاستخدام دون إنترنت",
										className: "px-2.5 py-1.5 rounded-xl border border-[#14533C]/30 text-[#14533C] dark:text-[#66C7A3] hover:bg-[#14533C]/10 text-xs inline-flex items-center gap-1",
										children: [prog ? /* @__PURE__ */ import_jsx_runtime.jsx(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "hidden sm:inline",
											children: prog ? "إلغاء" : "حفظ"
										})]
									})]
								})
							]
						})]
					}, item.id);
				})
			}),
			visibleCount < filtered.length && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "flex justify-center pt-2",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => setVisibleCount((c) => c + PAGE_SIZE),
					className: "px-6 py-2.5 rounded-xl bg-white dark:bg-[#121A17] border border-[#14533C]/35 text-[#14533C] dark:text-[#66C7A3] text-sm font-semibold hover:bg-[#14533C] hover:text-white transition-colors",
					children: [
						"عرض المزيد (",
						filtered.length - visibleCount,
						" متبقية)"
					]
				})
			}),
			previewItem && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4",
				role: "dialog",
				"aria-modal": "true",
				onClick: () => setPreviewItem(null),
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "w-full max-w-3xl rounded-2xl bg-[#101916] text-white border border-white/15 overflow-hidden shadow-2xl p-4 sm:p-5 space-y-4",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "text-base font-bold",
									children: previewItem.title
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs text-white/75 truncate",
									children: [
										previewItem.subtitle,
										" · ",
										previewItem.license,
										" · ",
										previewItem.artist,
										offlineMap[previewItem.id] ? ` · ${formatBytesAr(offlineMap[previewItem.id].sizeBytes)}` : ""
									]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setPreviewItem(null),
								"aria-label": "إغلاق المعاينة",
								className: "w-9 h-9 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 shrink-0",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-4 h-4" })
							})]
						}),
						previewItem.kind === "motion" ? /* @__PURE__ */ import_jsx_runtime.jsx(SilentMotionPreview, {
							item: previewItem,
							src: blobUrls[previewItem.id] || previewItem.thumbUrl
						}) : /* @__PURE__ */ import_jsx_runtime.jsx("img", {
							src: blobUrls[previewItem.id] || previewItem.thumbUrl,
							alt: previewItem.title,
							className: "w-full max-h-[60vh] object-contain rounded-xl bg-black mx-auto"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex flex-wrap gap-2 justify-end",
							children: /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => void handleSaveToDevice(previewItem),
								className: "px-4 py-2 rounded-xl bg-white/15 border border-white/25 text-xs font-semibold inline-flex items-center gap-1.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تنزيل الصورة للجهاز" })]
							})
						})
					]
				})
			})
		]
	});
}
export { IslamicOccasionsMediaView };
