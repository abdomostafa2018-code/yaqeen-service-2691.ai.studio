import {
  SHAARAWI_GROUPED_ONLY_SURAHS,
  SHAARAWI_INDIVIDUAL_SPLIT_SURAHS,
  SHAARAWI_SERIES_META,
  SHAARAWI_SERIES_RAW,
  SHAARAWI_TAFSEER_SPLIT_RAW,
  type ShaarawiSection,
  type ShaarawiSeriesMeta,
} from './shaarawiArchiveExtras';

export type { ShaarawiSection, ShaarawiSeriesMeta };
export {
  SHAARAWI_GROUPED_ONLY_SURAHS,
  SHAARAWI_INDIVIDUAL_SPLIT_SURAHS,
  SHAARAWI_SERIES_META,
};

export type ShaarawiCategoryId =
  | 'intro'
  | 'tawal'
  | 'guidance'
  | 'stories'
  | 'juz-amma'
  | 'lectures'
  | 'khawatir'
  | 'duas';

export interface ShaarawiAudioTrack {
  id: string;
  kind: 'lesson' | 'dua';
  section?: ShaarawiSection;
  category: ShaarawiCategoryId;
  title: string;
  subtitle: string;
  surahNumber?: number;
  seriesKey?: string;
  seriesTitle?: string;
  occasion?: string;
  durationSec: number;
  sizeBytes: number;
  url: string;
  archiveUrl?: string;
  sourceLabel: string;
}

export interface ShaarawiMilestone {
  year: string;
  title: string;
  detail: string;
}

export const SHAARAWI_CATEGORIES: Array<{
  id: ShaarawiCategoryId | 'all';
  label: string;
}> = [
  { id: 'all', label: 'الكل' },
  { id: 'intro', label: 'مقدمات ومداخل' },
  { id: 'tawal', label: 'السور الطوال' },
  { id: 'stories', label: 'قصص الأنبياء والآيات' },
  { id: 'guidance', label: 'الهداية والتدبّر' },
  { id: 'juz-amma', label: 'المفصّل وجزء عمّ' },
];

export const SHAARAWI_BIO = {
  fullName: 'الإمام الشيخ محمد متولي الشعراوي',
  title: 'إمام الدعاة ومفسّر القرآن الكريم',
  years: '1911م – 1998م (1329هـ – 1419هـ)',
  birthplace: 'قرية دقادوس، مركز ميت غمر، محافظة الدقهلية، مصر',
  summary:
    'عالم أزهري وداعية إسلامي مصري، يُعدّ من أشهر مفسّري معاني القرآن الكريم في العصر الحديث بأسلوبٍ سلسٍ يجمع بين عمق اللغة العربية وبساطة الطرح التي تصل إلى قلب العامّي والمتخصّص على حدٍّ سواء. حفظ القرآن الكريم صغيراً في الحادية عشرة من عمره، وترك إرثاً خالداً من «خواطره حول القرآن الكريم» والأدعية الإيمانية واللقاءات العلمية.',
  milestones: [
    {
      year: '1911م',
      title: 'المولد والنشأة',
      detail: 'وُلد في قرية دقادوس بميت غمر، وأتمّ حفظ القرآن الكريم في سن الحادية عشرة.',
    },
    {
      year: '1941م',
      title: 'التخرّج في الأزهر الشريف',
      detail: 'تخرّج في كلية اللغة العربية بجامعة الأزهر، ثم نال العالمية مع إجازة التدريس عام 1943م.',
    },
    {
      year: '1950م',
      title: 'التدريس في الحجاز ومصر',
      detail: 'درّس في معهد طنطا والزقازيق والإسكندرية، ثم أُعير للتدريس في كلية الشريعة بجامعة أم القرى بمكة المكرمة.',
    },
    {
      year: '1976م',
      title: 'وزارة الأوقاف وشؤون الأزهر',
      detail: 'تولّى وزارة الأوقاف وشؤون الأزهر في مصر، ثم واصل مسيرته الدعوية والعلمية الحرة.',
    },
    {
      year: '1980م',
      title: 'انتشار خواطر تفسير القرآن',
      detail: 'ذاعت شهرته في العالم الإسلامي عبر حلقاته الصوتية والمرئية في خواطر تفسير القرآن الكريم.',
    },
    {
      year: '1998م',
      title: 'الوفاة وخلود الأثر',
      detail: 'تُوفّي رحمه الله في 22 صفر 1419هـ (17 يونيو 1998م) عن عمر ناهز 87 عاماً، ودُفن في قريته دقادوس.',
    },
  ] as ShaarawiMilestone[],
  works: [
    'خواطري حول القرآن الكريم (موسوعة التفسير)',
    'معجزة القرآن',
    'الإسلام والفكر المعاصر',
    'أسرار بسم الله الرحمن الرحيم',
    'القضاء والقدر',
    'الأدعية المختارة والمناجاة الإيمانية',
  ],
  quotes: [
    '«إذا أخذ الله منك ما لم تتوقع ضياعه، فسوف يعطيك ما لم تتوقع تملّكه.»',
    '«لا تقلق من تدابير البشر، فأقصى ما يستطيعون فعله معك هو تنفيذ إرادة الله.»',
    '«إن الله يدبّر لك الأمر في الغيب وأنت غافل، فسلّم أمرك لصاحب الأمر.»',
    '«إذا رأيت نفسك في نعمة فقل الحمد لله، وإذا رأيت نفسك في ابتلاء فقل إنّا لله وإنّا إليه راجعون.»',
  ],
};

