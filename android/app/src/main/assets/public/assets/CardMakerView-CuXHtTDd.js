import { $ as fitWrappedVerseToBox, D as getSurahFromDb, E as fetchSingleSurahFull, Et as toArabicIndic, J as require_jsx_runtime, Kt as VolumeX, Ln as BookOpen, Nn as Check, Q as fetchPerAyahAcousticProfiles, St as buildAyahAudioUrl, Tn as Download, U as saveCardAsImage, Un as require_react, Vn as createLucideIcon, Wn as __toESM, Wt as X, X as drawAnimatedVerseLines, Y as analyzeAudioBufferTiming, Z as drawAudioWaveBars, bt as RECITERS, dn as Pause, en as Sparkles, et as mapAudioProgressToSpeechProgress, mt as toAudioProxyUrl, nt as splitVerseIntoAyahTexts, pt as speakArabicMale, q as SCENE_IMAGES, qt as Volume2, tt as mapSingleAyahToGlobalProgress, un as Play, vt as FEATURED_VERSES, xt as SURAH_AUDIO_LIST, yn as Image$1 } from "./index-DE9t2BKo.js";
import { t as Upload } from "./upload-B3JHwO7V.js";
import { t as Film } from "./film-CiCDHS-4.js";
import { t as Share2 } from "./share-2-C_Zw-ACc.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Video = createLucideIcon("video", [["path", {
	d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",
	key: "ftymec"
}], ["rect", {
	x: "2",
	y: "6",
	width: "14",
	height: "12",
	rx: "2",
	key: "158x01"
}]]);
// src/data/cardPhotoCollection.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var EXTRA_CARD_PHOTO_ITEMS = [
	{
		id: "photo-nat-sea-01",
		label: "شاطئ البحر الهادئ",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Australia_Cairns_01.jpg/960px-Australia_Cairns_01.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/1/18/Australia_Cairns_01.jpg",
		palette: [
			"#09222C",
			"#14495C",
			"#9ED3E6"
		],
		seed: 7e3,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #09222C 0%, #14495C 70%, #9ED3E644 100%)"
	},
	{
		id: "photo-nat-sea-05",
		label: "أفق البحر والأمواج",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Park_of_300_Years_Spb_-_Baltic_Beach_03.jpg/960px-Park_of_300_Years_Spb_-_Baltic_Beach_03.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Park_of_300_Years_Spb_-_Baltic_Beach_03.jpg",
		palette: [
			"#0B2330",
			"#1B4F6B",
			"#B8E0F0"
		],
		seed: 7013,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #0B2330 0%, #1B4F6B 70%, #B8E0F044 100%)"
	},
	{
		id: "photo-nat-sea-06",
		label: "خليج الشاطئ الصافي",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Bussaglia_plage_Serriera.jpg/960px-Bussaglia_plage_Serriera.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/1/15/Bussaglia_plage_Serriera.jpg",
		palette: [
			"#0B242B",
			"#18505C",
			"#9CD6DF"
		],
		seed: 7026,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #0B242B 0%, #18505C 70%, #9CD6DF44 100%)"
	},
	{
		id: "photo-nat-sea-08",
		label: "قوارب البحر عند الفجر",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Fishing_boats%2C_morning%2C_Beach%2C_Rincon_de_la_Victoria%2C_Andalusia%2C_Spain.jpg/960px-Fishing_boats%2C_morning%2C_Beach%2C_Rincon_de_la_Victoria%2C_Andalusia%2C_Spain.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/6/6b/Fishing_boats%2C_morning%2C_Beach%2C_Rincon_de_la_Victoria%2C_Andalusia%2C_Spain.jpg",
		palette: [
			"#13202E",
			"#2D475E",
			"#F0CF95"
		],
		seed: 7039,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #13202E 0%, #2D475E 70%, #F0CF9544 100%)"
	},
	{
		id: "photo-nat-sea-09",
		label: "شاطئ الغروب الهادئ",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Parasols%2C_Evening%2C_Beach%2C_Rincon_de_la_Victoria%2C_Andalusia%2C_Spain.jpg/960px-Parasols%2C_Evening%2C_Beach%2C_Rincon_de_la_Victoria%2C_Andalusia%2C_Spain.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/9/98/Parasols%2C_Evening%2C_Beach%2C_Rincon_de_la_Victoria%2C_Andalusia%2C_Spain.jpg",
		palette: [
			"#1F1E2E",
			"#4F3B36",
			"#F5C982"
		],
		seed: 7052,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #1F1E2E 0%, #4F3B36 70%, #F5C98244 100%)"
	},
	{
		id: "photo-nat-sea-11",
		label: "جزيرة البحر الخضراء",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Parque_Estadual_Ilha_do_Mel.jpg/960px-Parque_Estadual_Ilha_do_Mel.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/9/93/Parque_Estadual_Ilha_do_Mel.jpg",
		palette: [
			"#0D2724",
			"#1F5650",
			"#B3DFD5"
		],
		seed: 7065,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #0D2724 0%, #1F5650 70%, #B3DFD544 100%)"
	},
	{
		id: "photo-nat-sea-12",
		label: "رمال الشاطئ والنسيم",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Acc%C3%A8s_plage%2C_Sainte-Marie%2C_R%C3%A9_island%2C_august_2015.jpg/960px-Acc%C3%A8s_plage%2C_Sainte-Marie%2C_R%C3%A9_island%2C_august_2015.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/f/fd/Acc%C3%A8s_plage%2C_Sainte-Marie%2C_R%C3%A9_island%2C_august_2015.jpg",
		palette: [
			"#12272F",
			"#2E5666",
			"#EED8A8"
		],
		seed: 7078,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #12272F 0%, #2E5666 70%, #EED8A844 100%)"
	},
	{
		id: "photo-nat-sea-14",
		label: "بانوراما الساحل والمحيط",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Chimney_Rock_Trail_Point_Reyes_December_2016_panorama_1.jpg/960px-Chimney_Rock_Trail_Point_Reyes_December_2016_panorama_1.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/7/7d/Chimney_Rock_Trail_Point_Reyes_December_2016_panorama_1.jpg",
		palette: [
			"#0F252F",
			"#245263",
			"#BFDDE8"
		],
		seed: 7091,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #0F252F 0%, #245263 70%, #BFDDE844 100%)"
	},
	{
		id: "photo-nat-sea-15",
		label: "ميناء البحر الأزرق",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Bourtzi_castle_harbour_Karystos_Euboea_Greece.jpg/960px-Bourtzi_castle_harbour_Karystos_Euboea_Greece.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/3/36/Bourtzi_castle_harbour_Karystos_Euboea_Greece.jpg",
		palette: [
			"#0E2433",
			"#214E6E",
			"#C9E1F0"
		],
		seed: 7104,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #0E2433 0%, #214E6E 70%, #C9E1F044 100%)"
	},
	{
		id: "photo-nat-mountain-01",
		label: "قمم الجبال والسحاب",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/80_-_Machu_Picchu_-_Juin_2009_-_edit.jpg/960px-80_-_Machu_Picchu_-_Juin_2009_-_edit.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/6/62/80_-_Machu_Picchu_-_Juin_2009_-_edit.jpg",
		palette: [
			"#142622",
			"#2D4D42",
			"#DFD5B0"
		],
		seed: 7117,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #142622 0%, #2D4D42 70%, #DFD5B044 100%)"
	},
	{
		id: "photo-nat-mountain-02",
		label: "مرتفعات الجبال الخضراء",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/99_-_Machu_Picchu_-_Juin_2009.edit3.jpg/960px-99_-_Machu_Picchu_-_Juin_2009.edit3.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/9/9f/99_-_Machu_Picchu_-_Juin_2009.edit3.jpg",
		palette: [
			"#12241E",
			"#294B3E",
			"#E3D9B4"
		],
		seed: 7130,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #12241E 0%, #294B3E 70%, #E3D9B444 100%)"
	},
	{
		id: "photo-nat-mountain-04",
		label: "جبال الضباب الشاهقة",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/1_tianzishan_wulingyuan_zhangjiajie_2012.jpg/960px-1_tianzishan_wulingyuan_zhangjiajie_2012.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/7/77/1_tianzishan_wulingyuan_zhangjiajie_2012.jpg",
		palette: [
			"#142029",
			"#2E4352",
			"#CFDCE6"
		],
		seed: 7143,
		defaultEffect: "rain",
		cssPreview: "linear-gradient(135deg, #142029 0%, #2E4352 70%, #CFDCE644 100%)"
	},
	{
		id: "photo-nat-mountain-05",
		label: "بانوراما الجبال الهادئة",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/1_zhangjiajie_huangshizhai_wulingyuan_panorama_2012.jpg/960px-1_zhangjiajie_huangshizhai_wulingyuan_panorama_2012.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/6/62/1_zhangjiajie_huangshizhai_wulingyuan_panorama_2012.jpg",
		palette: [
			"#16242A",
			"#344F5A",
			"#DFCFB0"
		],
		seed: 7156,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #16242A 0%, #344F5A 70%, #DFCFB044 100%)"
	},
	{
		id: "photo-nat-mountain-06",
		label: "تلال وجبال خضراء",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Bali_Khila_Rajgad_Maharashtra.jpg/960px-Bali_Khila_Rajgad_Maharashtra.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/7/73/Bali_Khila_Rajgad_Maharashtra.jpg",
		palette: [
			"#192618",
			"#3B5233",
			"#E8D9A2"
		],
		seed: 7169,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #192618 0%, #3B5233 70%, #E8D9A244 100%)"
	},
	{
		id: "photo-nat-mountain-07",
		label: "وادي الجبال العميق",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/01_Gorges_du_Tarn_Roc_des_Hourtous.jpg/960px-01_Gorges_du_Tarn_Roc_des_Hourtous.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/5/54/01_Gorges_du_Tarn_Roc_des_Hourtous.jpg",
		palette: [
			"#15231D",
			"#324B3E",
			"#DECFA6"
		],
		seed: 7182,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #15231D 0%, #324B3E 70%, #DECFA644 100%)"
	},
	{
		id: "photo-nat-mountain-08",
		label: "صخور الجبال عند المغيب",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/01_Calanche_Piana.jpg/960px-01_Calanche_Piana.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/0/01/01_Calanche_Piana.jpg",
		palette: [
			"#261B16",
			"#5A3A2C",
			"#F2C584"
		],
		seed: 7195,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #261B16 0%, #5A3A2C 70%, #F2C58444 100%)"
	},
	{
		id: "photo-nat-mountain-10",
		label: "جبال النرويج والمياه",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Afternoon_at_Tennfjorden%2C_Raftsundet%2C_Hinn%C3%B8ya%2C_Norway%2C_2015_September.jpg/960px-Afternoon_at_Tennfjorden%2C_Raftsundet%2C_Hinn%C3%B8ya%2C_Norway%2C_2015_September.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/4/45/Afternoon_at_Tennfjorden%2C_Raftsundet%2C_Hinn%C3%B8ya%2C_Norway%2C_2015_September.jpg",
		palette: [
			"#0F1F29",
			"#224154",
			"#C4DCEB"
		],
		seed: 7208,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #0F1F29 0%, #224154 70%, #C4DCEB44 100%)"
	},
	{
		id: "photo-nat-mountain-12",
		label: "شروق الشمس على الجبال",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Flatirons_Sunrise.jpg/960px-Flatirons_Sunrise.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/7/74/Flatirons_Sunrise.jpg",
		palette: [
			"#1B2230",
			"#4A433D",
			"#F5CC86"
		],
		seed: 7221,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #1B2230 0%, #4A433D 70%, #F5CC8644 100%)"
	},
	{
		id: "photo-nat-mountain-14",
		label: "بحيرة الجبل الزرقاء",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Blue_Lake_in_Mount_Cook_National_Park.jpg/960px-Blue_Lake_in_Mount_Cook_National_Park.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/6/63/Blue_Lake_in_Mount_Cook_National_Park.jpg",
		palette: [
			"#0C222B",
			"#1C4B5C",
			"#B6DCEB"
		],
		seed: 7234,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #0C222B 0%, #1C4B5C 70%, #B6DCEB44 100%)"
	},
	{
		id: "photo-nat-garden-01",
		label: "حديقة أندلسية غنّاء",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Wilhelma_Maurisches_Landhaus_qtl1.jpg/960px-Wilhelma_Maurisches_Landhaus_qtl1.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Wilhelma_Maurisches_Landhaus_qtl1.jpg",
		palette: [
			"#122619",
			"#2A5236",
			"#E5D89E"
		],
		seed: 7247,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #122619 0%, #2A5236 70%, #E5D89E44 100%)"
	},
	{
		id: "photo-nat-garden-02",
		label: "حديقة خضراء هادئة",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/D%C3%BClmen%2C_Haus_Osthoff_--_2012_--_8846.jpg/960px-D%C3%BClmen%2C_Haus_Osthoff_--_2012_--_8846.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/3/3c/D%C3%BClmen%2C_Haus_Osthoff_--_2012_--_8846.jpg",
		palette: [
			"#112517",
			"#274F31",
			"#DBE0A6"
		],
		seed: 7260,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #112517 0%, #274F31 70%, #DBE0A644 100%)"
	},
	{
		id: "photo-nat-garden-04",
		label: "مروج الحديقة الواسعة",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Purtse_vasallilinnus_2013.jpg/960px-Purtse_vasallilinnus_2013.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/d/d2/Purtse_vasallilinnus_2013.jpg",
		palette: [
			"#132619",
			"#2C5234",
			"#DCE3AB"
		],
		seed: 7273,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #132619 0%, #2C5234 70%, #DCE3AB44 100%)"
	},
	{
		id: "photo-nat-garden-05",
		label: "بوابة الحديقة الهادئة",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Doorgang_in_muur._Locatie%2C_Chinese_tuin_Het_Verborgen_Rijk_van_Ming._Locatie._Hortus_Haren_01.jpg/960px-Doorgang_in_muur._Locatie%2C_Chinese_tuin_Het_Verborgen_Rijk_van_Ming._Locatie._Hortus_Haren_01.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/c/c8/Doorgang_in_muur._Locatie%2C_Chinese_tuin_Het_Verborgen_Rijk_van_Ming._Locatie._Hortus_Haren_01.jpg",
		palette: [
			"#16241B",
			"#334E3C",
			"#E8D8A8"
		],
		seed: 7286,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #16241B 0%, #334E3C 70%, #E8D8A844 100%)"
	},
	{
		id: "photo-nat-garden-06",
		label: "حديقة السماء المشرقة",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/The_Sky_Garden.jpg/960px-The_Sky_Garden.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/c/ca/The_Sky_Garden.jpg",
		palette: [
			"#142820",
			"#2E5947",
			"#E3E0B4"
		],
		seed: 7299,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #142820 0%, #2E5947 70%, #E3E0B444 100%)"
	},
	{
		id: "photo-nat-garden-07",
		label: "الحديقة النباتية الخضراء",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Estufa_principal_do_Jardim_Bot%C3%A2nico_de_Curitiba_02.jpg/960px-Estufa_principal_do_Jardim_Bot%C3%A2nico_de_Curitiba_02.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Estufa_principal_do_Jardim_Bot%C3%A2nico_de_Curitiba_02.jpg",
		palette: [
			"#11261B",
			"#27523B",
			"#DCE2B5"
		],
		seed: 7312,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #11261B 0%, #27523B 70%, #DCE2B544 100%)"
	},
	{
		id: "photo-nat-garden-08",
		label: "ظلال الحديقة والسكينة",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Bredevoort_%28NL%29%2C_Parkbank_--_2016_--_1398.jpg/960px-Bredevoort_%28NL%29%2C_Parkbank_--_2016_--_1398.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/0/0b/Bredevoort_%28NL%29%2C_Parkbank_--_2016_--_1398.jpg",
		palette: [
			"#152417",
			"#324E33",
			"#E3D79E"
		],
		seed: 7325,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #152417 0%, #324E33 70%, #E3D79E44 100%)"
	},
	{
		id: "photo-nat-garden-09",
		label: "روضة الحديقة المزهرة",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Stift_Melk_Gartenpavillon_04.jpg/960px-Stift_Melk_Gartenpavillon_04.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/5/51/Stift_Melk_Gartenpavillon_04.jpg",
		palette: [
			"#15281C",
			"#31593F",
			"#EAD9A8"
		],
		seed: 7338,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #15281C 0%, #31593F 70%, #EAD9A844 100%)"
	},
	{
		id: "photo-nat-garden-10",
		label: "الحديقة العامة والأشجار",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Boston_Public_Garden_%2836008p%29.jpg/960px-Boston_Public_Garden_%2836008p%29.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Boston_Public_Garden_%2836008p%29.jpg",
		palette: [
			"#12261A",
			"#2B543A",
			"#DEE4AE"
		],
		seed: 7351,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #12261A 0%, #2B543A 70%, #DEE4AE44 100%)"
	},
	{
		id: "photo-nat-garden-13",
		label: "حديقة الخريف الهادئة",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Portland_Japanese_Garden_October_2019_005.jpg/960px-Portland_Japanese_Garden_October_2019_005.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/1/18/Portland_Japanese_Garden_October_2019_005.jpg",
		palette: [
			"#261C14",
			"#543A26",
			"#F0CF8E"
		],
		seed: 7364,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #261C14 0%, #543A26 70%, #F0CF8E44 100%)"
	},
	{
		id: "photo-nat-landscape-01",
		label: "وادي الطبيعة الواسع",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/2909_vallon_moy_res.jpg/960px-2909_vallon_moy_res.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/f/f4/2909_vallon_moy_res.jpg",
		palette: [
			"#16261B",
			"#35543D",
			"#E5DCAD"
		],
		seed: 7377,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #16261B 0%, #35543D 70%, #E5DCAD44 100%)"
	},
	{
		id: "photo-nat-landscape-02",
		label: "جبال الثلج والهدوء",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/AchenseeWinter01.JPG/960px-AchenseeWinter01.JPG",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a0/AchenseeWinter01.JPG",
		palette: [
			"#14222B",
			"#2F4A5C",
			"#D8E7F0"
		],
		seed: 7390,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #14222B 0%, #2F4A5C 70%, #D8E7F044 100%)"
	},
	{
		id: "photo-nat-landscape-04",
		label: "قوس المطر على السهول",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/2013_Rainbow_over_Washfold.jpg/960px-2013_Rainbow_over_Washfold.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/a/ad/2013_Rainbow_over_Washfold.jpg",
		palette: [
			"#12232B",
			"#294B57",
			"#EBDCA8"
		],
		seed: 7403,
		defaultEffect: "rain",
		cssPreview: "linear-gradient(135deg, #12232B 0%, #294B57 70%, #EBDCA844 100%)"
	},
	{
		id: "photo-nat-landscape-05",
		label: "فجر الطبيعة الصافي",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Amanhecer_no_Hercules_--.jpg/960px-Amanhecer_no_Hercules_--.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/8/87/Amanhecer_no_Hercules_--.jpg",
		palette: [
			"#1B2230",
			"#4A463B",
			"#F5D08A"
		],
		seed: 7416,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #1B2230 0%, #4A463B 70%, #F5D08A44 100%)"
	},
	{
		id: "photo-nat-landscape-06",
		label: "طريق التلال الخضراء",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/2014_Track_on_Fremington_Edge.jpg/960px-2014_Track_on_Fremington_Edge.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b1/2014_Track_on_Fremington_Edge.jpg",
		palette: [
			"#192519",
			"#3B5238",
			"#E5DBAB"
		],
		seed: 7429,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #192519 0%, #3B5238 70%, #E5DBAB44 100%)"
	},
	{
		id: "photo-nat-landscape-07",
		label: "ريف الطبيعة الهادئ",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/2014_Yorkshire_Dales_country_road_Swaledale_Askrigg.jpg/960px-2014_Yorkshire_Dales_country_road_Swaledale_Askrigg.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/0/06/2014_Yorkshire_Dales_country_road_Swaledale_Askrigg.jpg",
		palette: [
			"#16261A",
			"#34523A",
			"#E3DCAC"
		],
		seed: 7442,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #16261A 0%, #34523A 70%, #E3DCAC44 100%)"
	},
	{
		id: "photo-nat-landscape-08",
		label: "وديان الصحراء الهادئة",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Barranco_Valle_de_la_Fuente_-_Fuerteventura.jpg/960px-Barranco_Valle_de_la_Fuente_-_Fuerteventura.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/c/c6/Barranco_Valle_de_la_Fuente_-_Fuerteventura.jpg",
		palette: [
			"#291E15",
			"#5C422C",
			"#F0CF92"
		],
		seed: 7455,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #291E15 0%, #5C422C 70%, #F0CF9244 100%)"
	},
	{
		id: "photo-nat-landscape-12",
		label: "شروق البحيرة والسماء",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Amanecer_en_el_lago_Titicaca%2C_Puno%2C_Per%C3%BA%2C_2015-08-01%2C_DD_01.JPG/960px-Amanecer_en_el_lago_Titicaca%2C_Puno%2C_Per%C3%BA%2C_2015-08-01%2C_DD_01.JPG",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/3/35/Amanecer_en_el_lago_Titicaca%2C_Puno%2C_Per%C3%BA%2C_2015-08-01%2C_DD_01.JPG",
		palette: [
			"#161E2E",
			"#473F42",
			"#F5CE87"
		],
		seed: 7468,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #161E2E 0%, #473F42 70%, #F5CE8744 100%)"
	},
	{
		id: "photo-nat-river-01",
		label: "شلال الغابة المنهمر",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Jonathan%27s_Run_Falls.jpg/960px-Jonathan%27s_Run_Falls.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/e/ed/Jonathan%27s_Run_Falls.jpg",
		palette: [
			"#0F241D",
			"#234D3E",
			"#CCE3DC"
		],
		seed: 7481,
		defaultEffect: "rain",
		cssPreview: "linear-gradient(135deg, #0F241D 0%, #234D3E 70%, #CCE3DC44 100%)"
	},
	{
		id: "photo-nat-river-03",
		label: "شلال الوادي الأخضر",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Caracol_falls_%282_April_2008%29.jpg/960px-Caracol_falls_%282_April_2008%29.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/9/9e/Caracol_falls_%282_April_2008%29.jpg",
		palette: [
			"#10261F",
			"#255242",
			"#D4E6DE"
		],
		seed: 7494,
		defaultEffect: "rain",
		cssPreview: "linear-gradient(135deg, #10261F 0%, #255242 70%, #D4E6DE44 100%)"
	},
	{
		id: "photo-nat-river-04",
		label: "شلالات الطبيعة الصافية",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Horseshoe_Falls_2_Mt_Field_National_Park.jpg/960px-Horseshoe_Falls_2_Mt_Field_National_Park.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/8/8f/Horseshoe_Falls_2_Mt_Field_National_Park.jpg",
		palette: [
			"#0F241E",
			"#244D41",
			"#D0E5DE"
		],
		seed: 7507,
		defaultEffect: "rain",
		cssPreview: "linear-gradient(135deg, #0F241E 0%, #244D41 70%, #D0E5DE44 100%)"
	},
	{
		id: "photo-nat-river-06",
		label: "مساقط المياه الهادئة",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Dangar_Falls_Dorrigo-retouched-by-karstn.jpg/960px-Dangar_Falls_Dorrigo-retouched-by-karstn.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/2/2d/Dangar_Falls_Dorrigo-retouched-by-karstn.jpg",
		palette: [
			"#0E2220",
			"#204A46",
			"#CAE3E0"
		],
		seed: 7520,
		defaultEffect: "rain",
		cssPreview: "linear-gradient(135deg, #0E2220 0%, #204A46 70%, #CAE3E044 100%)"
	},
	{
		id: "photo-nat-river-07",
		label: "شلال النهر الكبير",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Go%C3%B0afoss_July_2014.JPG/960px-Go%C3%B0afoss_July_2014.JPG",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/0/07/Go%C3%B0afoss_July_2014.JPG",
		palette: [
			"#102229",
			"#244A59",
			"#D2E4ED"
		],
		seed: 7533,
		defaultEffect: "rain",
		cssPreview: "linear-gradient(135deg, #102229 0%, #244A59 70%, #D2E4ED44 100%)"
	},
	{
		id: "photo-nat-river-08",
		label: "شلالات المياه الذهبية",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Gullfoss%2C_Su%C3%B0urland%2C_Islandia%2C_2014-08-16%2C_DD_119.JPG/960px-Gullfoss%2C_Su%C3%B0urland%2C_Islandia%2C_2014-08-16%2C_DD_119.JPG",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/8/81/Gullfoss%2C_Su%C3%B0urland%2C_Islandia%2C_2014-08-16%2C_DD_119.JPG",
		palette: [
			"#142429",
			"#2D4F59",
			"#E0E8D4"
		],
		seed: 7546,
		defaultEffect: "rain",
		cssPreview: "linear-gradient(135deg, #142429 0%, #2D4F59 70%, #E0E8D444 100%)"
	},
	{
		id: "photo-nat-river-10",
		label: "شلال الأشجار الخضراء",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Hopetoun_falls.jpg/960px-Hopetoun_falls.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/3/36/Hopetoun_falls.jpg",
		palette: [
			"#0D2419",
			"#1F4D36",
			"#CCE3D4"
		],
		seed: 7559,
		defaultEffect: "rain",
		cssPreview: "linear-gradient(135deg, #0D2419 0%, #1F4D36 70%, #CCE3D444 100%)"
	},
	{
		id: "photo-nat-lake-01",
		label: "بحيرة القمم الصافية",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Gentau_Pic_du_Midi_Ossau.jpg/960px-Gentau_Pic_du_Midi_Ossau.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/a/ab/Gentau_Pic_du_Midi_Ossau.jpg",
		palette: [
			"#0D232B",
			"#1F4C5C",
			"#C4E0EB"
		],
		seed: 7572,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #0D232B 0%, #1F4C5C 70%, #C4E0EB44 100%)"
	},
	{
		id: "photo-nat-lake-03",
		label: "بحيرة الجبال الهادئة",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/2011-08-01_10-31-42_Switzerland_Segl-Maria.jpg/960px-2011-08-01_10-31-42_Switzerland_Segl-Maria.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/9/99/2011-08-01_10-31-42_Switzerland_Segl-Maria.jpg",
		palette: [
			"#0E242E",
			"#214E61",
			"#C9E2ED"
		],
		seed: 7585,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #0E242E 0%, #214E61 70%, #C9E2ED44 100%)"
	},
	{
		id: "photo-nat-lake-07",
		label: "مياه البحيرة الساكنة",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Dolina_Baryczy_1.jpg/960px-Dolina_Baryczy_1.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/2/26/Dolina_Baryczy_1.jpg",
		palette: [
			"#11251E",
			"#285242",
			"#D6E3C8"
		],
		seed: 7598,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #11251E 0%, #285242 70%, #D6E3C844 100%)"
	},
	{
		id: "photo-nat-lake-10",
		label: "بحيرة الألب الفيروزية",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/2015_Spullersee_im_Lechquellengebirge.jpg/960px-2015_Spullersee_im_Lechquellengebirge.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/d/db/2015_Spullersee_im_Lechquellengebirge.jpg",
		palette: [
			"#0B242B",
			"#1A4E5C",
			"#B8E0E8"
		],
		seed: 7611,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #0B242B 0%, #1A4E5C 70%, #B8E0E844 100%)"
	},
	{
		id: "photo-nat-lake-14",
		label: "غروب البحيرة الذهبي",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Aurora_amaz%C3%B4nica_no_Lago_do_Cuni%C3%A3.jpg/960px-Aurora_amaz%C3%B4nica_no_Lago_do_Cuni%C3%A3.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Aurora_amaz%C3%B4nica_no_Lago_do_Cuni%C3%A3.jpg",
		palette: [
			"#211A24",
			"#523836",
			"#F5CB84"
		],
		seed: 7624,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #211A24 0%, #523836 70%, #F5CB8444 100%)"
	},
	{
		id: "photo-nat-lake-15",
		label: "مرآة البحيرة والجبل",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Breil-Brigels._%28actm%29_02.jpg/960px-Breil-Brigels._%28actm%29_02.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Breil-Brigels._%28actm%29_02.jpg",
		palette: [
			"#0F2429",
			"#224E57",
			"#CBE2E6"
		],
		seed: 7637,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #0F2429 0%, #224E57 70%, #CBE2E644 100%)"
	},
	{
		id: "photo-nat-forest-01",
		label: "غابة الأشجار البيضاء",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Birchwood_Slavnoe_2012_G1.jpg/960px-Birchwood_Slavnoe_2012_G1.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Birchwood_Slavnoe_2012_G1.jpg",
		palette: [
			"#15261A",
			"#315239",
			"#DDE3B5"
		],
		seed: 7650,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #15261A 0%, #315239 70%, #DDE3B544 100%)"
	},
	{
		id: "photo-nat-forest-02",
		label: "أشجار الغابة الضبابية",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Meenikunno_maastikukaiteala.jpg/960px-Meenikunno_maastikukaiteala.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/5/5b/Meenikunno_maastikukaiteala.jpg",
		palette: [
			"#12221D",
			"#2A4A40",
			"#CDDCD6"
		],
		seed: 7663,
		defaultEffect: "rain",
		cssPreview: "linear-gradient(135deg, #12221D 0%, #2A4A40 70%, #CDDCD644 100%)"
	},
	{
		id: "photo-nat-forest-05",
		label: "غابة الخضرة الممتدة",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Karula_vaade.jpg/960px-Karula_vaade.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/f/fb/Karula_vaade.jpg",
		palette: [
			"#112618",
			"#275234",
			"#D9E3AA"
		],
		seed: 7676,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #112618 0%, #275234 70%, #D9E3AA44 100%)"
	},
	{
		id: "photo-nat-forest-09",
		label: "درب الغابة الهادئ",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/D%C3%BClmen%2C_B%C3%B6rnste%2C_Waldweg_--_2015_--_4649.jpg/960px-D%C3%BClmen%2C_B%C3%B6rnste%2C_Waldweg_--_2015_--_4649.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/e/ef/D%C3%BClmen%2C_B%C3%B6rnste%2C_Waldweg_--_2015_--_4649.jpg",
		palette: [
			"#132417",
			"#2D4F34",
			"#DFDD9E"
		],
		seed: 7689,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #132417 0%, #2D4F34 70%, #DFDD9E44 100%)"
	},
	{
		id: "photo-nat-forest-12",
		label: "غابة الخريف الذهبية",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Bruderwald-Herbst-026375.jpg/960px-Bruderwald-Herbst-026375.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/e/ee/Bruderwald-Herbst-026375.jpg",
		palette: [
			"#241A12",
			"#523924",
			"#F0CF8B"
		],
		seed: 7702,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #241A12 0%, #523924 70%, #F0CF8B44 100%)"
	},
	{
		id: "photo-nat-sky-01",
		label: "سماء الليل المضيئة",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Helkivad_%C3%B6%C3%B6pilved_Kuresoo_kohal.jpg/960px-Helkivad_%C3%B6%C3%B6pilved_Kuresoo_kohal.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/3/3f/Helkivad_%C3%B6%C3%B6pilved_Kuresoo_kohal.jpg",
		palette: [
			"#0B182E",
			"#1E3A66",
			"#D5E3F5"
		],
		seed: 7715,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #0B182E 0%, #1E3A66 70%, #D5E3F544 100%)"
	},
	{
		id: "photo-nat-sky-02",
		label: "سحاب الصباح الهادئ",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Luhasoo.jpg/960px-Luhasoo.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/6/61/Luhasoo.jpg",
		palette: [
			"#142430",
			"#2E5069",
			"#DCE8F2"
		],
		seed: 7728,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #142430 0%, #2E5069 70%, #DCE8F244 100%)"
	},
	{
		id: "photo-nat-sky-06",
		label: "غروب السماء والمروج",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Haltern_am_See%2C_Westruper_Heide_--_2015_--_7965-9.jpg/960px-Haltern_am_See%2C_Westruper_Heide_--_2015_--_7965-9.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/3/3c/Haltern_am_See%2C_Westruper_Heide_--_2015_--_7965-9.jpg",
		palette: [
			"#1F1E2E",
			"#4F3E3A",
			"#F2CE8A"
		],
		seed: 7741,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #1F1E2E 0%, #4F3E3A 70%, #F2CE8A44 100%)"
	},
	{
		id: "photo-nat-sky-08",
		label: "سحب الألوان الهادئة",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Iridescent_clouds_during_snowfall_1.jpg/960px-Iridescent_clouds_during_snowfall_1.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/1/13/Iridescent_clouds_during_snowfall_1.jpg",
		palette: [
			"#162130",
			"#364E6E",
			"#E3E5F2"
		],
		seed: 7754,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #162130 0%, #364E6E 70%, #E3E5F244 100%)"
	},
	{
		id: "photo-nat-sky-14",
		label: "سماء البحر والشاطئ",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Driftwood_on_the_beach_north_of_Kaikoura%2C_Canterbury%2C_New_Zealand_02.jpg/960px-Driftwood_on_the_beach_north_of_Kaikoura%2C_Canterbury%2C_New_Zealand_02.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/d/df/Driftwood_on_the_beach_north_of_Kaikoura%2C_Canterbury%2C_New_Zealand_02.jpg",
		palette: [
			"#0E222E",
			"#224A61",
			"#CEE3F0"
		],
		seed: 7767,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #0E222E 0%, #224A61 70%, #CEE3F044 100%)"
	},
	{
		id: "photo-nat-extra-01",
		label: "جنائن عين أسردون الخضراء",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Ain_Asserdoun_Typical_Garden.JPG/960px-Ain_Asserdoun_Typical_Garden.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/7/71/Ain_Asserdoun_Typical_Garden.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		palette: [
			"#122619",
			"#2B543A",
			"#E5DCAA"
		],
		seed: 7780,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #122619 0%, #2B543A 70%, #E5DCAA44 100%)"
	},
	{
		id: "photo-nat-extra-02",
		label: "صحن قصر الباهية والحديقة",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Bahia_Palace_Marrakech_Front_Courtyard_2009_LL.JPG/960px-Bahia_Palace_Marrakech_Front_Courtyard_2009_LL.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Bahia_Palace_Marrakech_Front_Courtyard_2009_LL.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		palette: [
			"#15261D",
			"#2D5441",
			"#E8D8A6"
		],
		seed: 7793,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #15261D 0%, #2D5441 70%, #E8D8A644 100%)"
	},
	{
		id: "photo-nat-extra-03",
		label: "شلالات وحدائق عين أسردون",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Ain_Asserdoun_.._DRAZphotos.jpg/960px-Ain_Asserdoun_.._DRAZphotos.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Ain_Asserdoun_.._DRAZphotos.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		palette: [
			"#10261E",
			"#245242",
			"#D9E5CC"
		],
		seed: 7806,
		defaultEffect: "rain",
		cssPreview: "linear-gradient(135deg, #10261E 0%, #245242 70%, #D9E5CC44 100%)"
	},
	{
		id: "photo-nat-extra-04",
		label: "بحيرة جبلية صافية",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Alpine_lake_Inca_trail_1.jpg/960px-Alpine_lake_Inca_trail_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Alpine_lake_Inca_trail_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		palette: [
			"#0C222B",
			"#1C4B5C",
			"#B8E0EB"
		],
		seed: 7819,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #0C222B 0%, #1C4B5C 70%, #B8E0EB44 100%)"
	},
	{
		id: "photo-nat-extra-05",
		label: "انعكاس الجبال في البحيرة",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Alpine_lake_Inca_trail_2.jpg/960px-Alpine_lake_Inca_trail_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/1/11/Alpine_lake_Inca_trail_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		palette: [
			"#0E242E",
			"#204E61",
			"#C8E2ED"
		],
		seed: 7832,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #0E242E 0%, #204E61 70%, #C8E2ED44 100%)"
	},
	{
		id: "photo-nat-extra-06",
		label: "قمم الجبال وبحيرة السكون",
		category: "quran",
		style: "photo",
		externalThumbUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Adrian_2017-04-04_%28Unsplash_XuzcuVy877U%29.jpg/960px-Adrian_2017-04-04_%28Unsplash_XuzcuVy877U%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Adrian_2017-04-04_%28Unsplash_XuzcuVy877U%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		palette: [
			"#0F222C",
			"#244A5C",
			"#D2E4F0"
		],
		seed: 7845,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #0F222C 0%, #244A5C 70%, #D2E4F044 100%)"
	},
	{
		id: "photo-isl-ramadan-01",
		label: "فوانيس رمضان المضيئة",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Lanterns_from_below.JPG/960px-Lanterns_from_below.JPG",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b2/Lanterns_from_below.JPG",
		palette: [
			"#1A120C",
			"#3F2714",
			"#F7CB70"
		],
		seed: 7858,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #1A120C 0%, #3F2714 70%, #F7CB7044 100%)"
	},
	{
		id: "photo-isl-ramadan-02",
		label: "فانوس رمضان التقليدي",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Fanous_Ramadan.jpg/960px-Fanous_Ramadan.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/7/79/Fanous_Ramadan.jpg",
		palette: [
			"#1C120B",
			"#422813",
			"#F5C669"
		],
		seed: 7871,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #1C120B 0%, #422813 70%, #F5C66944 100%)"
	},
	{
		id: "photo-isl-ramadan-03",
		label: "قنديل رمضاني دافئ",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Traditional_Lamp_2.jpg/960px-Traditional_Lamp_2.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/c/c0/Traditional_Lamp_2.jpg",
		palette: [
			"#18100A",
			"#3B2412",
			"#F2C46B"
		],
		seed: 7884,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #18100A 0%, #3B2412 70%, #F2C46B44 100%)"
	},
	{
		id: "photo-isl-ramadan-04",
		label: "زينة وأضواء رمضان",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/%D8%B2%D9%8A%D9%86%D8%A9_%D8%B1%D9%85%D8%B6%D8%A7%D9%86_%D8%A3%D9%88_%D8%A3%D8%B6%D9%88%D8%A7%D8%A1_%D8%B1%D9%85%D8%B6%D8%A7%D9%86.jpg/960px-%D8%B2%D9%8A%D9%86%D8%A9_%D8%B1%D9%85%D8%B6%D8%A7%D9%86_%D8%A3%D9%88_%D8%A3%D8%B6%D9%88%D8%A7%D8%A1_%D8%B1%D9%85%D8%B6%D8%A7%D9%86.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/3/3f/%D8%B2%D9%8A%D9%86%D8%A9_%D8%B1%D9%85%D8%B6%D8%A7%D9%86_%D8%A3%D9%88_%D8%A3%D8%B6%D9%88%D8%A7%D8%A1_%D8%B1%D9%85%D8%B6%D8%A7%D9%86.jpg",
		palette: [
			"#121426",
			"#2D2A4A",
			"#F7D278"
		],
		seed: 7897,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #121426 0%, #2D2A4A 70%, #F7D27844 100%)"
	},
	{
		id: "photo-isl-ramadan-05",
		label: "هلال رمضان وفانوس الليل",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/The_Ramadan_Crescent_Shining_in_the_Sky_with_a_Lantern.jpg/960px-The_Ramadan_Crescent_Shining_in_the_Sky_with_a_Lantern.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b1/The_Ramadan_Crescent_Shining_in_the_Sky_with_a_Lantern.jpg",
		palette: [
			"#071624",
			"#13314A",
			"#F5D07A"
		],
		seed: 7910,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #071624 0%, #13314A 70%, #F5D07A44 100%)"
	},
	{
		id: "photo-isl-ramadan-06",
		label: "فانوس رمضان تحت المطر",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Ramadan_Lantern_in_the_Rain_Near_the_Ur_Ziggurat.jpg/960px-Ramadan_Lantern_in_the_Rain_Near_the_Ur_Ziggurat.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/0/04/Ramadan_Lantern_in_the_Rain_Near_the_Ur_Ziggurat.jpg",
		palette: [
			"#0F1A24",
			"#26394A",
			"#F2CA74"
		],
		seed: 7923,
		defaultEffect: "rain",
		cssPreview: "linear-gradient(135deg, #0F1A24 0%, #26394A 70%, #F2CA7444 100%)"
	},
	{
		id: "photo-isl-ramadan-07",
		label: "هلال رمضان في السماء",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/A_Ramadan_Crescent_Decorating_the_City_of_Nasiriyah.jpg/960px-A_Ramadan_Crescent_Decorating_the_City_of_Nasiriyah.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/5/56/A_Ramadan_Crescent_Decorating_the_City_of_Nasiriyah.jpg",
		palette: [
			"#091529",
			"#193259",
			"#F5D27E"
		],
		seed: 7936,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #091529 0%, #193259 70%, #F5D27E44 100%)"
	},
	{
		id: "photo-isl-ramadan-08",
		label: "فوانيس رمضان النحاسية",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/%D9%81%D9%88%D8%A7%D9%86%D9%8A%D8%B3_%D8%B1%D9%85%D8%B6%D8%A7%D9%86_%D8%A7%D9%84%D9%86%D8%AD%D8%A7%D8%B3%D9%8A%D8%A9.jpg/960px-%D9%81%D9%88%D8%A7%D9%86%D9%8A%D8%B3_%D8%B1%D9%85%D8%B6%D8%A7%D9%86_%D8%A7%D9%84%D9%86%D8%AD%D8%A7%D8%B3%D9%8A%D8%A9.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a1/%D9%81%D9%88%D8%A7%D9%86%D9%8A%D8%B3_%D8%B1%D9%85%D8%B6%D8%A7%D9%86_%D8%A7%D9%84%D9%86%D8%AD%D8%A7%D8%B3%D9%8A%D8%A9.jpg",
		palette: [
			"#21150B",
			"#4C2E14",
			"#FAD175"
		],
		seed: 7949,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #21150B 0%, #4C2E14 70%, #FAD17544 100%)"
	},
	{
		id: "photo-isl-ramadan-09",
		label: "زينة ليالي رمضان",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Decorations_in_Nablus_142_-_Aug_2011.jpg/960px-Decorations_in_Nablus_142_-_Aug_2011.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/6/67/Decorations_in_Nablus_142_-_Aug_2011.jpg",
		palette: [
			"#141224",
			"#33263E",
			"#F7CF74"
		],
		seed: 7962,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #141224 0%, #33263E 70%, #F7CF7444 100%)"
	},
	{
		id: "photo-isl-ramadan-10",
		label: "أجواء رمضان بشارع المعز",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/An_alley_in_Muizz_street..JPG/960px-An_alley_in_Muizz_street..JPG",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/0/0b/An_alley_in_Muizz_street..JPG",
		palette: [
			"#1C150E",
			"#42301C",
			"#F7CE74"
		],
		seed: 7975,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #1C150E 0%, #42301C 70%, #F7CE7444 100%)"
	},
	{
		id: "photo-isl-ramadan-13",
		label: "أجواء رمضان في الإسكندرية",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Ramadan_atmosphere_in_the_streets_of_Alexandria.jpg/960px-Ramadan_atmosphere_in_the_streets_of_Alexandria.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/0/04/Ramadan_atmosphere_in_the_streets_of_Alexandria.jpg",
		palette: [
			"#0F1726",
			"#283652",
			"#F5D07A"
		],
		seed: 7988,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #0F1726 0%, #283652 70%, #F5D07A44 100%)"
	},
	{
		id: "photo-isl-ramadan-14",
		label: "إضاءة رمضان الليلية",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Ramadan_lighting_in_Alexandria_03.jpg/960px-Ramadan_lighting_in_Alexandria_03.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/b/be/Ramadan_lighting_in_Alexandria_03.jpg",
		palette: [
			"#121526",
			"#2C2E4F",
			"#F7D278"
		],
		seed: 8001,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #121526 0%, #2C2E4F 70%, #F7D27844 100%)"
	},
	{
		id: "photo-isl-qadr-01",
		label: "مسجد الليل والسكينة",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/1/16/2009-01-03-Kauno_mecete.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/1/16/2009-01-03-Kauno_mecete.jpg",
		palette: [
			"#0A1526",
			"#1A3152",
			"#EED394"
		],
		seed: 8014,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #0A1526 0%, #1A3152 70%, #EED39444 100%)"
	},
	{
		id: "photo-isl-qadr-02",
		label: "أنوار المسجد ليلاً",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Kauno_mecete_-_Mosque_of_Kaunas.jpg/960px-Kauno_mecete_-_Mosque_of_Kaunas.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/0/0f/Kauno_mecete_-_Mosque_of_Kaunas.jpg",
		palette: [
			"#091324",
			"#172E4F",
			"#F0D38E"
		],
		seed: 8027,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #091324 0%, #172E4F 70%, #F0D38E44 100%)"
	},
	{
		id: "photo-isl-qadr-03",
		label: "صحن المسجد في الليل",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Korto_de_la_Blua_moskeo_en_Erevano_07.jpg/960px-Korto_de_la_Blua_moskeo_en_Erevano_07.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/6/69/Korto_de_la_Blua_moskeo_en_Erevano_07.jpg",
		palette: [
			"#0B1726",
			"#1D3754",
			"#F2D691"
		],
		seed: 8040,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #0B1726 0%, #1D3754 70%, #F2D69144 100%)"
	},
	{
		id: "photo-isl-qadr-04",
		label: "إطلالة المسجد الليلية",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Mosque_night_view.jpg/960px-Mosque_night_view.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Mosque_night_view.jpg",
		palette: [
			"#081224",
			"#142B4F",
			"#F5D482"
		],
		seed: 8053,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #081224 0%, #142B4F 70%, #F5D48244 100%)"
	},
	{
		id: "photo-isl-qadr-05",
		label: "قيام الليل والخشوع",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Picture_of_a_mosque_taken_in_the_middle_of_the_night.jpg/960px-Picture_of_a_mosque_taken_in_the_middle_of_the_night.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/6/64/Picture_of_a_mosque_taken_in_the_middle_of_the_night.jpg",
		palette: [
			"#071021",
			"#132747",
			"#F2D284"
		],
		seed: 8066,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #071021 0%, #132747 70%, #F2D28444 100%)"
	},
	{
		id: "photo-isl-qadr-07",
		label: "أروقة المسجد المضيئة ليلاً",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Ghana_National_Mosque_night_view_inside_corridor.jpg/960px-Ghana_National_Mosque_night_view_inside_corridor.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/b/bc/Ghana_National_Mosque_night_view_inside_corridor.jpg",
		palette: [
			"#0E1A18",
			"#223D38",
			"#F2CF80"
		],
		seed: 8079,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #0E1A18 0%, #223D38 70%, #F2CF8044 100%)"
	},
	{
		id: "photo-isl-qadr-08",
		label: "المسجد المضيء ليالي العشر",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Ghana_National_Mosque%2C_Kanda_at_night.jpg/960px-Ghana_National_Mosque%2C_Kanda_at_night.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/c/cc/Ghana_National_Mosque%2C_Kanda_at_night.jpg",
		palette: [
			"#091521",
			"#17344A",
			"#F5D282"
		],
		seed: 8092,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #091521 0%, #17344A 70%, #F5D28244 100%)"
	},
	{
		id: "photo-isl-qadr-09",
		label: "ساحة المسجد في السحر",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Imam_Zadeh_Saleh%2C_T%C3%A9h%C3%A9ran_%283%29.jpg/960px-Imam_Zadeh_Saleh%2C_T%C3%A9h%C3%A9ran_%283%29.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/5/53/Imam_Zadeh_Saleh%2C_T%C3%A9h%C3%A9ran_%283%29.jpg",
		palette: [
			"#0B1821",
			"#1D3A4C",
			"#F2CE7E"
		],
		seed: 8105,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #0B1821 0%, #1D3A4C 70%, #F2CE7E44 100%)"
	},
	{
		id: "photo-isl-qadr-10",
		label: "رحاب المسجد المضيء",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Abu_dhabi%2C_Moschea_dello_Sceicco_Zayed%2C_atrio_della_sala_di_preghiera_01.jpg/960px-Abu_dhabi%2C_Moschea_dello_Sceicco_Zayed%2C_atrio_della_sala_di_preghiera_01.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/7/72/Abu_dhabi%2C_Moschea_dello_Sceicco_Zayed%2C_atrio_della_sala_di_preghiera_01.jpg",
		palette: [
			"#0C1C21",
			"#1E3F47",
			"#F5D587"
		],
		seed: 8118,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #0C1C21 0%, #1E3F47 70%, #F5D58744 100%)"
	},
	{
		id: "photo-ram-extra-01",
		label: "خيمة رمضان وسط الطبيعة",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/A_Ramadan_Tent_in_the_Heart_of_Nature.jpg/960px-A_Ramadan_Tent_in_the_Heart_of_Nature.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/d/db/A_Ramadan_Tent_in_the_Heart_of_Nature.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		palette: [
			"#1A1610",
			"#403424",
			"#F7CE78"
		],
		seed: 8131,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #1A1610 0%, #403424 70%, #F7CE7844 100%)"
	},
	{
		id: "photo-ram-extra-02",
		label: "أضواء وهلال رمضان الليلية",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Beleuchtung_zu_Ramadan_in_Frankfurt.jpg/960px-Beleuchtung_zu_Ramadan_in_Frankfurt.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/1/19/Beleuchtung_zu_Ramadan_in_Frankfurt.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		palette: [
			"#0C1426",
			"#213152",
			"#F5D07A"
		],
		seed: 8144,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #0C1426 0%, #213152 70%, #F5D07A44 100%)"
	},
	{
		id: "photo-ram-extra-03",
		label: "أنوار ليالي رمضان",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/A_Ramadan_Crescent_Decorating_the_City_of_Nasiriyah.jpg/960px-A_Ramadan_Crescent_Decorating_the_City_of_Nasiriyah.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/5/56/A_Ramadan_Crescent_Decorating_the_City_of_Nasiriyah.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		palette: [
			"#101829",
			"#243554",
			"#F5D27E"
		],
		seed: 8157,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #101829 0%, #243554 70%, #F5D27E44 100%)"
	},
	{
		id: "photo-ram-extra-04",
		label: "فوانيس وزينة رمضان",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/An_alley_in_Muizz_street..JPG/960px-An_alley_in_Muizz_street..JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/0/0b/An_alley_in_Muizz_street..JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		palette: [
			"#101829",
			"#243554",
			"#F5D27E"
		],
		seed: 8170,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #101829 0%, #243554 70%, #F5D27E44 100%)"
	},
	{
		id: "photo-ram-extra-05",
		label: "زينة الشهر الكريم",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Decorations_in_Nablus_142_-_Aug_2011.jpg/960px-Decorations_in_Nablus_142_-_Aug_2011.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/6/67/Decorations_in_Nablus_142_-_Aug_2011.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		palette: [
			"#101829",
			"#243554",
			"#F5D27E"
		],
		seed: 8183,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #101829 0%, #243554 70%, #F5D27E44 100%)"
	},
	{
		id: "photo-ram-extra-06",
		label: "أضواء شهر رمضان",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Fanous_Ramadan.jpg/960px-Fanous_Ramadan.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/7/79/Fanous_Ramadan.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		palette: [
			"#101829",
			"#243554",
			"#F5D27E"
		],
		seed: 8196,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #101829 0%, #243554 70%, #F5D27E44 100%)"
	},
	{
		id: "photo-ram-extra-07",
		label: "بهجة ليالي رمضان",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Lighting_The_Sentir_Lamp_With_My_Father_Chandra_Musliminnata.jpg/960px-Lighting_The_Sentir_Lamp_With_My_Father_Chandra_Musliminnata.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/3/35/Lighting_The_Sentir_Lamp_With_My_Father_Chandra_Musliminnata.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		palette: [
			"#101829",
			"#243554",
			"#F5D27E"
		],
		seed: 8209,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #101829 0%, #243554 70%, #F5D27E44 100%)"
	},
	{
		id: "photo-ram-extra-08",
		label: "أنوار ليالي رمضان",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Misr_gas_station_in_Safeya_Zaghloul_Street%2C_Alexandria_at_night.jpg/960px-Misr_gas_station_in_Safeya_Zaghloul_Street%2C_Alexandria_at_night.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/c/c0/Misr_gas_station_in_Safeya_Zaghloul_Street%2C_Alexandria_at_night.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		palette: [
			"#101829",
			"#243554",
			"#F5D27E"
		],
		seed: 8222,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #101829 0%, #243554 70%, #F5D27E44 100%)"
	},
	{
		id: "photo-ram-extra-09",
		label: "فوانيس وزينة رمضان",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Ramadan_atmosphere_in_the_streets_of_Alexandria.jpg/960px-Ramadan_atmosphere_in_the_streets_of_Alexandria.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/0/04/Ramadan_atmosphere_in_the_streets_of_Alexandria.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		palette: [
			"#101829",
			"#243554",
			"#F5D27E"
		],
		seed: 8235,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #101829 0%, #243554 70%, #F5D27E44 100%)"
	},
	{
		id: "photo-ram-extra-10",
		label: "زينة الشهر الكريم",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Ramadan_decoration_in_Alexandria.jpg/960px-Ramadan_decoration_in_Alexandria.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/1/18/Ramadan_decoration_in_Alexandria.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		palette: [
			"#101829",
			"#243554",
			"#F5D27E"
		],
		seed: 8248,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #101829 0%, #243554 70%, #F5D27E44 100%)"
	},
	{
		id: "photo-ram-extra-11",
		label: "أضواء شهر رمضان",
		category: "ramadan",
		style: "photo",
		externalThumbUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Ramadan_Decoration_in_Germany_22.12.2025.jpg/960px-Ramadan_Decoration_in_Germany_22.12.2025.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/8/8f/Ramadan_Decoration_in_Germany_22.12.2025.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		palette: [
			"#101829",
			"#243554",
			"#F5D27E"
		],
		seed: 8261,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #101829 0%, #243554 70%, #F5D27E44 100%)"
	},
	{
		id: "photo-isl-eid-fitr-04",
		label: "سماء النجوم والعيد",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Mesmerising_natural_beauty_-_the_milky_way_and_the_desert_at_Al_Quaa.jpg/960px-Mesmerising_natural_beauty_-_the_milky_way_and_the_desert_at_Al_Quaa.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/8/89/Mesmerising_natural_beauty_-_the_milky_way_and_the_desert_at_Al_Quaa.jpg",
		palette: [
			"#091326",
			"#192F57",
			"#F2D896"
		],
		seed: 8274,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #091326 0%, #192F57 70%, #F2D89644 100%)"
	},
	{
		id: "photo-isl-eid-adha-12",
		label: "رحاب المسجد الحرام",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Masjidil_Haram_%28Umroh_Ramadhan_2023%29-3.jpg/960px-Masjidil_Haram_%28Umroh_Ramadhan_2023%29-3.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/1/13/Masjidil_Haram_%28Umroh_Ramadhan_2023%29-3.jpg",
		palette: [
			"#0C1814",
			"#1F3B32",
			"#F5D380"
		],
		seed: 8287,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #0C1814 0%, #1F3B32 70%, #F5D38044 100%)"
	},
	{
		id: "photo-isl-dhul-hijjah-01",
		label: "الكعبة المشرفة والحرم",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/4/42/Kaaba%2C_Masjid_Al_Haram%2C_Mecca.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/4/42/Kaaba%2C_Masjid_Al_Haram%2C_Mecca.jpg",
		palette: [
			"#11151A",
			"#28303B",
			"#F5CE70"
		],
		seed: 8300,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #11151A 0%, #28303B 70%, #F5CE7044 100%)"
	},
	{
		id: "photo-isl-dhul-hijjah-03",
		label: "صحن الكعبة المشرفة",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Kaba_-_panoramio_%282%29.jpg/960px-Kaba_-_panoramio_%282%29.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Kaba_-_panoramio_%282%29.jpg",
		palette: [
			"#121821",
			"#2B374A",
			"#F5D175"
		],
		seed: 8313,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #121821 0%, #2B374A 70%, #F5D17544 100%)"
	},
	{
		id: "photo-isl-dhul-hijjah-04",
		label: "إطلالة الكعبة والحرم",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Kaaba_and_tower_behind.jpg/960px-Kaaba_and_tower_behind.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/3/35/Kaaba_and_tower_behind.jpg",
		palette: [
			"#0F151F",
			"#243145",
			"#F7D278"
		],
		seed: 8326,
		defaultEffect: "stars",
		cssPreview: "linear-gradient(135deg, #0F151F 0%, #243145 70%, #F7D27844 100%)"
	},
	{
		id: "photo-isl-dhul-hijjah-06",
		label: "الطواف حول الكعبة",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Kaaba_2_%2830922761%29.jpeg/960px-Kaaba_2_%2830922761%29.jpeg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b8/Kaaba_2_%2830922761%29.jpeg",
		palette: [
			"#10141A",
			"#262F3D",
			"#F5CE6E"
		],
		seed: 8339,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #10141A 0%, #262F3D 70%, #F5CE6E44 100%)"
	},
	{
		id: "photo-isl-dhul-hijjah-07",
		label: "المسجد الحرام بمكة",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Kaaba_44.jpg/960px-Kaaba_44.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/5/56/Kaaba_44.jpg",
		palette: [
			"#11171F",
			"#283545",
			"#F5D178"
		],
		seed: 8352,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #11171F 0%, #283545 70%, #F5D17844 100%)"
	},
	{
		id: "photo-isl-mawlid-01",
		label: "ساحة المسجد النبوي الشريف",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Outsideofmasjedolnabi2.JPG/960px-Outsideofmasjedolnabi2.JPG",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/3/32/Outsideofmasjedolnabi2.JPG",
		palette: [
			"#0C241D",
			"#1B4D3F",
			"#F5D88A"
		],
		seed: 8365,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #0C241D 0%, #1B4D3F 70%, #F5D88A44 100%)"
	},
	{
		id: "photo-isl-mawlid-02",
		label: "القبة الخضراء والمئذنة",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/MASJID_NABAVI_dome_Minaret_12122008209.jpg/960px-MASJID_NABAVI_dome_Minaret_12122008209.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/4/44/MASJID_NABAVI_dome_Minaret_12122008209.jpg",
		palette: [
			"#0B261C",
			"#18523D",
			"#F5DA8E"
		],
		seed: 8378,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #0B261C 0%, #18523D 70%, #F5DA8E44 100%)"
	},
	{
		id: "photo-isl-mawlid-03",
		label: "المسجد النبوي بالمدينة",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Masjid_Nabawi._Medina%2C_Saudi_Arabia.jpg/960px-Masjid_Nabawi._Medina%2C_Saudi_Arabia.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/f/f6/Masjid_Nabawi._Medina%2C_Saudi_Arabia.jpg",
		palette: [
			"#0D261F",
			"#1D5242",
			"#F2D688"
		],
		seed: 8391,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #0D261F 0%, #1D5242 70%, #F2D68844 100%)"
	},
	{
		id: "photo-isl-mawlid-04",
		label: "شروق المسجد النبوي",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Masjid-e-Nabawi_During_Sunrise_May_2016.jpg/960px-Masjid-e-Nabawi_During_Sunrise_May_2016.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Masjid-e-Nabawi_During_Sunrise_May_2016.jpg",
		palette: [
			"#162426",
			"#33524E",
			"#F7D586"
		],
		seed: 8404,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #162426 0%, #33524E 70%, #F7D58644 100%)"
	},
	{
		id: "photo-isl-mawlid-05",
		label: "مظلات المسجد النبوي",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Masjid-Al-Nabawi_Madinah.jpg/960px-Masjid-Al-Nabawi_Madinah.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e6/Masjid-Al-Nabawi_Madinah.jpg",
		palette: [
			"#0E241E",
			"#204F42",
			"#F2D890"
		],
		seed: 8417,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #0E241E 0%, #204F42 70%, #F2D89044 100%)"
	},
	{
		id: "photo-isl-mawlid-08",
		label: "رحاب المدينة المنورة",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Al-Masjid_an_Nabawi.jpg/960px-Al-Masjid_an_Nabawi.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Al-Masjid_an_Nabawi.jpg",
		palette: [
			"#0C221C",
			"#1B4A3E",
			"#F5D789"
		],
		seed: 8430,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #0C221C 0%, #1B4A3E 70%, #F5D78944 100%)"
	},
	{
		id: "photo-isl-hijrah-01",
		label: "واجهة مسجد قباء",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Front_Quba_Mosque.JPG/960px-Front_Quba_Mosque.JPG",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/2/23/Front_Quba_Mosque.JPG",
		palette: [
			"#132924",
			"#29574D",
			"#F2DFAB"
		],
		seed: 8443,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #132924 0%, #29574D 70%, #F2DFAB44 100%)"
	},
	{
		id: "photo-isl-hijrah-02",
		label: "مسجد قباء بالمدينة",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/8/88/Masjid_al-Quba.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/8/88/Masjid_al-Quba.jpg",
		palette: [
			"#122621",
			"#275247",
			"#F0DDA6"
		],
		seed: 8456,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #122621 0%, #275247 70%, #F0DDA644 100%)"
	},
	{
		id: "photo-isl-hijrah-07",
		label: "إشراقة مسجد قباء",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Masjid_al-Quba_%286171318123%29.jpg/960px-Masjid_al-Quba_%286171318123%29.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/a/aa/Masjid_al-Quba_%286171318123%29.jpg",
		palette: [
			"#142823",
			"#2B544A",
			"#F2DFAB"
		],
		seed: 8469,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #142823 0%, #2B544A 70%, #F2DFAB44 100%)"
	},
	{
		id: "photo-isl-hijrah-10",
		label: "قباب ومآذن قباء",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Masjid_Quba_MAD%C4%B0NAH_-_panoramio.jpg/960px-Masjid_Quba_MAD%C4%B0NAH_-_panoramio.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/0/0b/Masjid_Quba_MAD%C4%B0NAH_-_panoramio.jpg",
		palette: [
			"#112521",
			"#254F47",
			"#F0DCA4"
		],
		seed: 8482,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #112521 0%, #254F47 70%, #F0DCA444 100%)"
	},
	{
		id: "photo-isl-isra-04",
		label: "قبة الصخرة المشرفة",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Dome_of_the_Rock_2022.jpg/960px-Dome_of_the_Rock_2022.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/2/22/Dome_of_the_Rock_2022.jpg",
		palette: [
			"#10242E",
			"#224E63",
			"#F5D378"
		],
		seed: 8495,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #10242E 0%, #224E63 70%, #F5D37844 100%)"
	},
	{
		id: "photo-isl-isra-05",
		label: "ساحة المسجد الأقصى",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Western_Wall_plaza_and_Dome_of_the_Rock_from_above_2022.jpg/960px-Western_Wall_plaza_and_Dome_of_the_Rock_from_above_2022.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Western_Wall_plaza_and_Dome_of_the_Rock_from_above_2022.jpg",
		palette: [
			"#12262E",
			"#265061",
			"#F2D17A"
		],
		seed: 8508,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #12262E 0%, #265061 70%, #F2D17A44 100%)"
	},
	{
		id: "photo-isl-isra-06",
		label: "قبة الصخرة والسلسلة",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Dome_of_the_Rock_and_Dome_of_the_Chain_2022.jpg/960px-Dome_of_the_Rock_and_Dome_of_the_Chain_2022.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/6/60/Dome_of_the_Rock_and_Dome_of_the_Chain_2022.jpg",
		palette: [
			"#0F232C",
			"#214B5E",
			"#F5D47D"
		],
		seed: 8521,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #0F232C 0%, #214B5E 70%, #F5D47D44 100%)"
	},
	{
		id: "photo-isl-isra-07",
		label: "أقواس المسجد الأقصى",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Arches_and_Dome_of_the_Rock_Jerusalem_2022.jpg/960px-Arches_and_Dome_of_the_Rock_Jerusalem_2022.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/0/08/Arches_and_Dome_of_the_Rock_Jerusalem_2022.jpg",
		palette: [
			"#14242B",
			"#2C4D5C",
			"#F2CF78"
		],
		seed: 8534,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #14242B 0%, #2C4D5C 70%, #F2CF7844 100%)"
	},
	{
		id: "photo-isl-friday-01",
		label: "الجامع الأزهر الشريف",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Al_Azhar_Mosque_%282346942587%29.jpg/960px-Al_Azhar_Mosque_%282346942587%29.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/a/ac/Al_Azhar_Mosque_%282346942587%29.jpg",
		palette: [
			"#172421",
			"#314F48",
			"#F2D58A"
		],
		seed: 8547,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #172421 0%, #314F48 70%, #F2D58A44 100%)"
	},
	{
		id: "photo-isl-friday-02",
		label: "مآذن الجامع الأزهر",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Al-Azhar_Mosque_01.jpg/960px-Al-Azhar_Mosque_01.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/2/26/Al-Azhar_Mosque_01.jpg",
		palette: [
			"#142229",
			"#2C4B59",
			"#F0D285"
		],
		seed: 8560,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #142229 0%, #2C4B59 70%, #F0D28544 100%)"
	},
	{
		id: "photo-isl-friday-04",
		label: "رحاب الجامع الأزهر",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Al_Azhar_Al_Sharif_Mosque_and_university_-_al-Ghuri_double-finail_minaret_on_the_right_%2814795273695%29.jpg/960px-Al_Azhar_Al_Sharif_Mosque_and_university_-_al-Ghuri_double-finail_minaret_on_the_right_%2814795273695%29.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Al_Azhar_Al_Sharif_Mosque_and_university_-_al-Ghuri_double-finail_minaret_on_the_right_%2814795273695%29.jpg",
		palette: [
			"#152424",
			"#2E4F4E",
			"#F2D488"
		],
		seed: 8573,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #152424 0%, #2E4F4E 70%, #F2D48844 100%)"
	},
	{
		id: "photo-isl-friday-05",
		label: "صحن الأزهر الشريف",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Al_Azhar_Al_Sharif_mosque_and_university_%2814608567479%29.jpg/960px-Al_Azhar_Al_Sharif_mosque_and_university_%2814608567479%29.jpg",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/8/83/Al_Azhar_Al_Sharif_mosque_and_university_%2814608567479%29.jpg",
		palette: [
			"#172622",
			"#325249",
			"#F2D791"
		],
		seed: 8586,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #172622 0%, #325249 70%, #F2D79144 100%)"
	},
	{
		id: "photo-eid-extra-01",
		label: "المسجد الحرام والكعبة المشرفة",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Edited_Great_Mosque_of_Mecca1_5-2019-ccsa4.0_%28cropped%29.jpg/960px-Edited_Great_Mosque_of_Mecca1_5-2019-ccsa4.0_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b8/Edited_Great_Mosque_of_Mecca1_5-2019-ccsa4.0_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		palette: [
			"#10151E",
			"#263345",
			"#F7D27A"
		],
		seed: 8599,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #10151E 0%, #263345 70%, #F7D27A44 100%)"
	},
	{
		id: "photo-eid-extra-02",
		label: "الكعبة المشرفة في بهائها",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Al_Kaba.jpg/960px-Al_Kaba.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/4/47/Al_Kaba.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		palette: [
			"#11151B",
			"#2A3340",
			"#F5CE70"
		],
		seed: 8612,
		defaultEffect: "gold-dust",
		cssPreview: "linear-gradient(135deg, #11151B 0%, #2A3340 70%, #F5CE7044 100%)"
	},
	{
		id: "photo-eid-extra-03",
		label: "القبة الخضراء بالمسجد النبوي",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Gumbad_e_Khizarah.jpg/960px-Gumbad_e_Khizarah.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/8/81/Gumbad_e_Khizarah.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		palette: [
			"#0C261D",
			"#1A523E",
			"#F5DA8E"
		],
		seed: 8625,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #0C261D 0%, #1A523E 70%, #F5DA8E44 100%)"
	},
	{
		id: "photo-eid-extra-04",
		label: "مئذنة مسجد قباء بالمدينة",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/A_Minaret_of_Quba_Mosque_in_Madinah_%282025%29.jpg/960px-A_Minaret_of_Quba_Mosque_in_Madinah_%282025%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/b/bb/A_Minaret_of_Quba_Mosque_in_Madinah_%282025%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		palette: [
			"#122621",
			"#27544A",
			"#F2DFAB"
		],
		seed: 8638,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #122621 0%, #27544A 70%, #F2DFAB44 100%)"
	},
	{
		id: "photo-eid-extra-05",
		label: "ساحة مسجد قباء المبارك",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Madina_trip_49.jpg/960px-Madina_trip_49.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Madina_trip_49.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		palette: [
			"#132924",
			"#2A574D",
			"#F0DDA6"
		],
		seed: 8651,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #132924 0%, #2A574D 70%, #F0DDA644 100%)"
	},
	{
		id: "photo-eid-extra-06",
		label: "واجهة الجامع الأزهر الشريف",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Al_Azhar_Mosque_%28cropped%29.jpg/960px-Al_Azhar_Mosque_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Al_Azhar_Mosque_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		palette: [
			"#162421",
			"#314F47",
			"#F2D58A"
		],
		seed: 8664,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #162421 0%, #314F47 70%, #F2D58A44 100%)"
	},
	{
		id: "photo-eid-extra-07",
		label: "بوابة الجامع الأزهر الشريف",
		category: "eid",
		style: "photo",
		externalThumbUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/A_side_view_of_the_front_gate_of_Al_Azhar_mosque._%28cropped%29.jpg/960px-A_side_view_of_the_front_gate_of_Al_Azhar_mosque._%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		externalUrl: "https://upload.wikimedia.org/wikipedia/commons/1/1c/A_side_view_of_the_front_gate_of_Al_Azhar_mosque._%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		palette: [
			"#152423",
			"#2E4F4C",
			"#F2D488"
		],
		seed: 8677,
		defaultEffect: "sunbeams",
		cssPreview: "linear-gradient(135deg, #152423 0%, #2E4F4C 70%, #F2D48844 100%)"
	}
];
var CARD_ART_LIBRARY = [...[
	{
		id: "mountain-dawn-img",
		label: "جبال الفجر الهادئة",
		category: "quran",
		style: "photo",
		imgKey: "mountainDawn",
		palette: [
			"#12222B",
			"#334C5C",
			"#F0CF93"
		],
		seed: 15,
		defaultEffect: "sunbeams",
		cssPreview: ""
	},
	{
		id: "sea-sunset-img",
		label: "غروب البحر الهادئ",
		category: "quran",
		style: "photo",
		imgKey: "seaSunset",
		palette: [
			"#1C1E2E",
			"#4F3A32",
			"#F5CB84"
		],
		seed: 16,
		defaultEffect: "gold-dust",
		cssPreview: ""
	},
	{
		id: "sea-moon-img",
		label: "بحر القمر",
		category: "quran",
		style: "photo",
		imgKey: "seaMoonlight",
		palette: [
			"#081A22",
			"#103441",
			"#D8EBF5"
		],
		seed: 7,
		defaultEffect: "stars",
		cssPreview: ""
	},
	{
		id: "garden-green-img",
		label: "حديقة وروضة خضراء",
		category: "quran",
		style: "photo",
		imgKey: "gardenGreen",
		palette: [
			"#132919",
			"#2E5934",
			"#E6DC9E"
		],
		seed: 18,
		defaultEffect: "sunbeams",
		cssPreview: ""
	},
	{
		id: "olive-img",
		label: "جنائن الزيتون",
		category: "quran",
		style: "photo",
		imgKey: "oliveCourtyard",
		palette: [
			"#19251A",
			"#3B4830",
			"#EBD091"
		],
		seed: 8,
		defaultEffect: "sunbeams",
		cssPreview: ""
	},
	{
		id: "valley-img",
		label: "وادي الفجر الأخضر",
		category: "quran",
		style: "photo",
		imgKey: "valley",
		palette: [
			"#152B24",
			"#3E4F37",
			"#E6CA8A"
		],
		seed: 5,
		defaultEffect: "sunbeams",
		cssPreview: ""
	},
	{
		id: "rain-img",
		label: "مطر الطبيعة",
		category: "quran",
		style: "photo",
		imgKey: "rain",
		palette: [
			"#0F1F24",
			"#1F3A44",
			"#A8D0E6"
		],
		seed: 4,
		defaultEffect: "rain",
		cssPreview: ""
	},
	{
		id: "desert-img",
		label: "كثبان الصحراء والهلال",
		category: "quran",
		style: "photo",
		imgKey: "desert",
		palette: [
			"#1A1C26",
			"#4E3929",
			"#E9C478"
		],
		seed: 3,
		defaultEffect: "stars",
		cssPreview: ""
	},
	{
		id: "dawn-img",
		label: "إشراقة الفجر",
		category: "quran",
		style: "photo",
		imgKey: "dawn",
		palette: [
			"#182623",
			"#413D2F",
			"#E8C986"
		],
		seed: 2,
		defaultEffect: "sunbeams",
		cssPreview: ""
	},
	{
		id: "starry-img",
		label: "سماء الليل والنجوم",
		category: "quran",
		style: "photo",
		imgKey: "starry",
		palette: [
			"#091224",
			"#1A2B48",
			"#E9D6A5"
		],
		seed: 6,
		defaultEffect: "stars",
		cssPreview: ""
	},
	{
		id: "nature-river-dawn-img",
		label: "نهر الوادي عند الفجر",
		category: "quran",
		style: "photo",
		imgKey: "natureRiverDawn",
		palette: [
			"#10251C",
			"#2B4C38",
			"#EBD090"
		],
		seed: 21,
		defaultEffect: "sunbeams",
		cssPreview: ""
	},
	{
		id: "ramadan-crescent-img",
		label: "هلال رمضان الذهبي",
		category: "ramadan",
		style: "photo",
		imgKey: "ramadanCrescent",
		palette: [
			"#061C1B",
			"#0C3230",
			"#F0CF7F"
		],
		seed: 9,
		defaultEffect: "stars",
		cssPreview: ""
	},
	{
		id: "ramadan-fanoos-img",
		label: "فانوس ومائدة السحر",
		category: "ramadan",
		style: "photo",
		imgKey: "ramadanFanoos",
		palette: [
			"#1B120C",
			"#3A2312",
			"#F2C16E"
		],
		seed: 10,
		defaultEffect: "gold-dust",
		cssPreview: ""
	},
	{
		id: "ramadan-street-img",
		label: "زينة رمضان في الشوارع",
		category: "ramadan",
		style: "photo",
		imgKey: "ramadanStreet",
		palette: [
			"#111526",
			"#332419",
			"#FAD175"
		],
		seed: 19,
		defaultEffect: "gold-dust",
		cssPreview: ""
	},
	{
		id: "ramadan-lantern-courtyard-img",
		label: "صحن المسجد وفوانيس رمضان",
		category: "ramadan",
		style: "photo",
		imgKey: "ramadanLanternCourtyard",
		palette: [
			"#0B1F1C",
			"#283A31",
			"#F4CE7C"
		],
		seed: 22,
		defaultEffect: "gold-dust",
		cssPreview: ""
	},
	{
		id: "lantern-img",
		label: "فانوس ليالي رمضان",
		category: "ramadan",
		style: "photo",
		imgKey: "lantern",
		palette: [
			"#131018",
			"#2E2219",
			"#F0C878"
		],
		seed: 11,
		defaultEffect: "gold-dust",
		cssPreview: ""
	},
	{
		id: "eid-fitr-floral-img",
		label: "ياسمين عيد الفطر",
		category: "eid",
		style: "photo",
		imgKey: "eidFitrFloral",
		palette: [
			"#14342D",
			"#2D5950",
			"#F2DFAB"
		],
		seed: 12,
		defaultEffect: "sunbeams",
		cssPreview: ""
	},
	{
		id: "eid-adha-court-img",
		label: "صحن الحرم في العيد",
		category: "eid",
		style: "photo",
		imgKey: "eidAdhaCourtyard",
		palette: [
			"#091326",
			"#1F2F4C",
			"#F2D082"
		],
		seed: 13,
		defaultEffect: "stars",
		cssPreview: ""
	},
	{
		id: "eid-street-img",
		label: "فرحة وصلاة العيد",
		category: "eid",
		style: "photo",
		imgKey: "eidStreet",
		palette: [
			"#1A2923",
			"#3D5748",
			"#F5DCA0"
		],
		seed: 20,
		defaultEffect: "sunbeams",
		cssPreview: ""
	}
], ...EXTRA_CARD_PHOTO_ITEMS];
var BY_ID_MAP = new Map(CARD_ART_LIBRARY.map((i) => [i.id, i]));
function getCardArtById(id) {
	return BY_ID_MAP.get(id) ?? CARD_ART_LIBRARY[0];
}
var MOTION_CYCLE = [
	"karaoke",
	"reveal",
	"scroll",
	"pulse"
];
var EID_TAKBEERAT_MP3 = "https://archive.org/download/eid-takbeerat/EidTakbeerat.mp3";
var RAMADAN_LINES = [
	{
		text: "إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ ۝ وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ ۝ لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ",
		source: "ليلة القدر · سورة القدر ١-٣",
		surahNumber: 97,
		ayahNumbers: [
			1,
			2,
			3
		]
	},
	{
		text: "يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ",
		source: "رمضان كريم · سورة البقرة ١٨٣",
		surahNumber: 2,
		ayahNumbers: [183]
	},
	{
		text: "وَمِنْهُمْ مَنْ يَقُولُ رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
		source: "دعاء جامع · سورة البقرة ٢٠١",
		surahNumber: 2,
		ayahNumbers: [201]
	},
	{
		text: "رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ",
		source: "دعاء رمضان للوالدين · سورة إبراهيم ٤١",
		surahNumber: 14,
		ayahNumbers: [41]
	},
	{
		text: "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ ۖ فَلْيَسْتَجِيبُوا لِي وَلْيُؤْمِنُوا بِي لَعَلَّهُمْ يَرْشُدُونَ",
		source: "آية الدعاء · سورة البقرة ١٨٦",
		surahNumber: 2,
		ayahNumbers: [186]
	}
];
var EID_LINES = [
	{
		text: "اللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ لَا إِلَٰهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ وَلِلَّهِ الْحَمْدُ.",
		source: "تكبيرات العيد المبارك",
		customAudioUrl: EID_TAKBEERAT_MP3
	},
	{
		text: "إِذْ أَوَى الْفِتْيَةُ إِلَى الْكَهْفِ فَقَالُوا رَبَّنَا آتِنَا مِنْ لَدُنْكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا",
		source: "جمعة مباركة · سورة الكهف ١٠",
		surahNumber: 18,
		ayahNumbers: [10]
	},
	{
		text: "اللَّهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ لِلَّهِ كَثِيرًا وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلًا.",
		source: "عيد فطر وأضحى مبارك · التكبيرات",
		customAudioUrl: EID_TAKBEERAT_MP3
	},
	{
		text: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً ۚ إِنَّكَ أَنْتَ الْوَهَّابُ",
		source: "دعاء القبول والثبات · سورة آل عمران ٨",
		surahNumber: 3,
		ayahNumbers: [8]
	}
];
var VIDEO_SCENE_LIBRARY = [
	...[
		{
			id: "v-vid-mountain-dawn",
			label: "جبال الفجر الهادئة",
			subtitle: "طبيعة · بصوت المقرئ",
			category: "quran",
			bgId: "mountain-dawn-img",
			effect: "sunbeams",
			motionStyle: "karaoke",
			overlayOpacity: 38,
			verseIndex: 0
		},
		{
			id: "v-vid-sea-sunset",
			label: "غروب البحر الهادئ",
			subtitle: "بحور · بصوت المقرئ",
			category: "quran",
			bgId: "sea-sunset-img",
			effect: "gold-dust",
			motionStyle: "reveal",
			overlayOpacity: 38,
			verseIndex: 2
		},
		{
			id: "v-vid-sea-moon",
			label: "بحر القمر",
			subtitle: "بحور وليل · بصوت المقرئ",
			category: "quran",
			bgId: "sea-moon-img",
			effect: "stars",
			motionStyle: "karaoke",
			overlayOpacity: 38,
			verseIndex: 4
		},
		{
			id: "v-vid-garden-green",
			label: "حديقة وروضة خضراء",
			subtitle: "جناين · بصوت المقرئ",
			category: "quran",
			bgId: "garden-green-img",
			effect: "sunbeams",
			motionStyle: "reveal",
			overlayOpacity: 42,
			verseIndex: 3
		},
		{
			id: "v-vid-olive",
			label: "جنائن الزيتون",
			subtitle: "طبيعة · بصوت المقرئ",
			category: "quran",
			bgId: "olive-img",
			effect: "sunbeams",
			motionStyle: "reveal",
			overlayOpacity: 44,
			verseIndex: 0
		},
		{
			id: "v-vid-valley",
			label: "وادي الفجر الأخضر",
			subtitle: "جبال ووديان · بصوت المقرئ",
			category: "quran",
			bgId: "valley-img",
			effect: "sunbeams",
			motionStyle: "karaoke",
			overlayOpacity: 42,
			verseIndex: 1
		},
		{
			id: "v-vid-rain",
			label: "مطر الطبيعة",
			subtitle: "زخات مطر · بصوت المقرئ",
			category: "quran",
			bgId: "rain-img",
			effect: "rain",
			motionStyle: "karaoke",
			overlayOpacity: 46,
			verseIndex: 3
		},
		{
			id: "v-vid-desert",
			label: "كثبان الصحراء والهلال",
			subtitle: "طبيعة · بصوت المقرئ",
			category: "quran",
			bgId: "desert-img",
			effect: "stars",
			motionStyle: "reveal",
			overlayOpacity: 40,
			verseIndex: 5
		},
		{
			id: "v-vid-stars",
			label: "سماء الليل والنجوم",
			subtitle: "نجوم · بصوت المقرئ",
			category: "quran",
			bgId: "starry-img",
			effect: "stars",
			motionStyle: "karaoke",
			overlayOpacity: 44,
			verseIndex: 4
		},
		{
			id: "v-vid-dawn",
			label: "إشراقة الفجر",
			subtitle: "أشعة الفجر · بصوت المقرئ",
			category: "quran",
			bgId: "dawn-img",
			effect: "sunbeams",
			motionStyle: "karaoke",
			overlayOpacity: 42,
			verseIndex: 1
		},
		{
			id: "v-vid-ramadan-street",
			label: "زينة رمضان بالشوارع",
			subtitle: "رمضان · تلاوة آيات ليلة القدر",
			category: "ramadan",
			bgId: "ramadan-street-img",
			effect: "gold-dust",
			motionStyle: "karaoke",
			overlayOpacity: 40,
			customText: RAMADAN_LINES[0].text,
			customSource: RAMADAN_LINES[0].source,
			surahNumber: RAMADAN_LINES[0].surahNumber,
			ayahNumbers: RAMADAN_LINES[0].ayahNumbers
		},
		{
			id: "v-vid-ramadan-crescent",
			label: "هلال رمضان الذهبي",
			subtitle: "رمضان · تلاوة آية الصيام",
			category: "ramadan",
			bgId: "ramadan-crescent-img",
			effect: "stars",
			motionStyle: "karaoke",
			overlayOpacity: 36,
			customText: RAMADAN_LINES[1].text,
			customSource: RAMADAN_LINES[1].source,
			surahNumber: RAMADAN_LINES[1].surahNumber,
			ayahNumbers: RAMADAN_LINES[1].ayahNumbers
		},
		{
			id: "v-vid-ramadan-fanoos",
			label: "فانوس السحور",
			subtitle: "رمضان · دعاء ربنا آتنا بالصوت",
			category: "ramadan",
			bgId: "ramadan-fanoos-img",
			effect: "gold-dust",
			motionStyle: "karaoke",
			overlayOpacity: 42,
			customText: RAMADAN_LINES[2].text,
			customSource: RAMADAN_LINES[2].source,
			surahNumber: RAMADAN_LINES[2].surahNumber,
			ayahNumbers: RAMADAN_LINES[2].ayahNumbers
		},
		{
			id: "v-vid-lantern",
			label: "فانوس ليالي رمضان",
			subtitle: "رمضان · دعاء الوالدين بالصوت",
			category: "ramadan",
			bgId: "lantern-img",
			effect: "gold-dust",
			motionStyle: "karaoke",
			overlayOpacity: 44,
			customText: RAMADAN_LINES[3].text,
			customSource: RAMADAN_LINES[3].source,
			surahNumber: RAMADAN_LINES[3].surahNumber,
			ayahNumbers: RAMADAN_LINES[3].ayahNumbers
		},
		{
			id: "v-vid-eid-street",
			label: "فرحة وصلاة العيد",
			subtitle: "عيد · تكبيرات العيد بصوت رجالي",
			category: "eid",
			bgId: "eid-street-img",
			effect: "sunbeams",
			motionStyle: "karaoke",
			overlayOpacity: 42,
			customText: EID_LINES[0].text,
			customSource: EID_LINES[0].source,
			customAudioUrl: EID_LINES[0].customAudioUrl
		},
		{
			id: "v-vid-eid-fitr",
			label: "ياسمين عيد الفطر",
			subtitle: "عيد · تكبيرات العيد بصوت رجالي",
			category: "eid",
			bgId: "eid-fitr-floral-img",
			effect: "sunbeams",
			motionStyle: "karaoke",
			overlayOpacity: 44,
			customText: EID_LINES[2].text,
			customSource: EID_LINES[2].source,
			customAudioUrl: EID_LINES[2].customAudioUrl
		},
		{
			id: "v-vid-eid-adha",
			label: "صحن الحرم في العيد",
			subtitle: "جمعة مباركة · تلاوة من سورة الكهف",
			category: "eid",
			bgId: "eid-adha-court-img",
			effect: "stars",
			motionStyle: "karaoke",
			overlayOpacity: 42,
			customText: EID_LINES[1].text,
			customSource: EID_LINES[1].source,
			surahNumber: EID_LINES[1].surahNumber,
			ayahNumbers: EID_LINES[1].ayahNumbers
		}
	],
	...EXTRA_CARD_PHOTO_ITEMS.filter((item) => item.category === "quran").slice(0, 12).map((art, i) => ({
		id: `v-${art.id}`,
		label: art.label,
		subtitle: "طبيعة · بصوت المقرئ",
		category: "quran",
		bgId: art.id,
		effect: art.defaultEffect,
		motionStyle: MOTION_CYCLE[i % MOTION_CYCLE.length],
		overlayOpacity: 40,
		verseIndex: i % 6
	})),
	...EXTRA_CARD_PHOTO_ITEMS.filter((item) => item.category === "ramadan").slice(0, 8).map((art, i) => {
		const line = RAMADAN_LINES[i % RAMADAN_LINES.length];
		return {
			id: `v-${art.id}`,
			label: art.label,
			subtitle: "أجواء رمضان · بصوت المقرئ",
			category: "ramadan",
			bgId: art.id,
			effect: art.defaultEffect,
			motionStyle: MOTION_CYCLE[(i + 1) % MOTION_CYCLE.length],
			overlayOpacity: 40,
			customText: line.text,
			customSource: line.source,
			surahNumber: line.surahNumber,
			ayahNumbers: line.ayahNumbers,
			customAudioUrl: line.customAudioUrl
		};
	}),
	...EXTRA_CARD_PHOTO_ITEMS.filter((item) => item.category === "eid").slice(0, 8).map((art, i) => {
		const line = EID_LINES[i % EID_LINES.length];
		return {
			id: `v-${art.id}`,
			label: art.label,
			subtitle: line.customAudioUrl ? "عيد · تكبيرات بصوت رجالي" : "الحرمين والأعياد · بصوت المقرئ",
			category: "eid",
			bgId: art.id,
			effect: art.defaultEffect,
			motionStyle: MOTION_CYCLE[(i + 2) % MOTION_CYCLE.length],
			overlayOpacity: 40,
			customText: line.text,
			customSource: line.source,
			surahNumber: line.surahNumber,
			ayahNumbers: line.ayahNumbers,
			customAudioUrl: line.customAudioUrl
		};
	})
];
/**
* Deterministic crisp procedural Islamic background artwork generator.
* Works 100% offline at full 1080p+ canvas resolution with subtle motion breathing.
*/
function seededRandom(seed) {
	let s = seed % 0x7fffffff;
	if (s <= 0) s += 0x7ffffffe;
	return () => {
		s = s * 16807 % 0x7fffffff;
		return (s - 1) / 0x7ffffffe;
	};
}
function drawProceduralCardArt(ctx, w, h, item, timeSec = 0, isMotionFrame = false) {
	const [c1, c2, accent] = item.palette;
	const rand = seededRandom(item.seed);
	const breathe = isMotionFrame ? Math.sin(timeSec * .6) * .04 : 0;
	const grad = ctx.createLinearGradient(0, 0, w * .65, h);
	grad.addColorStop(0, c1);
	grad.addColorStop(1, c2);
	ctx.fillStyle = grad;
	ctx.fillRect(0, 0, w, h);
	const glowX = w * (.5 + (isMotionFrame ? Math.sin(timeSec * .25) * .05 : 0));
	const glowY = h * (.28 + (isMotionFrame ? Math.cos(timeSec * .22) * .03 : 0));
	const rg = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, Math.max(w, h) * (.64 + breathe));
	rg.addColorStop(0, item.isLight ? "rgba(255,255,255,0.48)" : `${accent}30`);
	rg.addColorStop(.55, item.isLight ? `${accent}12` : `${accent}10`);
	rg.addColorStop(1, "rgba(0,0,0,0)");
	ctx.fillStyle = rg;
	ctx.fillRect(0, 0, w, h);
	ctx.save();
	switch (item.style) {
		case "dome-sky": {
			for (let i = 0; i < 45; i++) {
				const sx = rand() * w;
				const sy = rand() * h * .62;
				const r = 1 + rand() * 2;
				ctx.beginPath();
				ctx.arc(sx, sy, r, 0, Math.PI * 2);
				ctx.fillStyle = item.isLight ? `${accent}35` : `rgba(255,244,214,${(.4 + rand() * .5).toFixed(2)})`;
				ctx.fill();
			}
			const cx = w * .76;
			const cy = h * .2;
			const cr = Math.min(w, h) * .055;
			ctx.beginPath();
			ctx.arc(cx, cy, cr, 0, Math.PI * 2);
			ctx.fillStyle = item.isLight ? `${accent}55` : accent;
			ctx.fill();
			ctx.beginPath();
			ctx.arc(cx + cr * .34, cy - cr * .14, cr * .86, 0, Math.PI * 2);
			ctx.fillStyle = c1;
			ctx.fill();
			ctx.fillStyle = item.isLight ? `${accent}30` : "rgba(0,0,0,0.42)";
			ctx.beginPath();
			ctx.moveTo(0, h);
			ctx.lineTo(0, h * .84);
			ctx.lineTo(w * .22, h * .84);
			ctx.lineTo(w * .22, h * .58);
			ctx.lineTo(w * .245, h * .52);
			ctx.lineTo(w * .27, h * .58);
			ctx.lineTo(w * .27, h * .8);
			ctx.lineTo(w * .34, h * .8);
			ctx.quadraticCurveTo(w * .5, h * .56, w * .66, h * .8);
			ctx.lineTo(w * .73, h * .8);
			ctx.lineTo(w * .73, h * .58);
			ctx.lineTo(w * .755, h * .52);
			ctx.lineTo(w * .78, h * .58);
			ctx.lineTo(w * .78, h * .84);
			ctx.lineTo(w, h * .84);
			ctx.lineTo(w, h);
			ctx.closePath();
			ctx.fill();
			break;
		}
		case "chandelier":
			ctx.strokeStyle = `${accent}78`;
			ctx.lineWidth = Math.max(2, w * .0022);
			ctx.beginPath();
			ctx.moveTo(w / 2, 0);
			ctx.lineTo(w / 2, h * .14);
			ctx.stroke();
			ctx.beginPath();
			ctx.moveTo(w * .16, h * .18);
			ctx.quadraticCurveTo(w * .5, h * .29, w * .84, h * .18);
			ctx.stroke();
			[
				.18,
				.3,
				.42,
				.5,
				.58,
				.7,
				.82
			].forEach((xp, idx) => {
				const dx = w * xp;
				const swing = isMotionFrame ? Math.sin(timeSec * .9 + idx) * 4 : 0;
				const dy = h * (.24 + idx % 2 * .055);
				ctx.strokeStyle = `${accent}55`;
				ctx.lineWidth = 1.4;
				ctx.beginPath();
				ctx.moveTo(dx, h * .16);
				ctx.lineTo(dx + swing, dy);
				ctx.stroke();
				const lg = ctx.createRadialGradient(dx + swing, dy, 2, dx + swing, dy, Math.min(w, h) * .09);
				lg.addColorStop(0, `${accent}70`);
				lg.addColorStop(1, "rgba(0,0,0,0)");
				ctx.fillStyle = lg;
				ctx.beginPath();
				ctx.arc(dx + swing, dy, Math.min(w, h) * .09, 0, Math.PI * 2);
				ctx.fill();
				ctx.fillStyle = "#FFF5CC";
				ctx.beginPath();
				ctx.arc(dx + swing, dy, 6, 0, Math.PI * 2);
				ctx.fill();
			});
			break;
		case "dunes":
			ctx.beginPath();
			ctx.arc(w * .5, h * .28, Math.min(w, h) * .13, 0, Math.PI * 2);
			ctx.fillStyle = item.isLight ? `${accent}2E` : `${accent}42`;
			ctx.fill();
			for (let d = 0; d < 3; d++) {
				ctx.fillStyle = item.isLight ? `${accent}${String(18 + d * 12).padStart(2, "0")}` : `rgba(0,0,0,${(.18 + d * .12).toFixed(2)})`;
				ctx.beginPath();
				ctx.moveTo(0, h);
				const by = h * (.64 + d * .1);
				ctx.quadraticCurveTo(w * (.26 + d * .08), by - h * .14, w * .58, by + h * .02);
				ctx.quadraticCurveTo(w * .84, by - h * .08, w, by + h * .04);
				ctx.lineTo(w, h);
				ctx.closePath();
				ctx.fill();
			}
			break;
		case "mountains":
			ctx.beginPath();
			ctx.arc(w * .52, h * .24, Math.min(w, h) * .11, 0, Math.PI * 2);
			ctx.fillStyle = item.isLight ? `${accent}2E` : `${accent}40`;
			ctx.fill();
			ctx.fillStyle = item.isLight ? `${accent}20` : "rgba(0,0,0,0.26)";
			ctx.beginPath();
			ctx.moveTo(0, h);
			ctx.lineTo(0, h * .74);
			ctx.lineTo(w * .28, h * .48);
			ctx.lineTo(w * .55, h * .72);
			ctx.lineTo(w * .8, h * .44);
			ctx.lineTo(w, h * .68);
			ctx.lineTo(w, h);
			ctx.closePath();
			ctx.fill();
			ctx.fillStyle = item.isLight ? `${accent}34` : "rgba(0,0,0,0.4)";
			ctx.beginPath();
			ctx.moveTo(0, h);
			ctx.lineTo(0, h * .84);
			ctx.lineTo(w * .34, h * .62);
			ctx.lineTo(w * .68, h * .86);
			ctx.lineTo(w, h * .6);
			ctx.lineTo(w, h);
			ctx.closePath();
			ctx.fill();
			break;
		case "mandala": {
			ctx.strokeStyle = item.isLight ? `${accent}2B` : `${accent}32`;
			ctx.lineWidth = 1.6;
			[0, w].forEach((cx) => [0, h].forEach((cy) => {
				for (let r = 1; r <= 4; r++) {
					ctx.beginPath();
					ctx.arc(cx, cy, Math.min(w, h) * (.1 + r * .055), 0, Math.PI * 2);
					ctx.stroke();
				}
			}));
			ctx.save();
			ctx.translate(w / 2, h / 2);
			ctx.rotate(isMotionFrame ? timeSec * .03 : 0);
			const sz = Math.min(w, h) * .58;
			ctx.strokeRect(-sz / 2, -sz / 2, sz, sz);
			ctx.rotate(Math.PI / 4);
			ctx.strokeRect(-sz / 2, -sz / 2, sz, sz);
			ctx.restore();
			break;
		}
		case "geometric": {
			ctx.strokeStyle = item.isLight ? `${accent}22` : `${accent}24`;
			ctx.lineWidth = Math.max(1, w * .0014);
			const step = Math.round(Math.min(w, h) / 7);
			for (let gx = -step; gx <= w + step; gx += step) for (let gy = -step; gy <= h + step; gy += step) {
				ctx.save();
				ctx.translate(gx, gy);
				ctx.rotate(isMotionFrame ? timeSec * .025 : 0);
				const r = step * .34;
				ctx.strokeRect(-r / 2, -r / 2, r, r);
				ctx.rotate(Math.PI / 4);
				ctx.strokeRect(-r / 2, -r / 2, r, r);
				ctx.restore();
			}
			break;
		}
		case "rosette": {
			ctx.translate(w / 2, h * .5);
			ctx.rotate(isMotionFrame ? timeSec * .03 : .1);
			ctx.strokeStyle = item.isLight ? `${accent}2A` : `${accent}2B`;
			ctx.lineWidth = 1.6;
			const maxR = Math.min(w, h) * .52;
			const petals = 12;
			for (let layer = 1; layer <= 3; layer++) {
				const lr = maxR * (.36 + layer * .22);
				for (let i = 0; i < petals; i++) {
					ctx.save();
					ctx.rotate(i / petals * Math.PI * 2);
					ctx.beginPath();
					ctx.moveTo(0, 0);
					ctx.quadraticCurveTo(lr * .32, -lr * .24, lr, 0);
					ctx.quadraticCurveTo(lr * .32, lr * .24, 0, 0);
					ctx.stroke();
					ctx.restore();
				}
			}
			break;
		}
		case "arch": {
			const archW = w * .72;
			const archTop = h * .12;
			const archBot = h * .94;
			ctx.strokeStyle = item.isLight ? `${accent}3A` : `${accent}48`;
			ctx.lineWidth = Math.max(2, w * .0028);
			for (let k = 0; k < 2; k++) {
				const inset = k * Math.min(w, h) * .024;
				const left = (w - archW) / 2 + inset;
				const right = (w + archW) / 2 - inset;
				const midX = w / 2;
				const springY = archTop + (archBot - archTop) * .34;
				ctx.beginPath();
				ctx.moveTo(left, archBot);
				ctx.lineTo(left, springY);
				ctx.quadraticCurveTo(left, archTop + inset, midX, archTop + inset * .8);
				ctx.quadraticCurveTo(right, archTop + inset, right, springY);
				ctx.lineTo(right, archBot);
				ctx.stroke();
			}
			ctx.fillStyle = item.isLight ? `${accent}45` : `${accent}66`;
			ctx.beginPath();
			ctx.moveTo(w / 2, archTop);
			ctx.lineTo(w / 2, archTop + h * .045);
			ctx.stroke();
			ctx.beginPath();
			ctx.arc(w / 2, archTop + h * .052, Math.min(w, h) * .009, 0, Math.PI * 2);
			ctx.fill();
			break;
		}
		case "crescent-sky": {
			for (let i = 0; i < 65; i++) {
				const sx = rand() * w;
				const sy = rand() * h * .72;
				const r = .8 + rand() * 2.3;
				const tw = isMotionFrame ? .35 + .55 * Math.abs(Math.sin(timeSec * 1.4 + i)) : .45 + rand() * .45;
				ctx.beginPath();
				ctx.arc(sx, sy, r, 0, Math.PI * 2);
				ctx.fillStyle = item.isLight ? `${accent}35` : `rgba(255,244,214,${tw.toFixed(2)})`;
				ctx.fill();
			}
			const cx = w * .5;
			const cy = h * .19;
			const cr = Math.min(w, h) * .07;
			ctx.save();
			ctx.beginPath();
			ctx.arc(cx, cy, cr, 0, Math.PI * 2);
			ctx.fillStyle = item.isLight ? `${accent}55` : accent;
			ctx.shadowColor = accent;
			ctx.shadowBlur = isMotionFrame ? 26 + breathe * 120 : 20;
			ctx.fill();
			ctx.shadowBlur = 0;
			ctx.beginPath();
			ctx.arc(cx + cr * .32, cy - cr * .14, cr * .86, 0, Math.PI * 2);
			ctx.fillStyle = c1;
			ctx.fill();
			ctx.restore();
			ctx.fillStyle = "rgba(0,0,0,0.22)";
			ctx.beginPath();
			ctx.moveTo(0, h);
			ctx.lineTo(0, h * .84);
			ctx.quadraticCurveTo(w * .25, h * .78, w * .5, h * .85);
			ctx.quadraticCurveTo(w * .78, h * .91, w, h * .82);
			ctx.lineTo(w, h);
			ctx.closePath();
			ctx.fill();
			break;
		}
		case "lantern-glow":
			[w * .17, w * .83].forEach((lx, idx) => {
				const cordH = h * (idx === 0 ? .14 : .19);
				const swing = isMotionFrame ? Math.sin(timeSec * .9 + idx * 2) * .04 : 0;
				ctx.save();
				ctx.translate(lx, 0);
				ctx.rotate(swing);
				ctx.strokeStyle = `${accent}70`;
				ctx.lineWidth = 2;
				ctx.beginPath();
				ctx.moveTo(0, 0);
				ctx.lineTo(0, cordH);
				ctx.stroke();
				const lg = ctx.createRadialGradient(0, cordH + 34, 4, 0, cordH + 34, Math.min(w, h) * .18);
				lg.addColorStop(0, `${accent}55`);
				lg.addColorStop(1, "rgba(0,0,0,0)");
				ctx.fillStyle = lg;
				ctx.beginPath();
				ctx.arc(0, cordH + 34, Math.min(w, h) * .18, 0, Math.PI * 2);
				ctx.fill();
				ctx.fillStyle = item.isLight ? `${accent}55` : `${accent}AA`;
				ctx.beginPath();
				ctx.moveTo(-16, cordH + 14);
				ctx.lineTo(0, cordH);
				ctx.lineTo(16, cordH + 14);
				ctx.lineTo(22, cordH + 46);
				ctx.lineTo(0, cordH + 62);
				ctx.lineTo(-22, cordH + 46);
				ctx.closePath();
				ctx.fill();
				ctx.fillStyle = "#FFF3C4";
				ctx.beginPath();
				ctx.arc(0, cordH + 34, 7, 0, Math.PI * 2);
				ctx.fill();
				ctx.restore();
			});
			break;
		case "sunburst": {
			const ox = w * .5;
			const oy = -h * .05;
			const rays = 18;
			for (let i = 0; i < rays; i++) {
				const a1 = i / rays * Math.PI + (isMotionFrame ? Math.sin(timeSec * .3) * .05 : 0);
				const a2 = a1 + Math.PI / (rays * 2.4);
				ctx.fillStyle = item.isLight ? `${accent}14` : `${accent}16`;
				ctx.beginPath();
				ctx.moveTo(ox, oy);
				ctx.lineTo(ox + Math.cos(a1) * Math.max(w, h) * 1.4, oy + Math.sin(a1) * Math.max(w, h) * 1.4);
				ctx.lineTo(ox + Math.cos(a2) * Math.max(w, h) * 1.4, oy + Math.sin(a2) * Math.max(w, h) * 1.4);
				ctx.closePath();
				ctx.fill();
			}
			break;
		}
		case "bokeh":
			for (let i = 0; i < 30; i++) {
				const bx = rand() * w;
				const by = rand() * h;
				const br = Math.min(w, h) * (.025 + rand() * .085);
				const shift = isMotionFrame ? Math.sin(timeSec * .4 + i) * 14 : 0;
				ctx.beginPath();
				ctx.arc(bx + shift, by, br, 0, Math.PI * 2);
				ctx.fillStyle = item.isLight ? `${accent}1A` : `rgba(248, 222, 152, ${(.04 + rand() * .1).toFixed(3)})`;
				ctx.fill();
			}
			break;
		case "marble":
			ctx.strokeStyle = item.isLight ? `${accent}26` : `${accent}2C`;
			for (let v = 0; v < 9; v++) {
				ctx.lineWidth = 1 + rand() * 3;
				ctx.beginPath();
				let x = rand() * w;
				ctx.moveTo(x, 0);
				for (let s = 1; s <= 8; s++) {
					x += (rand() - .5) * w * .25;
					ctx.lineTo(x, h / 8 * s);
				}
				ctx.stroke();
			}
			break;
		case "waves":
			for (let l = 0; l < 6; l++) {
				const baseY = h * (.64 + l * .068);
				ctx.fillStyle = item.isLight ? `${accent}${String(12 + l * 5).padStart(2, "0")}` : `rgba(255,255,255,${(.03 + l * .015).toFixed(3)})`;
				ctx.beginPath();
				ctx.moveTo(0, h);
				for (let x = 0; x <= w; x += 40) ctx.lineTo(x, baseY + Math.sin(x / w * Math.PI * 3 + l * 1.2 + (isMotionFrame ? timeSec * .65 : 0)) * (h * .018));
				ctx.lineTo(w, h);
				ctx.closePath();
				ctx.fill();
			}
			break;
		case "stars":
			for (let i = 0; i < 95; i++) {
				const sx = rand() * w;
				const sy = rand() * h;
				const r = .8 + rand() * 2.5;
				const pulse = isMotionFrame ? .25 + .65 * Math.pow(Math.abs(Math.sin(timeSec * (1 + rand()) + i)), 2) : .4 + rand() * .5;
				ctx.beginPath();
				ctx.arc(sx, sy, r, 0, Math.PI * 2);
				ctx.fillStyle = item.isLight ? `${accent}30` : `rgba(255,244,218,${pulse.toFixed(2)})`;
				ctx.fill();
			}
			break;
		case "floral-dots":
			[
				[0, 0],
				[w, 0],
				[0, h],
				[w, h]
			].forEach(([cx, cy]) => {
				for (let k = 0; k < 5; k++) {
					ctx.beginPath();
					ctx.arc(cx, cy, Math.min(w, h) * (.1 + k * .042), 0, Math.PI * 2);
					ctx.strokeStyle = item.isLight ? `${accent}26` : `${accent}2C`;
					ctx.lineWidth = 1.4;
					ctx.stroke();
				}
			});
			for (let i = 0; i < 24; i++) {
				ctx.beginPath();
				ctx.arc(rand() * w, rand() * h, 2 + rand() * 3, 0, Math.PI * 2);
				ctx.fillStyle = `${accent}33`;
				ctx.fill();
			}
			break;
		case "mosaic": {
			const size = Math.round(Math.min(w, h) / 9);
			ctx.strokeStyle = item.isLight ? `${accent}1A` : `${accent}22`;
			ctx.lineWidth = 1.2;
			for (let y = 0; y <= h + size; y += size) for (let x = 0; x <= w + size; x += size) {
				ctx.beginPath();
				ctx.moveTo(x, y - size * .5);
				ctx.lineTo(x + size * .5, y);
				ctx.lineTo(x, y + size * .5);
				ctx.lineTo(x - size * .5, y);
				ctx.closePath();
				ctx.stroke();
			}
			break;
		}
	}
	ctx.restore();
}
// src/components/CardArtThumbnail.tsx
var import_jsx_runtime = require_jsx_runtime();
function ExternalCardThumbnail({ item, className = "" }) {
	const thumb = item.externalThumbUrl ?? item.externalUrl ?? "";
	const full = item.externalUrl ?? thumb;
	const [src, setSrc] = import_react.useState(thumb);
	const [attempt, setAttempt] = import_react.useState(0);
	const [failed, setFailed] = import_react.useState(false);
	import_react.useEffect(() => {
		setSrc(thumb);
		setAttempt(0);
		setFailed(false);
	}, [thumb, full]);
	const handleError = () => {
		if (attempt === 0) {
			setAttempt(1);
			window.setTimeout(() => {
				setSrc(thumb + (thumb.includes("?") ? "&" : "?") + "r=1");
			}, 1400);
		} else if (attempt === 1 && full && full !== thumb) {
			setAttempt(2);
			window.setTimeout(() => {
				setSrc(full);
			}, 1800);
		} else setFailed(true);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "absolute inset-0 overflow-hidden",
		style: { background: item.cssPreview },
		children: !failed && src && /* @__PURE__ */ import_jsx_runtime.jsx("img", {
			src,
			alt: item.label,
			loading: "lazy",
			decoding: "async",
			referrerPolicy: "no-referrer",
			crossOrigin: "anonymous",
			onError: handleError,
			className: `absolute inset-0 w-full h-full object-cover ${className}`
		})
	});
}
/**
* Lightweight inline SVG + gradient miniature artwork preview so every single
* card background & animated video template visually matches its full canvas render.
*/
function CardArtThumbnail({ item, className = "" }) {
	if (item.imgKey) return /* @__PURE__ */ import_jsx_runtime.jsx("img", {
		src: SCENE_IMAGES[item.imgKey],
		alt: item.label,
		loading: "lazy",
		className: `absolute inset-0 w-full h-full object-cover ${className}`
	});
	if (item.externalThumbUrl || item.externalUrl) return /* @__PURE__ */ import_jsx_runtime.jsx(ExternalCardThumbnail, {
		item,
		className
	});
	const [c1, , accent] = item.palette;
	const strokeColor = item.isLight ? `${accent}66` : `${accent}88`;
	const fillSoft = item.isLight ? `${accent}26` : `${accent}40`;
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: `absolute inset-0 overflow-hidden ${className}`,
		style: { background: item.cssPreview },
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
			viewBox: "0 0 100 100",
			preserveAspectRatio: "xMidYMid slice",
			className: "w-full h-full block",
			"aria-hidden": "true",
			children: [
				item.style === "crescent-sky" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: "22",
						cy: "18",
						r: "1.4",
						fill: accent,
						opacity: "0.8"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: "78",
						cy: "24",
						r: "1.2",
						fill: accent,
						opacity: "0.7"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: "65",
						cy: "12",
						r: "1",
						fill: accent,
						opacity: "0.6"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: "34",
						cy: "30",
						r: "0.9",
						fill: accent,
						opacity: "0.55"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: "50",
						cy: "28",
						r: "10",
						fill: accent
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: "54",
						cy: "25",
						r: "8.8",
						fill: c1
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("path", {
						d: "M0 84 Q30 74 55 83 T100 78 L100 100 L0 100 Z",
						fill: "rgba(0,0,0,0.32)"
					})
				] }),
				item.style === "dome-sky" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: "72",
						cy: "20",
						r: "6",
						fill: accent,
						opacity: "0.9"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: "74.5",
						cy: "18.5",
						r: "5.3",
						fill: c1
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: "26",
						cy: "22",
						r: "1.3",
						fill: accent,
						opacity: "0.75"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: "48",
						cy: "16",
						r: "1.1",
						fill: accent,
						opacity: "0.6"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("path", {
						d: "M0 100 L0 80 L22 80 L22 50 L24 44 L26 50 L26 76 L34 76 Q50 52 66 76 L74 76 L74 52 L76 46 L78 52 L78 80 L100 80 L100 100 Z",
						fill: item.isLight ? `${accent}44` : "rgba(0,0,0,0.45)"
					})
				] }),
				item.style === "lantern-glow" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: "22",
						cy: "34",
						r: "16",
						fill: accent,
						opacity: "0.22"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("line", {
						x1: "22",
						y1: "0",
						x2: "22",
						y2: "20",
						stroke: strokeColor,
						strokeWidth: "1.4"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
						points: "15,28 22,20 29,28 31,42 22,49 13,42",
						fill: accent,
						opacity: "0.85"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: "22",
						cy: "35",
						r: "3.2",
						fill: "#FFF6D1"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: "78",
						cy: "40",
						r: "14",
						fill: accent,
						opacity: "0.2"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("line", {
						x1: "78",
						y1: "0",
						x2: "78",
						y2: "26",
						stroke: strokeColor,
						strokeWidth: "1.4"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
						points: "72,34 78,26 84,34 86,46 78,52 70,46",
						fill: accent,
						opacity: "0.8"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: "78",
						cy: "40",
						r: "2.8",
						fill: "#FFF6D1"
					})
				] }),
				item.style === "chandelier" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("line", {
						x1: "50",
						y1: "0",
						x2: "50",
						y2: "22",
						stroke: strokeColor,
						strokeWidth: "1.5"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("path", {
						d: "M24 30 Q50 42 76 30",
						fill: "none",
						stroke: strokeColor,
						strokeWidth: "1.3"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("path", {
						d: "M16 40 Q50 56 84 40",
						fill: "none",
						stroke: strokeColor,
						strokeWidth: "1.1"
					}),
					[
						24,
						37,
						50,
						63,
						76
					].map((x, idx) => /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: x,
							y1: 28 + (idx === 2 ? 0 : 4),
							x2: x,
							y2: 42 + idx % 2 * 8,
							stroke: strokeColor,
							strokeWidth: "0.9"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: x,
							cy: 44 + idx % 2 * 8,
							r: "4.5",
							fill: accent,
							opacity: "0.28"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: x,
							cy: 44 + idx % 2 * 8,
							r: "1.9",
							fill: "#FFF4C8"
						})
					] }, x))
				] }),
				item.style === "arch" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("path", {
						d: "M18 96 L18 42 Q18 14 50 10 Q82 14 82 42 L82 96",
						fill: "none",
						stroke: strokeColor,
						strokeWidth: "2.2"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("path", {
						d: "M24 96 L24 44 Q24 21 50 17 Q76 21 76 44 L76 96",
						fill: "none",
						stroke: strokeColor,
						strokeWidth: "1",
						opacity: "0.7"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("line", {
						x1: "50",
						y1: "10",
						x2: "50",
						y2: "26",
						stroke: strokeColor,
						strokeWidth: "1"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: "50",
						cy: "28",
						r: "2.2",
						fill: accent
					})
				] }),
				item.style === "dunes" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: "50",
						cy: "30",
						r: "14",
						fill: accent,
						opacity: "0.45"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("path", {
						d: "M0 72 Q28 54 62 70 T100 62 L100 100 L0 100 Z",
						fill: item.isLight ? `${accent}26` : "rgba(0,0,0,0.28)"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("path", {
						d: "M0 82 Q36 66 72 82 T100 76 L100 100 L0 100 Z",
						fill: item.isLight ? `${accent}3D` : "rgba(0,0,0,0.42)"
					})
				] }),
				item.style === "mountains" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						cx: "52",
						cy: "28",
						r: "12",
						fill: accent,
						opacity: "0.4"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
						points: "0,78 28,46 56,74 80,42 100,68 100,100 0,100",
						fill: item.isLight ? `${accent}24` : "rgba(0,0,0,0.28)"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
						points: "0,88 34,62 66,86 100,60 100,100 0,100",
						fill: item.isLight ? `${accent}40` : "rgba(0,0,0,0.44)"
					})
				] }),
				item.style === "rosette" && /* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					transform: "translate(50,50)",
					stroke: strokeColor,
					fill: "none",
					strokeWidth: "1.2",
					children: [[
						0,
						30,
						60,
						90,
						120,
						150,
						180,
						210,
						240,
						270,
						300,
						330
					].map((deg) => /* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
						rx: "10",
						ry: "30",
						transform: `rotate(${deg})`,
						opacity: "0.55"
					}, deg)), /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
						r: "10",
						fill: fillSoft
					})]
				}),
				item.style === "mandala" && /* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					stroke: strokeColor,
					fill: "none",
					strokeWidth: "1",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "50",
							cy: "50",
							r: "34",
							strokeDasharray: "3 3"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "50",
							cy: "50",
							r: "24"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "0",
							cy: "0",
							r: "26"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "100",
							cy: "0",
							r: "26"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "0",
							cy: "100",
							r: "26"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "100",
							cy: "100",
							r: "26"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "34",
							y: "34",
							width: "32",
							height: "32",
							transform: "rotate(45 50 50)",
							opacity: "0.65"
						})
					]
				}),
				item.style === "geometric" && /* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					stroke: strokeColor,
					fill: "none",
					strokeWidth: "1",
					opacity: "0.65",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "14",
							y: "14",
							width: "24",
							height: "24"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "14",
							y: "14",
							width: "24",
							height: "24",
							transform: "rotate(45 26 26)"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "62",
							y: "14",
							width: "24",
							height: "24"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "62",
							y: "14",
							width: "24",
							height: "24",
							transform: "rotate(45 74 26)"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "38",
							y: "38",
							width: "24",
							height: "24"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "38",
							y: "38",
							width: "24",
							height: "24",
							transform: "rotate(45 50 50)"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "14",
							y: "62",
							width: "24",
							height: "24"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "62",
							y: "62",
							width: "24",
							height: "24"
						})
					]
				}),
				item.style === "mosaic" && /* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					stroke: strokeColor,
					fill: "none",
					strokeWidth: "1",
					opacity: "0.6",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", { points: "50,8 92,50 50,92 8,50" }),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", { points: "50,24 76,50 50,76 24,50" }),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "0",
							y1: "50",
							x2: "100",
							y2: "50"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "50",
							y1: "0",
							x2: "50",
							y2: "100"
						})
					]
				}),
				item.style === "sunburst" && /* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					fill: accent,
					opacity: "0.2",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", { points: "50,-4 10,100 28,100" }),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", { points: "50,-4 42,100 58,100" }),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", { points: "50,-4 72,100 90,100" })
					]
				}),
				item.style === "waves" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("path", {
						d: "M0 64 Q25 54 50 64 T100 64 L100 100 L0 100 Z",
						fill: accent,
						opacity: "0.18"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("path", {
						d: "M0 76 Q25 66 50 76 T100 76 L100 100 L0 100 Z",
						fill: accent,
						opacity: "0.28"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("path", {
						d: "M0 88 Q25 80 50 88 T100 88 L100 100 L0 100 Z",
						fill: accent,
						opacity: "0.38"
					})
				] }),
				item.style === "stars" && /* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					fill: item.isLight ? accent : "#FFF5D6",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "18",
							cy: "18",
							r: "1.7",
							opacity: "0.85"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "42",
							cy: "12",
							r: "1.1",
							opacity: "0.7"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "74",
							cy: "22",
							r: "2",
							opacity: "0.9"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "88",
							cy: "40",
							r: "1.2",
							opacity: "0.65"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "28",
							cy: "48",
							r: "1.4",
							opacity: "0.75"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "60",
							cy: "44",
							r: "1",
							opacity: "0.6"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "16",
							cy: "74",
							r: "1.5",
							opacity: "0.7"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "80",
							cy: "72",
							r: "1.3",
							opacity: "0.8"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M74 16 L74 28 M68 22 L80 22",
							stroke: item.isLight ? accent : "#FFF5D6",
							strokeWidth: "0.7",
							opacity: "0.7"
						})
					]
				}),
				item.style === "bokeh" && /* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					fill: accent,
					opacity: "0.24",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "20",
							cy: "26",
							r: "12"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "78",
							cy: "20",
							r: "9"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "52",
							cy: "52",
							r: "16",
							opacity: "0.16"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "26",
							cy: "76",
							r: "10"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "82",
							cy: "72",
							r: "14"
						})
					]
				}),
				item.style === "floral-dots" && /* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					stroke: strokeColor,
					fill: "none",
					strokeWidth: "1.2",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "0",
							cy: "0",
							r: "22"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "0",
							cy: "0",
							r: "32",
							opacity: "0.55"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "100",
							cy: "0",
							r: "22"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "100",
							cy: "100",
							r: "24"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "0",
							cy: "100",
							r: "22"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "24",
							cy: "24",
							r: "2",
							fill: accent
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "76",
							cy: "72",
							r: "2",
							fill: accent
						})
					]
				}),
				item.style === "marble" && /* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					stroke: strokeColor,
					fill: "none",
					strokeWidth: "1.4",
					opacity: "0.6",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M12 0 Q28 30 18 58 T32 100" }),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M68 0 Q52 24 72 52 T58 100" }),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M88 10 Q74 44 92 78",
							opacity: "0.45"
						})
					]
				})
			]
		})
	});
}
// src/data/cardMedia200.ts
var CARD_MEDIA_FILTER_TABS = [
	{
		id: "all",
		label: "الكل"
	},
	{
		id: "nature",
		label: "طبيعة"
	},
	{
		id: "mountains",
		label: "جبال"
	},
	{
		id: "seas",
		label: "بحار وأنهار"
	},
	{
		id: "gardens",
		label: "جناين وحدائق"
	},
	{
		id: "landscapes",
		label: "مناظر طبيعية"
	},
	{
		id: "ramadan",
		label: "رمضان"
	},
	{
		id: "eid",
		label: "عيد"
	}
];
var CARD_MEDIA_200 = [
	{
		"id": "media200-nature-p-01",
		"label": "غابة الصنوبر الهادئة",
		"mediaType": "image",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/c/c4/%22Sky_and_Bamboo-_IMG2023%22.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/%22Sky_and_Bamboo-_IMG2023%22.jpg/960px-%22Sky_and_Bamboo-_IMG2023%22.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-p-02",
		"label": "أوراق الشجر وندى الفجر",
		"mediaType": "image",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/1/11/-_Flickr_-_a_natural_thing.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/-_Flickr_-_a_natural_thing.jpg/960px--_Flickr_-_a_natural_thing.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-p-03",
		"label": "مروج الربيع الخضراء",
		"mediaType": "image",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/9/99/-_panoramio_%282538%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/-_panoramio_%282538%29.jpg/960px--_panoramio_%282538%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-p-04",
		"label": "أشجار الخريف الذهبية",
		"mediaType": "image",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/c/cf/-_panoramio_%284047%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/-_panoramio_%284047%29.jpg/960px--_panoramio_%284047%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-p-05",
		"label": "ضباب الصباح في الغابة",
		"mediaType": "image",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/4/4c/-All_Falls_Down-_%2845242953724%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/-All_Falls_Down-_%2845242953724%29.jpg/960px--All_Falls_Down-_%2845242953724%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-p-06",
		"label": "مسار الطبيعة الهادئ",
		"mediaType": "image",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/2/2a/-Kalavan_S-N_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/-Kalavan_S-N_01.jpg/960px--Kalavan_S-N_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-p-07",
		"label": "أغصان الطبيعة المورقة",
		"mediaType": "image",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/b/b1/-%D0%A1%D0%B2%D0%B5%D1%82%D0%BB%D1%8F%D1%87%D0%BA%D0%B8.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/-%D0%A1%D0%B2%D0%B5%D1%82%D0%BB%D1%8F%D1%87%D0%BA%D0%B8.jpg/960px--%D0%A1%D0%B2%D0%B5%D1%82%D0%BB%D1%8F%D1%87%D0%BA%D0%B8.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-p-08",
		"label": "ضوء الشمس بين الأشجار",
		"mediaType": "image",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/5/5b/...im_Teich.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/...im_Teich.jpg/960px-...im_Teich.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-p-09",
		"label": "سكون الطبيعة البكر",
		"mediaType": "image",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/7/7e/03_Alexander_Tarasenkov.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/7/7e/03_Alexander_Tarasenkov.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-p-10",
		"label": "غابة الضباب والسكينة",
		"mediaType": "image",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/6/6e/08020047.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/08020047.JPG/960px-08020047.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-p-11",
		"label": "ربوع الطبيعة الغنّاء",
		"mediaType": "image",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/9/93/1-2015-04-18_%D8%AC%D8%A8%D9%84_%D8%A7%D9%84%D9%86%D8%A8%D9%8A_%D9%85%D8%AA%D9%89.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/1-2015-04-18_%D8%AC%D8%A8%D9%84_%D8%A7%D9%84%D9%86%D8%A8%D9%8A_%D9%85%D8%AA%D9%89.jpg/960px-1-2015-04-18_%D8%AC%D8%A8%D9%84_%D8%A7%D9%84%D9%86%D8%A8%D9%8A_%D9%85%D8%AA%D9%89.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-p-13",
		"label": "نور الفجر على المروج",
		"mediaType": "image",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/1/10/20-2015-04-18_%D9%85%D8%AD%D9%85%D9%8A%D8%A9_%D8%AC%D8%A8%D9%84_%D8%A7%D9%84%D9%86%D8%A8%D9%8A_%D9%85%D8%AA%D9%89_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/20-2015-04-18_%D9%85%D8%AD%D9%85%D9%8A%D8%A9_%D8%AC%D8%A8%D9%84_%D8%A7%D9%84%D9%86%D8%A8%D9%8A_%D9%85%D8%AA%D9%89_%28cropped%29.jpg/960px-20-2015-04-18_%D9%85%D8%AD%D9%85%D9%8A%D8%A9_%D8%AC%D8%A8%D9%84_%D8%A7%D9%84%D9%86%D8%A8%D9%8A_%D9%85%D8%AA%D9%89_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-p-14",
		"label": "ظلال الغابة العميقة",
		"mediaType": "image",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/d/d0/20-2015-04-18_%D9%85%D8%AD%D9%85%D9%8A%D8%A9_%D8%AC%D8%A8%D9%84_%D8%A7%D9%84%D9%86%D8%A8%D9%8A_%D9%85%D8%AA%D9%89.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/20-2015-04-18_%D9%85%D8%AD%D9%85%D9%8A%D8%A9_%D8%AC%D8%A8%D9%84_%D8%A7%D9%84%D9%86%D8%A8%D9%8A_%D9%85%D8%AA%D9%89.jpg/960px-20-2015-04-18_%D9%85%D8%AD%D9%85%D9%8A%D8%A9_%D8%AC%D8%A8%D9%84_%D8%A7%D9%84%D9%86%D8%A8%D9%8A_%D9%85%D8%AA%D9%89.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-p-15",
		"label": "نسيم الصباح بين الشجر",
		"mediaType": "image",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/9/93/201309181715_IMAG1733.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/201309181715_IMAG1733.jpg/960px-201309181715_IMAG1733.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-p-16",
		"label": "أشجار الأرز والهدوء",
		"mediaType": "image",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/5/58/2015_October_Holidays_%2822071995976%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/2015_October_Holidays_%2822071995976%29.jpg/960px-2015_October_Holidays_%2822071995976%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-p-17",
		"label": "جمال الطبيعة الساحرة",
		"mediaType": "image",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/b/b8/20160815092910_-_Heading_to_Roper_Bar_%2828379871543%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/20160815092910_-_Heading_to_Roper_Bar_%2828379871543%29.jpg/960px-20160815092910_-_Heading_to_Roper_Bar_%2828379871543%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-p-18",
		"label": "مروج خضراء صافية",
		"mediaType": "image",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/b/be/20160918062627_-_Morning_mist_at_my_campsite_near_Old_Laura_Station_%2829891234985%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/20160918062627_-_Morning_mist_at_my_campsite_near_Old_Laura_Station_%2829891234985%29.jpg/960px-20160918062627_-_Morning_mist_at_my_campsite_near_Old_Laura_Station_%2829891234985%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-p-19",
		"label": "أوراق الخريف المتساقطة",
		"mediaType": "image",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/6/6b/2017-06-05_IMG_1310_DDumais_%2813%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/2017-06-05_IMG_1310_DDumais_%2813%29.jpg/960px-2017-06-05_IMG_1310_DDumais_%2813%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-p-20",
		"label": "شروق النور في الغابة",
		"mediaType": "image",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/f/f0/20180504_0405_Jpeg_%28256485305%29.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/20180504_0405_Jpeg_%28256485305%29.jpeg/960px-20180504_0405_Jpeg_%28256485305%29.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-p-21",
		"label": "لوحة الطبيعة الهادئة",
		"mediaType": "image",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/9/98/2019_marcha_por_el_monte_lecko_zamora.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/2019_marcha_por_el_monte_lecko_zamora.jpg/960px-2019_marcha_por_el_monte_lecko_zamora.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-v-01",
		"label": "حقل الخزامى والنسيم",
		"mediaType": "video",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/4/4e/Lavender_-_17156.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Lavender_-_17156.webm/960px-Lavender_-_17156.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 19,
		"sizeKb": 13997,
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-v-02",
		"label": "طبيعة وندى الصباح",
		"mediaType": "video",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/a/a0/Haircap_moss_with_sparkly_frost_in_Tuntorp%2C_Brastad.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Haircap_moss_with_sparkly_frost_in_Tuntorp%2C_Brastad.webm/960px-Haircap_moss_with_sparkly_frost_in_Tuntorp%2C_Brastad.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 32.6,
		"sizeKb": 8825,
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-v-03",
		"label": "نسيم الريف والخضرة",
		"mediaType": "video",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/9/9e/Blennerville-3802%2C_Dingle_Peninsula%2C_Co._Kerry%2C_Ireland.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Blennerville-3802%2C_Dingle_Peninsula%2C_Co._Kerry%2C_Ireland.webm/960px-Blennerville-3802%2C_Dingle_Peninsula%2C_Co._Kerry%2C_Ireland.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 9.9,
		"sizeKb": 591,
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-v-04",
		"label": "شلال وسط غابة الخيزران",
		"mediaType": "video",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/c/c9/Belong_Waterfall_bamboo_video_MRD.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Belong_Waterfall_bamboo_video_MRD.webm/500px-Belong_Waterfall_bamboo_video_MRD.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 6.6,
		"sizeKb": 2782,
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-v-05",
		"label": "نمو أشجار الخيزران الهادئ",
		"mediaType": "video",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/3/32/Black_Bamboo_New_Culms_Timelapse.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Black_Bamboo_New_Culms_Timelapse.webm/500px-Black_Bamboo_New_Culms_Timelapse.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 17.9,
		"sizeKb": 7129,
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-v-06",
		"label": "شلال غودافوس الطبيعي",
		"mediaType": "video",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/f/f8/Go%C3%B0afoss_waterfall_in_Northern_Iceland.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Go%C3%B0afoss_waterfall_in_Northern_Iceland.webm/960px-Go%C3%B0afoss_waterfall_in_Northern_Iceland.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 11.1,
		"sizeKb": 2962,
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-v-07",
		"label": "تدفق شلال سيلجالاندسفوس",
		"mediaType": "video",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/6/64/Seljalandsfoss_waterfall_in_Iceland.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Seljalandsfoss_waterfall_in_Iceland.webm/500px-Seljalandsfoss_waterfall_in_Iceland.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 5.3,
		"sizeKb": 494,
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-v-08",
		"label": "جمال شلال سكوغافوس",
		"mediaType": "video",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/5/54/Sk%C3%B3gafoss_waterfall_in_Iceland.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Sk%C3%B3gafoss_waterfall_in_Iceland.webm/960px-Sk%C3%B3gafoss_waterfall_in_Iceland.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 5.8,
		"sizeKb": 1238,
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-nature-v-09",
		"label": "شلال الوادي الأخضر",
		"mediaType": "video",
		"filterCategory": "nature",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/f/fd/Waterfall_in_Fja%C3%B0r%C3%A1rglj%C3%BAfur_canyon.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Waterfall_in_Fja%C3%B0r%C3%A1rglj%C3%BAfur_canyon.webm/500px-Waterfall_in_Fja%C3%B0r%C3%A1rglj%C3%BAfur_canyon.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 10.6,
		"sizeKb": 1024,
		"palette": [
			"#0F2418",
			"#224C34",
			"#E0D69A"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-p-01",
		"label": "قمم الألب الشاهقة",
		"mediaType": "image",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/b/bc/20260411_115049_Kapelle_in_den_Alpen.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/20260411_115049_Kapelle_in_den_Alpen.jpg/960px-20260411_115049_Kapelle_in_den_Alpen.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#12202B",
			"#2C495C",
			"#D9E2EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-p-02",
		"label": "سلسلة الجبال والسحاب",
		"mediaType": "image",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/8/8e/Am_Rand_des_Eises_-_Philipp_Egger.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Am_Rand_des_Eises_-_Philipp_Egger.jpg/960px-Am_Rand_des_Eises_-_Philipp_Egger.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#12202B",
			"#2C495C",
			"#D9E2EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-p-03",
		"label": "ثلوج الجبال البيضاء",
		"mediaType": "image",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Bergh%C3%BCtte_Niedere_Tauern.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Bergh%C3%BCtte_Niedere_Tauern.jpg/960px-Bergh%C3%BCtte_Niedere_Tauern.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#12202B",
			"#2C495C",
			"#D9E2EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-p-04",
		"label": "شروق فوق قمم الجبال",
		"mediaType": "image",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/9/9c/Best_of_the_Alps_-_Werte.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Best_of_the_Alps_-_Werte.jpg/960px-Best_of_the_Alps_-_Werte.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#12202B",
			"#2C495C",
			"#D9E2EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-p-05",
		"label": "مرتفعات الدولوميت الساحرة",
		"mediaType": "image",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/3/31/Bidergletscher_bei_bedecktem_Himmel.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Bidergletscher_bei_bedecktem_Himmel.jpg/960px-Bidergletscher_bei_bedecktem_Himmel.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#12202B",
			"#2C495C",
			"#D9E2EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-p-06",
		"label": "جبال الضباب الصامتة",
		"mediaType": "image",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/b/b6/Bidergletscher_mit_Blick_auf_Saas-Grund.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Bidergletscher_mit_Blick_auf_Saas-Grund.jpg/960px-Bidergletscher_mit_Blick_auf_Saas-Grund.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#12202B",
			"#2C495C",
			"#D9E2EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-p-07",
		"label": "وادي الجبال العميق",
		"mediaType": "image",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/4/4e/Bidergletscher_nah_2026.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Bidergletscher_nah_2026.jpg/960px-Bidergletscher_nah_2026.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#12202B",
			"#2C495C",
			"#D9E2EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-p-08",
		"label": "قمم الجبل الذهبية",
		"mediaType": "image",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/7/79/Campo_Flavona.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Campo_Flavona.jpg/960px-Campo_Flavona.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#12202B",
			"#2C495C",
			"#D9E2EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-p-09",
		"label": "شموخ الجبال الراسية",
		"mediaType": "image",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Chembesy_%284510756362%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Chembesy_%284510756362%29.jpg/960px-Chembesy_%284510756362%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#12202B",
			"#2C495C",
			"#D9E2EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-p-10",
		"label": "جبال الثلج والنقاء",
		"mediaType": "image",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/d/d1/Chemin_forestier.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Chemin_forestier.jpg/960px-Chemin_forestier.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#12202B",
			"#2C495C",
			"#D9E2EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-p-11",
		"label": "إطلالة الجبال السويسرية",
		"mediaType": "image",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/0/07/Dauphine_Alps_seen_from_above_Toulouse.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Dauphine_Alps_seen_from_above_Toulouse.jpg/960px-Dauphine_Alps_seen_from_above_Toulouse.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#12202B",
			"#2C495C",
			"#D9E2EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-p-12",
		"label": "صخور الجبل عند الغروب",
		"mediaType": "image",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/c/c2/Green_Alps_%28149949159%29.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Green_Alps_%28149949159%29.jpeg/960px-Green_Alps_%28149949159%29.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#12202B",
			"#2C495C",
			"#D9E2EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-p-13",
		"label": "سحب تعانق القمم",
		"mediaType": "image",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/1/18/Im_Herz_des_Sturms_-_Philipp_Egger.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Im_Herz_des_Sturms_-_Philipp_Egger.jpg/960px-Im_Herz_des_Sturms_-_Philipp_Egger.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#12202B",
			"#2C495C",
			"#D9E2EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-p-14",
		"label": "بانوراما الجبال العالية",
		"mediaType": "image",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/5/5f/Kreisf%C3%B6rmige_Wegmarkierung_in_den_Alpen.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Kreisf%C3%B6rmige_Wegmarkierung_in_den_Alpen.jpg/960px-Kreisf%C3%B6rmige_Wegmarkierung_in_den_Alpen.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#12202B",
			"#2C495C",
			"#D9E2EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-p-15",
		"label": "أفق الجبال الشامخة",
		"mediaType": "image",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Magnificent_%28137989203%29.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Magnificent_%28137989203%29.jpeg/960px-Magnificent_%28137989203%29.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#12202B",
			"#2C495C",
			"#D9E2EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-p-16",
		"label": "قمة الجبل والنسيم",
		"mediaType": "image",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/5/52/Marvelous_View_Of_The_Alps_%2880155009%29.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Marvelous_View_Of_The_Alps_%2880155009%29.jpeg/960px-Marvelous_View_Of_The_Alps_%2880155009%29.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#12202B",
			"#2C495C",
			"#D9E2EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-p-17",
		"label": "طريق الجبال الهادئ",
		"mediaType": "image",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/3/39/Mountain_scene._Best_viewed_large._%2849909617046%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Mountain_scene._Best_viewed_large._%2849909617046%29.jpg/960px-Mountain_scene._Best_viewed_large._%2849909617046%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#12202B",
			"#2C495C",
			"#D9E2EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-p-18",
		"label": "مراعي الجبال الخضراء",
		"mediaType": "image",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Mountain_scene._Best_viewed_large._%2849909920207%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Mountain_scene._Best_viewed_large._%2849909920207%29.jpg/960px-Mountain_scene._Best_viewed_large._%2849909920207%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#12202B",
			"#2C495C",
			"#D9E2EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-p-19",
		"label": "جبال المساء الهادئة",
		"mediaType": "image",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/3/3f/Over_the_Alps_%2850360433793%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Over_the_Alps_%2850360433793%29.jpg/960px-Over_the_Alps_%2850360433793%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#12202B",
			"#2C495C",
			"#D9E2EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-p-20",
		"label": "تأمل في عظمة الجبال",
		"mediaType": "image",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/9/94/Philipp_Egger_in_Gletscherspalte.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Philipp_Egger_in_Gletscherspalte.jpg/960px-Philipp_Egger_in_Gletscherspalte.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#12202B",
			"#2C495C",
			"#D9E2EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-v-04",
		"label": "تساقط الثلوج على الجبال",
		"mediaType": "video",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/1/17/Heavy_Snowfall_in_a_Village_in_Bharmour_Region%2C_Chamba_District%2C_Himachal_Pradesh.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Heavy_Snowfall_in_a_Village_in_Bharmour_Region%2C_Chamba_District%2C_Himachal_Pradesh.webm/330px-Heavy_Snowfall_in_a_Village_in_Bharmour_Region%2C_Chamba_District%2C_Himachal_Pradesh.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 12.8,
		"sizeKb": 2436,
		"palette": [
			"#12202B",
			"#2C495C",
			"#D9E2EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-v-05",
		"label": "غروب فوق قمم الجبال",
		"mediaType": "video",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/c/c8/Guadalupe_Peak_sunset.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Guadalupe_Peak_sunset.webm/960px-Guadalupe_Peak_sunset.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 28.6,
		"sizeKb": 5406,
		"palette": [
			"#12202B",
			"#2C495C",
			"#D9E2EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-v-03",
		"label": "قمم جبال براندون الخضراء",
		"mediaType": "video",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/8/83/Mount_Brandon-1012259%2C_Dingle_Peninsula%2C_Co._Kerry%2C_Ireland.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Mount_Brandon-1012259%2C_Dingle_Peninsula%2C_Co._Kerry%2C_Ireland.webm/960px-Mount_Brandon-1012259%2C_Dingle_Peninsula%2C_Co._Kerry%2C_Ireland.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 13,
		"sizeKb": 3184,
		"palette": [
			"#14222A",
			"#2D4959",
			"#DCE5EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-v-01",
		"label": "نسيم المرتفعات الجبلية",
		"mediaType": "video",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/f/fc/Mount_Brandon-1012261%2C_Dingle_Peninsula%2C_Co._Kerry%2C_Ireland.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Mount_Brandon-1012261%2C_Dingle_Peninsula%2C_Co._Kerry%2C_Ireland.webm/960px-Mount_Brandon-1012261%2C_Dingle_Peninsula%2C_Co._Kerry%2C_Ireland.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 19.7,
		"sizeKb": 5709,
		"palette": [
			"#14222A",
			"#2D4959",
			"#DCE5EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-v-02",
		"label": "إطلالة جوية على قمة الجبل",
		"mediaType": "video",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/9/99/Mt_Hood_Aerial_View.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Mt_Hood_Aerial_View.webm/960px-Mt_Hood_Aerial_View.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 6.9,
		"sizeKb": 3926,
		"palette": [
			"#14222A",
			"#2D4959",
			"#DCE5EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-v-06",
		"label": "حركة السحب فوق الجبال",
		"mediaType": "video",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/7/78/Time_Lapse_-_Kokrica.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Time_Lapse_-_Kokrica.webm/960px-Time_Lapse_-_Kokrica.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 10,
		"sizeKb": 2262,
		"palette": [
			"#14222A",
			"#2D4959",
			"#DCE5EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-v-07",
		"label": "ضباب الأودية الجبلية",
		"mediaType": "video",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/b/b5/Valley_Fog_Develops_in_the_Appalachian_Mountains_%28CIRA_2024-06-07_-_nolabels%29.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Valley_Fog_Develops_in_the_Appalachian_Mountains_%28CIRA_2024-06-07_-_nolabels%29.webm/960px-Valley_Fog_Develops_in_the_Appalachian_Mountains_%28CIRA_2024-06-07_-_nolabels%29.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 8.7,
		"sizeKb": 6860,
		"palette": [
			"#14222A",
			"#2D4959",
			"#DCE5EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-v-08",
		"label": "غروب الشمس فوق الأخدود الجبلي",
		"mediaType": "video",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/2/26/Grand_Canyon_Nat_Park-_Viewing_S_Rim_Sunset_00C_%28b-roll%29_%286223289529%29.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Grand_Canyon_Nat_Park-_Viewing_S_Rim_Sunset_00C_%28b-roll%29_%286223289529%29.webm/960px-Grand_Canyon_Nat_Park-_Viewing_S_Rim_Sunset_00C_%28b-roll%29_%286223289529%29.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 22.7,
		"sizeKb": 6414,
		"palette": [
			"#14222A",
			"#2D4959",
			"#DCE5EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-mountains-v-09",
		"label": "منظر جبال الهملايا الهادئ",
		"mediaType": "video",
		"filterCategory": "mountains",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/c/ca/Natural_landscape_%28Himachal_Pradesh%29.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Natural_landscape_%28Himachal_Pradesh%29.webm/330px-Natural_landscape_%28Himachal_Pradesh%29.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 14.8,
		"sizeKb": 4458,
		"palette": [
			"#14222A",
			"#2D4959",
			"#DCE5EC"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-seas-p-01",
		"label": "شاطئ البحر الصافي",
		"mediaType": "image",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/c/c5/%22%2Barya%2B%22_pantai_Kejawanan_Cirebon_-_%EA%A6%8F%EA%A6%97%EA%A6%AE%EA%A6%A4%EA%A7%80%EA%A6%A4%EA%A6%A4%EA%A7%80_-_2014_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/%22%2Barya%2B%22_pantai_Kejawanan_Cirebon_-_%EA%A6%8F%EA%A6%97%EA%A6%AE%EA%A6%A4%EA%A7%80%EA%A6%A4%EA%A6%A4%EA%A7%80_-_2014_01.jpg/960px-%22%2Barya%2B%22_pantai_Kejawanan_Cirebon_-_%EA%A6%8F%EA%A6%97%EA%A6%AE%EA%A6%A4%EA%A7%80%EA%A6%A4%EA%A6%A4%EA%A7%80_-_2014_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-p-02",
		"label": "أمواج البحر الهادئة",
		"mediaType": "image",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/7/78/%22%2Barya%2B%22_pantai_Kejawanan_Cirebon_-_%EA%A6%8F%EA%A6%97%EA%A6%AE%EA%A6%A4%EA%A7%80%EA%A6%A4%EA%A6%A4%EA%A7%80_-_2014_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/%22%2Barya%2B%22_pantai_Kejawanan_Cirebon_-_%EA%A6%8F%EA%A6%97%EA%A6%AE%EA%A6%A4%EA%A7%80%EA%A6%A4%EA%A6%A4%EA%A7%80_-_2014_02.jpg/960px-%22%2Barya%2B%22_pantai_Kejawanan_Cirebon_-_%EA%A6%8F%EA%A6%97%EA%A6%AE%EA%A6%A4%EA%A7%80%EA%A6%A4%EA%A6%A4%EA%A7%80_-_2014_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-p-03",
		"label": "شلال الطبيعة المنهمر",
		"mediaType": "image",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/3/38/%22The_Boat%22_or_the_%22SS_Milwaukee%22.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/%22The_Boat%22_or_the_%22SS_Milwaukee%22.jpg/960px-%22The_Boat%22_or_the_%22SS_Milwaukee%22.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-p-04",
		"label": "نهر الوادي العذب",
		"mediaType": "image",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/b/ba/-i---i-_%2846683785792%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/-i---i-_%2846683785792%29.jpg/960px--i---i-_%2846683785792%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-p-05",
		"label": "صفحة البحر الفيروزية",
		"mediaType": "image",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/1/1e/10Pantai_Dalit_bj.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/10Pantai_Dalit_bj.jpg/960px-10Pantai_Dalit_bj.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-p-06",
		"label": "شاطئ الرمال الذهبية",
		"mediaType": "image",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/7/74/11Pantai_Dalit_bj.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/11Pantai_Dalit_bj.jpg/960px-11Pantai_Dalit_bj.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-p-07",
		"label": "غروب على أمواج البحر",
		"mediaType": "image",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/e/e6/1245alfi.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/1245alfi.jpg/960px-1245alfi.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-p-08",
		"label": "خليج المياه الزرقاء",
		"mediaType": "image",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/a/a3/12Pantai_Dalit_bj.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/12Pantai_Dalit_bj.jpg/960px-12Pantai_Dalit_bj.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-p-09",
		"label": "تدفق الشلال بين الصخور",
		"mediaType": "image",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/1/1e/13Pantai_Dalit_bj.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/13Pantai_Dalit_bj.jpg/960px-13Pantai_Dalit_bj.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-p-10",
		"label": "ساحل البحر عند الفجر",
		"mediaType": "image",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/a/a7/14Pantai_Dalit_bj.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/14Pantai_Dalit_bj.jpg/960px-14Pantai_Dalit_bj.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-p-11",
		"label": "انسياب النهر الهادئ",
		"mediaType": "image",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/a/ad/15Pantai_Dalit_bj.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/15Pantai_Dalit_bj.jpg/960px-15Pantai_Dalit_bj.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-p-12",
		"label": "بحر السكون والأفق",
		"mediaType": "image",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/e/ee/170602-G-XX000-104.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/e/ee/170602-G-XX000-104.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-p-13",
		"label": "شلالات الغابة الخضراء",
		"mediaType": "image",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/9/93/1pantai_Shahbandar_bj.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/1pantai_Shahbandar_bj.jpg/960px-1pantai_Shahbandar_bj.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-p-14",
		"label": "أفق المحيط الواسع",
		"mediaType": "image",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/d/db/20120522-DSC00314-2-3_%287331498400%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/20120522-DSC00314-2-3_%287331498400%29.jpg/960px-20120522-DSC00314-2-3_%287331498400%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-p-15",
		"label": "زرقة البحر والسماء",
		"mediaType": "image",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/7/7d/20140907_114910_Jpg_%28218976057%29.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/20140907_114910_Jpg_%28218976057%29.jpeg/960px-20140907_114910_Jpg_%28218976057%29.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-p-16",
		"label": "شاطئ الهدوء والنسيم",
		"mediaType": "image",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/c/c7/20160317_104537A.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/20160317_104537A.jpg/960px-20160317_104537A.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-p-17",
		"label": "مياه النهر الرقراقة",
		"mediaType": "image",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/0/0a/20170907_181858jpg.0.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/20170907_181858jpg.0.jpg/960px-20170907_181858jpg.0.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-p-18",
		"label": "أمواج الساحل الصافية",
		"mediaType": "image",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/4/43/20190415_Yehliu_geopark_beach-1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/20190415_Yehliu_geopark_beach-1.jpg/960px-20190415_Yehliu_geopark_beach-1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-p-19",
		"label": "شاطئ المساء الهادئ",
		"mediaType": "image",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/4/43/20190415_Yehliu_geopark_beach-2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/20190415_Yehliu_geopark_beach-2.jpg/960px-20190415_Yehliu_geopark_beach-2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-p-20",
		"label": "مساقط المياه الطبيعية",
		"mediaType": "image",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/5/59/20220111praiadoarrastao.j_133535.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/20220111praiadoarrastao.j_133535.jpg/960px-20220111praiadoarrastao.j_133535.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-v-06",
		"label": "شلالات إيرين إيجيشا",
		"mediaType": "video",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/a/a7/Erin-Ijesha_Waterfalls.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Erin-Ijesha_Waterfalls.webm/960px-Erin-Ijesha_Waterfalls.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 32.3,
		"sizeKb": 10636,
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-v-07",
		"label": "شلال كوايدا المتدفق",
		"mediaType": "video",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/2/28/Front_view_video_of_Kawaida_Waterfall%2C_Cianda%2C_Kiambu_County.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Front_view_video_of_Kawaida_Waterfall%2C_Cianda%2C_Kiambu_County.webm/330px-Front_view_video_of_Kawaida_Waterfall%2C_Cianda%2C_Kiambu_County.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 11.2,
		"sizeKb": 3438,
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-v-08",
		"label": "شلال كاركلوف الهادر",
		"mediaType": "video",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/5/59/Karkloof_Falls.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Karkloof_Falls.webm/960px-Karkloof_Falls.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 9,
		"sizeKb": 9048,
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-v-09",
		"label": "انهمار الشلال وسط الخضرة",
		"mediaType": "video",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/2/27/Side_view_video_of_Kawaida_Waterfall_cascading%2C_Cianda%2C_Kiambu_County.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Side_view_video_of_Kawaida_Waterfall_cascading%2C_Cianda%2C_Kiambu_County.webm/330px-Side_view_video_of_Kawaida_Waterfall_cascading%2C_Cianda%2C_Kiambu_County.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 8.2,
		"sizeKb": 2368,
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-v-10",
		"label": "شلالات سيبي الشاهقة",
		"mediaType": "video",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/1/11/Sipi_Falls.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Sipi_Falls.webm/330px-Sipi_Falls.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 19.9,
		"sizeKb": 4463,
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-v-11",
		"label": "شلال الغابة الصافي",
		"mediaType": "video",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/5/52/Video_%C5%A0%C3%BAtovsk%C3%BD_vodop%C3%A1d.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Video_%C5%A0%C3%BAtovsk%C3%BD_vodop%C3%A1d.webm/500px-Video_%C5%A0%C3%BAtovsk%C3%BD_vodop%C3%A1d.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 3.2,
		"sizeKb": 676,
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-v-12",
		"label": "شاطئ البحر من الأعلى",
		"mediaType": "video",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Beach_filmed_with_a_drone.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Beach_filmed_with_a_drone.webm/960px-Beach_filmed_with_a_drone.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 9.7,
		"sizeKb": 12929,
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-v-13",
		"label": "أمواج الجزر الهادئة",
		"mediaType": "video",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/8/8b/Low_Tide-1290217%2C_Dingle_Peninsula%2C_Co._Kerry%2C_Ireland.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Low_Tide-1290217%2C_Dingle_Peninsula%2C_Co._Kerry%2C_Ireland.webm/960px-Low_Tide-1290217%2C_Dingle_Peninsula%2C_Co._Kerry%2C_Ireland.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 29.8,
		"sizeKb": 4877,
		"palette": [
			"#09222C",
			"#144D5E",
			"#A3D8EA"
		],
		"defaultEffect": "rain"
	},
	{
		"id": "media200-seas-v-01",
		"label": "أمواج البحر على الشاطئ",
		"mediaType": "video",
		"filterCategory": "seas",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Ocean_waves_at_L%C3%A6kjavik_beach%2C_Iceland.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Ocean_waves_at_L%C3%A6kjavik_beach%2C_Iceland.webm/960px-Ocean_waves_at_L%C3%A6kjavik_beach%2C_Iceland.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 8.7,
		"sizeKb": 2154,
		"palette": [
			"#0A222E",
			"#174B61",
			"#A6DCEB"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-p-01",
		"label": "حديقة الورود المزهرة",
		"mediaType": "image",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/1/1f/%22REFLECTIONS%22_ON_GREEN_WATERS.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/%22REFLECTIONS%22_ON_GREEN_WATERS.jpg/960px-%22REFLECTIONS%22_ON_GREEN_WATERS.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#13291A",
			"#2D593A",
			"#E6DF9F"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-p-02",
		"label": "روضة إسلامية غنّاء",
		"mediaType": "image",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/d/dc/%27Hawaiian_Red%27_Banana_tree.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/%27Hawaiian_Red%27_Banana_tree.jpg/960px-%27Hawaiian_Red%27_Banana_tree.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#13291A",
			"#2D593A",
			"#E6DF9F"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-p-03",
		"label": "حديقة النخيل والماء",
		"mediaType": "image",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/c/cd/2009_Chardon_G_Jardin_de_balata.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/2009_Chardon_G_Jardin_de_balata.jpg/960px-2009_Chardon_G_Jardin_de_balata.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#13291A",
			"#2D593A",
			"#E6DF9F"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-p-04",
		"label": "حديقة أندلسية ساحرة",
		"mediaType": "image",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/2/28/610._Fountain_Opposite_the_Botanical_Gardens_Gates%2C_Fig_Tree_Avenue_%28Dated_Feb._1871%29_John_Sharkey_%289836905423%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/610._Fountain_Opposite_the_Botanical_Gardens_Gates%2C_Fig_Tree_Avenue_%28Dated_Feb._1871%29_John_Sharkey_%289836905423%29.jpg/960px-610._Fountain_Opposite_the_Botanical_Gardens_Gates%2C_Fig_Tree_Avenue_%28Dated_Feb._1871%29_John_Sharkey_%289836905423%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#13291A",
			"#2D593A",
			"#E6DF9F"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-p-05",
		"label": "ممر الزهور والأشجار",
		"mediaType": "image",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/c/ce/Banana_Tree_Miami.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Banana_Tree_Miami.jpg/960px-Banana_Tree_Miami.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#13291A",
			"#2D593A",
			"#E6DF9F"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-p-06",
		"label": "حديقة نباتية خضراء",
		"mediaType": "image",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/0/06/Bluecurls_at_Florida_Botanical_Gardens.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Bluecurls_at_Florida_Botanical_Gardens.jpg/960px-Bluecurls_at_Florida_Botanical_Gardens.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#13291A",
			"#2D593A",
			"#E6DF9F"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-p-07",
		"label": "نافورة الحديقة الهادئة",
		"mediaType": "image",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/7/7a/Board_quoting_Jacques_Delilie.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Board_quoting_Jacques_Delilie.jpg/960px-Board_quoting_Jacques_Delilie.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#13291A",
			"#2D593A",
			"#E6DF9F"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-p-08",
		"label": "بساتين الربيع والورد",
		"mediaType": "image",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/9/92/Boblecactus.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Boblecactus.jpg/960px-Boblecactus.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#13291A",
			"#2D593A",
			"#E6DF9F"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-p-09",
		"label": "جنائن خضراء وارفة",
		"mediaType": "image",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/6/63/Bok_Tower_and_Reflecting_Pool.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Bok_Tower_and_Reflecting_Pool.jpg/960px-Bok_Tower_and_Reflecting_Pool.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#13291A",
			"#2D593A",
			"#E6DF9F"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-p-10",
		"label": "حديقة مراكش التقليدية",
		"mediaType": "image",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/3/35/Botanic_gardens_%284-5%29_%2830829462713%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Botanic_gardens_%284-5%29_%2830829462713%29.jpg/960px-Botanic_gardens_%284-5%29_%2830829462713%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#13291A",
			"#2D593A",
			"#E6DF9F"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-p-11",
		"label": "أزهار الحديقة الصباحية",
		"mediaType": "image",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Botanic_gardens_Batouri.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Botanic_gardens_Batouri.jpg/960px-Botanic_gardens_Batouri.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#13291A",
			"#2D593A",
			"#E6DF9F"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-p-12",
		"label": "مروج الحديقة الواسعة",
		"mediaType": "image",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/4/48/Botanical_Garden_%2850234102407%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Botanical_Garden_%2850234102407%29.jpg/960px-Botanical_Garden_%2850234102407%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#13291A",
			"#2D593A",
			"#E6DF9F"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-p-13",
		"label": "ظلال الأشجار في الحديقة",
		"mediaType": "image",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Botanical_Garden_January_2010_%284263619281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Botanical_Garden_January_2010_%284263619281%29.jpg/960px-Botanical_Garden_January_2010_%284263619281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#13291A",
			"#2D593A",
			"#E6DF9F"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-p-14",
		"label": "حديقة الياسمين والهدوء",
		"mediaType": "image",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/5/5e/Botanical_Garden_January_2010_%284263625221%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Botanical_Garden_January_2010_%284263625221%29.jpg/960px-Botanical_Garden_January_2010_%284263625221%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#13291A",
			"#2D593A",
			"#E6DF9F"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-p-15",
		"label": "واحة الحديقة والماء",
		"mediaType": "image",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/9/90/Botanical_Garden_January_2010_%284263633599%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Botanical_Garden_January_2010_%284263633599%29.jpg/960px-Botanical_Garden_January_2010_%284263633599%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#13291A",
			"#2D593A",
			"#E6DF9F"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-p-16",
		"label": "أقواس الحديقة الغنّاء",
		"mediaType": "image",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/4/44/Botanical_Garden_January_2010_%284264365864%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Botanical_Garden_January_2010_%284264365864%29.jpg/960px-Botanical_Garden_January_2010_%284264365864%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#13291A",
			"#2D593A",
			"#E6DF9F"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-p-17",
		"label": "حديقة الورد الجوري",
		"mediaType": "image",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/4/4d/Botanical_Garden-SC_bose.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Botanical_Garden-SC_bose.jpg/960px-Botanical_Garden-SC_bose.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#13291A",
			"#2D593A",
			"#E6DF9F"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-p-18",
		"label": "جمال الجنائن والبساتين",
		"mediaType": "image",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Botanical_Gardens-1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Botanical_Gardens-1.jpg/960px-Botanical_Gardens-1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#13291A",
			"#2D593A",
			"#E6DF9F"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-p-19",
		"label": "حديقة الصباح المشرقة",
		"mediaType": "image",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Botanical_Gardens-2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Botanical_Gardens-2.jpg/960px-Botanical_Gardens-2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#13291A",
			"#2D593A",
			"#E6DF9F"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-p-20",
		"label": "زوايا الحديقة الهادئة",
		"mediaType": "image",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/6/69/Botanical_Gardens-3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Botanical_Gardens-3.jpg/960px-Botanical_Gardens-3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#13291A",
			"#2D593A",
			"#E6DF9F"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-v-01",
		"label": "نافورة قصر الحمراء الأندلسي",
		"mediaType": "video",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/f/f1/Alhambra_fountain_by_Mikani.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Alhambra_fountain_by_Mikani.webm/960px-Alhambra_fountain_by_Mikani.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 7.5,
		"sizeKb": 5024,
		"palette": [
			"#10261A",
			"#28573B",
			"#E8D8A6"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-v-02",
		"label": "نافورة الحديقة الهادئة",
		"mediaType": "video",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/1/18/Aix_en_Provence_La_Rotonde_fountain.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Aix_en_Provence_La_Rotonde_fountain.webm/500px-Aix_en_Provence_La_Rotonde_fountain.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 9,
		"sizeKb": 1962,
		"palette": [
			"#10261A",
			"#28573B",
			"#E8D8A6"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-v-03",
		"label": "خرير نافورة الحديقة",
		"mediaType": "video",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/8/80/Fontaine_Rue_Centrale_%28Beynost%29_en_novembre_2021_%28vid%C3%A9o%29.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Fontaine_Rue_Centrale_%28Beynost%29_en_novembre_2021_%28vid%C3%A9o%29.webm/960px-Fontaine_Rue_Centrale_%28Beynost%29_en_novembre_2021_%28vid%C3%A9o%29.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 11.3,
		"sizeKb": 3099,
		"palette": [
			"#10261A",
			"#28573B",
			"#E8D8A6"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-v-04",
		"label": "مياه نافورة المنتزه الأخضر",
		"mediaType": "video",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/5/5b/Fountain_at_Raanana_park.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Fountain_at_Raanana_park.webm/960px-Fountain_at_Raanana_park.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 15.9,
		"sizeKb": 3774,
		"palette": [
			"#10261A",
			"#28573B",
			"#E8D8A6"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-v-05",
		"label": "نافورة وسط الأشجار",
		"mediaType": "video",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/a/a0/Lafayette_Square_fountain.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Lafayette_Square_fountain.webm/500px-Lafayette_Square_fountain.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 8.9,
		"sizeKb": 7986,
		"palette": [
			"#10261A",
			"#28573B",
			"#E8D8A6"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-v-06",
		"label": "نافورة الحديقة الكلاسيكية",
		"mediaType": "video",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/6/64/Svitavy%2C_Langer_Villa%2C_fountain_01.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Svitavy%2C_Langer_Villa%2C_fountain_01.webm/960px-Svitavy%2C_Langer_Villa%2C_fountain_01.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 7.5,
		"sizeKb": 8329,
		"palette": [
			"#10261A",
			"#28573B",
			"#E8D8A6"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-v-07",
		"label": "حديقة الربيع المزهرة",
		"mediaType": "video",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/b/bc/202205_jard%C3%ADn_del_cortijo_Romero_en_primavera.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/202205_jard%C3%ADn_del_cortijo_Romero_en_primavera.webm/960px-202205_jard%C3%ADn_del_cortijo_Romero_en_primavera.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 7.8,
		"sizeKb": 7137,
		"palette": [
			"#10261A",
			"#28573B",
			"#E8D8A6"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-gardens-v-08",
		"label": "حديقة الزهور والسكينة",
		"mediaType": "video",
		"filterCategory": "gardens",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/e/ef/Merzig_Garten_der_Sinne_08.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Merzig_Garten_der_Sinne_08.webm/960px-Merzig_Garten_der_Sinne_08.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 21.5,
		"sizeKb": 6362,
		"palette": [
			"#10261A",
			"#28573B",
			"#E8D8A6"
		],
		"defaultEffect": "sunbeams"
	},
	{
		"id": "media200-landscapes-p-01",
		"label": "غروب الشمس الذهبي",
		"mediaType": "image",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/8/86/DRy_A%2C_Time_For_What.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/DRy_A%2C_Time_For_What.jpg/960px-DRy_A%2C_Time_For_What.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-p-02",
		"label": "وادي الطبيعة الساحر",
		"mediaType": "image",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/3/39/Grotte_Jbal_Rssas.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Grotte_Jbal_Rssas.jpg/960px-Grotte_Jbal_Rssas.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-p-03",
		"label": "سماء النجوم الليلية",
		"mediaType": "image",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/d/d6/Hill_overseeing_Roo_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Hill_overseeing_Roo_2.jpg/960px-Hill_overseeing_Roo_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-p-04",
		"label": "أفق الغروب الصافي",
		"mediaType": "image",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Hill_overseeing_Roo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Hill_overseeing_Roo.jpg/960px-Hill_overseeing_Roo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-p-05",
		"label": "سهول الأرض الواسعة",
		"mediaType": "image",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/4/4d/Hills_at_Roo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Hills_at_Roo.jpg/960px-Hills_at_Roo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-p-06",
		"label": "سماء الفجر والألوان",
		"mediaType": "image",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/b/b2/JNUDR024_%2847930111511%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/JNUDR024_%2847930111511%29.jpg/960px-JNUDR024_%2847930111511%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-p-07",
		"label": "إطلالة الوادي الخلاب",
		"mediaType": "image",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/b/bc/Mars_on_Earth_%288589099979%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Mars_on_Earth_%288589099979%29.jpg/960px-Mars_on_Earth_%288589099979%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-p-08",
		"label": "سحب السماء الذهبية",
		"mediaType": "image",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/3/35/MINT_Neubau.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/MINT_Neubau.jpg/960px-MINT_Neubau.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-p-09",
		"label": "مناظر الطبيعة الهادئة",
		"mediaType": "image",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/8/87/Montagne.jp.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Montagne.jp.jpg/960px-Montagne.jp.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-p-10",
		"label": "نجوم الليل فوق الهضاب",
		"mediaType": "image",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/9/92/Natural_rever.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Natural_rever.jpg/960px-Natural_rever.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-p-11",
		"label": "غروب الشمس على السهل",
		"mediaType": "image",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/9/9c/Nightscape_%287500683564%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Nightscape_%287500683564%29.jpg/960px-Nightscape_%287500683564%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-p-12",
		"label": "وادي النسيم والضوء",
		"mediaType": "image",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/9/9c/Nightscape_%287500687906%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Nightscape_%287500687906%29.jpg/960px-Nightscape_%287500687906%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-p-13",
		"label": "شروق الشمس المبهج",
		"mediaType": "image",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/4/49/Os.Wysokie.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Os.Wysokie.png/960px-Os.Wysokie.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-p-14",
		"label": "أفق السماء والغيوم",
		"mediaType": "image",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/6/69/Oto_120.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Oto_120.jpg/960px-Oto_120.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-p-15",
		"label": "جمال الليل والنجوم",
		"mediaType": "image",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/d/d6/Otra_perspectiva_de_candilazo_en_Santiago_Tulantepec.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Otra_perspectiva_de_candilazo_en_Santiago_Tulantepec.jpg/960px-Otra_perspectiva_de_candilazo_en_Santiago_Tulantepec.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-p-16",
		"label": "طريق الطبيعة المفتوح",
		"mediaType": "image",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/b/bd/Over_The_Ridge_-_SA_%2815283422594%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Over_The_Ridge_-_SA_%2815283422594%29.jpg/960px-Over_The_Ridge_-_SA_%2815283422594%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-p-17",
		"label": "لوحة الغروب الدافئ",
		"mediaType": "image",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/a/ae/P1020946_%2814773719923%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/P1020946_%2814773719923%29.jpg/960px-P1020946_%2814773719923%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-p-18",
		"label": "هضاب وسماء واسعة",
		"mediaType": "image",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/2/21/P1020959_%2814567208728%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/P1020959_%2814567208728%29.jpg/960px-P1020959_%2814567208728%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-p-19",
		"label": "سكون الغسق الجميل",
		"mediaType": "image",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/3/37/P1140063_%2848536516812%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/P1140063_%2848536516812%29.jpg/960px-P1140063_%2848536516812%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-p-20",
		"label": "سماء صافية بلا غيوم",
		"mediaType": "image",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/6/63/P1170126_%2848659882703%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/P1170126_%2848659882703%29.jpg/960px-P1170126_%2848659882703%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-v-14",
		"label": "غروب الشمس بين النخيل",
		"mediaType": "video",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Free_video_clip_-_Sunset_through_Palm_Tree.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Free_video_clip_-_Sunset_through_Palm_Tree.webm/960px-Free_video_clip_-_Sunset_through_Palm_Tree.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 15,
		"sizeKb": 8661,
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-v-15",
		"label": "غروب البحر الهادئ",
		"mediaType": "video",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Kobuleti2025sunset.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Kobuleti2025sunset.webm/960px-Kobuleti2025sunset.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 15.3,
		"sizeKb": 6974,
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-v-16",
		"label": "غروب البحيرة الصافية",
		"mediaType": "video",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/b/b1/Lake_Wilcox_Sunset.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Lake_Wilcox_Sunset.webm/960px-Lake_Wilcox_Sunset.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 8.5,
		"sizeKb": 4861,
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-v-17",
		"label": "غروب جزيرة ماديرا",
		"mediaType": "video",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/6/69/Madeira_SunSet.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Madeira_SunSet.webm/960px-Madeira_SunSet.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 31.1,
		"sizeKb": 12728,
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-v-18",
		"label": "الأفق البحري عند الغروب",
		"mediaType": "video",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/d/d0/Batumi2025ship-and-sunset.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Batumi2025ship-and-sunset.webm/500px-Batumi2025ship-and-sunset.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 32.7,
		"sizeKb": 3846,
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-v-19",
		"label": "حركة السحب في السماء",
		"mediaType": "video",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/0/06/Cloud_September_2025.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Cloud_September_2025.webm/500px-Cloud_September_2025.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 19,
		"sizeKb": 5359,
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-v-20",
		"label": "سماء وغروب هادئ",
		"mediaType": "video",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/5/51/2022-06-03_LJUBLJANA_Doma_zanimivi_oblaki.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/2022-06-03_LJUBLJANA_Doma_zanimivi_oblaki.webm/960px-2022-06-03_LJUBLJANA_Doma_zanimivi_oblaki.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 27.3,
		"sizeKb": 1489,
		"palette": [
			"#1D1E2E",
			"#4F3C32",
			"#F5CB84"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-v-08",
		"label": "درب التبانة في سماء الليل",
		"mediaType": "video",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/6/63/Milky_Way_Timelapse.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Milky_Way_Timelapse.webm/960px-Milky_Way_Timelapse.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 4.6,
		"sizeKb": 1713,
		"palette": [
			"#162229",
			"#324B58",
			"#F0D396"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-landscapes-v-09",
		"label": "نجوم الليل فوق الواحة",
		"mediaType": "video",
		"filterCategory": "landscapes",
		"category": "quran",
		"url": "https://upload.wikimedia.org/wikipedia/commons/7/7c/The_Milky_Way_over_the_Oasis_of_Mara_%2829954101654%29.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/The_Milky_Way_over_the_Oasis_of_Mara_%2829954101654%29.webm/960px-The_Milky_Way_over_the_Oasis_of_Mara_%2829954101654%29.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 6.8,
		"sizeKb": 2751,
		"palette": [
			"#162229",
			"#324B58",
			"#F0D396"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-ramadan-p-01",
		"label": "فانوس رمضان المضيء",
		"mediaType": "image",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Fanous_Ramadan_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Fanous_Ramadan_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
		"palette": [
			"#091B1A",
			"#1B3D37",
			"#F2CD7A"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-p-08",
		"label": "هلال وأنوار المسجد",
		"mediaType": "image",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/2/2a/%D9%85%D9%8A%D8%AF%D8%A7%D9%86_%D8%A7%D9%84%D8%B3%D9%88%D9%87%D9%88_18.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/%D9%85%D9%8A%D8%AF%D8%A7%D9%86_%D8%A7%D9%84%D8%B3%D9%88%D9%87%D9%88_18.jpg/960px-%D9%85%D9%8A%D8%AF%D8%A7%D9%86_%D8%A7%D9%84%D8%B3%D9%88%D9%87%D9%88_18.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#091B1A",
			"#1B3D37",
			"#F2CD7A"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-p-09",
		"label": "مئذنة المسجد ليلاً",
		"mediaType": "image",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/f/f7/%D9%85%D9%8A%D8%AF%D8%A7%D9%86_%D8%A7%D9%84%D8%B3%D9%88%D9%87%D9%88_19.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/%D9%85%D9%8A%D8%AF%D8%A7%D9%86_%D8%A7%D9%84%D8%B3%D9%88%D9%87%D9%88_19.jpg/960px-%D9%85%D9%8A%D8%AF%D8%A7%D9%86_%D8%A7%D9%84%D8%B3%D9%88%D9%87%D9%88_19.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#091B1A",
			"#1B3D37",
			"#F2CD7A"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-p-10",
		"label": "قبة المسجد تحت النجوم",
		"mediaType": "image",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/7/7e/Ramadan_lighting_in_Alexandria_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Ramadan_lighting_in_Alexandria_01.jpg/960px-Ramadan_lighting_in_Alexandria_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#091B1A",
			"#1B3D37",
			"#F2CD7A"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-p-11",
		"label": "فانوس النور الرمضاني",
		"mediaType": "image",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/d/d5/Ramadan_lighting_in_Alexandria_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Ramadan_lighting_in_Alexandria_02.jpg/960px-Ramadan_lighting_in_Alexandria_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#091B1A",
			"#1B3D37",
			"#F2CD7A"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-p-13",
		"label": "مسجد مضاء في السحر",
		"mediaType": "image",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/3/39/Ramadan_Spirit_in_the_Marshes_of_Nasiriyah.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Ramadan_Spirit_in_the_Marshes_of_Nasiriyah.jpg/960px-Ramadan_Spirit_in_the_Marshes_of_Nasiriyah.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#091B1A",
			"#1B3D37",
			"#F2CD7A"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-p-14",
		"label": "أضواء المسجد الهادئة",
		"mediaType": "image",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/6/6b/RamadanKareem.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/RamadanKareem.jpg/960px-RamadanKareem.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#091B1A",
			"#1B3D37",
			"#F2CD7A"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-p-15",
		"label": "سكينة التراويح ليلاً",
		"mediaType": "image",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/9/94/RamadanMubarak.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/RamadanMubarak.jpg/960px-RamadanMubarak.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#091B1A",
			"#1B3D37",
			"#F2CD7A"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-p-16",
		"label": "صحن المسجد في الليل",
		"mediaType": "image",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/8/8a/Sentir_Lamp%2C_A_Tradition_For_Welcoming_Ramadhan_Chandra_Musliminnata.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Sentir_Lamp%2C_A_Tradition_For_Welcoming_Ramadhan_Chandra_Musliminnata.jpg/960px-Sentir_Lamp%2C_A_Tradition_For_Welcoming_Ramadhan_Chandra_Musliminnata.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#091B1A",
			"#1B3D37",
			"#F2CD7A"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-p-17",
		"label": "فوانيس القاهرة الرمضانية",
		"mediaType": "image",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/1/10/Sherrym_06.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Sherrym_06.jpg/960px-Sherrym_06.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#091B1A",
			"#1B3D37",
			"#F2CD7A"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-p-18",
		"label": "إشراقة أنوار المسجد",
		"mediaType": "image",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/e/eb/%D8%A3%D8%AC%D9%88%D8%A7%D8%A1_%D8%B1%D9%85%D8%B6%D8%A7%D9%86.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/%D8%A3%D8%AC%D9%88%D8%A7%D8%A1_%D8%B1%D9%85%D8%B6%D8%A7%D9%86.jpg/960px-%D8%A3%D8%AC%D9%88%D8%A7%D8%A1_%D8%B1%D9%85%D8%B6%D8%A7%D9%86.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#091B1A",
			"#1B3D37",
			"#F2CD7A"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-p-20",
		"label": "بهجة ليالي رمضان",
		"mediaType": "image",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/3/38/A_picture_of_a_mosque_taken_in_the_middle_of_the_Night.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/A_picture_of_a_mosque_taken_in_the_middle_of_the_Night.jpg/960px-A_picture_of_a_mosque_taken_in_the_middle_of_the_Night.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#091B1A",
			"#1B3D37",
			"#F2CD7A"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-p-25",
		"label": "قنديل المسجد المضيء",
		"mediaType": "image",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/b/b4/Kauno_mecete-_Mosque_of_Kaunas.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b4/Kauno_mecete-_Mosque_of_Kaunas.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
		"palette": [
			"#091B1A",
			"#1B3D37",
			"#F2CD7A"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-p-new-01",
		"label": "باحة الجامع الأزهر ليلاً",
		"mediaType": "image",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/4/4a/%28%D8%A8%D8%A7%D8%AD%D8%A9_%D8%A7%D9%84%D8%AC%D8%A7%D9%85%D8%B9_%D8%A7%D9%84%D8%A3%D8%B2%D9%87%D8%B1_%D8%A7%D9%84%D8%B4%D8%B1%D9%8A%D9%81_%28%D9%84%D9%8A%D9%84%D9%8B%D8%A7.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/%28%D8%A8%D8%A7%D8%AD%D8%A9_%D8%A7%D9%84%D8%AC%D8%A7%D9%85%D8%B9_%D8%A7%D9%84%D8%A3%D8%B2%D9%87%D8%B1_%D8%A7%D9%84%D8%B4%D8%B1%D9%8A%D9%81_%28%D9%84%D9%8A%D9%84%D9%8B%D8%A7.jpg/960px-%28%D8%A8%D8%A7%D8%AD%D8%A9_%D8%A7%D9%84%D8%AC%D8%A7%D9%85%D8%B9_%D8%A7%D9%84%D8%A3%D8%B2%D9%87%D8%B1_%D8%A7%D9%84%D8%B4%D8%B1%D9%8A%D9%81_%28%D9%84%D9%8A%D9%84%D9%8B%D8%A7.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0C1829",
			"#1D3759",
			"#E6C97D"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-p-new-02",
		"label": "أضواء جامع السليمانية فوق الخليج",
		"mediaType": "image",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/1/1f/S%C3%BCleymaniye_Camii%E2%80%99nin_gece_%C4%B1%C5%9F%C4%B1klar%C4%B1yla_Hali%C3%A7_%C3%BCzerinden_g%C3%B6r%C3%BCn%C3%BCm%C3%BC.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/S%C3%BCleymaniye_Camii%E2%80%99nin_gece_%C4%B1%C5%9F%C4%B1klar%C4%B1yla_Hali%C3%A7_%C3%BCzerinden_g%C3%B6r%C3%BCn%C3%BCm%C3%BC.jpg/960px-S%C3%BCleymaniye_Camii%E2%80%99nin_gece_%C4%B1%C5%9F%C4%B1klar%C4%B1yla_Hali%C3%A7_%C3%BCzerinden_g%C3%B6r%C3%BCn%C3%BCm%C3%BC.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0C1829",
			"#1D3759",
			"#E6C97D"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-p-new-03",
		"label": "الجامع الأزهر الشريف بالقاهرة",
		"mediaType": "image",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/d/df/Al-Azhar_Mosque%2C_Cairo%2C_Egypt10.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Al-Azhar_Mosque%2C_Cairo%2C_Egypt10.jpg/960px-Al-Azhar_Mosque%2C_Cairo%2C_Egypt10.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0C1829",
			"#1D3759",
			"#E6C97D"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-p-new-04",
		"label": "قباب السليمانية في المساء",
		"mediaType": "image",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/e/e9/Istanbul_-_S%C3%BCleymaniye_Mosque_%288806536472%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Istanbul_-_S%C3%BCleymaniye_Mosque_%288806536472%29.jpg/960px-Istanbul_-_S%C3%BCleymaniye_Mosque_%288806536472%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0C1829",
			"#1D3759",
			"#E6C97D"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-p-new-05",
		"label": "صحن المسجد الأزرق المضيء",
		"mediaType": "image",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Korto_de_la_Blua_moskeo_en_Erevano_08.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Korto_de_la_Blua_moskeo_en_Erevano_08.jpg/960px-Korto_de_la_Blua_moskeo_en_Erevano_08.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0C1829",
			"#1D3759",
			"#E6C97D"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-p-new-06",
		"label": "مآذن الجامع الأزهر المبارك",
		"mediaType": "image",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/0/01/El-azhar_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/El-azhar_-_panoramio.jpg/960px-El-azhar_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0C1829",
			"#1D3759",
			"#E6C97D"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-p-new-07",
		"label": "روعة جامع السليمانية",
		"mediaType": "image",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/e/ea/Suleimaniye_Mosque.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Suleimaniye_Mosque.jpg/960px-Suleimaniye_Mosque.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#0C1829",
			"#1D3759",
			"#E6C97D"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-v-01",
		"label": "القمر المضيء في سماء الليل",
		"mediaType": "video",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Moon_Close_Up_%28Free_to_Use_Stock_Video_Footage%29.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Moon_Close_Up_%28Free_to_Use_Stock_Video_Footage%29.webm/960px-Moon_Close_Up_%28Free_to_Use_Stock_Video_Footage%29.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 33,
		"sizeKb": 1881,
		"palette": [
			"#0C1829",
			"#1D3759",
			"#E6C97D"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-v-02",
		"label": "إطلالة جامع تشامليجا",
		"mediaType": "video",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/e/ec/%C3%87aml%C4%B1ca_Camii_%26_%C3%87aml%C4%B1ca_Televizyon_Kulesi_IMG_4253.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/%C3%87aml%C4%B1ca_Camii_%26_%C3%87aml%C4%B1ca_Televizyon_Kulesi_IMG_4253.webm/960px-%C3%87aml%C4%B1ca_Camii_%26_%C3%87aml%C4%B1ca_Televizyon_Kulesi_IMG_4253.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 10.2,
		"sizeKb": 2863,
		"palette": [
			"#0C1829",
			"#1D3759",
			"#E6C97D"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-v-03",
		"label": "الجامع الجديد بإسطنبول",
		"mediaType": "video",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/5/50/%C4%B0stanbul_-_Valide-i_Cedid_%28Yeni%29_Camii_video_-_%C5%9Eub_2013.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/%C4%B0stanbul_-_Valide-i_Cedid_%28Yeni%29_Camii_video_-_%C5%9Eub_2013.webm/500px-%C4%B0stanbul_-_Valide-i_Cedid_%28Yeni%29_Camii_video_-_%C5%9Eub_2013.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 15.6,
		"sizeKb": 4236,
		"palette": [
			"#0C1829",
			"#1D3759",
			"#E6C97D"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-v-04",
		"label": "أضواء جامع السليمانية ليلاً",
		"mediaType": "video",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/6/64/%C4%B0stanbul_-_S%C3%BCleymaniye_Camii%2C_%C4%B0stanbul_Ticaret_%C3%9Cniv.%2C_Beyaz%C4%B1t_Kulesi%2C_Yeni_Camii%2C_Galata_K%C3%B6pr%C3%BCs%C3%BC_%28Hali%C3%A7%27ten_gece_g%C3%B6r%C3%BCn%C3%BCm%29-_Mart_2013.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/%C4%B0stanbul_-_S%C3%BCleymaniye_Camii%2C_%C4%B0stanbul_Ticaret_%C3%9Cniv.%2C_Beyaz%C4%B1t_Kulesi%2C_Yeni_Camii%2C_Galata_K%C3%B6pr%C3%BCs%C3%BC_%28Hali%C3%A7%27ten_gece_g%C3%B6r%C3%BCn%C3%BCm%29-_Mart_2013.webm/500px-%C4%B0stanbul_-_S%C3%BCleymaniye_Camii%2C_%C4%B0stanbul_Ticaret_%C3%9Cniv.%2C_Beyaz%C4%B1t_Kulesi%2C_Yeni_Camii%2C_Galata_K%C3%B6pr%C3%BCs%C3%BC_%28Hali%C3%A7%27ten_gece_g%C3%B6r%C3%BCn%C3%BCm%29-_Mart_2013.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 28.8,
		"sizeKb": 7564,
		"palette": [
			"#0C1829",
			"#1D3759",
			"#E6C97D"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-v-05",
		"label": "إضاءة الفانوس المضيء ليلاً",
		"mediaType": "video",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/9/99/Phuket_-_20131031_-_Floating_lantern.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Phuket_-_20131031_-_Floating_lantern.webm/250px-Phuket_-_20131031_-_Floating_lantern.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 24.5,
		"sizeKb": 1405,
		"palette": [
			"#0C1829",
			"#1D3759",
			"#E6C97D"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-v-06",
		"label": "مسجد حسان وصومعته الشامخة",
		"mediaType": "video",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/a/ae/%D9%85%D8%B3%D8%AC%D8%AF_%D8%AD%D8%B3%D8%A7%D9%86_%D9%88_%D8%B5%D9%88%D9%85%D8%B9%D8%AA%D9%87.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/%D9%85%D8%B3%D8%AC%D8%AF_%D8%AD%D8%B3%D8%A7%D9%86_%D9%88_%D8%B5%D9%88%D9%85%D8%B9%D8%AA%D9%87.webm/960px-%D9%85%D8%B3%D8%AC%D8%AF_%D8%AD%D8%B3%D8%A7%D9%86_%D9%88_%D8%B5%D9%88%D9%85%D8%B9%D8%AA%D9%87.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 30,
		"sizeKb": 8521,
		"palette": [
			"#0C1829",
			"#1D3759",
			"#E6C97D"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-v-07",
		"label": "مئذنة مسجد سيدي بومدين",
		"mediaType": "video",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/6/67/Vue_sur_la_partie_haute_du_minaret_de_la_mosqu%C3%A9e_de_Sidi_Boumediene%2C_Tlemcen.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Vue_sur_la_partie_haute_du_minaret_de_la_mosqu%C3%A9e_de_Sidi_Boumediene%2C_Tlemcen.webm/960px-Vue_sur_la_partie_haute_du_minaret_de_la_mosqu%C3%A9e_de_Sidi_Boumediene%2C_Tlemcen.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 7.9,
		"sizeKb": 6730,
		"palette": [
			"#0C1829",
			"#1D3759",
			"#E6C97D"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-ramadan-v-08",
		"label": "روعة المسجد وقت الهدوء",
		"mediaType": "video",
		"filterCategory": "ramadan",
		"category": "ramadan",
		"url": "https://upload.wikimedia.org/wikipedia/commons/a/a2/Masjid_Agung_Al_Faruq_Sangatta.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Masjid_Agung_Al_Faruq_Sangatta.webm/960px-Masjid_Agung_Al_Faruq_Sangatta.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 33.6,
		"sizeKb": 5546,
		"palette": [
			"#0C1829",
			"#1D3759",
			"#E6C97D"
		],
		"defaultEffect": "stars"
	},
	{
		"id": "media200-eid-p-01",
		"label": "الكعبة المشرفة والمطاف",
		"mediaType": "image",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/5/56/Appearance_of_Mecca_during_the_time_period_of_Guru_Nanak%27s_visit.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Appearance_of_Mecca_during_the_time_period_of_Guru_Nanak%27s_visit.jpg/960px-Appearance_of_Mecca_during_the_time_period_of_Guru_Nanak%27s_visit.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#111B2B",
			"#243C54",
			"#F2D282"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-p-02",
		"label": "المسجد الحرام في مكة",
		"mediaType": "image",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/d/de/Arah-kiblat.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Arah-kiblat.jpg/960px-Arah-kiblat.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#111B2B",
			"#243C54",
			"#F2D282"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-p-03",
		"label": "المسجد النبوي الشريف",
		"mediaType": "image",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/7/72/Bagian_Dalam_Kabbah_MekKah_Arab_Saudi.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/7/72/Bagian_Dalam_Kabbah_MekKah_Arab_Saudi.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
		"palette": [
			"#111B2B",
			"#243C54",
			"#F2D282"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-p-04",
		"label": "القباب الخضراء والمآذن",
		"mediaType": "image",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/8/8b/Direction-Kaaba.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Direction-Kaaba.jpg/960px-Direction-Kaaba.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#111B2B",
			"#243C54",
			"#F2D282"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-p-05",
		"label": "قبة الصخرة المشرفة",
		"mediaType": "image",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/5/5f/Edited_16x9_Quran_Only_Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_txt_0039b-19th_Cent._Panel_from_the_Sitarah_of_the_Door_of_the_Ka%27bah_ccbysa3.0.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Edited_16x9_Quran_Only_Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_txt_0039b-19th_Cent._Panel_from_the_Sitarah_of_the_Door_of_the_Ka%27bah_ccbysa3.0.jpg/960px-Edited_16x9_Quran_Only_Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_txt_0039b-19th_Cent._Panel_from_the_Sitarah_of_the_Door_of_the_Ka%27bah_ccbysa3.0.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#111B2B",
			"#243C54",
			"#F2D282"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-p-06",
		"label": "المسجد الأقصى المبارك",
		"mediaType": "image",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/a/a5/Edited_Great_Mosque_of_Mecca1_5-2019-ccsa4.0.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Edited_Great_Mosque_of_Mecca1_5-2019-ccsa4.0.jpg/960px-Edited_Great_Mosque_of_Mecca1_5-2019-ccsa4.0.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#111B2B",
			"#243C54",
			"#F2D282"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-p-07",
		"label": "مسجد قباء بالمدينة",
		"mediaType": "image",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/7/73/Edited_Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.pp_0211.04_The_Kaaba_photo_by_M_Sadiq_Bey_ca._1880-ccbysa3.0.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Edited_Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.pp_0211.04_The_Kaaba_photo_by_M_Sadiq_Bey_ca._1880-ccbysa3.0.jpg/960px-Edited_Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.pp_0211.04_The_Kaaba_photo_by_M_Sadiq_Bey_ca._1880-ccbysa3.0.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#111B2B",
			"#243C54",
			"#F2D282"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-p-08",
		"label": "رحاب المسجد الأزهر",
		"mediaType": "image",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/f/f4/Find-qibla.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Find-qibla.jpg/960px-Find-qibla.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#111B2B",
			"#243C54",
			"#F2D282"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-p-09",
		"label": "أروقة الحرم المكي",
		"mediaType": "image",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/d/de/Find-the-qibla.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Find-the-qibla.jpg/960px-Find-the-qibla.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#111B2B",
			"#243C54",
			"#F2D282"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-p-10",
		"label": "ساحات المسجد النبوي",
		"mediaType": "image",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/a/ab/Kaaba_1971.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Kaaba_1971.jpg/960px-Kaaba_1971.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#111B2B",
			"#243C54",
			"#F2D282"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-p-13",
		"label": "إطلالة الحرم الشريف",
		"mediaType": "image",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Kaaba_Al-Musharrafah.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Kaaba_Al-Musharrafah.jpg/960px-Kaaba_Al-Musharrafah.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#111B2B",
			"#243C54",
			"#F2D282"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-p-16",
		"label": "بهاء قبة الصخرة",
		"mediaType": "image",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/0/03/Kaabaa.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/0/03/Kaabaa.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
		"palette": [
			"#111B2B",
			"#243C54",
			"#F2D282"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-p-17",
		"label": "سكينة الحرم المكي",
		"mediaType": "image",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/3/3e/Kaaba%D8%A7%D9%84%D9%83%D8%B9%D8%A8%D8%A9_%D8%A7%D9%84%D9%85%D8%B4%D8%B1%D9%81%D8%A9%D8%8C%D8%B5%D9%84%D8%A7%D8%A9_%D8%A7%D9%84%D9%81%D8%AC%D8%B1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Kaaba%D8%A7%D9%84%D9%83%D8%B9%D8%A8%D8%A9_%D8%A7%D9%84%D9%85%D8%B4%D8%B1%D9%81%D8%A9%D8%8C%D8%B5%D9%84%D8%A7%D8%A9_%D8%A7%D9%84%D9%81%D8%AC%D8%B1.jpg/960px-Kaaba%D8%A7%D9%84%D9%83%D8%B9%D8%A8%D8%A9_%D8%A7%D9%84%D9%85%D8%B4%D8%B1%D9%81%D8%A9%D8%8C%D8%B5%D9%84%D8%A7%D8%A9_%D8%A7%D9%84%D9%81%D8%AC%D8%B1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#111B2B",
			"#243C54",
			"#F2D282"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-p-19",
		"label": "إشراقة صباح العيد بالحرم",
		"mediaType": "image",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/e/e4/Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.mx_0267_new.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.mx_0267_new.jpg/960px-Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.mx_0267_new.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#111B2B",
			"#243C54",
			"#F2D282"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-p-20",
		"label": "فرحة العيد في الحرمين",
		"mediaType": "image",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/1/14/Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.mx_0267.1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.mx_0267.1.jpg/960px-Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.mx_0267.1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#111B2B",
			"#243C54",
			"#F2D282"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-p-21",
		"label": "رحاب البيت الحرام",
		"mediaType": "image",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.mx_0267.2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.mx_0267.2.jpg/960px-Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.mx_0267.2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#111B2B",
			"#243C54",
			"#F2D282"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-p-22",
		"label": "مئذنة مسجد قباء",
		"mediaType": "image",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/2/2c/Abdul_Mohsin_Al-Qasim.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Abdul_Mohsin_Al-Qasim.jpg/960px-Abdul_Mohsin_Al-Qasim.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#111B2B",
			"#243C54",
			"#F2D282"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-p-23",
		"label": "قبة الحرم الشريف",
		"mediaType": "image",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/f/ff/Abdulbari_ath-Thubaity_delivering_sermon_at_Prophet%27s_Mosque_Medina.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Abdulbari_ath-Thubaity_delivering_sermon_at_Prophet%27s_Mosque_Medina.jpg/960px-Abdulbari_ath-Thubaity_delivering_sermon_at_Prophet%27s_Mosque_Medina.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#111B2B",
			"#243C54",
			"#F2D282"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-p-25",
		"label": "أبواب المسجد النبوي",
		"mediaType": "image",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/5/50/Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.pp_0211.02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.pp_0211.02.jpg/960px-Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.pp_0211.02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#111B2B",
			"#243C54",
			"#F2D282"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-p-26",
		"label": "صفاء ساحة المسجد الأقصى",
		"mediaType": "image",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.pp_0211.09_CROP.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.pp_0211.09_CROP.jpg/960px-Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.pp_0211.09_CROP.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
		"palette": [
			"#111B2B",
			"#243C54",
			"#F2D282"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-v-21",
		"label": "قبة الصخرة المشرفة",
		"mediaType": "video",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/f/f4/Dome_of_the_Rock_December_2019.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Dome_of_the_Rock_December_2019.webm/960px-Dome_of_the_Rock_December_2019.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 21.3,
		"sizeKb": 1083,
		"palette": [
			"#111B2B",
			"#243C54",
			"#F2D282"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-v-22",
		"label": "إطلالة القدس وجبل الزيتون",
		"mediaType": "video",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/c/c8/Mount_of_Olives_in_Jerusalem_3.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Mount_of_Olives_in_Jerusalem_3.webm/960px-Mount_of_Olives_in_Jerusalem_3.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 34,
		"sizeKb": 4296,
		"palette": [
			"#111B2B",
			"#243C54",
			"#F2D282"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-v-03",
		"label": "ألعاب نارية احتفالاً بعيد الفطر",
		"mediaType": "video",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/c/cd/TGHHR_Hosts_2014_Eid_al-Fitr_Fireworks.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/TGHHR_Hosts_2014_Eid_al-Fitr_Fireworks.webm/330px-TGHHR_Hosts_2014_Eid_al-Fitr_Fireworks.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 54.1,
		"sizeKb": 3840,
		"palette": [
			"#142420",
			"#245242",
			"#EED38C"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-v-04",
		"label": "المسجد الحرام بمكة المكرمة",
		"mediaType": "video",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/2/25/Great_Mosque_of_Mecca_%28video%29_-_Feb_4%2C_2010.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Great_Mosque_of_Mecca_%28video%29_-_Feb_4%2C_2010.webm/250px-Great_Mosque_of_Mecca_%28video%29_-_Feb_4%2C_2010.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 60.9,
		"sizeKb": 2599,
		"palette": [
			"#142420",
			"#245242",
			"#EED38C"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-v-05",
		"label": "صلاة العيد المبارك",
		"mediaType": "video",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/7/74/Eid_prayer%2C_Madaba_-_12_Sep_2016.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Eid_prayer%2C_Madaba_-_12_Sep_2016.webm/120px-Eid_prayer%2C_Madaba_-_12_Sep_2016.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 9,
		"sizeKb": 310,
		"palette": [
			"#142420",
			"#245242",
			"#EED38C"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-v-06",
		"label": "أجواء صلاة عيد الأضحى",
		"mediaType": "video",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/0/07/Eid_ul-adha_in_Moscow_-_22_-_%282015-09-25%29.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Eid_ul-adha_in_Moscow_-_22_-_%282015-09-25%29.webm/960px-Eid_ul-adha_in_Moscow_-_22_-_%282015-09-25%29.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 10.9,
		"sizeKb": 3332,
		"palette": [
			"#142420",
			"#245242",
			"#EED38C"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-v-07",
		"label": "بهجة الألعاب النارية ليلاً",
		"mediaType": "video",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/5/53/Buenos_Aires_fireworks.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Buenos_Aires_fireworks.webm/960px-Buenos_Aires_fireworks.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 38.1,
		"sizeKb": 7047,
		"palette": [
			"#142420",
			"#245242",
			"#EED38C"
		],
		"defaultEffect": "gold-dust"
	},
	{
		"id": "media200-eid-v-08",
		"label": "إضاءة الاحتفال في السماء",
		"mediaType": "video",
		"filterCategory": "eid",
		"category": "eid",
		"url": "https://upload.wikimedia.org/wikipedia/commons/1/19/Wim_Daniels_-_Firework.webm?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Wim_Daniels_-_Firework.webm/500px-Wim_Daniels_-_Firework.webm.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo",
		"mimeType": "video/webm",
		"durationSec": 37.7,
		"sizeKb": 2638,
		"palette": [
			"#142420",
			"#245242",
			"#EED38C"
		],
		"defaultEffect": "gold-dust"
	}
];
// src/components/CardMediaGallery200.tsx
var PAGE_SIZE = 24;
function CardMediaGallery200({ onSelectAsBackground, selectedBgId }) {
	const [filter, setFilter] = import_react.useState("all");
	const [visibleCount, setVisibleCount] = import_react.useState(PAGE_SIZE);
	const [playingId, setPlayingId] = import_react.useState(null);
	const [mutedMap, setMutedMap] = import_react.useState({});
	const [notice, setNotice] = import_react.useState(null);
	const videoRefs = import_react.useRef({});
	const filtered = import_react.useMemo(() => {
		if (filter === "all") return CARD_MEDIA_200;
		return CARD_MEDIA_200.filter((item) => item.filterCategory === filter);
	}, [filter]);
	const { counts, imageCount, videoCount } = import_react.useMemo(() => {
		const map = { all: CARD_MEDIA_200.length };
		let imgs = 0;
		let vids = 0;
		for (const it of CARD_MEDIA_200) {
			map[it.filterCategory] = (map[it.filterCategory] || 0) + 1;
			if (it.mediaType === "video") vids += 1;
			else imgs += 1;
		}
		return {
			counts: map,
			imageCount: imgs,
			videoCount: vids
		};
	}, []);
	const visibleItems = filtered.slice(0, visibleCount);
	const hasMore = visibleCount < filtered.length;
	const showToast = (msg) => {
		setNotice(msg);
		window.setTimeout(() => setNotice(null), 3e3);
	};
	const handleTogglePlay = (id) => {
		if (playingId && playingId !== id) videoRefs.current[playingId]?.pause();
		const target = videoRefs.current[id];
		if (playingId === id) {
			target?.pause();
			setPlayingId(null);
		} else {
			setPlayingId(id);
			window.setTimeout(() => {
				const el = videoRefs.current[id];
				if (el) {
					el.muted = mutedMap[id] ?? true;
					el.play().catch(() => {
						showToast("تعذّر تشغيل هذا المقطع حالياً — تأكد من الاتصال بالإنترنت.");
						setPlayingId(null);
					});
				}
			}, 40);
		}
	};
	const handleToggleMute = (id) => {
		const nextMuted = !(mutedMap[id] ?? true);
		setMutedMap((prev) => ({
			...prev,
			[id]: nextMuted
		}));
		const el = videoRefs.current[id];
		if (el) el.muted = nextMuted;
	};
	const handleSaveItem = async (item) => {
		try {
			const res = await fetch(item.url);
			if (!res.ok) throw new Error("fetch");
			const blob = await res.blob();
			const ext = item.mediaType === "video" ? "webm" : "jpg";
			const objUrl = URL.createObjectURL(blob);
			const a = document.createElement("a");
			a.href = objUrl;
			a.download = `${item.id}.${ext}`;
			document.body.appendChild(a);
			a.click();
			a.remove();
			window.setTimeout(() => URL.revokeObjectURL(objUrl), 1500);
			showToast(`تم حفظ «${item.label}» بنجاح.`);
		} catch {
			showToast("تعذّر الحفظ المباشر حالياً بسبب قيود الشبكة أو الخادم.");
		}
	};
	const handleShareItem = async (item) => {
		try {
			if (navigator.share) {
				const res = await fetch(item.url);
				if (res.ok) {
					const blob = await res.blob();
					const ext = item.mediaType === "video" ? "webm" : "jpg";
					const mime = item.mediaType === "video" ? "video/webm" : blob.type || "image/jpeg";
					const file = new File([blob], `${item.id}.${ext}`, { type: mime });
					if (navigator.canShare && navigator.canShare({ files: [file] })) {
						await navigator.share({
							title: item.label,
							files: [file]
						});
						return;
					}
				}
				await navigator.share({
					title: item.label,
					text: item.label
				});
				return;
			}
			await navigator.clipboard?.writeText(item.label);
			showToast("تم نسخ عنوان العنصر للحافظة.");
		} catch {
			showToast("المشاركة غير مدعومة حالياً في هذا المتصفح.");
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-5 space-y-4",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
					className: "text-lg font-bold text-[#181A18] dark:text-[#F2EFE9]",
					children: [
						"مجموعة الصور والفيديوهات الجديدة (",
						CARD_MEDIA_200.length,
						" عنصر)"
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
					className: "text-xs text-[#6B6E68] dark:text-[#9CA5A0] mt-0.5",
					children: [
						imageCount,
						" صورة عالية الدقة + ",
						videoCount,
						" فيديو قصير خفيف (تشغيل فردي وكتم صوت داخل البطاقة دون خروج من التطبيق)."
					]
				})] })
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "flex flex-wrap gap-2",
				children: CARD_MEDIA_FILTER_TABS.map((tab) => {
					const active = filter === tab.id;
					return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => {
							if (playingId) {
								videoRefs.current[playingId]?.pause();
								setPlayingId(null);
							}
							setFilter(tab.id);
							setVisibleCount(PAGE_SIZE);
						},
						className: `px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${active ? "bg-[#14533C] text-white border-[#14533C]" : "bg-[#F8F6F1] dark:bg-[#0D1512] text-[#3F433E] dark:text-[#C5CCC7] border-[#181A18]/12 dark:border-white/12 hover:border-[#14533C]/40"}`,
						children: [
							tab.label,
							" (",
							counts[tab.id] || 0,
							")"
						]
					}, tab.id);
				})
			}),
			notice && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				role: "status",
				className: "rounded-xl bg-[#14533C]/10 border border-[#14533C]/25 px-3 py-2 text-xs font-medium text-[#14533C] dark:text-[#84D4B5]",
				children: notice
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3",
				children: visibleItems.map((item) => {
					const isVideo = item.mediaType === "video";
					const isPlaying = playingId === item.id;
					const isMuted = mutedMap[item.id] ?? true;
					const isSelected = selectedBgId === item.id;
					return /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
						className: `rounded-xl overflow-hidden border bg-[#F8F6F1] dark:bg-[#0D1512] flex flex-col ${isSelected ? "border-[#14533C] ring-2 ring-[#14533C]/40" : "border-[#181A18]/10 dark:border-white/10"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative aspect-[4/3] bg-[#0F1F1A] overflow-hidden",
							children: [
								isVideo && isPlaying ? /* @__PURE__ */ import_jsx_runtime.jsx("video", {
									ref: (el) => {
										videoRefs.current[item.id] = el;
									},
									src: item.url,
									poster: item.thumbUrl,
									muted: isMuted,
									loop: true,
									playsInline: true,
									preload: "none",
									className: "w-full h-full object-cover"
								}) : /* @__PURE__ */ import_jsx_runtime.jsx("img", {
									src: item.thumbUrl,
									alt: item.label,
									loading: "lazy",
									decoding: "async",
									className: "w-full h-full object-cover"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "absolute top-2 right-2 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-black/60 text-white text-[10px] font-semibold",
									children: [isVideo ? /* @__PURE__ */ import_jsx_runtime.jsx(Film, { className: "w-3 h-3" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Image$1, { className: "w-3 h-3" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: isVideo ? item.durationSec ? `${Math.round(item.durationSec)}ث` : "فيديو" : "صورة" })]
								}),
								isVideo && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "absolute bottom-2 inset-x-2 flex items-center justify-between gap-1.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => handleTogglePlay(item.id),
										className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/70 hover:bg-black/85 text-white text-[11px] font-semibold",
										children: [isPlaying ? /* @__PURE__ */ import_jsx_runtime.jsx(Pause, { className: "w-3 h-3" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "w-3 h-3" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: isPlaying ? "إيقاف" : "تشغيل" })]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => handleToggleMute(item.id),
										"aria-label": isMuted ? "تشغيل الصوت" : "كتم الصوت",
										className: "w-7 h-7 rounded-lg bg-black/70 hover:bg-black/85 text-white flex items-center justify-center",
										children: isMuted ? /* @__PURE__ */ import_jsx_runtime.jsx(VolumeX, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Volume2, { className: "w-3.5 h-3.5" })
									})]
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "p-2.5 flex flex-col gap-2 flex-1 justify-between",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] font-semibold text-[#181A18] dark:text-[#F2EFE9] line-clamp-1",
								children: item.label
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-1.5",
								children: [
									!isVideo && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => onSelectAsBackground(item),
										className: `flex-1 py-1 px-2 rounded-lg text-[10px] font-bold inline-flex items-center justify-center gap-1 ${isSelected ? "bg-[#14533C] text-white" : "bg-[#14533C]/12 text-[#14533C] dark:text-[#66C7A3] hover:bg-[#14533C]/20"}`,
										children: [isSelected && /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3 h-3" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: isSelected ? "مختارة" : "استخدام" })]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => void handleSaveItem(item),
										"aria-label": `حفظ ${item.label}`,
										className: "p-1.5 rounded-lg border border-[#181A18]/12 dark:border-white/12 hover:bg-black/5 dark:hover:bg-white/10",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" })
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => void handleShareItem(item),
										"aria-label": `مشاركة ${item.label}`,
										className: "p-1.5 rounded-lg border border-[#181A18]/12 dark:border-white/12 hover:bg-black/5 dark:hover:bg-white/10",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Share2, { className: "w-3.5 h-3.5" })
									})
								]
							})]
						})]
					}, item.id);
				})
			}),
			hasMore && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "text-center pt-2",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => setVisibleCount((c) => c + PAGE_SIZE),
					className: "px-6 py-2.5 rounded-xl bg-[#14533C] text-white text-xs font-bold hover:bg-[#0f422f] transition-colors",
					children: [
						"عرض المزيد (",
						filtered.length - visibleCount,
						" متبقٍ)"
					]
				})
			})
		]
	});
}
// src/components/CardMakerView.tsx
var MOTION_STYLES = [
	{
		id: "karaoke",
		label: "تظليل متدرّج"
	},
	{
		id: "reveal",
		label: "ظهور تدريجي"
	},
	{
		id: "scroll",
		label: "تمرير سينمائي"
	},
	{
		id: "pulse",
		label: "ثابت مع نبض"
	}
];
var GREETING_CARD_PRESETS = [
	{
		id: "greet-fitr",
		label: "عيد الفطر",
		text: "اللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ لَا إِلَٰهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ وَلِلَّهِ الْحَمْدُ.",
		source: "عيد الفطر المبارك · تقبّل الله طاعاتكم",
		bgId: "eid-fitr-floral-img",
		theme: "classic-gold",
		customAudioUrl: "https://archive.org/download/eid-takbeerat/EidTakbeerat.mp3"
	},
	{
		id: "greet-adha",
		label: "عيد الأضحى",
		text: "اللَّهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ لِلَّهِ كَثِيرًا وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلًا.",
		source: "عيد الأضحى المبارك · أعاده الله عليكم بالخير",
		bgId: "eid-adha-court-img",
		theme: "classic-gold",
		customAudioUrl: "https://archive.org/download/eid-takbeerat/EidTakbeerat.mp3"
	},
	{
		id: "greet-ramadan",
		label: "رمضان مبارك",
		text: "يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ",
		source: "رمضان كريم · سورة البقرة ١٨٣",
		bgId: "ramadan-crescent-img",
		theme: "classic-gold",
		surahNumber: 2,
		ayahNumbers: [183]
	},
	{
		id: "greet-ramadan-fanoos",
		label: "ليلة القدر",
		text: "إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ ۝ وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ ۝ لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ",
		source: "رمضان مبارك · سورة القدر ١-٣",
		bgId: "ramadan-fanoos-img",
		theme: "classic-gold",
		surahNumber: 97,
		ayahNumbers: [
			1,
			2,
			3
		]
	},
	{
		id: "greet-jumuah",
		label: "جمعة مباركة",
		text: "إِذْ أَوَى الْفِتْيَةُ إِلَى الْكَهْفِ فَقَالُوا رَبَّنَا آتِنَا مِنْ لَدُنْكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا",
		source: "يوم الجمعة المبارك · سورة الكهف ١٠",
		bgId: "olive-img",
		theme: "classic-gold",
		surahNumber: 18,
		ayahNumbers: [10]
	}
];
var VIDEO_EFFECTS = [
	{
		id: "gold-dust",
		label: "غبار ذهبي"
	},
	{
		id: "stars",
		label: "نجوم الليل"
	},
	{
		id: "rain",
		label: "زخات مطر"
	},
	{
		id: "sunbeams",
		label: "أشعة الفجر"
	},
	{
		id: "none",
		label: "بدون مؤثر"
	}
];
var COLOR_THEMES = {
	"classic-gold": {
		label: "أبيض وذهبي",
		text: "#FAF7F0",
		accent: "#E2C27A",
		sub: "rgba(241, 236, 224, 0.88)",
		forLight: false
	},
	"pure-ivory": {
		label: "عاجي هادئ",
		text: "#FFFFFF",
		accent: "#D9C7A1",
		sub: "rgba(255, 255, 255, 0.86)",
		forLight: false
	},
	"soft-sky": {
		label: "أزرق سماوي",
		text: "#F4F8FB",
		accent: "#A9CEE6",
		sub: "rgba(218, 234, 245, 0.88)",
		forLight: false
	},
	"emerald-ink": {
		label: "زمردي (للفاتح)",
		text: "#14382B",
		accent: "#8C6C2F",
		sub: "#4D5C54",
		forLight: true
	},
	"warm-espresso": {
		label: "حبر دافئ (للفاتح)",
		text: "#1D1A12",
		accent: "#8C6C2F",
		sub: "#575346",
		forLight: true
	}
};
var ASPECT_DIMENSIONS = {
	square: {
		w: 1080,
		h: 1080,
		label: "مربع (1:1)"
	},
	story: {
		w: 1080,
		h: 1920,
		label: "ستوري / ريلز (9:16)"
	},
	landscape: {
		w: 1280,
		h: 720,
		label: "أفقي (16:9)"
	}
};
var BG_COUNTS = {
	quran: CARD_ART_LIBRARY.filter((b) => b.category === "quran").length,
	ramadan: CARD_ART_LIBRARY.filter((b) => b.category === "ramadan").length,
	eid: CARD_ART_LIBRARY.filter((b) => b.category === "eid").length,
	all: CARD_ART_LIBRARY.length
};
function CardMakerView({ initialPreset, reciters, selectedReciter, onSelectReciter, globalAudioPlaying = false }) {
	const canvasRef = import_react.useRef(null);
	const loadedImgsRef = import_react.useRef({});
	const customImgUrlRef = import_react.useRef(null);
	const audioRef = import_react.useRef(null);
	const audioCtxRef = import_react.useRef(null);
	const fileInputRef = import_react.useRef(null);
	const recordStopRef = import_react.useRef(null);
	const playableReciters = import_react.useMemo(() => {
		const filtered = reciters.filter((r) => Boolean(r.everyAyahFolder));
		return filtered.length > 0 ? filtered : RECITERS;
	}, [reciters]);
	const activeReciter = import_react.useMemo(() => {
		if (selectedReciter.everyAyahFolder) return selectedReciter;
		return playableReciters[0];
	}, [selectedReciter, playableReciters]);
	const defaultVerse = FEATURED_VERSES[0];
	const [text, setText] = import_react.useState(initialPreset?.text ?? defaultVerse.text);
	const [source, setSource] = import_react.useState(initialPreset?.source ?? defaultVerse.source);
	const [linkedSurahNum, setLinkedSurahNum] = import_react.useState(initialPreset ? initialPreset.surahNumber ?? null : defaultVerse.surahNumber);
	const [linkedAyahNumbers, setLinkedAyahNumbers] = import_react.useState(initialPreset ? initialPreset.ayahNumbers ?? [] : defaultVerse.ayahNumbers);
	const [customAudioUrl, setCustomAudioUrl] = import_react.useState(null);
	const [pickerSurahNum, setPickerSurahNum] = import_react.useState(defaultVerse.surahNumber);
	const [pickerAyahFrom, setPickerAyahFrom] = import_react.useState(defaultVerse.ayahNumbers[0]);
	const [pickerAyahTo, setPickerAyahTo] = import_react.useState(defaultVerse.ayahNumbers[0]);
	const [pickerLoading, setPickerLoading] = import_react.useState(false);
	const [pickerError, setPickerError] = import_react.useState(null);
	const [aspect, setAspect] = import_react.useState("square");
	const [bgId, setBgId] = import_react.useState("mountain-dawn-img");
	const [bgCategoryTab, setBgCategoryTab] = import_react.useState("quran");
	const [videoCategoryTab, setVideoCategoryTab] = import_react.useState("all");
	const [customBgName, setCustomBgName] = import_react.useState(null);
	const [selectedMedia200Id, setSelectedMedia200Id] = import_react.useState(void 0);
	const [colorTheme, setColorTheme] = import_react.useState("classic-gold");
	const [fontFamily, setFontFamily] = import_react.useState("Amiri Quran");
	const [fontSize, setFontSize] = import_react.useState(56);
	const [isBold, setIsBold] = import_react.useState(false);
	const [verticalOffset, setVerticalOffset] = import_react.useState(0);
	const [overlayOpacity, setOverlayOpacity] = import_react.useState(44);
	const [showFrame, setShowFrame] = import_react.useState(true);
	const [showBismillah, setShowBismillah] = import_react.useState(false);
	const [showReciterName, setShowReciterName] = import_react.useState(true);
	const [showSoundwave, setShowSoundwave] = import_react.useState(true);
	const [showProgressLine, setShowProgressLine] = import_react.useState(true);
	const [showWatermark, setShowWatermark] = import_react.useState(true);
	const [motionStyle, setMotionStyle] = import_react.useState("karaoke");
	const [videoEffect, setVideoEffect] = import_react.useState("gold-dust");
	const [videoDurationSec, setVideoDurationSec] = import_react.useState(6);
	const [audioEnabled, setAudioEnabled] = import_react.useState(true);
	const [volume, setVolume] = import_react.useState(.9);
	const [isAudioPlaying, setIsAudioPlaying] = import_react.useState(false);
	const [audioQueueIdx, setAudioQueueIdx] = import_react.useState(0);
	const [audioError, setAudioError] = import_react.useState(null);
	const [syncOffsetSec, setSyncOffsetSec] = import_react.useState(0);
	const [acousticReady, setAcousticReady] = import_react.useState(false);
	const usedFallbackRef = import_react.useRef(false);
	const usedProxyRef = import_react.useRef(false);
	const audioQueueIdxRef = import_react.useRef(0);
	audioQueueIdxRef.current = audioQueueIdx;
	const linkedAyahCountRef = import_react.useRef(1);
	linkedAyahCountRef.current = Math.max(1, linkedAyahNumbers.length);
	const perAyahProfilesRef = import_react.useRef([]);
	const smoothedEnergyRef = import_react.useRef(0);
	const syncOffsetRef = import_react.useRef(0);
	syncOffsetRef.current = syncOffsetSec;
	const speechProgressRef = import_react.useRef(0);
	const speechBoundarySeenRef = import_react.useRef(false);
	const speechStartedAtRef = import_react.useRef(null);
	const speechEstimatedSecRef = import_react.useRef(8);
	const speechActiveRef = import_react.useRef(false);
	const [isAnimating, setIsAnimating] = import_react.useState(false);
	const [isRecording, setIsRecording] = import_react.useState(false);
	const [recordProgress, setRecordProgress] = import_react.useState(0);
	const [statusMessage, setStatusMessage] = import_react.useState(null);
	const [copied, setCopied] = import_react.useState(false);
	const [imgsReadyTick, setImgsReadyTick] = import_react.useState(0);
	const hasLinkedAudio = linkedSurahNum !== null && linkedAyahNumbers.length > 0 || Boolean(customAudioUrl);
	const pickerSurahMeta = import_react.useMemo(() => SURAH_AUDIO_LIST.find((s) => s.number === pickerSurahNum) ?? SURAH_AUDIO_LIST[0], [pickerSurahNum]);
	import_react.useEffect(() => {
		if (!initialPreset) return;
		setText(initialPreset.text);
		setSource(initialPreset.source);
		const hasVerse = Boolean(initialPreset.surahNumber && initialPreset.ayahNumbers?.length);
		setLinkedSurahNum(hasVerse ? initialPreset.surahNumber : null);
		setLinkedAyahNumbers(hasVerse ? initialPreset.ayahNumbers : []);
		setCustomAudioUrl(null);
		if (hasVerse) {
			setPickerSurahNum(initialPreset.surahNumber);
			setPickerAyahFrom(initialPreset.ayahNumbers[0]);
			setPickerAyahTo(initialPreset.ayahNumbers[initialPreset.ayahNumbers.length - 1]);
		}
		setAudioQueueIdx(0);
		setAudioError(null);
		stopPreviewAudio();
	}, [initialPreset]);
	import_react.useEffect(() => {
		if (typeof document !== "undefined" && document.fonts?.ready) document.fonts.ready.then(() => setImgsReadyTick((t) => t + 1)).catch(() => void 0);
	}, []);
	import_react.useEffect(() => {
		let cancelled = false;
		perAyahProfilesRef.current = [];
		setAcousticReady(false);
		if (!hasLinkedAudio) return;
		const urls = customAudioUrl ? [customAudioUrl] : linkedSurahNum !== null ? linkedAyahNumbers.map((n) => buildAyahAudioUrl(activeReciter, linkedSurahNum, n, false)).filter((u) => Boolean(u)) : [];
		if (urls.length === 0) return;
		fetchPerAyahAcousticProfiles(urls).then((profiles) => {
			if (!cancelled && profiles.some(Boolean)) {
				perAyahProfilesRef.current = profiles;
				setAcousticReady(true);
			}
		});
		return () => {
			cancelled = true;
		};
	}, [
		linkedSurahNum,
		linkedAyahNumbers,
		activeReciter,
		hasLinkedAudio,
		customAudioUrl
	]);
	import_react.useEffect(() => {
		CARD_ART_LIBRARY.forEach((p) => {
			if (p.imgKey && !loadedImgsRef.current[p.id]) {
				const img = new Image();
				img.src = SCENE_IMAGES[p.imgKey];
				img.onload = () => {
					loadedImgsRef.current[p.id] = img;
					setImgsReadyTick((t) => t + 1);
				};
			}
		});
	}, []);
	import_react.useEffect(() => {
		if (bgId === "custom-img" || loadedImgsRef.current[bgId]) return;
		const meta = getCardArtById(bgId);
		if (!meta || meta.id !== bgId || !meta.externalThumbUrl && !meta.externalUrl) return;
		let cancelled = false;
		const primaryUrl = meta.externalThumbUrl ?? meta.externalUrl ?? "";
		const fallbackUrl = meta.externalUrl && meta.externalUrl !== primaryUrl ? meta.externalUrl : "";
		const loadCandidate = (url, allowFallback) => {
			const img = new Image();
			img.crossOrigin = "anonymous";
			img.referrerPolicy = "no-referrer";
			img.onload = () => {
				if (cancelled) return;
				loadedImgsRef.current[bgId] = img;
				setImgsReadyTick((t) => t + 1);
			};
			img.onerror = () => {
				if (cancelled) return;
				if (allowFallback && fallbackUrl) loadCandidate(fallbackUrl, false);
			};
			img.src = url;
		};
		loadCandidate(primaryUrl, true);
		return () => {
			cancelled = true;
		};
	}, [bgId]);
	const visibleBgItems = import_react.useMemo(() => bgCategoryTab === "all" ? CARD_ART_LIBRARY : CARD_ART_LIBRARY.filter((item) => item.category === bgCategoryTab), [bgCategoryTab]);
	const visibleVideoScenes = import_react.useMemo(() => videoCategoryTab === "all" ? VIDEO_SCENE_LIBRARY : VIDEO_SCENE_LIBRARY.filter((scene) => scene.category === videoCategoryTab), [videoCategoryTab]);
	import_react.useEffect(() => {
		if (globalAudioPlaying && isAudioPlaying) stopPreviewAudio();
	}, [globalAudioPlaying, isAudioPlaying]);
	import_react.useEffect(() => {
		return () => {
			if (audioRef.current) {
				audioRef.current.pause();
				audioRef.current.src = "";
			}
			if (audioCtxRef.current) audioCtxRef.current.close().catch(() => void 0);
			if (customImgUrlRef.current) URL.revokeObjectURL(customImgUrlRef.current);
			recordStopRef.current?.();
		};
	}, []);
	const stopPreviewAudio = () => {
		const audio = audioRef.current;
		if (audio) audio.pause();
		if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
		speechActiveRef.current = false;
		speechBoundarySeenRef.current = false;
		speechStartedAtRef.current = null;
		speechProgressRef.current = 0;
		setIsAudioPlaying(false);
	};
	const speakExactText = (spokenText) => {
		const cleaned = spokenText.replace(/[﴿﴾«»]/g, " ").trim();
		if (!cleaned) return;
		speechEstimatedSecRef.current = Math.max(3, cleaned.length / 12.5);
		speechProgressRef.current = 0;
		speechBoundarySeenRef.current = false;
		speechStartedAtRef.current = performance.now();
		speechActiveRef.current = true;
		if (!speakArabicMale(cleaned, {
			rate: .88,
			pitch: .88,
			volume: Math.max(.1, Math.min(1, volume)),
			onStart: () => {
				speechStartedAtRef.current = performance.now();
				speechActiveRef.current = true;
				setIsAudioPlaying(true);
			},
			onBoundary: (charIdx, charLen) => {
				speechBoundarySeenRef.current = true;
				if (cleaned.length > 0 && typeof charIdx === "number") {
					const ratio = Math.min(1, Math.max(0, (charIdx + (charLen || 0)) / cleaned.length));
					speechProgressRef.current = Math.max(speechProgressRef.current, ratio);
				}
			},
			onEnd: () => {
				speechProgressRef.current = 1;
				speechActiveRef.current = false;
				speechStartedAtRef.current = null;
				setIsAudioPlaying(false);
			},
			onError: () => {
				speechActiveRef.current = false;
				speechStartedAtRef.current = null;
				setIsAudioPlaying(false);
			}
		})) {
			speechActiveRef.current = false;
			speechStartedAtRef.current = null;
			setIsAudioPlaying(false);
			setAudioError("لا يتوفر صوت رجالي مُثبّت على جهازك للنصوص الحرة (نمنع الصوت النسائي تلقائياً). اختر آية قرآنية لسماع صوت المقرئ الحقيقي.");
		}
	};
	const playCustomAudio = (rawUrl, useProxy = false) => {
		const audio = audioRef.current;
		if (!audio || !rawUrl) return;
		usedFallbackRef.current = false;
		usedProxyRef.current = useProxy;
		audioQueueIdxRef.current = 0;
		setAudioQueueIdx(0);
		setAudioError(null);
		audio.pause();
		audio.volume = Math.max(0, Math.min(1, volume));
		audio.muted = volume <= .001;
		audio.src = useProxy ? toAudioProxyUrl(rawUrl) : rawUrl;
		try {
			audio.currentTime = 0;
		} catch {}
		audio.load();
		audio.play().then(() => {
			setIsAudioPlaying(true);
		}).catch((err) => {
			if (err?.name === "AbortError") return;
			if (!useProxy) {
				playCustomAudio(rawUrl, true);
				return;
			}
			setIsAudioPlaying(false);
			setAudioError("تعذّر تشغيل المقطع الصوتي الآن (تأكد من الاتصال بالإنترنت).");
		});
	};
	const playQueueAyah = (index, useFallback = false, override, useProxy = false) => {
		const targetSurah = override ? override.surahNumber : linkedSurahNum;
		const targetAyahs = override ? override.ayahNumbers : linkedAyahNumbers;
		if (targetSurah === null || targetAyahs.length === 0) return;
		const ayahNum = targetAyahs[index];
		if (!ayahNum) {
			setIsAudioPlaying(false);
			setAudioQueueIdx(0);
			return;
		}
		const rawUrl = buildAyahAudioUrl(activeReciter, targetSurah, ayahNum, useFallback);
		if (!rawUrl) {
			setAudioError("هذا القارئ لا يدعم تشغيل الآيات المنفردة — اختر قارئاً آخر.");
			setIsAudioPlaying(false);
			return;
		}
		const url = useProxy ? toAudioProxyUrl(rawUrl) : rawUrl;
		const audio = audioRef.current;
		if (!audio) return;
		usedFallbackRef.current = useFallback;
		usedProxyRef.current = useProxy;
		audioQueueIdxRef.current = index;
		setAudioQueueIdx(index);
		setAudioError(null);
		audio.pause();
		audio.volume = Math.max(0, Math.min(1, volume));
		audio.muted = volume <= .001;
		audio.src = url;
		try {
			audio.currentTime = 0;
		} catch {}
		audio.load();
		audio.play().then(() => {
			setIsAudioPlaying(true);
		}).catch((err) => {
			if (err?.name === "AbortError") return;
			if (!useProxy) {
				playQueueAyah(index, useFallback, override, true);
				return;
			}
			if (!useFallback && activeReciter.everyAyahFallbackFolder) {
				playQueueAyah(index, true, override, false);
				return;
			}
			setIsAudioPlaying(false);
			setAudioError("تعذّر تشغيل صوت الآية الآن (تأكد من الاتصال بالإنترنت).");
		});
	};
	import_react.useEffect(() => {
		const audio = audioRef.current;
		if (!audio) return;
		const onEnded = () => {
			if (customAudioUrl) {
				setIsAudioPlaying(false);
				setAudioQueueIdx(0);
				return;
			}
			const nextIdx = audioQueueIdx + 1;
			if (nextIdx < linkedAyahNumbers.length) playQueueAyah(nextIdx, false, void 0, false);
			else {
				setIsAudioPlaying(false);
				setAudioQueueIdx(0);
			}
		};
		const onErr = () => {
			if (customAudioUrl) {
				if (!usedProxyRef.current) {
					playCustomAudio(customAudioUrl, true);
					return;
				}
				setIsAudioPlaying(false);
				setAudioError("تعذّر تحميل الصوت الآن — تأكد من الاتصال بالإنترنت.");
				return;
			}
			if (!usedProxyRef.current) {
				playQueueAyah(audioQueueIdx, usedFallbackRef.current, void 0, true);
				return;
			}
			if (!usedFallbackRef.current && activeReciter.everyAyahFallbackFolder) {
				playQueueAyah(audioQueueIdx, true, void 0, false);
				return;
			}
			setIsAudioPlaying(false);
			setAudioError("تعذّر تحميل التلاوة الصوتية لهذا القارئ الآن — جرّب قارئاً آخر أو تأكد من الاتصال بالإنترنت.");
		};
		audio.addEventListener("ended", onEnded);
		audio.addEventListener("error", onErr);
		return () => {
			audio.removeEventListener("ended", onEnded);
			audio.removeEventListener("error", onErr);
		};
	}, [
		audioQueueIdx,
		linkedAyahNumbers,
		linkedSurahNum,
		activeReciter,
		customAudioUrl
	]);
	import_react.useEffect(() => {
		const audio = audioRef.current;
		if (!audio) return;
		audio.volume = Math.max(0, Math.min(1, volume));
		audio.muted = volume <= .001;
	}, [volume]);
	import_react.useEffect(() => {
		if (isAudioPlaying && !customAudioUrl && linkedSurahNum !== null && linkedAyahNumbers.length > 0) playQueueAyah(0, false);
	}, [activeReciter.id]);
	const handleToggleAudioPreview = () => {
		if (isAudioPlaying) {
			stopPreviewAudio();
			setIsAnimating(false);
			return;
		}
		setAudioEnabled(true);
		setAudioError(null);
		setIsAnimating(true);
		if (customAudioUrl) {
			audioQueueIdxRef.current = 0;
			setAudioQueueIdx(0);
			smoothedEnergyRef.current = 0;
			if (canvasRef.current) drawFrame(canvasRef.current, 0, 0, true, 0);
			playCustomAudio(customAudioUrl);
		} else if (hasLinkedAudio) {
			audioQueueIdxRef.current = 0;
			setAudioQueueIdx(0);
			smoothedEnergyRef.current = 0;
			if (canvasRef.current) drawFrame(canvasRef.current, 0, 0, true, 0);
			playQueueAyah(0, false);
		} else if (text.trim()) speakExactText(text);
	};
	const handleLoadAyahFromQuran = async () => {
		setPickerLoading(true);
		setPickerError(null);
		const maxAyah = pickerSurahMeta.ayahCount;
		const start = Math.max(1, Math.min(maxAyah, pickerAyahFrom));
		const end = Math.max(start, Math.min(maxAyah, Math.min(start + 5, pickerAyahTo)));
		setPickerAyahFrom(start);
		setPickerAyahTo(end);
		try {
			let surah = await getSurahFromDb(pickerSurahNum);
			if (!surah || surah.isPartial || surah.ayahs.length < end) surah = await fetchSingleSurahFull(pickerSurahNum);
			const chosen = surah.ayahs.filter((a) => a.numberInSurah >= start && a.numberInSurah <= end);
			if (chosen.length === 0) throw new Error("empty");
			const combinedText = chosen.length === 1 ? chosen[0].text : chosen.map((a) => `${a.text} ﴿${toArabicIndic(a.numberInSurah)}﴾`).join(" ");
			const srcLabel = chosen.length === 1 ? `${surah.name} · الآية ${toArabicIndic(start)}` : `${surah.name} · الآيات ${toArabicIndic(start)}-${toArabicIndic(end)}`;
			stopPreviewAudio();
			setText(combinedText);
			setSource(srcLabel);
			setLinkedSurahNum(pickerSurahNum);
			setLinkedAyahNumbers(chosen.map((a) => a.numberInSurah));
			setCustomAudioUrl(null);
			setAudioQueueIdx(0);
			setAudioError(null);
			setStatusMessage("تم تحميل الآية وربطها بصوت المقرئ!");
			setTimeout(() => setStatusMessage(null), 2400);
		} catch {
			setPickerError("تعذّر تحميل نص الآية الآن (تأكد من الاتصال بالإنترنت إن لم تكن السورة محفوظة).");
		} finally {
			setPickerLoading(false);
		}
	};
	const handleUploadBg = (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		if (!file.type.startsWith("image/")) {
			setStatusMessage("اختر ملف صورة صالح (JPG / PNG / WebP).");
			return;
		}
		if (customImgUrlRef.current) URL.revokeObjectURL(customImgUrlRef.current);
		const url = URL.createObjectURL(file);
		customImgUrlRef.current = url;
		const img = new Image();
		img.onload = () => {
			loadedImgsRef.current["custom-img"] = img;
			setCustomBgName(file.name);
			setBgId("custom-img");
			if (colorTheme === "emerald-ink" || colorTheme === "warm-espresso") setColorTheme("classic-gold");
			setImgsReadyTick((t) => t + 1);
		};
		img.src = url;
		e.target.value = "";
	};
	const handleSelectBgPreset = (id) => {
		setBgId(id);
		if (getCardArtById(id).isLight) {
			if (colorTheme !== "emerald-ink" && colorTheme !== "warm-espresso") setColorTheme("emerald-ink");
		} else if (colorTheme === "emerald-ink" || colorTheme === "warm-espresso") setColorTheme("classic-gold");
	};
	const handleSelectGallery200Bg = (item) => {
		if (item.mediaType !== "image") return;
		setSelectedMedia200Id(item.id);
		const load = (url, fallback) => {
			const img = new Image();
			img.crossOrigin = "anonymous";
			img.referrerPolicy = "no-referrer";
			img.onload = () => {
				loadedImgsRef.current["custom-img"] = img;
				setCustomBgName(item.label);
				setBgId("custom-img");
				if (colorTheme === "emerald-ink" || colorTheme === "warm-espresso") setColorTheme("classic-gold");
				setImgsReadyTick((t) => t + 1);
				setStatusMessage(`تم اختيار خلفية «${item.label}» في البطاقة.`);
				window.setTimeout(() => setStatusMessage(null), 2400);
			};
			img.onerror = () => {
				if (fallback && fallback !== url) load(fallback);
				else setStatusMessage("تعذّر تحميل هذه الصورة في مساحة العمل حالياً.");
			};
			img.src = url;
		};
		load(item.thumbUrl || item.url, item.url);
	};
	const handleSaveBrandedImage = async () => {
		if (await saveCardAsImage({
			title: "يقين",
			text,
			source: source.trim() || void 0,
			filename: "yaqeen-card-text"
		})) {
			setCopied(true);
			setStatusMessage("تم حفظ البطاقة كصورة بشعار يقين!");
			setTimeout(() => {
				setCopied(false);
				setStatusMessage(null);
			}, 2200);
		}
	};
	const drawFrame = (canvas, progressNorm = 1, timeSec = 0, isMotionFrame = false, voiceEnergy = 0) => {
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const { w, h } = ASPECT_DIMENSIONS[aspect];
		if (canvas.width !== w || canvas.height !== h) {
			canvas.width = w;
			canvas.height = h;
		}
		const artMeta = bgId === "custom-img" ? null : getCardArtById(bgId);
		const isLight = Boolean(artMeta?.isLight);
		const theme = COLOR_THEMES[colorTheme];
		if (artMeta && !artMeta.imgKey && !artMeta.externalUrl && !artMeta.externalThumbUrl) drawProceduralCardArt(ctx, w, h, artMeta, timeSec, isMotionFrame);
		else {
			const grad = ctx.createLinearGradient(0, 0, w, h);
			grad.addColorStop(0, artMeta?.palette[0] ?? "#0D211B");
			grad.addColorStop(1, artMeta?.palette[1] ?? "#08120F");
			ctx.fillStyle = grad;
			ctx.fillRect(0, 0, w, h);
			const img = loadedImgsRef.current[bgId];
			if (img && img.complete && img.naturalWidth > 0) {
				const zoom = isMotionFrame ? 1.04 + Math.sin(timeSec * .24) * .04 + progressNorm * .04 : 1;
				const imgAspect = img.naturalWidth / img.naturalHeight;
				const canvasAspect = w / h;
				let dw = w;
				let dh = h;
				if (imgAspect > canvasAspect) {
					dh = h * zoom;
					dw = dh * imgAspect;
				} else {
					dw = w * zoom;
					dh = dw / imgAspect;
				}
				const panRangeX = isMotionFrame ? Math.max(0, (dw - w) * .4) : 0;
				const panRangeY = isMotionFrame ? Math.max(0, (dh - h) * .35) : 0;
				const panX = isMotionFrame ? Math.sin(timeSec * .21) * panRangeX : 0;
				const panY = isMotionFrame ? Math.cos(timeSec * .17) * panRangeY : 0;
				ctx.drawImage(img, (w - dw) / 2 + panX, (h - dh) / 2 + panY, dw, dh);
			}
			if (!isLight) {
				ctx.fillStyle = `rgba(6, 14, 12, ${(overlayOpacity / 100).toFixed(2)})`;
				ctx.fillRect(0, 0, w, h);
			}
		}
		if (isMotionFrame && videoEffect !== "none") {
			ctx.save();
			if (videoEffect === "gold-dust") for (let i = 0; i < 30; i++) {
				const px = (i * 41 % 100 / 100 + Math.sin(timeSec * .35 + i) * .025 + 1) % 1;
				const py = (i * 67 % 100 / 100 - (timeSec * .028 + i * .011)) % 1;
				const safeY = py < 0 ? py + 1 : py;
				const radius = 1.8 + i % 4 * .9;
				const twinkle = .28 + .32 * Math.sin(timeSec * 1.9 + i * 1.7);
				ctx.beginPath();
				ctx.arc(px * w, safeY * h, radius, 0, Math.PI * 2);
				ctx.fillStyle = isLight ? `rgba(154,123,62,${(twinkle * .65).toFixed(2)})` : `rgba(232,203,130,${twinkle.toFixed(2)})`;
				ctx.fill();
			}
			else if (videoEffect === "stars") for (let i = 0; i < 42; i++) {
				const sx = (i * 73 + 17) % 100 / 100 * w;
				const sy = (i * 39 + 11) % 86 / 100 * h;
				const pulse = .2 + .78 * Math.pow(Math.max(0, Math.sin(timeSec * (1.2 + i % 4 * .45) + i * 2.1)), 2);
				const r = 1.2 + i % 3 * .85;
				ctx.beginPath();
				ctx.arc(sx, sy, r, 0, Math.PI * 2);
				ctx.fillStyle = isLight ? `rgba(140,108,47,${(pulse * .45).toFixed(2)})` : `rgba(255,244,214,${(pulse * .88).toFixed(2)})`;
				ctx.fill();
				if (i % 6 === 0 && pulse > .65) {
					ctx.strokeStyle = isLight ? "rgba(140,108,47,0.3)" : "rgba(255,244,214,0.55)";
					ctx.lineWidth = 1;
					const len = r * 4.2;
					ctx.beginPath();
					ctx.moveTo(sx - len, sy);
					ctx.lineTo(sx + len, sy);
					ctx.moveTo(sx, sy - len);
					ctx.lineTo(sx, sy + len);
					ctx.stroke();
				}
			}
			else if (videoEffect === "rain") {
				ctx.strokeStyle = isLight ? "rgba(20,83,60,0.22)" : "rgba(218,236,245,0.34)";
				ctx.lineWidth = 1.5;
				ctx.lineCap = "round";
				for (let i = 0; i < 48; i++) {
					const speed = .55 + i % 5 * .14;
					const rawY = (i * 53 % 100 / 100 + timeSec * speed) % 1.15 - .1;
					const rawX = (i * 29 % 100 / 100 - timeSec * speed * .12 + 2) % 1.1 - .05;
					const len = 26 + i % 4 * 14;
					const x1 = rawX * w;
					const y1 = rawY * h;
					ctx.beginPath();
					ctx.moveTo(x1, y1);
					ctx.lineTo(x1 - len * .22, y1 + len);
					ctx.stroke();
				}
			} else if (videoEffect === "sunbeams") {
				const shift = Math.sin(timeSec * .45) * (w * .08);
				for (let i = 0; i < 3; i++) {
					const bx = w * (.2 + i * .3) + shift * (i % 2 === 0 ? 1 : -.7);
					const alpha = .08 + .05 * Math.sin(timeSec * .8 + i * 1.9);
					const beamGrad = ctx.createLinearGradient(bx, 0, bx - w * .18, h * .92);
					beamGrad.addColorStop(0, isLight ? `rgba(212,175,95,${(alpha * 1.4).toFixed(3)})` : `rgba(248,224,158,${(alpha * 1.8).toFixed(3)})`);
					beamGrad.addColorStop(1, "rgba(248,224,158,0)");
					ctx.fillStyle = beamGrad;
					ctx.beginPath();
					ctx.moveTo(bx - 55, 0);
					ctx.lineTo(bx + 75, 0);
					ctx.lineTo(bx - w * .08 + 140, h);
					ctx.lineTo(bx - w * .08 - 160, h);
					ctx.closePath();
					ctx.fill();
				}
			}
			ctx.restore();
		}
		if (showFrame) {
			const pad = Math.round(Math.min(w, h) * .055);
			ctx.strokeStyle = isLight ? "rgba(140, 108, 47, 0.45)" : "rgba(226, 194, 122, 0.45)";
			ctx.lineWidth = 2;
			ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
			ctx.lineWidth = 1;
			ctx.strokeRect(pad + 12, pad + 12, w - (pad + 12) * 2, h - (pad + 12) * 2);
			const cLen = 14;
			const corners = [
				[pad, pad],
				[w - pad, pad],
				[pad, h - pad],
				[w - pad, h - pad]
			];
			ctx.fillStyle = isLight ? "rgba(140, 108, 47, 0.55)" : "rgba(226, 194, 122, 0.65)";
			corners.forEach(([cx, cy]) => {
				ctx.beginPath();
				ctx.moveTo(cx, cy - cLen / 2);
				ctx.lineTo(cx + cLen / 2, cy);
				ctx.lineTo(cx, cy + cLen / 2);
				ctx.lineTo(cx - cLen / 2, cy);
				ctx.closePath();
				ctx.fill();
			});
		}
		const fadeIn = isMotionFrame ? Math.min(1, timeSec * 1.8 + .25) : 1;
		const scaleFactor = w / 1080;
		const framePad = Math.round(Math.min(w, h) * .055);
		const innerEdge = showFrame ? framePad + 14 : Math.round(Math.min(w, h) * .045);
		const safeInnerW = w - (innerEdge + Math.round(w * .04)) * 2;
		const topZoneBottom = innerEdge + Math.round(h * (showBismillah ? .145 : .048));
		const hasFooterLine = Boolean(source.trim()) || showReciterName && hasLinkedAudio;
		const bottomReserve = innerEdge + (showWatermark ? Math.round(Math.min(w, h) * .068) : 14) + (showSoundwave && isMotionFrame ? Math.round(48 * scaleFactor) : 0) + (hasFooterLine ? Math.round(108 * scaleFactor) : 0) + Math.round(h * .025);
		const safeTopY = topZoneBottom;
		const safeBottomY = Math.max(safeTopY + 120, h - bottomReserve);
		const safeBoxH = safeBottomY - safeTopY;
		const maxOffsetPx = Math.max(0, safeBoxH * .12);
		const offsetPx = verticalOffset / 15 * maxOffsetPx;
		const centerY = (safeTopY + safeBottomY) / 2 + offsetPx;
		ctx.save();
		ctx.globalAlpha = fadeIn;
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.direction = "rtl";
		if (showBismillah) {
			ctx.font = `400 ${Math.max(20, Math.min(Math.round(fontSize * .56 * scaleFactor), Math.round(h * .044)))}px "Amiri Quran", "Amiri", serif`;
			ctx.fillStyle = theme.accent;
			ctx.fillText("بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", w / 2, innerEdge + Math.round(h * .078));
		}
		const desiredFontPx = Math.round(fontSize * scaleFactor);
		const minFontPx = Math.max(20, Math.round(Math.min(w, h) * .026));
		const fitted = fitWrappedVerseToBox({
			ctx,
			text,
			fontFamily,
			isBold,
			maxFontSize: desiredFontPx,
			minFontSize: minFontPx,
			boxWidth: safeInnerW,
			boxHeight: safeBoxH,
			lineHeightRatio: 1.82,
			style: motionStyle
		});
		ctx.font = `${isBold ? 700 : 400} ${fitted.fontSize}px "${fontFamily}", serif`;
		const shouldClipScroll = isMotionFrame && motionStyle === "scroll" && fitted.lines.length > 2;
		if (shouldClipScroll) {
			ctx.save();
			ctx.beginPath();
			ctx.rect(innerEdge + 6, safeTopY - 4, w - (innerEdge + 6) * 2, safeBoxH + 8);
			ctx.clip();
		}
		const effectiveEnergy = isMotionFrame ? voiceEnergy : 0;
		const verseBounds = drawAnimatedVerseLines({
			ctx,
			lines: fitted.lines,
			spaceWidth: fitted.spaceWidth,
			centerX: w / 2,
			centerY,
			lineHeight: fitted.lineHeight,
			progressNorm,
			timeSec,
			voiceEnergy: effectiveEnergy,
			style: motionStyle,
			textColor: theme.text,
			accentColor: theme.accent,
			isLight,
			isMotionActive: isMotionFrame
		});
		if (shouldClipScroll) ctx.restore();
		let cursorY = shouldClipScroll ? Math.min(safeBottomY + Math.round(14 * scaleFactor), centerY + fitted.lineHeight * 1.45) : Math.min(safeBottomY + Math.round(12 * scaleFactor), verseBounds.bottomY + Math.round(22 * scaleFactor));
		const maxFooterY = h - innerEdge - (showWatermark ? Math.round(Math.min(w, h) * .055) : 18);
		if (source.trim()) {
			const ruleY = Math.min(maxFooterY - Math.round(52 * scaleFactor), cursorY);
			ctx.strokeStyle = theme.accent;
			ctx.lineWidth = 1.5;
			ctx.beginPath();
			ctx.moveTo(w / 2 - 54 * scaleFactor, ruleY);
			ctx.lineTo(w / 2 + 54 * scaleFactor, ruleY);
			ctx.stroke();
			ctx.font = `500 ${Math.max(16, Math.round(26 * scaleFactor))}px "IBM Plex Sans Arabic", sans-serif`;
			ctx.fillStyle = theme.sub;
			ctx.fillText(source, w / 2, ruleY + Math.round(38 * scaleFactor));
			cursorY = ruleY + Math.round(54 * scaleFactor);
		}
		if (showReciterName && hasLinkedAudio) {
			const recY = Math.min(maxFooterY - (showSoundwave && isMotionFrame ? Math.round(42 * scaleFactor) : 8), cursorY + Math.round(18 * scaleFactor));
			ctx.font = `400 ${Math.max(13, Math.round(21 * scaleFactor))}px "IBM Plex Sans Arabic", sans-serif`;
			ctx.fillStyle = theme.accent;
			ctx.fillText(`بصوت ${activeReciter.name}`, w / 2, recY);
			cursorY = recY + Math.round(30 * scaleFactor);
		}
		if (showSoundwave && isMotionFrame) {
			const waveY = Math.min(maxFooterY - Math.round(14 * scaleFactor), cursorY + Math.round(16 * scaleFactor));
			drawAudioWaveBars(ctx, w / 2, waveY, Math.min(w * .4, 310 * scaleFactor), Math.round(30 * scaleFactor), theme.accent, timeSec, effectiveEnergy, 25);
		}
		if (showWatermark) {
			ctx.font = `600 ${Math.max(15, Math.round(22 * scaleFactor))}px "IBM Plex Sans Arabic", sans-serif`;
			ctx.fillStyle = theme.accent;
			ctx.fillText("يقين", w / 2, h - innerEdge - Math.round(Math.min(w, h) * .022));
		}
		ctx.restore();
		if (showProgressLine && isMotionFrame) {
			const barY = h - framePad + 16;
			const barW = w - framePad * 2;
			ctx.fillStyle = isLight ? "rgba(140, 108, 47, 0.2)" : "rgba(255, 255, 255, 0.18)";
			ctx.fillRect(framePad, barY, barW, 4);
			ctx.fillStyle = theme.accent;
			ctx.fillRect(framePad + barW * (1 - progressNorm), barY, barW * progressNorm, 4);
		}
	};
	import_react.useEffect(() => {
		if (isAnimating || isRecording) return;
		if (canvasRef.current) drawFrame(canvasRef.current, 1, 0, false);
	}, [
		text,
		source,
		aspect,
		bgId,
		colorTheme,
		fontFamily,
		fontSize,
		isBold,
		verticalOffset,
		overlayOpacity,
		showFrame,
		showBismillah,
		showReciterName,
		showSoundwave,
		showProgressLine,
		showWatermark,
		motionStyle,
		videoEffect,
		hasLinkedAudio,
		activeReciter.name,
		imgsReadyTick,
		isAnimating,
		isRecording
	]);
	import_react.useEffect(() => {
		if (!isAnimating || isRecording) return;
		let raf = 0;
		const start = performance.now();
		const loop = (now) => {
			const sec = (now - start) / 1e3;
			const audio = audioRef.current;
			let pNorm = audioEnabled && hasLinkedAudio ? 0 : sec % videoDurationSec / videoDurationSec;
			let targetEnergy = audioEnabled && hasLinkedAudio ? .08 : .25 + .18 * Math.sin(sec * 2.6) * Math.sin(sec * 1.1);
			if (isAudioPlaying && audio && !audio.paused && audio.currentTime > .01 && audio.readyState >= 2 && Number.isFinite(audio.duration) && audio.duration > 0) {
				const ayahTexts = customAudioUrl ? [text] : splitVerseIntoAyahTexts(text, linkedAyahCountRef.current);
				const safeCurrentTime = Math.max(0, Math.min(audio.duration, audio.currentTime || 0));
				const mapped = mapSingleAyahToGlobalProgress({
					ayahIndex: customAudioUrl ? 0 : audioQueueIdxRef.current,
					ayahCurrentTime: safeCurrentTime,
					ayahDuration: audio.duration,
					ayahTexts,
					ayahProfile: perAyahProfilesRef.current[customAudioUrl ? 0 : audioQueueIdxRef.current] ?? null,
					syncOffsetSec: syncOffsetRef.current
				});
				pNorm = mapped.speechProgress;
				targetEnergy = mapped.envelopeEnergy !== null ? mapped.envelopeEnergy : .38 + .3 * Math.abs(Math.sin(sec * 3.8)) * Math.abs(Math.cos(sec * 1.9));
			} else if (speechActiveRef.current) {
				const elapsedSpoken = speechStartedAtRef.current !== null ? (now - speechStartedAtRef.current) / 1e3 : 0;
				const estRatio = Math.min(.98, elapsedSpoken / Math.max(2, speechEstimatedSecRef.current));
				if (speechBoundarySeenRef.current) pNorm = speechProgressRef.current;
				else pNorm = elapsedSpoken > .6 ? estRatio : 0;
				targetEnergy = .36 + .25 * Math.abs(Math.sin(sec * 4.1));
			}
			smoothedEnergyRef.current += (targetEnergy - smoothedEnergyRef.current) * .18;
			if (canvasRef.current) drawFrame(canvasRef.current, pNorm, sec, true, smoothedEnergyRef.current);
			raf = requestAnimationFrame(loop);
		};
		raf = requestAnimationFrame(loop);
		return () => cancelAnimationFrame(raf);
	}, [
		isAnimating,
		isRecording,
		isAudioPlaying,
		videoDurationSec,
		text,
		source,
		aspect,
		bgId,
		colorTheme,
		fontFamily,
		fontSize,
		isBold,
		verticalOffset,
		overlayOpacity,
		showFrame,
		showBismillah,
		showReciterName,
		showSoundwave,
		showProgressLine,
		showWatermark,
		motionStyle,
		videoEffect,
		hasLinkedAudio,
		audioEnabled,
		activeReciter.name
	]);
	const handleDownloadPNG = () => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		drawFrame(canvas, 1, 0, false);
		const dataUrl = canvas.toDataURL("image/png");
		const a = document.createElement("a");
		a.href = dataUrl;
		a.download = `yaqeen-card-${Date.now()}.png`;
		a.click();
		setStatusMessage("تم تحميل الصورة بجودة عالية!");
		setTimeout(() => setStatusMessage(null), 2600);
	};
	const loadRecitationAudioBuffer = async (ctx) => {
		if (!hasLinkedAudio) return null;
		if (customAudioUrl) {
			for (const candidate of [customAudioUrl, toAudioProxyUrl(customAudioUrl)]) try {
				const res = await fetch(candidate, { mode: "cors" });
				if (res.ok) {
					const raw = await res.arrayBuffer();
					const buf = await ctx.decodeAudioData(raw.slice(0));
					return {
						buffer: buf,
						ayahDurations: [buf.duration]
					};
				}
			} catch {}
			return null;
		}
		if (linkedSurahNum === null) return null;
		const decoded = [];
		for (const ayahNum of linkedAyahNumbers) {
			const primaryUrl = buildAyahAudioUrl(activeReciter, linkedSurahNum, ayahNum, false);
			const fallbackUrl = buildAyahAudioUrl(activeReciter, linkedSurahNum, ayahNum, true);
			const candidates = [...primaryUrl ? [primaryUrl, toAudioProxyUrl(primaryUrl)] : [], ...fallbackUrl && fallbackUrl !== primaryUrl ? [fallbackUrl, toAudioProxyUrl(fallbackUrl)] : []];
			let raw = null;
			for (const candidate of candidates) try {
				const res = await fetch(candidate, { mode: "cors" });
				if (res.ok) {
					raw = await res.arrayBuffer();
					break;
				}
			} catch {
				raw = null;
			}
			if (!raw) return null;
			const buf = await ctx.decodeAudioData(raw.slice(0));
			decoded.push(buf);
		}
		if (decoded.length === 0) return null;
		const ayahDurations = decoded.map((b) => b.duration);
		if (decoded.length === 1) return {
			buffer: decoded[0],
			ayahDurations
		};
		const sampleRate = decoded[0].sampleRate;
		const channels = Math.max(...decoded.map((b) => b.numberOfChannels));
		const totalLength = decoded.reduce((sum, b) => sum + b.length, 0);
		const merged = ctx.createBuffer(channels, totalLength, sampleRate);
		let offset = 0;
		for (const buf of decoded) {
			for (let ch = 0; ch < channels; ch++) {
				const srcCh = buf.getChannelData(Math.min(ch, buf.numberOfChannels - 1));
				merged.getChannelData(ch).set(srcCh, offset);
			}
			offset += buf.length;
		}
		return {
			buffer: merged,
			ayahDurations
		};
	};
	const handleExportVideo = async () => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		if (typeof MediaRecorder === "undefined" || !canvas.captureStream) {
			setStatusMessage("متصفحك الحالي لا يدعم تصدير الفيديو المباشر، يمكنك تحميل الصورة.");
			return;
		}
		stopPreviewAudio();
		setIsAnimating(false);
		setIsRecording(true);
		setRecordProgress(0);
		let audioBuffer = null;
		let exportProfile = null;
		let audioCtx = null;
		let audioSource = null;
		let analyser = null;
		let timeData = null;
		let usedEmbeddedAudio = false;
		const tracks = [...canvas.captureStream(30).getVideoTracks()];
		if (audioEnabled && hasLinkedAudio) {
			setStatusMessage("جارٍ تحميل صوت المقرئ وتحليل الوقفات الصوتية...");
			try {
				audioCtx = new (window.AudioContext || window.webkitAudioContext)();
				if (audioCtx.state === "suspended") await audioCtx.resume();
				audioCtxRef.current = audioCtx;
				const loaded = await loadRecitationAudioBuffer(audioCtx);
				if (loaded) {
					audioBuffer = loaded.buffer;
					exportProfile = analyzeAudioBufferTiming(loaded.buffer, loaded.ayahDurations);
					const dest = audioCtx.createMediaStreamDestination();
					audioSource = audioCtx.createBufferSource();
					audioSource.buffer = audioBuffer;
					analyser = audioCtx.createAnalyser();
					analyser.fftSize = 256;
					timeData = new Uint8Array(new ArrayBuffer(analyser.fftSize));
					audioSource.connect(analyser);
					analyser.connect(dest);
					analyser.connect(audioCtx.destination);
					dest.stream.getAudioTracks().forEach((t) => tracks.push(t));
					usedEmbeddedAudio = true;
				}
			} catch {
				usedEmbeddedAudio = false;
			}
		}
		const durationMs = audioBuffer ? Math.max(3e3, Math.round((audioBuffer.duration + .7) * 1e3)) : videoDurationSec * 1e3;
		const activeAudioDurationMs = audioBuffer ? audioBuffer.duration * 1e3 : durationMs;
		setStatusMessage(usedEmbeddedAudio ? `جارٍ تسجيل الفيديو والآية تتحرك مع صوت ${activeReciter.name}...` : audioEnabled && hasLinkedAudio ? "تعذّر دمج الصوت مباشرةً — جارٍ تصدير الفيديو المتحرك..." : `جارٍ تجهيز وتصدير مقطع الفيديو (${Math.round(durationMs / 1e3)} ثوانٍ)...`);
		const combinedStream = new MediaStream(tracks);
		const mimeType = [
			"video/webm;codecs=vp9,opus",
			"video/webm;codecs=vp8,opus",
			"video/webm;codecs=vp9",
			"video/webm"
		].find((m) => MediaRecorder.isTypeSupported(m)) ?? "video/webm";
		const recorder = new MediaRecorder(combinedStream, { mimeType });
		const chunks = [];
		let cancelled = false;
		let rafId = 0;
		recordStopRef.current = () => {
			cancelled = true;
			cancelAnimationFrame(rafId);
			try {
				audioSource?.stop();
			} catch {}
			if (recorder.state !== "inactive") try {
				recorder.stop();
			} catch {}
		};
		recorder.ondataavailable = (ev) => {
			if (ev.data && ev.data.size > 0) chunks.push(ev.data);
		};
		recorder.onstop = () => {
			try {
				audioCtx?.close().catch(() => void 0);
			} catch {}
			recordStopRef.current = null;
			if (!cancelled) {
				const blob = new Blob(chunks, { type: mimeType });
				const url = URL.createObjectURL(blob);
				const a = document.createElement("a");
				a.href = url;
				a.download = `yaqeen-video-${Date.now()}.webm`;
				a.click();
				setTimeout(() => URL.revokeObjectURL(url), 3e3);
				setRecordProgress(100);
				setStatusMessage(usedEmbeddedAudio ? "تم تصدير الفيديو والآية متحركة بصوت المقرئ بنجاح!" : "تم تصدير وتحميل مقطع الفيديو بنجاح!");
				setTimeout(() => setStatusMessage(null), 3500);
			}
			setIsRecording(false);
		};
		const startTime = performance.now();
		let recEnergy = 0;
		recorder.start();
		if (audioSource) audioSource.start(0);
		const step = (now) => {
			if (cancelled) return;
			const elapsed = now - startTime;
			const recProgressNorm = Math.min(1, elapsed / durationMs);
			const rawAudioNorm = Math.min(1, elapsed / Math.max(1, activeAudioDurationMs));
			const { speechProgress } = mapAudioProgressToSpeechProgress(rawAudioNorm, exportProfile, syncOffsetRef.current, activeAudioDurationMs / 1e3);
			setRecordProgress(Math.round(recProgressNorm * 100));
			let targetEnergy = .25;
			if (analyser && timeData) {
				analyser.getByteTimeDomainData(timeData);
				let sumSq = 0;
				for (let i = 0; i < timeData.length; i++) {
					const norm = (timeData[i] - 128) / 128;
					sumSq += norm * norm;
				}
				const rms = Math.sqrt(sumSq / timeData.length);
				targetEnergy = Math.min(1, rms * 4.4);
			}
			recEnergy += (targetEnergy - recEnergy) * .22;
			drawFrame(canvas, speechProgress, elapsed / 1e3, true, recEnergy);
			if (elapsed < durationMs) rafId = requestAnimationFrame(step);
			else {
				try {
					audioSource?.stop();
				} catch {}
				if (recorder.state !== "inactive") recorder.stop();
			}
		};
		rafId = requestAnimationFrame(step);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-8 animate-fade-in",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("audio", {
				ref: audioRef,
				preload: "none"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "pb-5 border-b border-[#181A18]/10 dark:border-white/10",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
					className: "text-2xl sm:text-3xl font-semibold text-[#181A18] dark:text-[#F2EFE9]",
					children: "صانع البطاقات والفيديو الديني"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-1.5 text-sm text-[#5E625D] dark:text-[#A5AEA8]",
					children: "اختر أي آية من المصحف أو اكتب دعاءً، اختر المقرئ لتشغيل التلاوة داخل المعاينة والفيديو، وخصّص الخلفية والألوان ثم حمّل التصميم."
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-start",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "lg:col-span-5 rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 p-5 sm:p-6 space-y-5",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl bg-[#FBF6EA] dark:bg-[#181611] border border-[#C9B382]/45 p-4 space-y-3",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-xs font-semibold text-[#8C6C2F] dark:text-[#E2C27A]",
										children: "صوت المقرئ للآية والفيديو"
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => {
											const next = !audioEnabled;
											setAudioEnabled(next);
											if (!next) stopPreviewAudio();
										},
										className: `inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-md border transition-colors ${audioEnabled ? "bg-[#14533C] text-white border-[#14533C]" : "bg-white dark:bg-[#12100B] text-[#6B6E68] border-[#C9B382]/40"}`,
										children: [audioEnabled ? /* @__PURE__ */ import_jsx_runtime.jsx(Volume2, { className: "w-3 h-3" }) : /* @__PURE__ */ import_jsx_runtime.jsx(VolumeX, { className: "w-3 h-3" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: audioEnabled ? "الصوت مفعّل" : "مكتوم" })]
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("select", {
									value: activeReciter.id,
									onChange: (e) => {
										const rec = playableReciters.find((r) => r.id === e.target.value);
										if (rec) onSelectReciter(rec);
									},
									className: "w-full px-3 py-2 rounded-lg bg-white dark:bg-[#12100B] border border-[#C9B382]/40 text-xs sm:text-sm text-[#181A18] dark:text-[#F2EFE9]",
									"aria-label": "اختيار المقرئ",
									children: playableReciters.map((r) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: r.id,
										children: r.name
									}, r.id))
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "flex items-center gap-2",
									children: /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										disabled: isRecording || !text.trim(),
										onClick: handleToggleAudioPreview,
										className: `flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors disabled:opacity-45 ${isAudioPlaying ? "bg-[#9A7B3E] text-white hover:bg-[#846832]" : "bg-[#14533C] text-white hover:bg-[#0f422f]"}`,
										children: [isAudioPlaying ? /* @__PURE__ */ import_jsx_runtime.jsx(Pause, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: isAudioPlaying ? "إيقاف الصوت" : hasLinkedAudio ? "تشغيل الآية مع الحركة" : "تشغيل نطق النص مع الحركة" })]
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-2.5 rounded-lg bg-white/80 dark:bg-[#12100B] border border-[#C9B382]/35 px-3 py-2",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											onClick: () => setVolume((v) => v > .01 ? 0 : .9),
											className: "text-[#8C6C2F] dark:text-[#E2C27A]",
											"aria-label": volume <= .01 ? "إلغاء الكتم" : "كتم الصوت",
											children: volume <= .01 ? /* @__PURE__ */ import_jsx_runtime.jsx(VolumeX, { className: "w-4 h-4" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Volume2, { className: "w-4 h-4" })
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("input", {
											type: "range",
											min: 0,
											max: 1,
											step: .05,
											value: volume,
											onChange: (e) => {
												const v = Number(e.target.value);
												setVolume(v);
												if (audioRef.current) {
													audioRef.current.volume = v;
													audioRef.current.muted = v <= .001;
												}
											},
											className: "flex-1 accent-[#14533C] cursor-pointer",
											"aria-label": "مستوى صوت الفيديو"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "text-[11px] font-medium tabular-nums text-[#6B6E68] dark:text-[#BDB49F] w-9 text-left",
											children: [Math.round(volume * 100), "%"]
										})
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "pt-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-[11px] font-medium text-[#6B6E68] dark:text-[#BDB49F] mb-1.5",
										children: "حركة الآية مع صوت القارئ"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "grid grid-cols-2 gap-1.5",
										children: MOTION_STYLES.map((ms) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											onClick: () => setMotionStyle(ms.id),
											className: `text-[11px] py-1.5 px-2 rounded-lg border transition-colors ${motionStyle === ms.id ? "bg-[#14533C] text-white border-[#14533C]" : "bg-white dark:bg-[#12100B] border-[#C9B382]/35 text-[#4F4736] dark:text-[#DFD5BE] hover:border-[#14533C]/40"}`,
											children: ms.label
										}, ms.id))
									})]
								}),
								hasLinkedAudio && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "pt-2 border-t border-[#C9B382]/30 space-y-1.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center justify-between text-[11px] text-[#6B6E68] dark:text-[#BDB49F]",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "مزامنة الكلمات مع الصوت" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "tabular-nums font-medium text-[#14533C] dark:text-[#66C7A3]",
											children: syncOffsetSec === 0 ? acousticReady ? "مضبوطة تلقائياً" : "تلقائي" : `${syncOffsetSec > 0 ? `+${syncOffsetSec.toFixed(1)}` : syncOffsetSec.toFixed(1)} ث`
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-2",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-[10px] text-[#6B6E68]",
												children: "تأخير"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("input", {
												type: "range",
												min: -1.5,
												max: 1.5,
												step: .1,
												value: syncOffsetSec,
												onChange: (e) => setSyncOffsetSec(Number(e.target.value)),
												className: "flex-1 accent-[#14533C]",
												"aria-label": "ضبط مزامنة الكلمات مع الصوت"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-[10px] text-[#6B6E68]",
												children: "تقديم"
											})
										]
									})]
								}),
								!hasLinkedAudio && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-[11px] text-[#6B6E68] dark:text-[#BDB49F]",
									children: "النص الحالي مخصّص (دعاء/حديث) — اختر آية من المصحف أو المختارات أدناه لربط صوت المقرئ."
								}),
								audioError && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-[11px] text-amber-700 dark:text-amber-300",
									children: audioError
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/8 dark:border-white/8 p-4 space-y-2.5",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-1.5 text-xs font-semibold text-[#181A18] dark:text-[#F2EFE9]",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-3.5 h-3.5 text-[#14533C] dark:text-[#66C7A3]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "اختيار أي آية من المصحف (١١٤ سورة)" })]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "grid grid-cols-12 gap-2 text-xs",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("select", {
											value: pickerSurahNum,
											onChange: (e) => {
												const n = Number(e.target.value);
												setPickerSurahNum(n);
												setPickerAyahFrom(1);
												setPickerAyahTo(1);
											},
											className: "col-span-6 px-2.5 py-2 rounded-lg bg-white dark:bg-[#151F1C] border border-[#181A18]/12 dark:border-white/12",
											"aria-label": "السورة",
											children: SURAH_AUDIO_LIST.map((s) => /* @__PURE__ */ import_jsx_runtime.jsxs("option", {
												value: s.number,
												children: [
													toArabicIndic(s.number),
													". ",
													s.name
												]
											}, s.number))
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("input", {
											type: "number",
											min: 1,
											max: pickerSurahMeta.ayahCount,
											value: pickerAyahFrom,
											onChange: (e) => {
												const v = Math.max(1, Math.min(pickerSurahMeta.ayahCount, Number(e.target.value) || 1));
												setPickerAyahFrom(v);
												if (pickerAyahTo < v) setPickerAyahTo(v);
											},
											className: "col-span-3 px-2 py-2 rounded-lg bg-white dark:bg-[#151F1C] border border-[#181A18]/12 dark:border-white/12 tabular-nums text-center",
											title: "من آية",
											"aria-label": "من آية"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("input", {
											type: "number",
											min: pickerAyahFrom,
											max: Math.min(pickerSurahMeta.ayahCount, pickerAyahFrom + 5),
											value: pickerAyahTo,
											onChange: (e) => {
												const v = Math.max(pickerAyahFrom, Math.min(pickerSurahMeta.ayahCount, Math.min(pickerAyahFrom + 5, Number(e.target.value) || pickerAyahFrom)));
												setPickerAyahTo(v);
											},
											className: "col-span-3 px-2 py-2 rounded-lg bg-white dark:bg-[#151F1C] border border-[#181A18]/12 dark:border-white/12 tabular-nums text-center",
											title: "إلى آية (حد أقصى ٦ آيات)",
											"aria-label": "إلى آية"
										})
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									disabled: pickerLoading,
									onClick: () => void handleLoadAyahFromQuran(),
									className: "w-full py-2 rounded-lg border border-[#14533C]/40 text-[#14533C] dark:text-[#66C7A3] text-xs font-medium hover:bg-[#14533C] hover:text-white transition-colors disabled:opacity-50",
									children: pickerLoading ? "جارٍ تحميل الآية..." : "إدراج الآية مع صوت المقرئ"
								}),
								pickerError && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-[11px] text-amber-700 dark:text-amber-300",
									children: pickerError
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-medium text-[#575A55] dark:text-[#B4B9B3] mb-2",
							children: "آيات جاهزة بالصوت"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex flex-wrap gap-1.5",
							children: FEATURED_VERSES.map((v) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => {
									setText(v.text);
									setSource(v.source);
									setLinkedSurahNum(v.surahNumber);
									setLinkedAyahNumbers(v.ayahNumbers);
									setCustomAudioUrl(null);
									setPickerSurahNum(v.surahNumber);
									setPickerAyahFrom(v.ayahNumbers[0]);
									setPickerAyahTo(v.ayahNumbers[v.ayahNumbers.length - 1]);
									audioQueueIdxRef.current = 0;
									setAudioQueueIdx(0);
									setAudioError(null);
									setAudioEnabled(true);
									setIsAnimating(true);
									playQueueAyah(0, false, {
										surahNumber: v.surahNumber,
										ayahNumbers: v.ayahNumbers
									});
								},
								className: `text-xs px-2.5 py-1.5 rounded-lg transition-colors ${linkedSurahNum === v.surahNumber && linkedAyahNumbers.join(",") === v.ayahNumbers.join(",") ? "bg-[#14533C] text-white" : "bg-[#F4F1EA] dark:bg-white/10 hover:bg-[#14533C]/15 hover:text-[#14533C] dark:hover:text-[#66C7A3]"}`,
								children: v.theme
							}, v.id))
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-2.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs font-medium text-[#575A55] dark:text-[#B4B9B3] inline-flex items-center gap-1.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Film, { className: "w-3.5 h-3.5 text-[#14533C] dark:text-[#66C7A3]" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
										"قوالب فيديو متحركة جاهزة (",
										toArabicIndic(VIDEO_SCENE_LIBRARY.length),
										")"
									] })]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "flex items-center gap-1 text-[10px]",
									children: [
										{
											id: "all",
											label: "الكل"
										},
										{
											id: "quran",
											label: "قرآنيات"
										},
										{
											id: "ramadan",
											label: "رمضان"
										},
										{
											id: "eid",
											label: "معايدة"
										}
									].map((t) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setVideoCategoryTab(t.id),
										className: `px-2 py-1 rounded-md border transition-colors ${videoCategoryTab === t.id ? "bg-[#14533C] text-white border-[#14533C]" : "border-[#181A18]/12 dark:border-white/12 text-[#575A55] dark:text-[#B4B9B3]"}`,
										children: t.label
									}, t.id))
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "max-h-[340px] overflow-y-auto pl-1 grid grid-cols-2 sm:grid-cols-3 gap-3 pb-1",
								children: visibleVideoScenes.map((scene) => {
									const bgMeta = getCardArtById(scene.bgId);
									const isSelected = bgId === scene.bgId && videoEffect === scene.effect && isAnimating;
									return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => {
											setBgId(scene.bgId);
											setColorTheme(bgMeta.isLight ? "emerald-ink" : "classic-gold");
											setVideoEffect(scene.effect);
											setMotionStyle(scene.motionStyle);
											setOverlayOpacity(scene.overlayOpacity);
											setAudioError(null);
											audioQueueIdxRef.current = 0;
											setAudioQueueIdx(0);
											stopPreviewAudio();
											setAudioEnabled(true);
											setIsAnimating(true);
											if (scene.customAudioUrl) {
												setText(scene.customText ?? "");
												setSource(scene.customSource ?? "");
												setLinkedSurahNum(null);
												setLinkedAyahNumbers([]);
												setCustomAudioUrl(scene.customAudioUrl);
												setShowReciterName(false);
												setShowSoundwave(true);
												playCustomAudio(scene.customAudioUrl);
												setStatusMessage(`جارٍ تشغيل فيديو «${scene.label}» بصوت رجالي حقيقي.`);
											} else if (scene.surahNumber && scene.ayahNumbers?.length) {
												setText(scene.customText ?? "");
												setSource(scene.customSource ?? "");
												setLinkedSurahNum(scene.surahNumber);
												setLinkedAyahNumbers(scene.ayahNumbers);
												setCustomAudioUrl(null);
												setPickerSurahNum(scene.surahNumber);
												setPickerAyahFrom(scene.ayahNumbers[0]);
												setPickerAyahTo(scene.ayahNumbers[scene.ayahNumbers.length - 1]);
												setShowReciterName(true);
												setShowSoundwave(true);
												playQueueAyah(0, false, {
													surahNumber: scene.surahNumber,
													ayahNumbers: scene.ayahNumbers
												});
												setStatusMessage(`جارٍ تشغيل فيديو «${scene.label}» بصوت المقرئ.`);
											} else if (scene.customText) {
												setText(scene.customText);
												setSource(scene.customSource ?? "");
												setLinkedSurahNum(null);
												setLinkedAyahNumbers([]);
												setCustomAudioUrl(null);
												setShowReciterName(false);
												setShowSoundwave(true);
												speakExactText(scene.customText);
												setStatusMessage(`جارٍ تشغيل فيديو «${scene.label}» بنطق النص المكتوب بالصوت.`);
											} else {
												const verse = FEATURED_VERSES[scene.verseIndex ?? 0] ?? FEATURED_VERSES[0];
												setText(verse.text);
												setSource(verse.source);
												setLinkedSurahNum(verse.surahNumber);
												setLinkedAyahNumbers(verse.ayahNumbers);
												setCustomAudioUrl(null);
												setPickerSurahNum(verse.surahNumber);
												setPickerAyahFrom(verse.ayahNumbers[0]);
												setPickerAyahTo(verse.ayahNumbers[verse.ayahNumbers.length - 1]);
												setShowReciterName(true);
												setShowSoundwave(true);
												playQueueAyah(0, false, {
													surahNumber: verse.surahNumber,
													ayahNumbers: verse.ayahNumbers
												});
												setStatusMessage(`جارٍ تشغيل فيديو «${scene.label}» بصوت المقرئ.`);
											}
											setTimeout(() => setStatusMessage(null), 3200);
										},
										className: `group flex flex-col rounded-xl overflow-hidden border text-right transition-all bg-[#F8F6F1] dark:bg-[#0D1412] ${isSelected ? "ring-2 ring-[#14533C] dark:ring-[#66C7A3] border-transparent shadow-md" : "border-[#181A18]/12 dark:border-white/15 hover:border-[#14533C]/50"}`,
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "relative w-full aspect-[16/10] overflow-hidden",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsx(CardArtThumbnail, {
													item: bgMeta,
													className: "transition-transform duration-500 group-hover:scale-105"
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" }),
												/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "absolute top-2 left-2 inline-flex items-center justify-center w-6 h-6 rounded-full bg-black/50 backdrop-blur-sm text-white",
													children: /* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "w-3 h-3 fill-current" })
												})
											]
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "p-2 space-y-0.5 w-full",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-[11px] font-semibold text-[#181A18] dark:text-[#F2EFE9] leading-snug line-clamp-1",
												children: scene.label
											}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-[10px] text-[#6B6E68] dark:text-[#9CA5A0] leading-snug line-clamp-1",
												children: scene.subtitle
											})]
										})]
									}, scene.id);
								})
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-medium text-[#575A55] dark:text-[#B4B9B3] mb-2",
							children: "بطاقات المعايدة (عيد الأضحى · عيد الفطر · رمضان)"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex flex-wrap gap-1.5",
							children: GREETING_CARD_PRESETS.map((g) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => {
									stopPreviewAudio();
									setText(g.text);
									setSource(g.source);
									setBgId(g.bgId);
									setColorTheme(g.theme);
									setAudioError(null);
									setShowBismillah(false);
									if (g.customAudioUrl) {
										setLinkedSurahNum(null);
										setLinkedAyahNumbers([]);
										setCustomAudioUrl(g.customAudioUrl);
										setShowReciterName(false);
										setAudioEnabled(true);
										setIsAnimating(true);
										playCustomAudio(g.customAudioUrl);
										setStatusMessage(`جارٍ تشغيل بطاقة «${g.label}» بالتكبيرات بصوت رجالي حقيقي.`);
									} else if (g.surahNumber && g.ayahNumbers?.length) {
										setLinkedSurahNum(g.surahNumber);
										setLinkedAyahNumbers(g.ayahNumbers);
										setCustomAudioUrl(null);
										setPickerSurahNum(g.surahNumber);
										setPickerAyahFrom(g.ayahNumbers[0]);
										setPickerAyahTo(g.ayahNumbers[g.ayahNumbers.length - 1]);
										setShowReciterName(true);
										setAudioEnabled(true);
										setIsAnimating(true);
										playQueueAyah(0, false, {
											surahNumber: g.surahNumber,
											ayahNumbers: g.ayahNumbers
										});
										setStatusMessage(`جارٍ تشغيل بطاقة «${g.label}» بصوت المقرئ.`);
									} else {
										setIsAnimating(false);
										setLinkedSurahNum(null);
										setLinkedAyahNumbers([]);
										setCustomAudioUrl(null);
										setShowReciterName(false);
										setStatusMessage(`تم تجهيز بطاقة «${g.label}» — عدّل النص أو حمّلها مباشرة.`);
									}
									setTimeout(() => setStatusMessage(null), 2800);
								},
								className: `text-xs px-3 py-1.5 rounded-lg border transition-colors ${source === g.source ? "bg-[#9A7B3E] text-white border-[#9A7B3E]" : "bg-[#FBF6EA] dark:bg-[#181611] border-[#C9B382]/45 text-[#6B5A32] dark:text-[#E2C27A] hover:bg-[#9A7B3E] hover:text-white"}`,
								children: g.label
							}, g.id))
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
								className: "block text-xs text-[#575A55] dark:text-[#B4B9B3]",
								children: ["نص الآية أو الدعاء", /* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
									rows: 3,
									value: text,
									onChange: (e) => setText(e.target.value),
									className: "mt-1.5 w-full px-3.5 py-2.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm leading-relaxed"
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("label", {
								className: "block text-xs text-[#575A55] dark:text-[#B4B9B3]",
								children: ["المصدر / اسم السورة", /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "text",
									value: source,
									onChange: (e) => setSource(e.target.value),
									className: "mt-1.5 w-full px-3.5 py-2 rounded-xl bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12 text-sm"
								})]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#575A55] dark:text-[#B4B9B3] mb-2",
							children: "مقاس التصميم"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-3 gap-2",
							children: Object.keys(ASPECT_DIMENSIONS).map((k) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setAspect(k),
								className: `text-xs py-2 px-1.5 rounded-lg border transition-colors ${aspect === k ? "bg-[#14533C] text-white border-[#14533C]" : "border-[#181A18]/12 dark:border-white/12 hover:bg-[#F4F1EA] dark:hover:bg-white/5"}`,
								children: ASPECT_DIMENSIONS[k].label
							}, k))
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-2.5",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
											className: "text-xs font-medium text-[#575A55] dark:text-[#B4B9B3]",
											children: [
												"صور وخلفيات البطاقة (",
												toArabicIndic(BG_COUNTS.all),
												" خلفية وصورة)"
											]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("input", {
											ref: fileInputRef,
											type: "file",
											accept: "image/*",
											onChange: handleUploadBg,
											className: "hidden"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											onClick: () => fileInputRef.current?.click(),
											className: "inline-flex items-center gap-1 text-[11px] font-medium text-[#14533C] dark:text-[#66C7A3] hover:underline",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(Upload, { className: "w-3 h-3" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "رفع صورة من جهازك" })]
										})
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "flex flex-wrap gap-1.5 text-[11px]",
									children: [
										{
											id: "quran",
											label: `طبيعة وبحور وجبال (${toArabicIndic(BG_COUNTS.quran)})`
										},
										{
											id: "ramadan",
											label: `رمضان (${toArabicIndic(BG_COUNTS.ramadan)})`
										},
										{
											id: "eid",
											label: `الأعياد (${toArabicIndic(BG_COUNTS.eid)})`
										},
										{
											id: "all",
											label: `الكل (${toArabicIndic(BG_COUNTS.all)})`
										}
									].map((tab) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setBgCategoryTab(tab.id),
										className: `px-2.5 py-1 rounded-lg border transition-colors ${bgCategoryTab === tab.id ? "bg-[#14533C] text-white border-[#14533C]" : "border-[#181A18]/12 dark:border-white/12 text-[#575A55] dark:text-[#B4B9B3] hover:bg-[#F4F1EA] dark:hover:bg-white/5"}`,
										children: tab.label
									}, tab.id))
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "max-h-[340px] overflow-y-auto pl-1 grid grid-cols-2 min-[430px]:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5 pb-1",
									children: visibleBgItems.map((bg) => {
										const isActive = bgId === bg.id;
										return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											onClick: () => handleSelectBgPreset(bg.id),
											className: `group flex flex-col rounded-xl overflow-hidden border transition-all bg-[#F8F6F1] dark:bg-[#0D1412] ${isActive ? "ring-2 ring-[#14533C] dark:ring-[#66C7A3] border-transparent shadow-sm" : "border-[#181A18]/15 dark:border-white/15 hover:border-[#14533C]/60"}`,
											title: bg.label,
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "relative w-full aspect-[4/3] overflow-hidden",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(CardArtThumbnail, {
													item: bg,
													className: "transition-transform duration-300 group-hover:scale-105"
												}), isActive && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "absolute top-1.5 left-1.5 w-5 h-5 rounded-full bg-[#14533C] text-white flex items-center justify-center shadow",
													children: /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3 h-3" })
												})]
											}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
												className: "px-1.5 py-1.5 text-[10px] font-medium leading-tight text-center text-[#181A18] dark:text-[#EAE7E1] line-clamp-1 w-full",
												children: bg.label
											})]
										}, bg.id);
									})
								}),
								customBgName && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between gap-2 text-[11px] px-3 py-1.5 rounded-lg bg-[#14533C]/10 text-[#14533C] dark:text-[#66C7A3]",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "truncate",
										children: ["صورة مخصّصة: ", customBgName]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => {
											setCustomBgName(null);
											handleSelectBgPreset("mountain-dawn-img");
										},
										"aria-label": "إزالة الصورة المخصّصة",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-3.5 h-3.5" })
									})]
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-xs font-medium text-[#575A55] dark:text-[#B4B9B3] mb-2 inline-flex items-center gap-1.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "w-3.5 h-3.5 text-[#9A7B3E] dark:text-[#E2C27A]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "أجواء الفيديو المتحركة" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex flex-wrap gap-1.5",
							children: VIDEO_EFFECTS.map((ef) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => {
									setVideoEffect(ef.id);
									if (ef.id !== "none" && !isAnimating) setIsAnimating(true);
								},
								className: `text-[11px] px-2.5 py-1.5 rounded-lg border transition-colors ${videoEffect === ef.id ? "bg-[#14533C] text-white border-[#14533C]" : "border-[#181A18]/12 dark:border-white/12 hover:bg-[#F4F1EA] dark:hover:bg-white/5"}`,
								children: ef.label
							}, ef.id))
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#575A55] dark:text-[#B4B9B3] mb-2",
							children: "لون النص والزخرفة"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex flex-wrap gap-1.5",
							children: Object.keys(COLOR_THEMES).map((id) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setColorTheme(id),
								className: `text-[11px] px-2.5 py-1.5 rounded-lg border transition-colors ${colorTheme === id ? "bg-[#14533C] text-white border-[#14533C]" : "border-[#181A18]/12 dark:border-white/12 hover:bg-[#F4F1EA] dark:hover:bg-white/5"}`,
								children: COLOR_THEMES[id].label
							}, id))
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-3 text-xs",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
								className: "block text-[#575A55] dark:text-[#B4B9B3]",
								children: ["نوع الخط", /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
									value: fontFamily,
									onChange: (e) => setFontFamily(e.target.value),
									className: "mt-1.5 w-full px-3 py-2 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "Amiri Quran",
											children: "خط المصحف (Amiri Quran)"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "Amiri",
											children: "خط النسخ (Amiri)"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "IBM Plex Sans Arabic",
											children: "خط حديث واضح"
										})
									]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("label", {
								className: "block text-[#575A55] dark:text-[#B4B9B3]",
								children: ["مدة الفيديو الصامت", /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
									value: videoDurationSec,
									onChange: (e) => setVideoDurationSec(Number(e.target.value)),
									className: "mt-1.5 w-full px-3 py-2 rounded-lg bg-[#F8F6F1] dark:bg-[#0D1412] border border-[#181A18]/12 dark:border-white/12",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: 6,
											children: "٦ ثوانٍ"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: 10,
											children: "١٠ ثوانٍ"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: 15,
											children: "١٥ ثانية"
										})
									]
								})]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-3 text-xs",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
								className: "block text-[#575A55] dark:text-[#B4B9B3]",
								children: [
									"حجم الخط (",
									fontSize,
									")",
									/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "range",
										min: 32,
										max: 86,
										value: fontSize,
										onChange: (e) => setFontSize(Number(e.target.value)),
										className: "mt-2 w-full accent-[#14533C]"
									})
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("label", {
								className: "block text-[#575A55] dark:text-[#B4B9B3]",
								children: [
									"موضع النص (",
									verticalOffset > 0 ? `+${verticalOffset}` : verticalOffset,
									")",
									/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "range",
										min: -15,
										max: 15,
										value: verticalOffset,
										onChange: (e) => setVerticalOffset(Number(e.target.value)),
										className: "mt-2 w-full accent-[#14533C]"
									})
								]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
							className: "block text-xs text-[#575A55] dark:text-[#B4B9B3]",
							children: [
								"درجة التعتيم للوضوح (",
								overlayOpacity,
								"%)",
								/* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "range",
									min: 0,
									max: 82,
									value: overlayOpacity,
									onChange: (e) => setOverlayOpacity(Number(e.target.value)),
									className: "mt-2 w-full accent-[#14533C]"
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#4F534E] dark:text-[#B9BFBA]",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "inline-flex items-center gap-2 cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "checkbox",
										checked: showFrame,
										onChange: (e) => setShowFrame(e.target.checked),
										className: "accent-[#14533C]"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "إطار ذهبي مزخرف" })]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "inline-flex items-center gap-2 cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "checkbox",
										checked: showBismillah,
										onChange: (e) => setShowBismillah(e.target.checked),
										className: "accent-[#14533C]"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "إضافة البسملة" })]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "inline-flex items-center gap-2 cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "checkbox",
										checked: showReciterName,
										onChange: (e) => setShowReciterName(e.target.checked),
										className: "accent-[#14533C]"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "اسم القارئ أسفل الآية" })]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "inline-flex items-center gap-2 cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "checkbox",
										checked: isBold,
										onChange: (e) => setIsBold(e.target.checked),
										className: "accent-[#14533C]"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "خط عريض" })]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "inline-flex items-center gap-2 cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "checkbox",
										checked: showSoundwave,
										onChange: (e) => setShowSoundwave(e.target.checked),
										className: "accent-[#14533C]"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "موجة صوتية متفاعلة" })]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "inline-flex items-center gap-2 cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "checkbox",
										checked: showProgressLine,
										onChange: (e) => setShowProgressLine(e.target.checked),
										className: "accent-[#14533C]"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "شريط تقدّم بالفيديو" })]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
									className: "inline-flex items-center gap-2 cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "checkbox",
										checked: showWatermark,
										onChange: (e) => setShowWatermark(e.target.checked),
										className: "accent-[#14533C]"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "توقيع «يقين»" })]
								})
							]
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "lg:col-span-7 space-y-4 lg:sticky lg:top-24",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "rounded-2xl bg-[#EFECE5] dark:bg-[#0E1513] border border-[#181A18]/10 dark:border-white/10 p-4 sm:p-6 flex items-center justify-center min-h-[380px]",
							children: /* @__PURE__ */ import_jsx_runtime.jsx("canvas", {
								ref: canvasRef,
								className: `rounded-xl shadow-lg max-w-full ${aspect === "story" ? "max-h-[560px] w-auto" : "w-full h-auto max-h-[520px]"}`
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center gap-3",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									disabled: isRecording,
									onClick: handleDownloadPNG,
									className: "flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#14533C] text-white text-sm font-medium hover:bg-[#0f422f] transition-colors disabled:opacity-50",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx(Image$1, { className: "w-4 h-4" }),
										/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تحميل صورة (PNG)" }),
										/* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" })
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									disabled: isRecording,
									onClick: () => void handleExportVideo(),
									className: "flex-1 min-w-[190px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#9A7B3E] text-white text-sm font-medium hover:bg-[#846832] transition-colors disabled:opacity-50",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Video, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: isRecording ? `جارٍ التصدير ${recordProgress}%` : audioEnabled && hasLinkedAudio ? "تصدير فيديو بصوت المقرئ" : "تصدير فيديو (WebM)" })]
								}),
								isRecording ? /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => recordStopRef.current?.(),
									className: "inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border border-red-600/35 text-red-700 dark:text-red-300 bg-white dark:bg-[#121A17] text-sm font-medium",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "إلغاء" })]
								}) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => {
										if (isAnimating) {
											setIsAnimating(false);
											stopPreviewAudio();
										} else {
											setIsAnimating(true);
											if (audioEnabled && hasLinkedAudio) playQueueAyah(0, false);
										}
									},
									className: "inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border border-[#181A18]/15 dark:border-white/15 bg-white dark:bg-[#121A17] text-sm font-medium hover:bg-[#F4F1EA] dark:hover:bg-white/5 transition-colors",
									children: [isAnimating ? /* @__PURE__ */ import_jsx_runtime.jsx(Pause, { className: "w-4 h-4" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: isAnimating ? "إيقاف المعاينة" : "معاينة مع الصوت" })]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => void handleSaveBrandedImage(),
									className: "inline-flex items-center justify-center gap-1.5 px-3.5 py-3 rounded-xl border border-[#181A18]/15 dark:border-white/15 bg-white dark:bg-[#121A17] text-sm font-medium hover:bg-[#F4F1EA] dark:hover:bg-white/5 transition-colors",
									title: "حفظ كصورة بشعار يقين",
									children: copied ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-4 h-4 text-[#14533C]" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-4 h-4" })
								})] })
							]
						}),
						statusMessage && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "inline-flex items-center gap-1.5 text-xs font-medium text-[#14533C] dark:text-[#66C7A3]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: statusMessage })]
						})
					]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "mt-6",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(CardMediaGallery200, {
					onSelectAsBackground: handleSelectGallery200Bg,
					selectedBgId: selectedMedia200Id
				})
			})
		]
	});
}
export { CardMakerView };
