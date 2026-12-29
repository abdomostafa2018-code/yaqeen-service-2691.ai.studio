import { J as require_jsx_runtime, Nn as Check, Tn as Download, Un as require_react, Wn as __toESM, Wt as X, Zt as Trash2, _ as setSelectedNatureBg, an as RotateCcw, bn as Heart, d as getOfflineMediaBlobUrl, f as getSelectedNatureBg, g as removeOfflineMedia, h as loadFavorites, in as Search, kn as CircleCheck, l as downloadMediaOffline, m as listOfflineMediaMap, u as formatBytesAr, v as toggleFavoriteId, vn as LoaderCircle, y as triggerBrowserSaveFile, yn as Image } from "./index-DE9t2BKo.js";
// src/data/natureBackgroundsData.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var NATURE_CATEGORIES = [
	{
		id: "all",
		label: "الكل"
	},
	{
		id: "sea",
		label: "البحار والشواطئ"
	},
	{
		id: "garden",
		label: "الحدائق والبساتين"
	},
	{
		id: "mountain",
		label: "الجبال"
	},
	{
		id: "river",
		label: "الأنهار والشلالات"
	},
	{
		id: "lake",
		label: "البحيرات"
	},
	{
		id: "forest",
		label: "الغابات"
	},
	{
		id: "sky",
		label: "السماء والسحب"
	},
	{
		id: "landscape",
		label: "المناظر الطبيعية"
	}
];
var NATURE_BACKGROUNDS = [
	{
		"id": "nat-sea-01",
		"category": "sea",
		"title": "مشهد بحر وشاطئ طبيعي 1",
		"subtitle": "Australia Cairns 01",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Australia_Cairns_01.jpg/960px-Australia_Cairns_01.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/18/Australia_Cairns_01.jpg",
		"width": 1228,
		"height": 1638,
		"sizeBytes": 794214,
		"license": "CC BY-SA 1.0",
		"artist": "Guillaume Blanchard",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAustralia_Cairns_01.jpg"
	},
	{
		"id": "nat-sea-02",
		"category": "sea",
		"title": "مشهد بحر وشاطئ طبيعي 2",
		"subtitle": "Operation Crossroads Baker Edit",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Operation_Crossroads_Baker_Edit.jpg/960px-Operation_Crossroads_Baker_Edit.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/09/Operation_Crossroads_Baker_Edit.jpg",
		"width": 5137,
		"height": 2696,
		"sizeBytes": 4071305,
		"license": "Public domain",
		"artist": "Original: United States Department of Defense (either the U.S. Army or the U.S. ",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AOperation_Crossroads_Baker_Edit.jpg"
	},
	{
		"id": "nat-sea-03",
		"category": "sea",
		"title": "مشهد بحر وشاطئ طبيعي 3",
		"subtitle": "Nycticorax violaceus (at beach)",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Nycticorax_violaceus_%28at_beach%29.jpg/960px-Nycticorax_violaceus_%28at_beach%29.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/00/Nycticorax_violaceus_%28at_beach%29.jpg",
		"width": 2275,
		"height": 2904,
		"sizeBytes": 2985416,
		"license": "CC BY 3.0",
		"artist": "Ianaré Sévi",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ANycticorax_violaceus_(at_beach).jpg"
	},
	{
		"id": "nat-sea-04",
		"category": "sea",
		"title": "مشهد بحر وشاطئ طبيعي 4",
		"subtitle": "Ensis ensis (Linnaeus 1758)",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Ensis_ensis_%28Linnaeus_1758%29.jpg/960px-Ensis_ensis_%28Linnaeus_1758%29.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/81/Ensis_ensis_%28Linnaeus_1758%29.jpg",
		"width": 2921,
		"height": 2034,
		"sizeBytes": 6883047,
		"license": "CC BY 3.0",
		"artist": "Michael Gäbler",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AEnsis_ensis_(Linnaeus_1758).jpg"
	},
	{
		"id": "nat-sea-05",
		"category": "sea",
		"title": "مشهد بحر وشاطئ طبيعي 5",
		"subtitle": "Park of 300 Years Spb - Baltic Beach 03",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Park_of_300_Years_Spb_-_Baltic_Beach_03.jpg/960px-Park_of_300_Years_Spb_-_Baltic_Beach_03.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f9/Park_of_300_Years_Spb_-_Baltic_Beach_03.jpg",
		"width": 4169,
		"height": 2530,
		"sizeBytes": 4298635,
		"license": "CC BY-SA 3.0",
		"artist": "A.Savin",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3APark_of_300_Years_Spb_-_Baltic_Beach_03.jpg"
	},
	{
		"id": "nat-sea-06",
		"category": "sea",
		"title": "مشهد بحر وشاطئ طبيعي 6",
		"subtitle": "Bussaglia plage Serriera",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Bussaglia_plage_Serriera.jpg/960px-Bussaglia_plage_Serriera.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/15/Bussaglia_plage_Serriera.jpg",
		"width": 4273,
		"height": 2816,
		"sizeBytes": 9799146,
		"license": "CC BY-SA 3.0",
		"artist": "Myrabella",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ABussaglia_plage_Serriera.jpg"
	},
	{
		"id": "nat-sea-07",
		"category": "sea",
		"title": "مشهد بحر وشاطئ طبيعي 7",
		"subtitle": "Acapulco fishermen",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Acapulco_fishermen.jpg/960px-Acapulco_fishermen.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d2/Acapulco_fishermen.jpg",
		"width": 2500,
		"height": 1738,
		"sizeBytes": 4012868,
		"license": "CC BY-SA 3.0",
		"artist": "Tomascastelazo",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAcapulco_fishermen.jpg"
	},
	{
		"id": "nat-sea-08",
		"category": "sea",
		"title": "مشهد بحر وشاطئ طبيعي 8",
		"subtitle": "Fishing boats, morning, Beach, Rincon de la Victoria, Andalusia, Spain",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Fishing_boats%2C_morning%2C_Beach%2C_Rincon_de_la_Victoria%2C_Andalusia%2C_Spain.jpg/960px-Fishing_boats%2C_morning%2C_Beach%2C_Rincon_de_la_Victoria%2C_Andalusia%2C_Spain.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Fishing_boats%2C_morning%2C_Beach%2C_Rincon_de_la_Victoria%2C_Andalusia%2C_Spain.jpg",
		"width": 4591,
		"height": 2701,
		"sizeBytes": 9871927,
		"license": "CC0",
		"artist": "Jebulon",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AFishing_boats%2C_morning%2C_Beach%2C_Rincon_de_la_Victoria%2C_Andalusia%2C_Spain.jpg"
	},
	{
		"id": "nat-sea-09",
		"category": "sea",
		"title": "مشهد بحر وشاطئ طبيعي 9",
		"subtitle": "Parasols, Evening, Beach, Rincon de la Victoria, Andalusia, Spain",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Parasols%2C_Evening%2C_Beach%2C_Rincon_de_la_Victoria%2C_Andalusia%2C_Spain.jpg/960px-Parasols%2C_Evening%2C_Beach%2C_Rincon_de_la_Victoria%2C_Andalusia%2C_Spain.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/98/Parasols%2C_Evening%2C_Beach%2C_Rincon_de_la_Victoria%2C_Andalusia%2C_Spain.jpg",
		"width": 4592,
		"height": 3056,
		"sizeBytes": 0xeb66d6,
		"license": "CC0",
		"artist": "Jebulon",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AParasols%2C_Evening%2C_Beach%2C_Rincon_de_la_Victoria%2C_Andalusia%2C_Spain.jpg"
	},
	{
		"id": "nat-sea-10",
		"category": "sea",
		"title": "مشهد بحر وشاطئ طبيعي 10",
		"subtitle": "Crown of Thorns Starfish at Malapascuas Island v. II",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Crown_of_Thorns_Starfish_at_Malapascuas_Island_v._II.jpg/960px-Crown_of_Thorns_Starfish_at_Malapascuas_Island_v._II.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fc/Crown_of_Thorns_Starfish_at_Malapascuas_Island_v._II.jpg",
		"width": 3648,
		"height": 2736,
		"sizeBytes": 0xab3b02,
		"license": "CC BY-SA 4.0",
		"artist": "Matt Kieffer",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ACrown_of_Thorns_Starfish_at_Malapascuas_Island_v._II.jpg"
	},
	{
		"id": "nat-sea-11",
		"category": "sea",
		"title": "مشهد بحر وشاطئ طبيعي 11",
		"subtitle": "Parque Estadual Ilha do Mel",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Parque_Estadual_Ilha_do_Mel.jpg/960px-Parque_Estadual_Ilha_do_Mel.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/93/Parque_Estadual_Ilha_do_Mel.jpg",
		"width": 5511,
		"height": 3233,
		"sizeBytes": 17695902,
		"license": "CC BY-SA 3.0",
		"artist": "Kendy Fujita",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AParque_Estadual_Ilha_do_Mel.jpg"
	},
	{
		"id": "nat-sea-12",
		"category": "sea",
		"title": "مشهد بحر وشاطئ طبيعي 12",
		"subtitle": "Accès plage, Sainte-Marie, Ré island, august 2015",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Acc%C3%A8s_plage%2C_Sainte-Marie%2C_R%C3%A9_island%2C_august_2015.jpg/960px-Acc%C3%A8s_plage%2C_Sainte-Marie%2C_R%C3%A9_island%2C_august_2015.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fd/Acc%C3%A8s_plage%2C_Sainte-Marie%2C_R%C3%A9_island%2C_august_2015.jpg",
		"width": 4404,
		"height": 3056,
		"sizeBytes": 0xb4ba77,
		"license": "CC0",
		"artist": "Jebulon",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAcc%C3%A8s_plage%2C_Sainte-Marie%2C_R%C3%A9_island%2C_august_2015.jpg"
	},
	{
		"id": "nat-sea-13",
		"category": "sea",
		"title": "مشهد بحر وشاطئ طبيعي 13",
		"subtitle": "Norderney, Nordsee am Oststrand -- 2016 -- 5167 (bw) - 2",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Norderney%2C_Nordsee_am_Oststrand_--_2016_--_5167_%28bw%29_-_2.jpg/960px-Norderney%2C_Nordsee_am_Oststrand_--_2016_--_5167_%28bw%29_-_2.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Norderney%2C_Nordsee_am_Oststrand_--_2016_--_5167_%28bw%29_-_2.jpg",
		"width": 5422,
		"height": 3389,
		"sizeBytes": 7142763,
		"license": "CC BY-SA 4.0",
		"artist": "Dietmar Rabich",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ANorderney%2C_Nordsee_am_Oststrand_--_2016_--_5167_(bw)_-_2.jpg"
	},
	{
		"id": "nat-sea-14",
		"category": "sea",
		"title": "مشهد بحر وشاطئ طبيعي 14",
		"subtitle": "Chimney Rock Trail Point Reyes December 2016 panorama 1",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Chimney_Rock_Trail_Point_Reyes_December_2016_panorama_1.jpg/960px-Chimney_Rock_Trail_Point_Reyes_December_2016_panorama_1.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/7d/Chimney_Rock_Trail_Point_Reyes_December_2016_panorama_1.jpg",
		"width": 9e3,
		"height": 5800,
		"sizeBytes": 20122177,
		"license": "CC BY-SA 4.0",
		"artist": "King of Hearts",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AChimney_Rock_Trail_Point_Reyes_December_2016_panorama_1.jpg"
	},
	{
		"id": "nat-sea-15",
		"category": "sea",
		"title": "مشهد بحر وشاطئ طبيعي 15",
		"subtitle": "Bourtzi castle harbour Karystos Euboea Greece",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Bourtzi_castle_harbour_Karystos_Euboea_Greece.jpg/960px-Bourtzi_castle_harbour_Karystos_Euboea_Greece.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/36/Bourtzi_castle_harbour_Karystos_Euboea_Greece.jpg",
		"width": 6e3,
		"height": 3663,
		"sizeBytes": 19425906,
		"license": "CC0",
		"artist": "Jebulon",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ABourtzi_castle_harbour_Karystos_Euboea_Greece.jpg"
	},
	{
		"id": "nat-garden-01",
		"category": "garden",
		"title": "حديقة وبستان طبيعي 1",
		"subtitle": "Wilhelma Maurisches Landhaus qtl1",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Wilhelma_Maurisches_Landhaus_qtl1.jpg/960px-Wilhelma_Maurisches_Landhaus_qtl1.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fa/Wilhelma_Maurisches_Landhaus_qtl1.jpg",
		"width": 6946,
		"height": 3988,
		"sizeBytes": 0xa202ce,
		"license": "CC BY-SA 3.0",
		"artist": "Quartl",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AWilhelma_Maurisches_Landhaus_qtl1.jpg"
	},
	{
		"id": "nat-garden-02",
		"category": "garden",
		"title": "حديقة وبستان طبيعي 2",
		"subtitle": "Dülmen, Haus Osthoff -- 2012 -- 8846",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/D%C3%BClmen%2C_Haus_Osthoff_--_2012_--_8846.jpg/960px-D%C3%BClmen%2C_Haus_Osthoff_--_2012_--_8846.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3c/D%C3%BClmen%2C_Haus_Osthoff_--_2012_--_8846.jpg",
		"width": 3443,
		"height": 4591,
		"sizeBytes": 0xc6fa12,
		"license": "CC BY-SA 4.0",
		"artist": "Dietmar Rabich",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AD%C3%BClmen%2C_Haus_Osthoff_--_2012_--_8846.jpg"
	},
	{
		"id": "nat-garden-03",
		"category": "garden",
		"title": "حديقة وبستان طبيعي 3",
		"subtitle": "Los Angeles (California, USA), South Olive Street -- 2012 -- 4847",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Los_Angeles_%28California%2C_USA%29%2C_South_Olive_Street_--_2012_--_4847.jpg/960px-Los_Angeles_%28California%2C_USA%29%2C_South_Olive_Street_--_2012_--_4847.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/68/Los_Angeles_%28California%2C_USA%29%2C_South_Olive_Street_--_2012_--_4847.jpg",
		"width": 5184,
		"height": 3456,
		"sizeBytes": 0x9d687c,
		"license": "CC BY-SA 4.0",
		"artist": "Dietmar Rabich",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ALos_Angeles_(California%2C_USA)%2C_South_Olive_Street_--_2012_--_4847.jpg"
	},
	{
		"id": "nat-garden-04",
		"category": "garden",
		"title": "حديقة وبستان طبيعي 4",
		"subtitle": "Purtse vasallilinnus 2013",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Purtse_vasallilinnus_2013.jpg/960px-Purtse_vasallilinnus_2013.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d2/Purtse_vasallilinnus_2013.jpg",
		"width": 6e3,
		"height": 3374,
		"sizeBytes": 17118256,
		"license": "CC BY-SA 3.0 ee",
		"artist": "Ivar Leidus",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3APurtse_vasallilinnus_2013.jpg"
	},
	{
		"id": "nat-garden-05",
		"category": "garden",
		"title": "حديقة وبستان طبيعي 5",
		"subtitle": "Doorgang in muur. Locatie, Chinese tuin Het Verborgen Rijk van Ming. Loc",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Doorgang_in_muur._Locatie%2C_Chinese_tuin_Het_Verborgen_Rijk_van_Ming._Locatie._Hortus_Haren_01.jpg/960px-Doorgang_in_muur._Locatie%2C_Chinese_tuin_Het_Verborgen_Rijk_van_Ming._Locatie._Hortus_Haren_01.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c8/Doorgang_in_muur._Locatie%2C_Chinese_tuin_Het_Verborgen_Rijk_van_Ming._Locatie._Hortus_Haren_01.jpg",
		"width": 4589,
		"height": 3101,
		"sizeBytes": 0xd5a811,
		"license": "CC BY-SA 4.0",
		"artist": "Dominicus Johannes Bergsma",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ADoorgang_in_muur._Locatie%2C_Chinese_tuin_Het_Verborgen_Rijk_van_Ming._Locatie._Hortus_Haren_01.jpg"
	},
	{
		"id": "nat-garden-06",
		"category": "garden",
		"title": "حديقة وبستان طبيعي 6",
		"subtitle": "The Sky Garden",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/The_Sky_Garden.jpg/960px-The_Sky_Garden.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/ca/The_Sky_Garden.jpg",
		"width": 4791,
		"height": 3201,
		"sizeBytes": 6963080,
		"license": "CC BY-SA 4.0",
		"artist": "Colin",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AThe_Sky_Garden.jpg"
	},
	{
		"id": "nat-garden-07",
		"category": "garden",
		"title": "حديقة وبستان طبيعي 7",
		"subtitle": "Estufa principal do Jardim Botânico de Curitiba 02",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Estufa_principal_do_Jardim_Bot%C3%A2nico_de_Curitiba_02.jpg/960px-Estufa_principal_do_Jardim_Bot%C3%A2nico_de_Curitiba_02.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Estufa_principal_do_Jardim_Bot%C3%A2nico_de_Curitiba_02.jpg",
		"width": 5039,
		"height": 3456,
		"sizeBytes": 0xb99d91,
		"license": "CC BY-SA 4.0",
		"artist": "Rodrigo.Argenton",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AEstufa_principal_do_Jardim_Bot%C3%A2nico_de_Curitiba_02.jpg"
	},
	{
		"id": "nat-garden-08",
		"category": "garden",
		"title": "حديقة وبستان طبيعي 8",
		"subtitle": "Bredevoort (NL), Parkbank -- 2016 -- 1398",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Bredevoort_%28NL%29%2C_Parkbank_--_2016_--_1398.jpg/960px-Bredevoort_%28NL%29%2C_Parkbank_--_2016_--_1398.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/0b/Bredevoort_%28NL%29%2C_Parkbank_--_2016_--_1398.jpg",
		"width": 4912,
		"height": 3264,
		"sizeBytes": 0x9dfec7,
		"license": "CC BY-SA 4.0",
		"artist": "Dietmar Rabich",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ABredevoort_(NL)%2C_Parkbank_--_2016_--_1398.jpg"
	},
	{
		"id": "nat-garden-09",
		"category": "garden",
		"title": "حديقة وبستان طبيعي 9",
		"subtitle": "Stift Melk Gartenpavillon 04",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Stift_Melk_Gartenpavillon_04.jpg/960px-Stift_Melk_Gartenpavillon_04.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/51/Stift_Melk_Gartenpavillon_04.jpg",
		"width": 5879,
		"height": 3919,
		"sizeBytes": 0xe7404c,
		"license": "CC BY-SA 4.0",
		"artist": "Uoaei1",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AStift_Melk_Gartenpavillon_04.jpg"
	},
	{
		"id": "nat-garden-10",
		"category": "garden",
		"title": "حديقة وبستان طبيعي 10",
		"subtitle": "Boston Public Garden (36008p)",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Boston_Public_Garden_%2836008p%29.jpg/960px-Boston_Public_Garden_%2836008p%29.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/bd/Boston_Public_Garden_%2836008p%29.jpg",
		"width": 11107,
		"height": 4666,
		"sizeBytes": 40914884,
		"license": "CC BY-SA 4.0",
		"artist": "Rhododendrites",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ABoston_Public_Garden_(36008p).jpg"
	},
	{
		"id": "nat-garden-11",
		"category": "garden",
		"title": "حديقة وبستان طبيعي 11",
		"subtitle": "Dülmen, Hausdülmen, Baumwurzel -- 2021 -- 7057",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/D%C3%BClmen%2C_Hausd%C3%BClmen%2C_Baumwurzel_--_2021_--_7057.jpg/960px-D%C3%BClmen%2C_Hausd%C3%BClmen%2C_Baumwurzel_--_2021_--_7057.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/aa/D%C3%BClmen%2C_Hausd%C3%BClmen%2C_Baumwurzel_--_2021_--_7057.jpg",
		"width": 5669,
		"height": 4252,
		"sizeBytes": 27244206,
		"license": "CC BY-SA 4.0",
		"artist": "Dietmar Rabich",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AD%C3%BClmen%2C_Hausd%C3%BClmen%2C_Baumwurzel_--_2021_--_7057.jpg"
	},
	{
		"id": "nat-garden-12",
		"category": "garden",
		"title": "حديقة وبستان طبيعي 12",
		"subtitle": "Agapanthus -- 2021 -- 3928",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Agapanthus_--_2021_--_3928.jpg/960px-Agapanthus_--_2021_--_3928.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/93/Agapanthus_--_2021_--_3928.jpg",
		"width": 4480,
		"height": 4480,
		"sizeBytes": 7835336,
		"license": "CC BY-SA 4.0",
		"artist": "Dietmar Rabich",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAgapanthus_--_2021_--_3928.jpg"
	},
	{
		"id": "nat-garden-13",
		"category": "garden",
		"title": "حديقة وبستان طبيعي 13",
		"subtitle": "Portland Japanese Garden October 2019 005",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Portland_Japanese_Garden_October_2019_005.jpg/960px-Portland_Japanese_Garden_October_2019_005.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/18/Portland_Japanese_Garden_October_2019_005.jpg",
		"width": 5400,
		"height": 3600,
		"sizeBytes": 0xca57b5,
		"license": "CC BY-SA 4.0",
		"artist": "King of Hearts",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3APortland_Japanese_Garden_October_2019_005.jpg"
	},
	{
		"id": "nat-garden-14",
		"category": "garden",
		"title": "حديقة وبستان طبيعي 14",
		"subtitle": "Hohenloher Freilandmuseum - Baugruppe Hohenloher Dorf - Bauerngarten - A",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Hohenloher_Freilandmuseum_-_Baugruppe_Hohenloher_Dorf_-_Bauerngarten_-_Ansicht_von_Osten_im_Juni.jpg/960px-Hohenloher_Freilandmuseum_-_Baugruppe_Hohenloher_Dorf_-_Bauerngarten_-_Ansicht_von_Osten_im_Juni.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/32/Hohenloher_Freilandmuseum_-_Baugruppe_Hohenloher_Dorf_-_Bauerngarten_-_Ansicht_von_Osten_im_Juni.jpg",
		"width": 9257,
		"height": 6303,
		"sizeBytes": 34109977,
		"license": "CC BY-SA 4.0",
		"artist": "Roman Eisele",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AHohenloher_Freilandmuseum_-_Baugruppe_Hohenloher_Dorf_-_Bauerngarten_-_Ansicht_von_Osten_im_Juni.jpg"
	},
	{
		"id": "nat-garden-15",
		"category": "garden",
		"title": "حديقة وبستان طبيعي 15",
		"subtitle": "Ludwigsburg Palace 05",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Ludwigsburg_Palace_05.jpg/960px-Ludwigsburg_Palace_05.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/da/Ludwigsburg_Palace_05.jpg",
		"width": 5511,
		"height": 3157,
		"sizeBytes": 0xa90133,
		"license": "CC BY-SA 3.0",
		"artist": "Llez",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ALudwigsburg_Palace_05.jpg"
	},
	{
		"id": "nat-mountain-01",
		"category": "mountain",
		"title": "منظر جبلي مهيب 1",
		"subtitle": "80 - Machu Picchu - Juin 2009 - edit",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/80_-_Machu_Picchu_-_Juin_2009_-_edit.jpg/960px-80_-_Machu_Picchu_-_Juin_2009_-_edit.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/62/80_-_Machu_Picchu_-_Juin_2009_-_edit.jpg",
		"width": 1e4,
		"height": 9760,
		"sizeBytes": 80343724,
		"license": "CC BY-SA 3.0",
		"artist": "Martin St-Amant ( S23678 )",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A80_-_Machu_Picchu_-_Juin_2009_-_edit.jpg"
	},
	{
		"id": "nat-mountain-02",
		"category": "mountain",
		"title": "منظر جبلي مهيب 2",
		"subtitle": "99 - Machu Picchu - Juin 2009.edit3",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/99_-_Machu_Picchu_-_Juin_2009.edit3.jpg/960px-99_-_Machu_Picchu_-_Juin_2009.edit3.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9f/99_-_Machu_Picchu_-_Juin_2009.edit3.jpg",
		"width": 9187,
		"height": 4100,
		"sizeBytes": 31028109,
		"license": "CC BY-SA 3.0",
		"artist": "Martin St-Amant ( S23678 )",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A99_-_Machu_Picchu_-_Juin_2009.edit3.jpg"
	},
	{
		"id": "nat-mountain-03",
		"category": "mountain",
		"title": "منظر جبلي مهيب 3",
		"subtitle": "20090719 Crkva Gospa od Zdravlja Kotor Bay Montenegro",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/20090719_Crkva_Gospa_od_Zdravlja_Kotor_Bay_Montenegro.jpg/960px-20090719_Crkva_Gospa_od_Zdravlja_Kotor_Bay_Montenegro.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/26/20090719_Crkva_Gospa_od_Zdravlja_Kotor_Bay_Montenegro.jpg",
		"width": 4256,
		"height": 2832,
		"sizeBytes": 8443718,
		"license": "CC BY-SA 3.0",
		"artist": "User:Ggia",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A20090719_Crkva_Gospa_od_Zdravlja_Kotor_Bay_Montenegro.jpg"
	},
	{
		"id": "nat-mountain-04",
		"category": "mountain",
		"title": "منظر جبلي مهيب 4",
		"subtitle": "1 tianzishan wulingyuan zhangjiajie 2012",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/1_tianzishan_wulingyuan_zhangjiajie_2012.jpg/960px-1_tianzishan_wulingyuan_zhangjiajie_2012.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/77/1_tianzishan_wulingyuan_zhangjiajie_2012.jpg",
		"width": 8841,
		"height": 4415,
		"sizeBytes": 21819546,
		"license": "CC BY-SA 4.0",
		"artist": "chensiyuan",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A1_tianzishan_wulingyuan_zhangjiajie_2012.jpg"
	},
	{
		"id": "nat-mountain-05",
		"category": "mountain",
		"title": "منظر جبلي مهيب 5",
		"subtitle": "1 zhangjiajie huangshizhai wulingyuan panorama 2012",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/1_zhangjiajie_huangshizhai_wulingyuan_panorama_2012.jpg/960px-1_zhangjiajie_huangshizhai_wulingyuan_panorama_2012.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/62/1_zhangjiajie_huangshizhai_wulingyuan_panorama_2012.jpg",
		"width": 13206,
		"height": 6676,
		"sizeBytes": 53516201,
		"license": "CC BY-SA 4.0",
		"artist": "chensiyuan",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A1_zhangjiajie_huangshizhai_wulingyuan_panorama_2012.jpg"
	},
	{
		"id": "nat-mountain-06",
		"category": "mountain",
		"title": "منظر جبلي مهيب 6",
		"subtitle": "Bali Khila Rajgad Maharashtra",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Bali_Khila_Rajgad_Maharashtra.jpg/960px-Bali_Khila_Rajgad_Maharashtra.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/73/Bali_Khila_Rajgad_Maharashtra.jpg",
		"width": 4746,
		"height": 2471,
		"sizeBytes": 7825673,
		"license": "CC BY 3.0",
		"artist": "Cj.samson",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ABali_Khila_Rajgad_Maharashtra.jpg"
	},
	{
		"id": "nat-mountain-07",
		"category": "mountain",
		"title": "منظر جبلي مهيب 7",
		"subtitle": "01 Gorges du Tarn Roc des Hourtous",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/01_Gorges_du_Tarn_Roc_des_Hourtous.jpg/960px-01_Gorges_du_Tarn_Roc_des_Hourtous.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/54/01_Gorges_du_Tarn_Roc_des_Hourtous.jpg",
		"width": 4288,
		"height": 2848,
		"sizeBytes": 7568232,
		"license": "CC BY-SA 3.0",
		"artist": "Myrabella",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A01_Gorges_du_Tarn_Roc_des_Hourtous.jpg"
	},
	{
		"id": "nat-mountain-08",
		"category": "mountain",
		"title": "منظر جبلي مهيب 8",
		"subtitle": "01 Calanche Piana",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/01_Calanche_Piana.jpg/960px-01_Calanche_Piana.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/01/01_Calanche_Piana.jpg",
		"width": 4032,
		"height": 2636,
		"sizeBytes": 9672893,
		"license": "CC BY-SA 3.0",
		"artist": "Myrabella",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A01_Calanche_Piana.jpg"
	},
	{
		"id": "nat-mountain-09",
		"category": "mountain",
		"title": "منظر جبلي مهيب 9",
		"subtitle": "205kei train in JR Nikko line 02",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/205kei_train_in_JR_Nikko_line_02.JPG/960px-205kei_train_in_JR_Nikko_line_02.JPG",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/81/205kei_train_in_JR_Nikko_line_02.JPG",
		"width": 3872,
		"height": 2592,
		"sizeBytes": 4792243,
		"license": "CC BY-SA 3.0",
		"artist": "Fortew F",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A205kei_train_in_JR_Nikko_line_02.JPG"
	},
	{
		"id": "nat-mountain-10",
		"category": "mountain",
		"title": "منظر جبلي مهيب 10",
		"subtitle": "Afternoon at Tennfjorden, Raftsundet, Hinnøya, Norway, 2015 September",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Afternoon_at_Tennfjorden%2C_Raftsundet%2C_Hinn%C3%B8ya%2C_Norway%2C_2015_September.jpg/960px-Afternoon_at_Tennfjorden%2C_Raftsundet%2C_Hinn%C3%B8ya%2C_Norway%2C_2015_September.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/45/Afternoon_at_Tennfjorden%2C_Raftsundet%2C_Hinn%C3%B8ya%2C_Norway%2C_2015_September.jpg",
		"width": 3600,
		"height": 2400,
		"sizeBytes": 4853738,
		"license": "CC BY-SA 3.0",
		"artist": "Ximonic (Simo Räsänen)",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAfternoon_at_Tennfjorden%2C_Raftsundet%2C_Hinn%C3%B8ya%2C_Norway%2C_2015_September.jpg"
	},
	{
		"id": "nat-mountain-11",
		"category": "mountain",
		"title": "منظر جبلي مهيب 11",
		"subtitle": "Afternoon at Tennfjorden, Raftsundet, Hinnøya, Norway, 2015 September (0",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Afternoon_at_Tennfjorden%2C_Raftsundet%2C_Hinn%C3%B8ya%2C_Norway%2C_2015_September_%2802%29.jpg/960px-Afternoon_at_Tennfjorden%2C_Raftsundet%2C_Hinn%C3%B8ya%2C_Norway%2C_2015_September_%2802%29.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/27/Afternoon_at_Tennfjorden%2C_Raftsundet%2C_Hinn%C3%B8ya%2C_Norway%2C_2015_September_%2802%29.jpg",
		"width": 3600,
		"height": 2398,
		"sizeBytes": 9209232,
		"license": "CC BY-SA 3.0",
		"artist": "Ximonic (Simo Räsänen)",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAfternoon_at_Tennfjorden%2C_Raftsundet%2C_Hinn%C3%B8ya%2C_Norway%2C_2015_September_(02).jpg"
	},
	{
		"id": "nat-mountain-12",
		"category": "mountain",
		"title": "منظر جبلي مهيب 12",
		"subtitle": "Flatirons Sunrise",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Flatirons_Sunrise.jpg/960px-Flatirons_Sunrise.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/74/Flatirons_Sunrise.jpg",
		"width": 6030,
		"height": 3259,
		"sizeBytes": 6374244,
		"license": "CC BY-SA 4.0",
		"artist": "Tyler Cipriani",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AFlatirons_Sunrise.jpg"
	},
	{
		"id": "nat-mountain-13",
		"category": "mountain",
		"title": "منظر جبلي مهيب 13",
		"subtitle": "Beskid Sądecki in winter 2016 05",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Beskid_S%C4%85decki_in_winter_2016_05.jpg/960px-Beskid_S%C4%85decki_in_winter_2016_05.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5f/Beskid_S%C4%85decki_in_winter_2016_05.jpg",
		"width": 4108,
		"height": 2739,
		"sizeBytes": 0xf3c0a2,
		"license": "CC BY-SA 4.0",
		"artist": "Pudelek",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ABeskid_S%C4%85decki_in_winter_2016_05.jpg"
	},
	{
		"id": "nat-mountain-14",
		"category": "mountain",
		"title": "منظر جبلي مهيب 14",
		"subtitle": "Blue Lake in Mount Cook National Park",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Blue_Lake_in_Mount_Cook_National_Park.jpg/960px-Blue_Lake_in_Mount_Cook_National_Park.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/63/Blue_Lake_in_Mount_Cook_National_Park.jpg",
		"width": 4155,
		"height": 2875,
		"sizeBytes": 0xa2bde4,
		"license": "CC BY-SA 4.0",
		"artist": "Krzysztof Golik",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ABlue_Lake_in_Mount_Cook_National_Park.jpg"
	},
	{
		"id": "nat-mountain-15",
		"category": "mountain",
		"title": "منظر جبلي مهيب 15",
		"subtitle": "21-224-5054 NNP Synevyr RB 18",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/21-224-5054_NNP_Synevyr_RB_18.jpg/960px-21-224-5054_NNP_Synevyr_RB_18.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5e/21-224-5054_NNP_Synevyr_RB_18.jpg",
		"width": 6e3,
		"height": 4e3,
		"sizeBytes": 0xf8cd27,
		"license": "CC BY-SA 4.0",
		"artist": "Rbrechko",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A21-224-5054_NNP_Synevyr_RB_18.jpg"
	},
	{
		"id": "nat-river-01",
		"category": "river",
		"title": "شلال ونهر جارٍ 1",
		"subtitle": "Jonathan's Run Falls",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Jonathan%27s_Run_Falls.jpg/960px-Jonathan%27s_Run_Falls.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/ed/Jonathan%27s_Run_Falls.jpg",
		"width": 1600,
		"height": 1200,
		"sizeBytes": 723444,
		"license": "CC BY 2.0",
		"artist": "Hubert Stoffels from Pittsburgh, USA",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AJonathan's_Run_Falls.jpg"
	},
	{
		"id": "nat-river-02",
		"category": "river",
		"title": "شلال ونهر جارٍ 2",
		"subtitle": "Iceland Dettifoss 1972",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Iceland_Dettifoss_1972.jpg/960px-Iceland_Dettifoss_1972.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/03/Iceland_Dettifoss_1972.jpg",
		"width": 1506,
		"height": 2078,
		"sizeBytes": 463501,
		"license": "CC BY-SA 3.0",
		"artist": "Roger McLassus",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AIceland_Dettifoss_1972.jpg"
	},
	{
		"id": "nat-river-03",
		"category": "river",
		"title": "شلال ونهر جارٍ 3",
		"subtitle": "Caracol falls (2 April 2008)",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Caracol_falls_%282_April_2008%29.jpg/960px-Caracol_falls_%282_April_2008%29.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9e/Caracol_falls_%282_April_2008%29.jpg",
		"width": 3872,
		"height": 2592,
		"sizeBytes": 4208763,
		"license": "CC BY-SA 3.0",
		"artist": "Tiago Fioreze",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ACaracol_falls_(2_April_2008).jpg"
	},
	{
		"id": "nat-river-04",
		"category": "river",
		"title": "شلال ونهر جارٍ 4",
		"subtitle": "Horseshoe Falls 2 Mt Field National Park",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Horseshoe_Falls_2_Mt_Field_National_Park.jpg/960px-Horseshoe_Falls_2_Mt_Field_National_Park.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Horseshoe_Falls_2_Mt_Field_National_Park.jpg",
		"width": 1911,
		"height": 1252,
		"sizeBytes": 2161194,
		"license": "CC BY-SA 3.0",
		"artist": "JJ Harrison ( https://www.jjharrison.com.au/ )",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AHorseshoe_Falls_2_Mt_Field_National_Park.jpg"
	},
	{
		"id": "nat-river-05",
		"category": "river",
		"title": "شلال ونهر جارٍ 5",
		"subtitle": "Horseshoe falls fw",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Horseshoe_falls_fw.jpg/960px-Horseshoe_falls_fw.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/cf/Horseshoe_falls_fw.jpg",
		"width": 2e3,
		"height": 1310,
		"sizeBytes": 1194827,
		"license": "CC BY-SA 3.0",
		"artist": "Flying Freddy",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AHorseshoe_falls_fw.jpg"
	},
	{
		"id": "nat-river-06",
		"category": "river",
		"title": "شلال ونهر جارٍ 6",
		"subtitle": "Dangar Falls Dorrigo-retouched-by-karstn",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Dangar_Falls_Dorrigo-retouched-by-karstn.jpg/960px-Dangar_Falls_Dorrigo-retouched-by-karstn.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Dangar_Falls_Dorrigo-retouched-by-karstn.jpg",
		"width": 3238,
		"height": 2168,
		"sizeBytes": 4149125,
		"license": "CC BY-SA 3.0",
		"artist": "Dangar_Falls_Dorrigo.JPG : Siantar derivative work: kaʁstn Disk / Cat",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ADangar_Falls_Dorrigo-retouched-by-karstn.jpg"
	},
	{
		"id": "nat-river-07",
		"category": "river",
		"title": "شلال ونهر جارٍ 7",
		"subtitle": "Goðafoss July 2014",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Go%C3%B0afoss_July_2014.JPG/960px-Go%C3%B0afoss_July_2014.JPG",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/07/Go%C3%B0afoss_July_2014.JPG",
		"width": 5557,
		"height": 3261,
		"sizeBytes": 0xd925e3,
		"license": "CC BY-SA 4.0",
		"artist": "Martin Falbisoner",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AGo%C3%B0afoss_July_2014.JPG"
	},
	{
		"id": "nat-river-08",
		"category": "river",
		"title": "شلال ونهر جارٍ 8",
		"subtitle": "Gullfoss, Suðurland, Islandia, 2014-08-16, DD 119",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Gullfoss%2C_Su%C3%B0urland%2C_Islandia%2C_2014-08-16%2C_DD_119.JPG/960px-Gullfoss%2C_Su%C3%B0urland%2C_Islandia%2C_2014-08-16%2C_DD_119.JPG",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/81/Gullfoss%2C_Su%C3%B0urland%2C_Islandia%2C_2014-08-16%2C_DD_119.JPG",
		"width": 5161,
		"height": 3441,
		"sizeBytes": 8977370,
		"license": "CC BY-SA 4.0",
		"artist": "Diego Delso",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AGullfoss%2C_Su%C3%B0urland%2C_Islandia%2C_2014-08-16%2C_DD_119.JPG"
	},
	{
		"id": "nat-river-09",
		"category": "river",
		"title": "شلال ونهر جارٍ 9",
		"subtitle": "Gullfoss, Suðurland, Islandia, 2014-08-16, DD 123",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Gullfoss%2C_Su%C3%B0urland%2C_Islandia%2C_2014-08-16%2C_DD_123.JPG/960px-Gullfoss%2C_Su%C3%B0urland%2C_Islandia%2C_2014-08-16%2C_DD_123.JPG",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/89/Gullfoss%2C_Su%C3%B0urland%2C_Islandia%2C_2014-08-16%2C_DD_123.JPG",
		"width": 5390,
		"height": 3329,
		"sizeBytes": 7201485,
		"license": "CC BY-SA 4.0",
		"artist": "Diego Delso",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AGullfoss%2C_Su%C3%B0urland%2C_Islandia%2C_2014-08-16%2C_DD_123.JPG"
	},
	{
		"id": "nat-river-10",
		"category": "river",
		"title": "شلال ونهر جارٍ 10",
		"subtitle": "Hopetoun falls",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Hopetoun_falls.jpg/960px-Hopetoun_falls.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/36/Hopetoun_falls.jpg",
		"width": 3072,
		"height": 2048,
		"sizeBytes": 2954043,
		"license": "CC BY-SA 3.0",
		"artist": "Diliff",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AHopetoun_falls.jpg"
	},
	{
		"id": "nat-river-11",
		"category": "river",
		"title": "شلال ونهر جارٍ 11",
		"subtitle": "Bergtocht van Gimillan (1805m.) naar Colle Tsa Sètse in Cogne Valley (It",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Bergtocht_van_Gimillan_%281805m.%29_naar_Colle_Tsa_S%C3%A8tse_in_Cogne_Valley_%28Itali%C3%AB%29._Waterval_boven_Gimillan_gedeeltelijk_in_de_mist_03.jpg/960px-Bergtocht_van_Gimillan_%281805m.%29_naar_Colle_Tsa_S%C3%A8tse_in_Cogne_Valley_%28Itali%C3%AB%29._Waterval_boven_Gimillan_gedeeltelijk_in_de_mist_03.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b0/Bergtocht_van_Gimillan_%281805m.%29_naar_Colle_Tsa_S%C3%A8tse_in_Cogne_Valley_%28Itali%C3%AB%29._Waterval_boven_Gimillan_gedeeltelijk_in_de_mist_03.jpg",
		"width": 5062,
		"height": 2724,
		"sizeBytes": 0xc436f1,
		"license": "CC BY-SA 4.0",
		"artist": "Dominicus Johannes Bergsma",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ABergtocht_van_Gimillan_(1805m.)_naar_Colle_Tsa_S%C3%A8tse_in_Cogne_Valley_(Itali%C3%AB)._Waterval_boven_Gimillan_gedeeltelijk_in_de_mist_03.jpg"
	},
	{
		"id": "nat-river-12",
		"category": "river",
		"title": "شلال ونهر جارٍ 12",
		"subtitle": "Chapada dos Veadeiros 18",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Chapada_dos_Veadeiros_18.jpg/960px-Chapada_dos_Veadeiros_18.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/80/Chapada_dos_Veadeiros_18.jpg",
		"width": 3464,
		"height": 2309,
		"sizeBytes": 5821739,
		"license": "CC BY 3.0 br",
		"artist": "Marcelo Camargo/Agência Brasil",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AChapada_dos_Veadeiros_18.jpg"
	},
	{
		"id": "nat-river-13",
		"category": "river",
		"title": "شلال ونهر جارٍ 13",
		"subtitle": "Iceland - 2017-02-22 - Gullfoss - 3684",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Iceland_-_2017-02-22_-_Gullfoss_-_3684.jpg/960px-Iceland_-_2017-02-22_-_Gullfoss_-_3684.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Iceland_-_2017-02-22_-_Gullfoss_-_3684.jpg",
		"width": 5054,
		"height": 3159,
		"sizeBytes": 0x98e3e5,
		"license": "CC BY 4.0",
		"artist": "Pierre-Selim Huard",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AIceland_-_2017-02-22_-_Gullfoss_-_3684.jpg"
	},
	{
		"id": "nat-river-14",
		"category": "river",
		"title": "شلال ونهر جارٍ 14",
		"subtitle": "Maid of the Mist VII approaching the Horseshoe Falls, West view 20170418",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Maid_of_the_Mist_VII_approaching_the_Horseshoe_Falls%2C_West_view_20170418_1.jpg/960px-Maid_of_the_Mist_VII_approaching_the_Horseshoe_Falls%2C_West_view_20170418_1.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Maid_of_the_Mist_VII_approaching_the_Horseshoe_Falls%2C_West_view_20170418_1.jpg",
		"width": 6262,
		"height": 4473,
		"sizeBytes": 6344796,
		"license": "CC BY-SA 4.0",
		"artist": "DXR",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AMaid_of_the_Mist_VII_approaching_the_Horseshoe_Falls%2C_West_view_20170418_1.jpg"
	},
	{
		"id": "nat-river-15",
		"category": "river",
		"title": "شلال ونهر جارٍ 15",
		"subtitle": "Montmorency waterfall, Québec, Québec",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Montmorency_waterfall%2C_Qu%C3%A9bec%2C_Qu%C3%A9bec.jpg/960px-Montmorency_waterfall%2C_Qu%C3%A9bec%2C_Qu%C3%A9bec.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/17/Montmorency_waterfall%2C_Qu%C3%A9bec%2C_Qu%C3%A9bec.jpg",
		"width": 13524,
		"height": 7022,
		"sizeBytes": 52540963,
		"license": "CC BY-SA 4.0",
		"artist": "Wilfredo Rodríguez (Wilfredor)",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AMontmorency_waterfall%2C_Qu%C3%A9bec%2C_Qu%C3%A9bec.jpg"
	},
	{
		"id": "nat-lake-01",
		"category": "lake",
		"title": "بحيرة هادئة صافية 1",
		"subtitle": "Gentau Pic du Midi Ossau",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Gentau_Pic_du_Midi_Ossau.jpg/960px-Gentau_Pic_du_Midi_Ossau.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/ab/Gentau_Pic_du_Midi_Ossau.jpg",
		"width": 4154,
		"height": 2717,
		"sizeBytes": 8120429,
		"license": "CC BY-SA 3.0",
		"artist": "Myrabella",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AGentau_Pic_du_Midi_Ossau.jpg"
	},
	{
		"id": "nat-lake-02",
		"category": "lake",
		"title": "بحيرة هادئة صافية 2",
		"subtitle": "Eilean Donan Castle, Scotland - Jan 2011",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Eilean_Donan_Castle%2C_Scotland_-_Jan_2011.jpg/960px-Eilean_Donan_Castle%2C_Scotland_-_Jan_2011.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/67/Eilean_Donan_Castle%2C_Scotland_-_Jan_2011.jpg",
		"width": 6980,
		"height": 4108,
		"sizeBytes": 7293732,
		"license": "CC BY-SA 3.0",
		"artist": "Diliff",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AEilean_Donan_Castle%2C_Scotland_-_Jan_2011.jpg"
	},
	{
		"id": "nat-lake-03",
		"category": "lake",
		"title": "بحيرة هادئة صافية 3",
		"subtitle": "2011-08-01 10-31-42 Switzerland Segl-Maria",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/2011-08-01_10-31-42_Switzerland_Segl-Maria.jpg/960px-2011-08-01_10-31-42_Switzerland_Segl-Maria.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/99/2011-08-01_10-31-42_Switzerland_Segl-Maria.jpg",
		"width": 4221,
		"height": 2803,
		"sizeBytes": 2820668,
		"license": "CC BY-SA 3.0",
		"artist": "Hansueli Krapf This file was uploaded with Commonist .",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A2011-08-01_10-31-42_Switzerland_Segl-Maria.jpg"
	},
	{
		"id": "nat-lake-04",
		"category": "lake",
		"title": "بحيرة هادئة صافية 4",
		"subtitle": "Barrou Neighbourhood, Étang de Thau, Sète 01",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Barrou_Neighbourhood%2C_%C3%89tang_de_Thau%2C_S%C3%A8te_01.jpg/960px-Barrou_Neighbourhood%2C_%C3%89tang_de_Thau%2C_S%C3%A8te_01.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c4/Barrou_Neighbourhood%2C_%C3%89tang_de_Thau%2C_S%C3%A8te_01.jpg",
		"width": 5453,
		"height": 3408,
		"sizeBytes": 0xf98aca,
		"license": "CC BY-SA 3.0",
		"artist": "Christian Ferrer",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ABarrou_Neighbourhood%2C_%C3%89tang_de_Thau%2C_S%C3%A8te_01.jpg"
	},
	{
		"id": "nat-lake-05",
		"category": "lake",
		"title": "بحيرة هادئة صافية 5",
		"subtitle": "2014 Paczków, staw",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/2014_Paczk%C3%B3w%2C_staw.jpg/960px-2014_Paczk%C3%B3w%2C_staw.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/cf/2014_Paczk%C3%B3w%2C_staw.jpg",
		"width": 3532,
		"height": 2120,
		"sizeBytes": 4198064,
		"license": "CC BY-SA 3.0",
		"artist": "Jacek Halicki",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A2014_Paczk%C3%B3w%2C_staw.jpg"
	},
	{
		"id": "nat-lake-06",
		"category": "lake",
		"title": "بحيرة هادئة صافية 6",
		"subtitle": "Building of the Salins de Frontignan 14",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Building_of_the_Salins_de_Frontignan_14.jpg/960px-Building_of_the_Salins_de_Frontignan_14.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8c/Building_of_the_Salins_de_Frontignan_14.jpg",
		"width": 7319,
		"height": 3922,
		"sizeBytes": 31364730,
		"license": "CC BY 4.0",
		"artist": "Christian Ferrer",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ABuilding_of_the_Salins_de_Frontignan_14.jpg"
	},
	{
		"id": "nat-lake-07",
		"category": "lake",
		"title": "بحيرة هادئة صافية 7",
		"subtitle": "Dolina Baryczy 1",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Dolina_Baryczy_1.jpg/960px-Dolina_Baryczy_1.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/26/Dolina_Baryczy_1.jpg",
		"width": 6016,
		"height": 4016,
		"sizeBytes": 0xba264e,
		"license": "CC BY-SA 3.0 pl",
		"artist": "Bartosz Dworski",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ADolina_Baryczy_1.jpg"
	},
	{
		"id": "nat-lake-08",
		"category": "lake",
		"title": "بحيرة هادئة صافية 8",
		"subtitle": "Buckow Maerkische Schweiz 08-2015 img5",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Buckow_Maerkische_Schweiz_08-2015_img5.jpg/960px-Buckow_Maerkische_Schweiz_08-2015_img5.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4a/Buckow_Maerkische_Schweiz_08-2015_img5.jpg",
		"width": 5379,
		"height": 3026,
		"sizeBytes": 5258082,
		"license": "CC BY-SA 3.0",
		"artist": "A.Savin",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ABuckow_Maerkische_Schweiz_08-2015_img5.jpg"
	},
	{
		"id": "nat-lake-09",
		"category": "lake",
		"title": "بحيرة هادئة صافية 9",
		"subtitle": "Dülmen, Wildpark -- 2015 -- 8894-8",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/D%C3%BClmen%2C_Wildpark_--_2015_--_8894-8.jpg/960px-D%C3%BClmen%2C_Wildpark_--_2015_--_8894-8.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/04/D%C3%BClmen%2C_Wildpark_--_2015_--_8894-8.jpg",
		"width": 5495,
		"height": 3670,
		"sizeBytes": 20652986,
		"license": "CC BY-SA 4.0",
		"artist": "Dietmar Rabich",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AD%C3%BClmen%2C_Wildpark_--_2015_--_8894-8.jpg"
	},
	{
		"id": "nat-lake-10",
		"category": "lake",
		"title": "بحيرة هادئة صافية 10",
		"subtitle": "2015 Spullersee im Lechquellengebirge",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/2015_Spullersee_im_Lechquellengebirge.jpg/960px-2015_Spullersee_im_Lechquellengebirge.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/db/2015_Spullersee_im_Lechquellengebirge.jpg",
		"width": 7360,
		"height": 4072,
		"sizeBytes": 30447158,
		"license": "CC BY-SA 3.0 at",
		"artist": "Feel free to use my photos, but please mention me as the author and if you want ",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A2015_Spullersee_im_Lechquellengebirge.jpg"
	},
	{
		"id": "nat-lake-11",
		"category": "lake",
		"title": "بحيرة هادئة صافية 11",
		"subtitle": "Dülmen, Kirchspiel, Oedlerteich -- 2016 -- 1932",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/D%C3%BClmen%2C_Kirchspiel%2C_Oedlerteich_--_2016_--_1932.jpg/960px-D%C3%BClmen%2C_Kirchspiel%2C_Oedlerteich_--_2016_--_1932.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f8/D%C3%BClmen%2C_Kirchspiel%2C_Oedlerteich_--_2016_--_1932.jpg",
		"width": 5472,
		"height": 3648,
		"sizeBytes": 0xd61809,
		"license": "CC BY-SA 4.0",
		"artist": "Dietmar Rabich",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AD%C3%BClmen%2C_Kirchspiel%2C_Oedlerteich_--_2016_--_1932.jpg"
	},
	{
		"id": "nat-lake-12",
		"category": "lake",
		"title": "بحيرة هادئة صافية 12",
		"subtitle": "Dülmen, Kirchspiel, Oedlerteich -- 2016 -- 1949",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/D%C3%BClmen%2C_Kirchspiel%2C_Oedlerteich_--_2016_--_1949.jpg/960px-D%C3%BClmen%2C_Kirchspiel%2C_Oedlerteich_--_2016_--_1949.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/be/D%C3%BClmen%2C_Kirchspiel%2C_Oedlerteich_--_2016_--_1949.jpg",
		"width": 5472,
		"height": 3648,
		"sizeBytes": 0xb23e5d,
		"license": "CC BY-SA 4.0",
		"artist": "Dietmar Rabich",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AD%C3%BClmen%2C_Kirchspiel%2C_Oedlerteich_--_2016_--_1949.jpg"
	},
	{
		"id": "nat-lake-13",
		"category": "lake",
		"title": "بحيرة هادئة صافية 13",
		"subtitle": "Dülmen, Buldern, Schloss Buldern -- 2015 -- 0040-4",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/D%C3%BClmen%2C_Buldern%2C_Schloss_Buldern_--_2015_--_0040-4.jpg/960px-D%C3%BClmen%2C_Buldern%2C_Schloss_Buldern_--_2015_--_0040-4.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/4/4c/D%C3%BClmen%2C_Buldern%2C_Schloss_Buldern_--_2015_--_0040-4.jpg",
		"width": 5457,
		"height": 3638,
		"sizeBytes": 0xb72fba,
		"license": "CC BY-SA 4.0",
		"artist": "Dietmar Rabich",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AD%C3%BClmen%2C_Buldern%2C_Schloss_Buldern_--_2015_--_0040-4.jpg"
	},
	{
		"id": "nat-lake-14",
		"category": "lake",
		"title": "بحيرة هادئة صافية 14",
		"subtitle": "Aurora amazônica no Lago do Cuniã",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Aurora_amaz%C3%B4nica_no_Lago_do_Cuni%C3%A3.jpg/960px-Aurora_amaz%C3%B4nica_no_Lago_do_Cuni%C3%A3.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a0/Aurora_amaz%C3%B4nica_no_Lago_do_Cuni%C3%A3.jpg",
		"width": 5205,
		"height": 3031,
		"sizeBytes": 3341248,
		"license": "CC BY-SA 4.0",
		"artist": "RodrigoErse",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAurora_amaz%C3%B4nica_no_Lago_do_Cuni%C3%A3.jpg"
	},
	{
		"id": "nat-lake-15",
		"category": "lake",
		"title": "بحيرة هادئة صافية 15",
		"subtitle": "Breil-Brigels. (actm) 02",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Breil-Brigels._%28actm%29_02.jpg/960px-Breil-Brigels._%28actm%29_02.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fa/Breil-Brigels._%28actm%29_02.jpg",
		"width": 5138,
		"height": 2976,
		"sizeBytes": 9832260,
		"license": "CC BY-SA 4.0",
		"artist": "Agnes Monkelbaan",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ABreil-Brigels._(actm)_02.jpg"
	},
	{
		"id": "nat-forest-01",
		"category": "forest",
		"title": "غابة خضراء كثيفة 1",
		"subtitle": "Birchwood Slavnoe 2012 G1",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Birchwood_Slavnoe_2012_G1.jpg/960px-Birchwood_Slavnoe_2012_G1.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a0/Birchwood_Slavnoe_2012_G1.jpg",
		"width": 5184,
		"height": 3456,
		"sizeBytes": 0x9d7386,
		"license": "Public domain",
		"artist": "George Chernilevsky",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ABirchwood_Slavnoe_2012_G1.jpg"
	},
	{
		"id": "nat-forest-02",
		"category": "forest",
		"title": "غابة خضراء كثيفة 2",
		"subtitle": "Meenikunno maastikukaiteala",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Meenikunno_maastikukaiteala.jpg/960px-Meenikunno_maastikukaiteala.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5b/Meenikunno_maastikukaiteala.jpg",
		"width": 3200,
		"height": 1778,
		"sizeBytes": 6065063,
		"license": "CC BY-SA 3.0",
		"artist": "Ruta Badina",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AMeenikunno_maastikukaiteala.jpg"
	},
	{
		"id": "nat-forest-03",
		"category": "forest",
		"title": "غابة خضراء كثيفة 3",
		"subtitle": "Dülmen, Umland -- 2014 -- 7056",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/D%C3%BClmen%2C_Umland_--_2014_--_7056.jpg/960px-D%C3%BClmen%2C_Umland_--_2014_--_7056.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/76/D%C3%BClmen%2C_Umland_--_2014_--_7056.jpg",
		"width": 5184,
		"height": 3456,
		"sizeBytes": 0xb43e5b,
		"license": "CC BY-SA 4.0",
		"artist": "Dietmar Rabich",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AD%C3%BClmen%2C_Umland_--_2014_--_7056.jpg"
	},
	{
		"id": "nat-forest-04",
		"category": "forest",
		"title": "غابة خضراء كثيفة 4",
		"subtitle": "Dülmen, Naturschutzgebiet -Am Enteborn- -- 2014 -- 0202",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/D%C3%BClmen%2C_Naturschutzgebiet_-Am_Enteborn-_--_2014_--_0202.jpg/960px-D%C3%BClmen%2C_Naturschutzgebiet_-Am_Enteborn-_--_2014_--_0202.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/34/D%C3%BClmen%2C_Naturschutzgebiet_-Am_Enteborn-_--_2014_--_0202.jpg",
		"width": 5110,
		"height": 3482,
		"sizeBytes": 21195745,
		"license": "CC BY-SA 4.0",
		"artist": "Dietmar Rabich",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AD%C3%BClmen%2C_Naturschutzgebiet_-Am_Enteborn-_--_2014_--_0202.jpg"
	},
	{
		"id": "nat-forest-05",
		"category": "forest",
		"title": "غابة خضراء كثيفة 5",
		"subtitle": "Karula vaade",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Karula_vaade.jpg/960px-Karula_vaade.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fb/Karula_vaade.jpg",
		"width": 3557,
		"height": 2002,
		"sizeBytes": 3973731,
		"license": "CC BY-SA 3.0 ee",
		"artist": "Amadvr",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AKarula_vaade.jpg"
	},
	{
		"id": "nat-forest-06",
		"category": "forest",
		"title": "غابة خضراء كثيفة 6",
		"subtitle": "2014 Park w Kłodzku",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/2014_Park_w_K%C5%82odzku.jpg/960px-2014_Park_w_K%C5%82odzku.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8f/2014_Park_w_K%C5%82odzku.jpg",
		"width": 4001,
		"height": 2619,
		"sizeBytes": 0xb12f2d,
		"license": "CC BY-SA 4.0",
		"artist": "Jacek Halicki",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A2014_Park_w_K%C5%82odzku.jpg"
	},
	{
		"id": "nat-forest-07",
		"category": "forest",
		"title": "غابة خضراء كثيفة 7",
		"subtitle": "Dülmen, Göversheide -- 2015 -- 7718-22",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/D%C3%BClmen%2C_G%C3%B6versheide_--_2015_--_7718-22.jpg/960px-D%C3%BClmen%2C_G%C3%B6versheide_--_2015_--_7718-22.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/36/D%C3%BClmen%2C_G%C3%B6versheide_--_2015_--_7718-22.jpg",
		"width": 3098,
		"height": 4130,
		"sizeBytes": 0xca0dec,
		"license": "CC BY-SA 4.0",
		"artist": "Dietmar Rabich",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AD%C3%BClmen%2C_G%C3%B6versheide_--_2015_--_7718-22.jpg"
	},
	{
		"id": "nat-forest-08",
		"category": "forest",
		"title": "غابة خضراء كثيفة 8",
		"subtitle": "Bergtocht van Gimillan (1805m.) naar Colle Tsa Sètse in Cogne Valley (It",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Bergtocht_van_Gimillan_%281805m.%29_naar_Colle_Tsa_S%C3%A8tse_in_Cogne_Valley_%28Itali%C3%AB%29._Zicht_op_de_omringende_alpen_01.jpg/960px-Bergtocht_van_Gimillan_%281805m.%29_naar_Colle_Tsa_S%C3%A8tse_in_Cogne_Valley_%28Itali%C3%AB%29._Zicht_op_de_omringende_alpen_01.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/39/Bergtocht_van_Gimillan_%281805m.%29_naar_Colle_Tsa_S%C3%A8tse_in_Cogne_Valley_%28Itali%C3%AB%29._Zicht_op_de_omringende_alpen_01.jpg",
		"width": 5183,
		"height": 3107,
		"sizeBytes": 0xb0e4e7,
		"license": "CC BY-SA 4.0",
		"artist": "Dominicus Johannes Bergsma",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ABergtocht_van_Gimillan_(1805m.)_naar_Colle_Tsa_S%C3%A8tse_in_Cogne_Valley_(Itali%C3%AB)._Zicht_op_de_omringende_alpen_01.jpg"
	},
	{
		"id": "nat-forest-09",
		"category": "forest",
		"title": "غابة خضراء كثيفة 9",
		"subtitle": "Dülmen, Börnste, Waldweg -- 2015 -- 4649",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/D%C3%BClmen%2C_B%C3%B6rnste%2C_Waldweg_--_2015_--_4649.jpg/960px-D%C3%BClmen%2C_B%C3%B6rnste%2C_Waldweg_--_2015_--_4649.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/ef/D%C3%BClmen%2C_B%C3%B6rnste%2C_Waldweg_--_2015_--_4649.jpg",
		"width": 4645,
		"height": 2879,
		"sizeBytes": 0xc18b3c,
		"license": "CC BY-SA 4.0",
		"artist": "Dietmar Rabich",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AD%C3%BClmen%2C_B%C3%B6rnste%2C_Waldweg_--_2015_--_4649.jpg"
	},
	{
		"id": "nat-forest-10",
		"category": "forest",
		"title": "غابة خضراء كثيفة 10",
		"subtitle": "Forested hills in Lysekil in fog - B&W",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Forested_hills_in_Lysekil_in_fog_-_B%26W.jpg/960px-Forested_hills_in_Lysekil_in_fog_-_B%26W.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Forested_hills_in_Lysekil_in_fog_-_B%26W.jpg",
		"width": 4699,
		"height": 2244,
		"sizeBytes": 4534096,
		"license": "CC BY-SA 4.0",
		"artist": "W.carter",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AForested_hills_in_Lysekil_in_fog_-_B%26W.jpg"
	},
	{
		"id": "nat-forest-11",
		"category": "forest",
		"title": "غابة خضراء كثيفة 11",
		"subtitle": "Dülmen, Kirchspiel, Bauerschaft Börnste -- 2017 -- 6919",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/D%C3%BClmen%2C_Kirchspiel%2C_Bauerschaft_B%C3%B6rnste_--_2017_--_6919.jpg/960px-D%C3%BClmen%2C_Kirchspiel%2C_Bauerschaft_B%C3%B6rnste_--_2017_--_6919.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a2/D%C3%BClmen%2C_Kirchspiel%2C_Bauerschaft_B%C3%B6rnste_--_2017_--_6919.jpg",
		"width": 5760,
		"height": 3840,
		"sizeBytes": 25167003,
		"license": "CC BY-SA 4.0",
		"artist": "Dietmar Rabich",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AD%C3%BClmen%2C_Kirchspiel%2C_Bauerschaft_B%C3%B6rnste_--_2017_--_6919.jpg"
	},
	{
		"id": "nat-forest-12",
		"category": "forest",
		"title": "غابة خضراء كثيفة 12",
		"subtitle": "Bruderwald-Herbst-026375",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Bruderwald-Herbst-026375.jpg/960px-Bruderwald-Herbst-026375.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Bruderwald-Herbst-026375.jpg",
		"width": 3456,
		"height": 4608,
		"sizeBytes": 0xe273aa,
		"license": "CC BY-SA 4.0",
		"artist": "Ermell",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ABruderwald-Herbst-026375.jpg"
	},
	{
		"id": "nat-forest-13",
		"category": "forest",
		"title": "غابة خضراء كثيفة 13",
		"subtitle": "Beech and ferns in Gullmarsskogen",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Beech_and_ferns_in_Gullmarsskogen.jpg/960px-Beech_and_ferns_in_Gullmarsskogen.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/bb/Beech_and_ferns_in_Gullmarsskogen.jpg",
		"width": 5472,
		"height": 3648,
		"sizeBytes": 19350949,
		"license": "CC0",
		"artist": "W.carter",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ABeech_and_ferns_in_Gullmarsskogen.jpg"
	},
	{
		"id": "nat-forest-14",
		"category": "forest",
		"title": "غابة خضراء كثيفة 14",
		"subtitle": "Bothe-Napa Valley State Park (01811)",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Bothe-Napa_Valley_State_Park_%2801811%29.jpg/960px-Bothe-Napa_Valley_State_Park_%2801811%29.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/1a/Bothe-Napa_Valley_State_Park_%2801811%29.jpg",
		"width": 4484,
		"height": 3363,
		"sizeBytes": 0xea4471,
		"license": "CC BY-SA 4.0",
		"artist": "Rhododendrites",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ABothe-Napa_Valley_State_Park_(01811).jpg"
	},
	{
		"id": "nat-forest-15",
		"category": "forest",
		"title": "غابة خضراء كثيفة 15",
		"subtitle": "Bilberry bush and moss in Gullmarsskogen ravine",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Bilberry_bush_and_moss_in_Gullmarsskogen_ravine.jpg/960px-Bilberry_bush_and_moss_in_Gullmarsskogen_ravine.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/2/2a/Bilberry_bush_and_moss_in_Gullmarsskogen_ravine.jpg",
		"width": 4363,
		"height": 2909,
		"sizeBytes": 0xa73c40,
		"license": "CC0",
		"artist": "W.carter",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ABilberry_bush_and_moss_in_Gullmarsskogen_ravine.jpg"
	},
	{
		"id": "nat-sky-01",
		"category": "sky",
		"title": "سماء وسحب وغروب 1",
		"subtitle": "Helkivad ööpilved Kuresoo kohal",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Helkivad_%C3%B6%C3%B6pilved_Kuresoo_kohal.jpg/960px-Helkivad_%C3%B6%C3%B6pilved_Kuresoo_kohal.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3f/Helkivad_%C3%B6%C3%B6pilved_Kuresoo_kohal.jpg",
		"width": 3402,
		"height": 2261,
		"sizeBytes": 2856489,
		"license": "CC BY-SA 4.0",
		"artist": "Martin Koitmäe [1]",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AHelkivad_%C3%B6%C3%B6pilved_Kuresoo_kohal.jpg"
	},
	{
		"id": "nat-sky-02",
		"category": "sky",
		"title": "سماء وسحب وغروب 2",
		"subtitle": "Luhasoo",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Luhasoo.jpg/960px-Luhasoo.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/61/Luhasoo.jpg",
		"width": 2362,
		"height": 1181,
		"sizeBytes": 2362129,
		"license": "CC BY-SA 3.0",
		"artist": "Martin Mark",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ALuhasoo.jpg"
	},
	{
		"id": "nat-sky-03",
		"category": "sky",
		"title": "سماء وسحب وغروب 3",
		"subtitle": "Buff Theatre SPB 01",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Buff_Theatre_SPB_01.jpg/960px-Buff_Theatre_SPB_01.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Buff_Theatre_SPB_01.jpg",
		"width": 3800,
		"height": 2479,
		"sizeBytes": 6484131,
		"license": "CC BY-SA 4.0",
		"artist": "Florstein ( Telegram: WikiPhoto.Space )",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ABuff_Theatre_SPB_01.jpg"
	},
	{
		"id": "nat-sky-04",
		"category": "sky",
		"title": "سماء وسحب وغروب 4",
		"subtitle": "Bergtocht van Gimillan (1805m.) naar Colle Tsa Sètse in Cogne Valley (It",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Bergtocht_van_Gimillan_%281805m.%29_naar_Colle_Tsa_S%C3%A8tse_in_Cogne_Valley_%28Itali%C3%AB%29._Zicht_op_de_omringende_alpentoppen_van_Gran_Paradiso_09.jpg/960px-Bergtocht_van_Gimillan_%281805m.%29_naar_Colle_Tsa_S%C3%A8tse_in_Cogne_Valley_%28Itali%C3%AB%29._Zicht_op_de_omringende_alpentoppen_van_Gran_Paradiso_09.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/9/97/Bergtocht_van_Gimillan_%281805m.%29_naar_Colle_Tsa_S%C3%A8tse_in_Cogne_Valley_%28Itali%C3%AB%29._Zicht_op_de_omringende_alpentoppen_van_Gran_Paradiso_09.jpg",
		"width": 5184,
		"height": 2527,
		"sizeBytes": 7416472,
		"license": "CC BY-SA 4.0",
		"artist": "Dominicus Johannes Bergsma",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ABergtocht_van_Gimillan_(1805m.)_naar_Colle_Tsa_S%C3%A8tse_in_Cogne_Valley_(Itali%C3%AB)._Zicht_op_de_omringende_alpentoppen_van_Gran_Paradiso_09.jpg"
	},
	{
		"id": "nat-sky-05",
		"category": "sky",
		"title": "سماء وسحب وغروب 5",
		"subtitle": "Lüdinghausen, Berenbrock, Dortmund-Ems-Kanal (an der Kreisstraße 23) -- ",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/L%C3%BCdinghausen%2C_Berenbrock%2C_Dortmund-Ems-Kanal_%28an_der_Kreisstra%C3%9Fe_23%29_--_2015_--_4668-70.jpg/960px-L%C3%BCdinghausen%2C_Berenbrock%2C_Dortmund-Ems-Kanal_%28an_der_Kreisstra%C3%9Fe_23%29_--_2015_--_4668-70.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/6/69/L%C3%BCdinghausen%2C_Berenbrock%2C_Dortmund-Ems-Kanal_%28an_der_Kreisstra%C3%9Fe_23%29_--_2015_--_4668-70.jpg",
		"width": 5194,
		"height": 2922,
		"sizeBytes": 5270083,
		"license": "CC BY-SA 4.0",
		"artist": "Dietmar Rabich",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AL%C3%BCdinghausen%2C_Berenbrock%2C_Dortmund-Ems-Kanal_(an_der_Kreisstra%C3%9Fe_23)_--_2015_--_4668-70.jpg"
	},
	{
		"id": "nat-sky-06",
		"category": "sky",
		"title": "سماء وسحب وغروب 6",
		"subtitle": "Haltern am See, Westruper Heide -- 2015 -- 7965-9",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Haltern_am_See%2C_Westruper_Heide_--_2015_--_7965-9.jpg/960px-Haltern_am_See%2C_Westruper_Heide_--_2015_--_7965-9.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Haltern_am_See%2C_Westruper_Heide_--_2015_--_7965-9.jpg",
		"width": 5462,
		"height": 3647,
		"sizeBytes": 0xec5a17,
		"license": "CC BY-SA 4.0",
		"artist": "Dietmar Rabich",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AHaltern_am_See%2C_Westruper_Heide_--_2015_--_7965-9.jpg"
	},
	{
		"id": "nat-sky-07",
		"category": "sky",
		"title": "سماء وسحب وغروب 7",
		"subtitle": "Haltern am See, Westruper Heide -- 2015 -- 7985-9",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Haltern_am_See%2C_Westruper_Heide_--_2015_--_7985-9.jpg/960px-Haltern_am_See%2C_Westruper_Heide_--_2015_--_7985-9.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d0/Haltern_am_See%2C_Westruper_Heide_--_2015_--_7985-9.jpg",
		"width": 5467,
		"height": 3650,
		"sizeBytes": 0x98de27,
		"license": "CC BY-SA 4.0",
		"artist": "Dietmar Rabich",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AHaltern_am_See%2C_Westruper_Heide_--_2015_--_7985-9.jpg"
	},
	{
		"id": "nat-sky-08",
		"category": "sky",
		"title": "سماء وسحب وغروب 8",
		"subtitle": "Iridescent clouds during snowfall 1",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Iridescent_clouds_during_snowfall_1.jpg/960px-Iridescent_clouds_during_snowfall_1.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/13/Iridescent_clouds_during_snowfall_1.jpg",
		"width": 4864,
		"height": 3648,
		"sizeBytes": 8236277,
		"license": "CC BY-SA 4.0",
		"artist": "W.carter",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AIridescent_clouds_during_snowfall_1.jpg"
	},
	{
		"id": "nat-sky-09",
		"category": "sky",
		"title": "سماء وسحب وغروب 9",
		"subtitle": "Lübeck, Historische Gerichtslaube -- 2017 -- 0476",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/L%C3%BCbeck%2C_Historische_Gerichtslaube_--_2017_--_0476.jpg/960px-L%C3%BCbeck%2C_Historische_Gerichtslaube_--_2017_--_0476.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/51/L%C3%BCbeck%2C_Historische_Gerichtslaube_--_2017_--_0476.jpg",
		"width": 5229,
		"height": 3486,
		"sizeBytes": 9617977,
		"license": "CC BY-SA 4.0",
		"artist": "Dietmar Rabich",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AL%C3%BCbeck%2C_Historische_Gerichtslaube_--_2017_--_0476.jpg"
	},
	{
		"id": "nat-sky-10",
		"category": "sky",
		"title": "سماء وسحب وغروب 10",
		"subtitle": "Bonn, Post-Tower -- 2017 -- 2128 (bw)",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Bonn%2C_Post-Tower_--_2017_--_2128_%28bw%29.jpg/960px-Bonn%2C_Post-Tower_--_2017_--_2128_%28bw%29.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Bonn%2C_Post-Tower_--_2017_--_2128_%28bw%29.jpg",
		"width": 5472,
		"height": 3648,
		"sizeBytes": 7165273,
		"license": "CC BY-SA 4.0",
		"artist": "Dietmar Rabich",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ABonn%2C_Post-Tower_--_2017_--_2128_(bw).jpg"
	},
	{
		"id": "nat-sky-11",
		"category": "sky",
		"title": "سماء وسحب وغروب 11",
		"subtitle": "Dülmen, Dernekamp, Mini Hatch Cooper -- 2018 -- 1545-51",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/D%C3%BClmen%2C_Dernekamp%2C_Mini_Hatch_Cooper_--_2018_--_1545-51.jpg/960px-D%C3%BClmen%2C_Dernekamp%2C_Mini_Hatch_Cooper_--_2018_--_1545-51.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/14/D%C3%BClmen%2C_Dernekamp%2C_Mini_Hatch_Cooper_--_2018_--_1545-51.jpg",
		"width": 6719,
		"height": 4479,
		"sizeBytes": 0xfcc3dc,
		"license": "CC BY-SA 4.0",
		"artist": "Dietmar Rabich",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AD%C3%BClmen%2C_Dernekamp%2C_Mini_Hatch_Cooper_--_2018_--_1545-51.jpg"
	},
	{
		"id": "nat-sky-12",
		"category": "sky",
		"title": "سماء وسحب وغروب 12",
		"subtitle": "Dülmen, Dülmener Sommer, Open-Air-Konzert -- 2018 -- 9316-18",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/D%C3%BClmen%2C_D%C3%BClmener_Sommer%2C_Open-Air-Konzert_--_2018_--_9316-18.jpg/960px-D%C3%BClmen%2C_D%C3%BClmener_Sommer%2C_Open-Air-Konzert_--_2018_--_9316-18.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b6/D%C3%BClmen%2C_D%C3%BClmener_Sommer%2C_Open-Air-Konzert_--_2018_--_9316-18.jpg",
		"width": 6275,
		"height": 3542,
		"sizeBytes": 9847827,
		"license": "CC BY-SA 4.0",
		"artist": "Dietmar Rabich",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AD%C3%BClmen%2C_D%C3%BClmener_Sommer%2C_Open-Air-Konzert_--_2018_--_9316-18.jpg"
	},
	{
		"id": "nat-sky-13",
		"category": "sky",
		"title": "سماء وسحب وغروب 13",
		"subtitle": "Coast with Dome Hotel, Kyrenia, Northern Cyprus 03",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Coast_with_Dome_Hotel%2C_Kyrenia%2C_Northern_Cyprus_03.jpg/960px-Coast_with_Dome_Hotel%2C_Kyrenia%2C_Northern_Cyprus_03.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/7f/Coast_with_Dome_Hotel%2C_Kyrenia%2C_Northern_Cyprus_03.jpg",
		"width": 5472,
		"height": 2306,
		"sizeBytes": 5867557,
		"license": "CC BY-SA 4.0",
		"artist": "Michal Klajban",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ACoast_with_Dome_Hotel%2C_Kyrenia%2C_Northern_Cyprus_03.jpg"
	},
	{
		"id": "nat-sky-14",
		"category": "sky",
		"title": "سماء وسحب وغروب 14",
		"subtitle": "Driftwood on the beach north of Kaikoura, Canterbury, New Zealand 02",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Driftwood_on_the_beach_north_of_Kaikoura%2C_Canterbury%2C_New_Zealand_02.jpg/960px-Driftwood_on_the_beach_north_of_Kaikoura%2C_Canterbury%2C_New_Zealand_02.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/d/df/Driftwood_on_the_beach_north_of_Kaikoura%2C_Canterbury%2C_New_Zealand_02.jpg",
		"width": 5405,
		"height": 2714,
		"sizeBytes": 7463444,
		"license": "CC BY-SA 4.0",
		"artist": "Michal Klajban",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ADriftwood_on_the_beach_north_of_Kaikoura%2C_Canterbury%2C_New_Zealand_02.jpg"
	},
	{
		"id": "nat-sky-15",
		"category": "sky",
		"title": "سماء وسحب وغروب 15",
		"subtitle": "Darwin (AU), Stokes Hill Wharf -- 2019 -- 4362",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Darwin_%28AU%29%2C_Stokes_Hill_Wharf_--_2019_--_4362.jpg/960px-Darwin_%28AU%29%2C_Stokes_Hill_Wharf_--_2019_--_4362.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c4/Darwin_%28AU%29%2C_Stokes_Hill_Wharf_--_2019_--_4362.jpg",
		"width": 6544,
		"height": 4435,
		"sizeBytes": 0xa3673b,
		"license": "CC BY-SA 4.0",
		"artist": "Dietmar Rabich",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ADarwin_(AU)%2C_Stokes_Hill_Wharf_--_2019_--_4362.jpg"
	},
	{
		"id": "nat-landscape-01",
		"category": "landscape",
		"title": "منظر طبيعي خلّاب 1",
		"subtitle": "2909 vallon moy res",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/2909_vallon_moy_res.jpg/960px-2909_vallon_moy_res.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f4/2909_vallon_moy_res.jpg",
		"width": 3e3,
		"height": 1732,
		"sizeBytes": 5546507,
		"license": "CC BY-SA 3.0",
		"artist": "Berrucomons",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A2909_vallon_moy_res.jpg"
	},
	{
		"id": "nat-landscape-02",
		"category": "landscape",
		"title": "منظر طبيعي خلّاب 2",
		"subtitle": "AchenseeWinter01",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/AchenseeWinter01.JPG/960px-AchenseeWinter01.JPG",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a0/AchenseeWinter01.JPG",
		"width": 2e3,
		"height": 3008,
		"sizeBytes": 2859689,
		"license": "CC BY-SA 2.5",
		"artist": "friedrich",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAchenseeWinter01.JPG"
	},
	{
		"id": "nat-landscape-03",
		"category": "landscape",
		"title": "منظر طبيعي خلّاب 3",
		"subtitle": "AB BDe 4-4 Jakobsbad - Urnäsch",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/AB_BDe_4-4_Jakobsbad_-_Urn%C3%A4sch.jpg/960px-AB_BDe_4-4_Jakobsbad_-_Urn%C3%A4sch.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/30/AB_BDe_4-4_Jakobsbad_-_Urn%C3%A4sch.jpg",
		"width": 4544,
		"height": 2805,
		"sizeBytes": 6971617,
		"license": "CC BY-SA 3.0",
		"artist": "Kabelleger / David Gubler ( http://www.bahnbilder.ch )",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAB_BDe_4-4_Jakobsbad_-_Urn%C3%A4sch.jpg"
	},
	{
		"id": "nat-landscape-04",
		"category": "landscape",
		"title": "منظر طبيعي خلّاب 4",
		"subtitle": "2013 Rainbow over Washfold",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/2013_Rainbow_over_Washfold.jpg/960px-2013_Rainbow_over_Washfold.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/a/ad/2013_Rainbow_over_Washfold.jpg",
		"width": 4111,
		"height": 2018,
		"sizeBytes": 5467407,
		"license": "CC BY-SA 3.0",
		"artist": "Kreuzschnabel",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A2013_Rainbow_over_Washfold.jpg"
	},
	{
		"id": "nat-landscape-05",
		"category": "landscape",
		"title": "منظر طبيعي خلّاب 5",
		"subtitle": "Amanhecer no Hercules --",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Amanhecer_no_Hercules_--.jpg/960px-Amanhecer_no_Hercules_--.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/87/Amanhecer_no_Hercules_--.jpg",
		"width": 4288,
		"height": 2848,
		"sizeBytes": 4439867,
		"license": "CC BY-SA 3.0",
		"artist": "Carlos Perez Couto",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAmanhecer_no_Hercules_--.jpg"
	},
	{
		"id": "nat-landscape-06",
		"category": "landscape",
		"title": "منظر طبيعي خلّاب 6",
		"subtitle": "2014 Track on Fremington Edge",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/2014_Track_on_Fremington_Edge.jpg/960px-2014_Track_on_Fremington_Edge.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b1/2014_Track_on_Fremington_Edge.jpg",
		"width": 4608,
		"height": 3456,
		"sizeBytes": 9207539,
		"license": "CC BY-SA 3.0",
		"artist": "Kreuzschnabel",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A2014_Track_on_Fremington_Edge.jpg"
	},
	{
		"id": "nat-landscape-07",
		"category": "landscape",
		"title": "منظر طبيعي خلّاب 7",
		"subtitle": "2014 Yorkshire Dales country road Swaledale Askrigg",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/2014_Yorkshire_Dales_country_road_Swaledale_Askrigg.jpg/960px-2014_Yorkshire_Dales_country_road_Swaledale_Askrigg.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/0/06/2014_Yorkshire_Dales_country_road_Swaledale_Askrigg.jpg",
		"width": 7147,
		"height": 3234,
		"sizeBytes": 18738883,
		"license": "CC BY-SA 3.0",
		"artist": "Kreuzschnabel",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A2014_Yorkshire_Dales_country_road_Swaledale_Askrigg.jpg"
	},
	{
		"id": "nat-landscape-08",
		"category": "landscape",
		"title": "منظر طبيعي خلّاب 8",
		"subtitle": "Barranco Valle de la Fuente - Fuerteventura",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Barranco_Valle_de_la_Fuente_-_Fuerteventura.jpg/960px-Barranco_Valle_de_la_Fuente_-_Fuerteventura.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c6/Barranco_Valle_de_la_Fuente_-_Fuerteventura.jpg",
		"width": 4636,
		"height": 2995,
		"sizeBytes": 0xe6c79a,
		"license": "CC BY 3.0",
		"artist": "H. Zell",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3ABarranco_Valle_de_la_Fuente_-_Fuerteventura.jpg"
	},
	{
		"id": "nat-landscape-09",
		"category": "landscape",
		"title": "منظر طبيعي خلّاب 9",
		"subtitle": "Aguarales de Valpalmas, Zaragoza, España, 2015-01-06, DD 26",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Aguarales_de_Valpalmas%2C_Zaragoza%2C_Espa%C3%B1a%2C_2015-01-06%2C_DD_26.JPG/960px-Aguarales_de_Valpalmas%2C_Zaragoza%2C_Espa%C3%B1a%2C_2015-01-06%2C_DD_26.JPG",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/8/8a/Aguarales_de_Valpalmas%2C_Zaragoza%2C_Espa%C3%B1a%2C_2015-01-06%2C_DD_26.JPG",
		"width": 5623,
		"height": 3290,
		"sizeBytes": 6915759,
		"license": "CC BY-SA 4.0",
		"artist": "Diego Delso",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAguarales_de_Valpalmas%2C_Zaragoza%2C_Espa%C3%B1a%2C_2015-01-06%2C_DD_26.JPG"
	},
	{
		"id": "nat-landscape-10",
		"category": "landscape",
		"title": "منظر طبيعي خلّاب 10",
		"subtitle": "Araucárias ao fundo Parque Nacional da Serra da Bocaina - denoise",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Arauc%C3%A1rias_ao_fundo_Parque_Nacional_da_Serra_da_Bocaina_-_denoise.jpg/960px-Arauc%C3%A1rias_ao_fundo_Parque_Nacional_da_Serra_da_Bocaina_-_denoise.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/5/53/Arauc%C3%A1rias_ao_fundo_Parque_Nacional_da_Serra_da_Bocaina_-_denoise.jpg",
		"width": 4288,
		"height": 2848,
		"sizeBytes": 6016269,
		"license": "CC BY-SA 3.0",
		"artist": "Heris Luiz Cordeiro Rocha",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AArauc%C3%A1rias_ao_fundo_Parque_Nacional_da_Serra_da_Bocaina_-_denoise.jpg"
	},
	{
		"id": "nat-landscape-11",
		"category": "landscape",
		"title": "منظر طبيعي خلّاب 11",
		"subtitle": "Albeck Benesirnitz Leonhard-Kapelle 06052015 3266",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Albeck_Benesirnitz_Leonhard-Kapelle_06052015_3266.jpg/960px-Albeck_Benesirnitz_Leonhard-Kapelle_06052015_3266.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/79/Albeck_Benesirnitz_Leonhard-Kapelle_06052015_3266.jpg",
		"width": 7360,
		"height": 4912,
		"sizeBytes": 27306366,
		"license": "CC BY-SA 4.0",
		"artist": "Johann Jaritz",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAlbeck_Benesirnitz_Leonhard-Kapelle_06052015_3266.jpg"
	},
	{
		"id": "nat-landscape-12",
		"category": "landscape",
		"title": "منظر طبيعي خلّاب 12",
		"subtitle": "Amanecer en el lago Titicaca, Puno, Perú, 2015-08-01, DD 01",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Amanecer_en_el_lago_Titicaca%2C_Puno%2C_Per%C3%BA%2C_2015-08-01%2C_DD_01.JPG/960px-Amanecer_en_el_lago_Titicaca%2C_Puno%2C_Per%C3%BA%2C_2015-08-01%2C_DD_01.JPG",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/3/35/Amanecer_en_el_lago_Titicaca%2C_Puno%2C_Per%C3%BA%2C_2015-08-01%2C_DD_01.JPG",
		"width": 8688,
		"height": 4205,
		"sizeBytes": 7725881,
		"license": "CC BY-SA 4.0",
		"artist": "Diego Delso",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AAmanecer_en_el_lago_Titicaca%2C_Puno%2C_Per%C3%BA%2C_2015-08-01%2C_DD_01.JPG"
	},
	{
		"id": "nat-landscape-13",
		"category": "landscape",
		"title": "منظر طبيعي خلّاب 13",
		"subtitle": "2015 Ribblehead Viaduct 1",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/2015_Ribblehead_Viaduct_1.jpg/960px-2015_Ribblehead_Viaduct_1.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f2/2015_Ribblehead_Viaduct_1.jpg",
		"width": 4452,
		"height": 2968,
		"sizeBytes": 7703420,
		"license": "CC BY-SA 3.0",
		"artist": "Kreuzschnabel",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A2015_Ribblehead_Viaduct_1.jpg"
	},
	{
		"id": "nat-landscape-14",
		"category": "landscape",
		"title": "منظر طبيعي خلّاب 14",
		"subtitle": "2015 Swaledale from Kisdon Hill",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/2015_Swaledale_from_Kisdon_Hill.jpg/960px-2015_Swaledale_from_Kisdon_Hill.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/1/13/2015_Swaledale_from_Kisdon_Hill.jpg",
		"width": 4608,
		"height": 3072,
		"sizeBytes": 7564447,
		"license": "CC BY-SA 3.0",
		"artist": "Kreuzschnabel",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3A2015_Swaledale_from_Kisdon_Hill.jpg"
	},
	{
		"id": "nat-landscape-15",
		"category": "landscape",
		"title": "منظر طبيعي خلّاب 15",
		"subtitle": "ARG-2016-Aerial-Tierra del Fuego (Ushuaia)–Valle Carbajal 01",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/ARG-2016-Aerial-Tierra_del_Fuego_%28Ushuaia%29%E2%80%93Valle_Carbajal_01.jpg/960px-ARG-2016-Aerial-Tierra_del_Fuego_%28Ushuaia%29%E2%80%93Valle_Carbajal_01.jpg",
		"fullUrl": "https://upload.wikimedia.org/wikipedia/commons/7/77/ARG-2016-Aerial-Tierra_del_Fuego_%28Ushuaia%29%E2%80%93Valle_Carbajal_01.jpg",
		"width": 6335,
		"height": 4232,
		"sizeBytes": 20819442,
		"license": "CC BY-SA 4.0",
		"artist": "Godot13",
		"sourcePage": "https://commons.wikimedia.org/wiki/File%3AARG-2016-Aerial-Tierra_del_Fuego_(Ushuaia)%E2%80%93Valle_Carbajal_01.jpg"
	}
];
// src/components/NatureBackgroundsView.tsx
var import_jsx_runtime = require_jsx_runtime();
var PAGE_SIZE = 24;
function NatureBackgroundsView() {
	const [category, setCategory] = import_react.useState("all");
	const [query, setQuery] = import_react.useState("");
	const [visibleCount, setVisibleCount] = import_react.useState(PAGE_SIZE);
	const [favorites, setFavorites] = import_react.useState(() => loadFavorites("nature"));
	const [offlineMap, setOfflineMap] = import_react.useState({});
	const [blobUrls, setBlobUrls] = import_react.useState({});
	const [progressMap, setProgressMap] = import_react.useState({});
	const [errorMap, setErrorMap] = import_react.useState({});
	const [activeBg, setActiveBg] = import_react.useState(() => getSelectedNatureBg());
	const [previewItem, setPreviewItem] = import_react.useState(null);
	const [toast, setToast] = import_react.useState(null);
	const abortRefs = import_react.useRef({});
	const refreshOffline = async () => {
		const map = await listOfflineMediaMap("nature");
		setOfflineMap(map);
	};
	import_react.useEffect(() => {
		refreshOffline();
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
		return NATURE_BACKGROUNDS.filter((item) => {
			if (category === "favorites" && !favSet.has(item.id)) return false;
			if (category === "offline" && !offlineMap[item.id]) return false;
			if (category !== "all" && category !== "favorites" && category !== "offline" && item.category !== category) return false;
			if (!q) return true;
			return item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q) || item.artist.toLowerCase().includes(q);
		});
	}, [
		category,
		query,
		favorites,
		offlineMap
	]);
	const visibleItems = filtered.slice(0, visibleCount);
	const handleToggleFav = (id) => {
		setFavorites(toggleFavoriteId("nature", id));
	};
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
				kind: "nature",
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
	const handleApplyBg = (item) => {
		const sel = {
			id: item.id,
			title: item.title,
			thumbUrl: blobUrls[item.id] || item.thumbUrl,
			fullUrl: blobUrls[item.id] || item.thumbUrl
		};
		setSelectedNatureBg(sel);
		setActiveBg(sel);
		showToast(`تم تطبيق «${item.title}» وحفظ الاختيار.`);
	};
	const handleResetBg = () => {
		setSelectedNatureBg(null);
		setActiveBg(null);
		showToast("تمت استعادة المظهر الافتراضي.");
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
			showToast("تعذّر حفظ الصورة — تأكد من الاتصال بالإنترنت.");
		}
	};
	const offlineCount = Object.keys(offlineMap).length;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		className: "max-w-6xl mx-auto space-y-6 pb-10",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
				className: "rounded-3xl bg-gradient-to-l from-[#0C2F23] via-[#14533C] to-[#1D6A4E] text-white p-6 sm:p-8 border border-[#E2C27A]/35 shadow-lg space-y-3",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "inline-flex items-center gap-2 text-xs font-semibold text-[#F4D996]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Image, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "صور طبيعية مرخّصة ومميزة · تحميل تدريجي ودعم كامل دون إنترنت" })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
						className: "text-2xl sm:text-3xl font-bold",
						children: "مكتبة الخلفيات الطبيعية (١٢٠)"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs sm:text-sm text-white/85 leading-relaxed max-w-3xl",
						children: "١٢٠ خلفية طبيعية مختلفة تماماً (بحار، حدائق، جبال، أنهار وشلالات، بحيرات، غابات، سماء وسحب، مناظر طبيعية) منتقاة من Wikimedia Commons برخص حرة (CC / Public Domain) بدون تكرار."
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap gap-2 text-xs pt-1",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "px-3 py-1 rounded-full bg-white/15 border border-white/15 tabular-nums",
								children: [NATURE_BACKGROUNDS.length, " صورة مختلفة"]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "px-3 py-1 rounded-full bg-white/15 border border-white/15 tabular-nums",
								children: [favorites.length, " في المفضلة"]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "px-3 py-1 rounded-full bg-[#E2C27A]/25 border border-[#E2C27A]/40 text-[#FCE7B2] tabular-nums",
								children: [offlineCount, " محفوظة بدون نت"]
							})
						]
					})
				]
			}),
			activeBg && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-2xl bg-[#FBF6EA] dark:bg-[#16211C] border border-[#C9B382]/45 p-3.5 flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-3 min-w-0",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("img", {
						src: activeBg.thumbUrl,
						alt: activeBg.title,
						className: "w-12 h-9 rounded-lg object-cover border border-[#181A18]/10 shrink-0"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-[11px] font-semibold text-[#9A7B3E] dark:text-[#E2C27A]",
							children: "الخلفية المختارة حالياً"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs sm:text-sm font-bold text-[#181A18] dark:text-[#F2EFE9] truncate",
							children: activeBg.title
						})]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: handleResetBg,
					className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#181A18]/15 dark:border-white/15 text-xs font-semibold hover:bg-white dark:hover:bg-white/10",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "إلغاء الخلفية" })]
				})]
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
						placeholder: "ابحث في الخلفيات الطبيعية...",
						className: "w-full pr-9 pl-4 py-2.5 rounded-xl bg-white dark:bg-[#121A17] border border-[#181A18]/12 dark:border-white/12 text-sm focus:outline-none focus:ring-2 focus:ring-[#14533C]/35"
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-wrap gap-2",
					children: [
						NATURE_CATEGORIES.map((cat) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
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
				children: "لا توجد خلفيات مطابقة لهذا التصنيف أو البحث."
			}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
				children: visibleItems.map((item) => {
					const imgSrc = blobUrls[item.id] || item.thumbUrl;
					const isFav = favorites.includes(item.id);
					const isOffline = Boolean(offlineMap[item.id]);
					const isApplied = activeBg?.id === item.id;
					const prog = progressMap[item.id];
					const err = errorMap[item.id];
					return /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
						className: "rounded-2xl bg-white dark:bg-[#121A17] border border-[#181A18]/10 dark:border-white/10 overflow-hidden flex flex-col",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => setPreviewItem(item),
							className: "relative aspect-[16/10] bg-[#16211C] overflow-hidden text-right group",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("img", {
								src: imgSrc,
								alt: item.title,
								loading: "lazy",
								decoding: "async",
								className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "absolute top-2.5 left-2.5 flex items-center gap-1.5",
								children: [isOffline && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "px-2 py-0.5 rounded-md bg-emerald-700/90 text-white text-[10px] font-bold",
									children: "محفوظة"
								}), isApplied && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "px-2 py-0.5 rounded-md bg-[#E2C27A] text-[#0E241C] text-[10px] font-bold",
									children: "مُطبّقة"
								})]
							})]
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
										onClick: () => handleToggleFav(item.id),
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
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => handleApplyBg(item),
										className: `flex-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1 ${isApplied ? "bg-[#E2C27A] text-[#0E241C]" : "bg-[#14533C] text-white hover:bg-[#0f422f]"}`,
										children: [isApplied ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }) : null, /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: isApplied ? "مُطبّقة" : "تطبيق" })]
									}), isOffline ? /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => void handleDeleteOffline(item),
										title: "حذف النسخة المحفوظة",
										className: "px-2.5 py-1.5 rounded-xl border border-rose-300 dark:border-rose-700/50 text-rose-600 dark:text-rose-300 text-xs",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" })
									}) : /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => void handleDownload(item),
										title: "تنزيل للاستخدام دون إنترنت",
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
					className: "w-full max-w-3xl rounded-2xl bg-[#101916] text-white border border-white/15 overflow-hidden shadow-2xl",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "relative bg-black",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("img", {
							src: blobUrls[previewItem.id] || previewItem.thumbUrl,
							alt: previewItem.title,
							className: "w-full max-h-[65vh] object-contain mx-auto"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => setPreviewItem(null),
							"aria-label": "إغلاق المعاينة",
							className: "absolute top-3 left-3 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
								className: "text-base font-bold truncate",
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
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => handleApplyBg(previewItem),
								className: "px-4 py-2 rounded-xl bg-[#E2C27A] text-[#0E241C] text-xs font-bold",
								children: "تطبيق وحفظ"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => void handleSaveToDevice(previewItem),
								className: "px-4 py-2 rounded-xl bg-white/15 border border-white/25 text-xs font-semibold inline-flex items-center gap-1.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تنزيل للجهاز" })]
							})]
						})]
					})]
				})
			})
		]
	});
}
export { NatureBackgroundsView };