function archiveDownload(identifier: string, filename: string): string {
  return `https://archive.org/download/${identifier}/${encodeURIComponent(filename)}`;
}

const TAFSEER_ID = 'Khwater.El-Sharawy.Fi.Tafsir.EL-Quran-Karim-Up-By-mUSLEm';
const DUAS_ID = 'Islamic_Tape-258_uP_bY_mUSLEm';

interface RawLessonTuple {
  file: string;
  title: string;
  subtitle: string;
  category: Exclude<ShaarawiCategoryId, 'duas'>;
  size: number;
  len: number;
}

const RAW_LESSONS: RawLessonTuple[] = [
  { file: '000_Intro.mp3', title: 'مقدمة خواطر التفسير', subtitle: 'مدخل عام إلى منهج الشيخ في تدبّر القرآن الكريم', category: 'intro', size: 28567513, len: 9523 },
  { file: '001_Al-Fatihah.mp3', title: 'تفسير سورة الفاتحة', subtitle: 'أمّ الكتاب والسبع المثاني كاملة', category: 'intro', size: 17340049, len: 5780 },
  { file: '002_Al-Baqarah.mp3', title: 'تفسير سورة البقرة', subtitle: 'سلسلة الخواطر الكاملة لسورة البقرة', category: 'tawal', size: 676795826, len: 225599 },
  { file: '003_Al-Imran.mp3', title: 'تفسير سورة آل عمران', subtitle: 'الخواطر الكاملة لسورة آل عمران', category: 'tawal', size: 297077800, len: 99026 },
  { file: '004_An-Nisa.mp3', title: 'تفسير سورة النساء', subtitle: 'الأحكام والتشريعات والأسرة المسلمة', category: 'tawal', size: 431997232, len: 143999 },
  { file: '005_Al-Maidah.mp3', title: 'تفسير سورة المائدة', subtitle: 'الوفاء بالعقود وآيات الحلال والحرام', category: 'tawal', size: 322100713, len: 107367 },
  { file: '006_Al-Anam.mp3', title: 'تفسير سورة الأنعام', subtitle: 'التوحيد ودلائل القدرة في الكون', category: 'tawal', size: 348309937, len: 116103 },
  { file: '007_Al-Araf.mp3', title: 'تفسير سورة الأعراف', subtitle: 'سنن الأمم السابقة ومصارع الظالمين', category: 'tawal', size: 291899377, len: 97300 },
  { file: '008_Al-Anfal.mp3', title: 'تفسير سورة الأنفال', subtitle: 'دروس غزوة بدر الكبرى وأسباب النصر', category: 'guidance', size: 108404137, len: 36135 },
  { file: '009_At-Taubah.mp3', title: 'تفسير سورة التوبة', subtitle: 'الصبر والتوبة والصدق مع الله', category: 'guidance', size: 159613249, len: 53204 },
  { file: '010_Yunus.mp3', title: 'تفسير سورة يونس', subtitle: 'رحلة اليقين والدعوة والصبر', category: 'stories', size: 256769785, len: 85590 },
  { file: '011_Hud.mp3', title: 'تفسير سورة هود', subtitle: 'قصص الأنبياء والاستقامة', category: 'stories', size: 183545353, len: 61182 },
  { file: '012_Yusuf.mp3', title: 'تفسير سورة يوسف', subtitle: 'أحسن القصص وتدبير الله لعباده', category: 'stories', size: 105111001, len: 35037 },
  { file: '013_Ar-Rad.mp3', title: 'تفسير سورة الرعد', subtitle: 'طمأنينة القلوب بذكر الله', category: 'guidance', size: 93014785, len: 31005 },
  { file: '014_Ibrahim.mp3', title: 'تفسير سورة إبراهيم', subtitle: 'الشكر والنعمة ودعوات الخليل', category: 'stories', size: 89561809, len: 29854 },
  { file: '015_Al-Hijr.mp3', title: 'تفسير سورة الحجر', subtitle: 'حفظ القرآن وبشائر المؤمنين', category: 'guidance', size: 72508609, len: 24170 },
  { file: '016_An-Nahl.mp3', title: 'تفسير سورة النحل', subtitle: 'سورة النعم والدعوة بالحكمة', category: 'guidance', size: 198076969, len: 66026 },
  { file: '017_Al-Isra.mp3', title: 'تفسير سورة الإسراء', subtitle: 'الإسراء والبر ومقام المحمود', category: 'guidance', size: 204020857, len: 68007 },
  { file: '018_Al-Kahf.mp3', title: 'تفسير سورة الكهف', subtitle: 'أصحاب الكهف والخضر وذو القرنين', category: 'stories', size: 79889977, len: 26630 },
  { file: '019_Maryam.mp3', title: 'تفسير سورة مريم', subtitle: 'الرحمة الإلهية وقصص زكريا ومريم', category: 'stories', size: 77717449, len: 25906 },
  { file: '020_Ta-Ha.mp3', title: 'تفسير سورة طه', subtitle: 'مناجاة موسى عليه السلام والسكينة', category: 'stories', size: 115342345, len: 38447 },
  { file: '021_Al-Anbiya.mp3', title: 'تفسير سورة الأنبياء', subtitle: 'استجابة دعاء الأنبياء في الكربات', category: 'stories', size: 96064273, len: 32021 },
  { file: '022_Al-Haj.mp3', title: 'تفسير سورة الحج', subtitle: 'تعظيم شعائر الله ومناسك الحج', category: 'guidance', size: 110872153, len: 36957 },
  { file: '023_Al-Muminen.mp3', title: 'تفسير سورة المؤمنون', subtitle: 'صفات المؤمنين المفلحين', category: 'guidance', size: 103676761, len: 34559 },
  { file: '024_An-Nur.mp3', title: 'تفسير سورة النور', subtitle: 'الآداب الاجتماعية وآية النور', category: 'guidance', size: 80558281, len: 26853 },
  { file: '025_Al-Furqan.mp3', title: 'تفسير سورة الفرقان', subtitle: 'صفات عباد الرحمن', category: 'guidance', size: 85940785, len: 28647 },
  { file: '026_Ash-Shuara.mp3', title: 'تفسير سورة الشعراء', subtitle: 'ثبات الأنبياء في مواجهة التكذيب', category: 'stories', size: 84264193, len: 28088 },
  { file: '027_An-Naml.mp3', title: 'تفسير سورة النمل', subtitle: 'قصة سليمان عليه السلام والهدهد', category: 'stories', size: 56302993, len: 18768 },
  { file: '028_Al-Qasas.mp3', title: 'تفسير سورة القصص', subtitle: 'لطف الله بموسى وعبرة قارون', category: 'stories', size: 91922041, len: 30641 },
  { file: '029_Al-Ankabot.mp3', title: 'تفسير سورة العنكبوت', subtitle: 'سنة الابتلاء واليقين والمجاهدة', category: 'guidance', size: 129371257, len: 43124 },
  { file: '030_Ar-Rum.mp3', title: 'تفسير سورة الروم', subtitle: 'آيات الله في الأنفس والآفاق', category: 'guidance', size: 153740377, len: 51247 },
  { file: '031_Luqman.mp3', title: 'تفسير سورة لقمان', subtitle: 'وصايا لقمان الحكيم لابنه', category: 'stories', size: 108022681, len: 36008 },
  { file: '032_As-Sajdah.mp3', title: 'تفسير سورة السجدة', subtitle: 'خلق الإنسان والخشوع لآيات الله', category: 'guidance', size: 51483601, len: 17161 },
  { file: '033_Al-Ahzab.mp3', title: 'تفسير سورة الأحزاب', subtitle: 'آداب بيت النبوة ومقام الصلاة على النبي ﷺ', category: 'guidance', size: 146211049, len: 48737 },
  { file: '034_Saba.mp3', title: 'تفسير سورة سبأ', subtitle: 'فضل الشكر وعبرة سبأ', category: 'stories', size: 89853553, len: 29951 },
  { file: '035_Fatir.mp3', title: 'تفسير سورة فاطر', subtitle: 'بديع خلق الله وسعة رحمته', category: 'guidance', size: 68662081, len: 22887 },
  { file: '036_Ya-Sen.mp3', title: 'تفسير سورة يس', subtitle: 'دلائل البعث وقصة أصحاب القرية', category: 'guidance', size: 85947913, len: 28649 },
  { file: '037_As-Saffat.mp3', title: 'تفسير سورة الصافات', subtitle: 'الأنبياء وتضحية إبراهيم وإسماعيل', category: 'stories', size: 64782505, len: 21594 },
  { file: '038_Sad.mp3', title: 'تفسير سورة ص', subtitle: 'قصص داود وسليمان وأيوب عليهم السلام', category: 'stories', size: 60568129, len: 20189 },
  { file: '039_Az-Zumar.mp3', title: 'تفسير سورة الزمر', subtitle: 'الإخلاص وباب التوبة المفتوح', category: 'guidance', size: 106774201, len: 35591 },
  { file: '040_Ghafir.mp3', title: 'تفسير سورة غافر', subtitle: 'مؤمن آل فرعون وأدعية الرحمة', category: 'stories', size: 77409217, len: 25803 },
  { file: '041_Fussilat.mp3', title: 'تفسير سورة فصلت', subtitle: 'إعجاز القرآن وثبات المستقيمين', category: 'guidance', size: 83010313, len: 27670 },
  { file: '042_Ash-Shura.mp3', title: 'تفسير سورة الشورى', subtitle: 'وحدة الوحي والشورى والعفو', category: 'guidance', size: 77283289, len: 25761 },
  { file: '043_Az-Zukhruf.mp3', title: 'تفسير سورة الزخرف', subtitle: 'حقيقة الدنيا ومكانة الوحي', category: 'guidance', size: 60829273, len: 20276 },
  { file: '044_Ad-Dukhan.mp3', title: 'تفسير سورة الدخان', subtitle: 'الليلة المباركة وعاقبة الكبر', category: 'guidance', size: 56418553, len: 18806 },
  { file: '045_Al-Jathiya.mp3', title: 'تفسير سورة الجاثية', subtitle: 'التفكّر في الكون ويوم الحساب', category: 'guidance', size: 29025217, len: 9675 },
  { file: '046_Al-Ahqaf.mp3', title: 'تفسير سورة الأحقاف', subtitle: 'بر الوالدين وإيمان الجن', category: 'stories', size: 61566265, len: 20522 },
  { file: '047_Muhammad.mp3', title: 'تفسير سورة محمد', subtitle: 'نصرة الحق وتدبّر القرآن', category: 'guidance', size: 44308945, len: 14770 },
  { file: '048_Al-Fath.mp3', title: 'تفسير سورة الفتح', subtitle: 'صلح الحديبية والسكينة في قلوب المؤمنين', category: 'guidance', size: 31044817, len: 10348 },
  { file: '049_Al-Hujurat.mp3', title: 'تفسير سورة الحجرات', subtitle: 'أخلاق المجتمع المسلم والتثبّت من الأخبار', category: 'guidance', size: 28650889, len: 9550 },
  { file: '050_Qaf.mp3', title: 'تفسير سورة ق', subtitle: 'عالم الغيب والبعث والرقابة الإلهية', category: 'juz-amma', size: 40801969, len: 13601 },
  { file: '051_a_060.mp3', title: 'تفسير السور من الذاريات إلى الممتحنة', subtitle: 'مجموعة سور المفصّل (51–60)', category: 'juz-amma', size: 248899177, len: 82966 },
  { file: '061_a_114.mp3', title: 'تفسير السور من الصف إلى الناس', subtitle: 'مجموعة قصار السور وجزء عمّ (61–114)', category: 'juz-amma', size: 282124729, len: 94042 },
];

export const SHAARAWI_LESSONS: ShaarawiAudioTrack[] = RAW_LESSONS.map((item, idx) => {
  const numMatch = item.file.match(/^(\d{3})_/);
  const surahNum =
    numMatch && item.file !== '000_Intro.mp3' && item.file !== '051_a_060.mp3' && item.file !== '061_a_114.mp3'
      ? Number(numMatch[1])
      : undefined;
  return {
    id: `shaarawi-lesson-${String(idx).padStart(2, '0')}`,
    kind: 'lesson',
    section: 'tafseer',
    category: item.category,
    title: item.title,
    subtitle: item.subtitle,
    surahNumber: surahNum,
    seriesKey: 'khawatir-tafseer',
    seriesTitle: 'خواطر تفسير القرآن الكريم',
    durationSec: item.len,
    sizeBytes: item.size,
    url: archiveDownload(TAFSEER_ID, item.file),
    archiveUrl: `https://archive.org/details/${TAFSEER_ID}`,
    sourceLabel: 'أرشيف الإنترنت (صوت أصلي)',
  };
});

export const SHAARAWI_SPLIT_LESSONS: ShaarawiAudioTrack[] = SHAARAWI_TAFSEER_SPLIT_RAW.map(
  ([archiveId, fileName, surahNumber, title, subtitle, durationSec, sizeBytes], idx) => ({
    id: `shaarawi-split-${String(idx).padStart(3, '0')}`,
    kind: 'lesson',
    section: 'tafseer',
    category: 'juz-amma',
    title,
    subtitle,
    surahNumber,
    seriesKey: surahNumber <= 60 ? 'tafseer-51-60' : 'tafseer-juz-amma',
    seriesTitle: surahNumber <= 60 ? 'تفسير السور 51–60 (مقسّمة آيات)' : 'تفسير جزء عمّ وقصار السور (مقسّمة آيات)',
    durationSec,
    sizeBytes,
    url: archiveDownload(archiveId, fileName),
    archiveUrl: `https://archive.org/details/${archiveId}`,
    sourceLabel: 'أرشيف الإنترنت (صوت أصلي)',
  })
);

export const SHAARAWI_ALL_TAFSEER: ShaarawiAudioTrack[] = [
  ...SHAARAWI_LESSONS,
  ...SHAARAWI_SPLIT_LESSONS,
];

const SERIES_TITLE_BY_KEY: Record<string, string> = Object.fromEntries(
  SHAARAWI_SERIES_META.map((s) => [s.key, s.title])
);

export const SHAARAWI_SERIES_TRACKS: ShaarawiAudioTrack[] = SHAARAWI_SERIES_RAW.map(
  ([seriesKey, archiveId, fileName, title, section, occasion, durationSec, sizeBytes], idx) => ({
    id: `shaarawi-ser-${seriesKey}-${String(idx).padStart(3, '0')}`,
    kind: 'lesson',
    section,
    category: section === 'khawatir' ? 'khawatir' : 'lectures',
    title,
    subtitle: occasion ? `${SERIES_TITLE_BY_KEY[seriesKey] || seriesKey} · ${occasion}` : SERIES_TITLE_BY_KEY[seriesKey] || seriesKey,
    seriesKey,
    seriesTitle: SERIES_TITLE_BY_KEY[seriesKey] || seriesKey,
    occasion: occasion || undefined,
    durationSec,
    sizeBytes,
    url: archiveDownload(archiveId, fileName),
    archiveUrl: `https://archive.org/details/${archiveId}`,
    sourceLabel: 'أرشيف الإنترنت (صوت أصلي)',
  })
);

export const SHAARAWI_LECTURES: ShaarawiAudioTrack[] = SHAARAWI_SERIES_TRACKS.filter(
  (t) => t.section === 'lectures'
);

export const SHAARAWI_KHAWATIR: ShaarawiAudioTrack[] = SHAARAWI_SERIES_TRACKS.filter(
  (t) => t.section === 'khawatir'
);

const RAW_DUAS: Array<{ num: string; title: string; subtitle: string; size: number; len: number }> = [
  { num: '01', title: 'الدعاء الأول — من أدعية الشيخ الشعراوي', subtitle: 'مناجاة خاشعة بصوت الإمام رحمه الله', size: 417361, len: 104 },
  { num: '02', title: 'الدعاء الثاني — الثناء واللجوء إلى الله', subtitle: 'دعاء قصير مؤثر', size: 260588, len: 65 },
  { num: '03', title: 'الدعاء الثالث — سؤال الرضا والستر', subtitle: 'من الأدعية المأثورة للشيخ', size: 323320, len: 81 },
  { num: '04', title: 'الدعاء الرابع — التضرّع والتسليم', subtitle: 'دعاء كامل بصوت الإمام', size: 431131, len: 108 },
  { num: '05', title: 'الدعاء الخامس — دعاء الفرج وتيسير الأمر', subtitle: 'مناجاة للقلوب المتعبة', size: 390167, len: 98 },
  { num: '06', title: 'الدعاء السادس — حمد النعم وطلب البركة', subtitle: 'تسجيل أصلي قصير', size: 369287, len: 92 },
  { num: '07', title: 'الدعاء السابع — دعاء المغفرة والرحمة', subtitle: 'ابتهال ومناجاة خاشعة', size: 470863, len: 118 },
  { num: '08', title: 'الدعاء الثامن — دعاء الهداية والثبات', subtitle: 'تسجيل صوتي أصلي', size: 256400, len: 64 },
  { num: '09', title: 'الدعاء التاسع — دعاء السكينة والطمأنينة', subtitle: 'دعاء قصير للخشوع', size: 232161, len: 58 },
  { num: '10', title: 'الدعاء العاشر — سؤال العفو والعافية', subtitle: 'تسجيل أصلي للشيخ الشعراوي', size: 322476, len: 81 },
  { num: '11', title: 'الدعاء الحادي عشر — دعاء الصلاح والقبول', subtitle: 'مناجاة خاشعة', size: 326195, len: 82 },
  { num: '12', title: 'الدعاء الثاني عشر — دعاء الستر في الدنيا والآخرة', subtitle: 'تسجيل صوتي أصلي', size: 265611, len: 66 },
  { num: '13', title: 'الدعاء الثالث عشر — دعاء اللطف في القضاء', subtitle: 'دعاء قصير مؤثر', size: 261830, len: 65 },
  { num: '14', title: 'الدعاء الرابع عشر — دعاء حسن الخاتمة', subtitle: 'من أدعية الشيخ الشعراوي', size: 285667, len: 71 },
  { num: '15', title: 'الدعاء الخامس عشر — دعاء الرزق الحلال والبركة', subtitle: 'تسجيل صوتي أصلي', size: 281508, len: 70 },
  { num: '16', title: 'الدعاء السادس عشر — دعاء التوفيق والسداد', subtitle: 'دعاء قصير كامل', size: 256840, len: 64 },
  { num: '17', title: 'الدعاء السابع عشر — دعاء جبر الخواطر', subtitle: 'مناجاة بصوت الإمام رحمه الله', size: 300702, len: 75 },
  { num: '18', title: 'الدعاء الثامن عشر — دعاء الحفظ والأمان', subtitle: 'تسجيل صوتي أصلي', size: 250157, len: 63 },
  { num: '19', title: 'الدعاء التاسع عشر — دعاء التوبة والإنابة', subtitle: 'مناجاة خاشعة مؤثرة', size: 400192, len: 100 },
  { num: '20', title: 'الدعاء العشرون — دعاء العلم النافع والعمل الصالح', subtitle: 'تسجيل صوتي أصلي', size: 330811, len: 83 },
  { num: '21', title: 'الدعاء الحادي والعشرون — دعاء كشف الغم والكرب', subtitle: 'دعاء مؤثر بصوت الإمام', size: 313245, len: 78 },
  { num: '22', title: 'الدعاء الثاني والعشرون — دعاء الإخلاص والقبول', subtitle: 'ابتهال ومناجاة كاملة', size: 487114, len: 122 },
  { num: '23', title: 'الدعاء الثالث والعشرون — سلسلة أدعية ومناجاة مطوّلة', subtitle: 'تسجيل مطوّل (25 دقيقة) من أدعية الإمام', size: 6152530, len: 1538 },
  { num: '24', title: 'الدعاء الرابع والعشرون — دعاء ما بعد الأذان', subtitle: 'دعاء ما بعد الأذان بصوت الشيخ الشعراوي (موثّق في أرشيف الإنترنت)', size: 352947, len: 68 },
];

export const SHAARAWI_DUAS: ShaarawiAudioTrack[] = [
  ...RAW_DUAS.map((d) => ({
    id: `shaarawi-dua-${d.num}`,
    kind: 'dua' as const,
    section: 'duas' as const,
    category: 'duas' as const,
    title: d.title,
    subtitle: d.subtitle,
    durationSec: d.len,
    sizeBytes: d.size,
    url: archiveDownload(DUAS_ID, `sharawy_doaa_${d.num}.mp3`),
    archiveUrl: `https://archive.org/details/${DUAS_ID}`,
    sourceLabel: 'أرشيف الإنترنت (صوت أصلي)',
  })),
  {
    id: 'shaarawi-dua-25',
    kind: 'dua',
    section: 'duas',
    category: 'duas',
    title: 'دعاء ختم الأذان للشعراوي',
    subtitle: 'تسجيل قصير لدعاء ختم الأذان بصوت الإمام رحمه الله',
    occasion: 'الأذان والصلاة',
    durationSec: 16,
    sizeBytes: 65620,
    url: archiveDownload('hanyelbaik1971_hotmail_201602', 'دعاء ختم الأذان للشعراوي.mp3'),
    archiveUrl: 'https://archive.org/details/hanyelbaik1971_hotmail_201602',
    sourceLabel: 'أرشيف الإنترنت (صوت أصلي)',
  },
];

export const SHAARAWI_ALL_TRACKS: ShaarawiAudioTrack[] = [
  ...SHAARAWI_ALL_TAFSEER,
  ...SHAARAWI_SERIES_TRACKS,
  ...SHAARAWI_DUAS,
];

export function formatShaarawiDuration(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (h > 0) {
    return `${h} س ${m} د`;
  }
  return `${m}:${String(rem).padStart(2, '0')}`;
}

export function formatShaarawiSize(bytes: number): string {
  if (!bytes || bytes <= 0) return '';
  const mb = bytes / (1024 * 1024);
  if (mb >= 100) return `${Math.round(mb)} م.ب`;
  if (mb >= 1) return `${mb.toFixed(1)} م.ب`;
  return `${Math.round(bytes / 1024)} ك.ب`;
}
