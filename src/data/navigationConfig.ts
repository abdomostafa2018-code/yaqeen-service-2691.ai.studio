import type { ComponentType } from 'react';
import {
  Award,
  BookOpen,
  Calculator,
  Calendar,
  CalendarCheck2,
  CircleDot,
  Compass,
  Download,
  FileText,
  Film,
  Headphones,
  Heart,
  HeartHandshake,
  Home,
  Image,
  Mail,
  Map as MapIcon,
  MapPin,
  Moon,
  Palette,
  Radio,
  Settings,
  Shield,
  Sparkles,
  Star,
  Sun,
  Trophy,
  UserRound,
  Wind,
} from 'lucide-react';
import type {
  AppRoute,
  CalendarSubTab,
  HadithSubTab,
  HabitsSubTab,
  PrayerGuideSubTab,
} from '../types';

export interface NavItemConfig {
  id: string;
  label: string;
  keywords?: string;
  route?: AppRoute;
  prayerGuideTab?: PrayerGuideSubTab;
  habitsTab?: HabitsSubTab;
  calendarTab?: CalendarSubTab;
  hadithTab?: HadithSubTab;
  specialAction?: 'serenity' | 'settings' | 'whats-new';
  icon: ComponentType<{ className?: string }>;
  badge?: string;
}

export interface NavGroupConfig {
  id: string;
  title: string;
  icon: ComponentType<{ className?: string }>;
  defaultOpen?: boolean;
  items: NavItemConfig[];
}

export const SIDEBAR_NAV_GROUPS: NavGroupConfig[] = [
  {
    id: 'main-times',
    title: 'الرئيسية والمواقيت',
    icon: Home,
    defaultOpen: true,
    items: [
      { id: 'home', label: 'الرئيسية', keywords: 'مواقيت الصلاة البداية', route: 'home', icon: Home },
      { id: 'imsakiya', label: 'إمساكية رمضان', keywords: 'امساكية سحور افطار صيام فجر مغرب', route: 'imsakiya', icon: Moon, badge: 'جديد' },
      { id: 'occasions', label: 'المناسبات القادمة', keywords: 'عيد رمضان عرفة عاشوراء عد تنازلي', route: 'occasions', icon: Calendar },
      { id: 'calendar', label: 'التقويم الهجري', keywords: 'هجري ميلادي صيام', route: 'calendar', calendarTab: 'calendar', icon: CalendarCheck2 },
      { id: 'mosques', label: 'مساجد قريبة', keywords: 'خريطة مسجد GPS', route: 'mosques', icon: MapPin },
      { id: 'widget', label: 'ويدجت الشاشة', keywords: 'ويدجت مصغر شاشة رئيسية', route: 'widget', icon: Star },
    ],
  },
  {
    id: 'quran-audio',
    title: 'القرآن الكريم والصوتيات',
    icon: BookOpen,
    defaultOpen: true,
    items: [
      { id: 'mushaf', label: 'المصحف والصوتيات', keywords: 'قراءة سورة آية جزء', route: 'mushaf', icon: BookOpen },
      { id: 'listen', label: 'استمع للقرآن', keywords: 'قراء تلاوة محمد عبادة', route: 'listen', icon: Headphones },
      { id: 'shaarawi', label: 'الشيخ محمد متولي الشعراوي', keywords: 'خواطر تفسير دروس ادعية', route: 'shaarawi', icon: UserRound, badge: 'مطوّر' },
      { id: 'tawasheeh', label: 'تواشيح وابتهالات', keywords: 'طوبار النقشبندي ابتهالات', route: 'tawasheeh', icon: Headphones },
      { id: 'radio', label: 'راديو القرآن الكريم', keywords: 'بث مباشر إذاعة القاهرة السعودية', route: 'radio', icon: Radio },
      { id: 'learn', label: 'تعلّم القرآن', keywords: 'حفظ خطة مواضيع', route: 'learn', icon: BookOpen },
      { id: 'khatmah', label: 'تحدي الختمة', keywords: 'ختمة ورد يومي', route: 'khatmah', icon: Trophy },
      { id: 'quran-quiz', label: 'اختبار القرآن', keywords: 'أسئلة مسابقة قرآن', route: 'quran-quiz', icon: Award },
      { id: 'tools', label: 'الأدوات القرآنية', keywords: 'تجويد إحصائيات سجدات دعاء ختم', route: 'tools', icon: Sparkles },
    ],
  },
  {
    id: 'hadith-adhkar',
    title: 'الحديث والأذكار والأدعية',
    icon: HeartHandshake,
    defaultOpen: false,
    items: [
      { id: 'hadith-adhkar', label: 'الأذكار وحصن المسلم', keywords: 'صباح مساء نوم', route: 'hadith-adhkar', hadithTab: 'adhkar', icon: HeartHandshake },
      { id: 'hadith-hisn', label: 'حصن المسلم', keywords: 'أبواب أدعية مأثورة', route: 'hadith-adhkar', hadithTab: 'hisn', icon: BookOpen },
      { id: 'hadith-bukhari', label: 'الأحاديث الصحيحة', keywords: 'بخاري مسلم', route: 'hadith-adhkar', hadithTab: 'hadith', icon: BookOpen },
      { id: 'sunnah', label: 'كتب السنن التسعة', keywords: 'الترمذي أبي داوود النسائي ابن ماجه مالك أحمد الدارمي', route: 'sunnah', icon: BookOpen },
      { id: 'nawawi', label: 'الأربعين النووية', keywords: 'أربعين نووية شرح', route: 'nawawi', icon: BookOpen },
      { id: 'asma', label: 'أسماء الله الحسنى', keywords: '٩٩ تسعة وتسعون', route: 'hadith-adhkar', hadithTab: 'asma', icon: Star },
      { id: 'ruqyah', label: 'الرقية الشرعية', keywords: 'رقية آيات علاج', route: 'hadith-adhkar', hadithTab: 'ruqyah', icon: Shield },
      { id: 'tasbih', label: 'المسبحة الإلكترونية', keywords: 'تسبيح عداد ذكر', route: 'tasbih', icon: CircleDot },
      { id: 'serenity', label: 'غرفة السكينة', keywords: 'تنفس هدوء مطر ذكر', specialAction: 'serenity', icon: Wind },
    ],
  },
  {
    id: 'worship-family',
    title: 'الصلاة والعبادات والتاريخ',
    icon: Compass,
    defaultOpen: false,
    items: [
      { id: 'prayer-steps', label: 'تعليم الصلاة والطهارة', keywords: 'وضوء تيمم غسل أذان', route: 'prayer-guide', prayerGuideTab: 'steps', icon: Compass },
      { id: 'qibla', label: 'اتجاه القبلة', keywords: 'بوصلة كعبة', route: 'prayer-guide', prayerGuideTab: 'qibla', icon: Compass },
      { id: 'umrah', label: 'العمرة والطواف', keywords: 'طواف سعي أشواط', route: 'prayer-guide', prayerGuideTab: 'umrah', icon: Compass },
      { id: 'prayer-log', label: 'متابعة الصلوات', keywords: 'سجل صلاة جماعة قضاء', route: 'habits', habitsTab: 'prayers', icon: CalendarCheck2 },
      { id: 'habits', label: 'عاداتي ويوم الجمعة', keywords: 'جمعة كهف صدقة ماء دواء', route: 'habits', habitsTab: 'habits', icon: HeartHandshake },
      { id: 'friday', label: 'يوم الجمعة', keywords: 'سورة الكهف صلاة على النبي', route: 'habits', habitsTab: 'friday', icon: Sun },
      { id: 'zakat', label: 'حاسبة الزكاة', keywords: 'زكاة ذهب فضة نصاب', route: 'habits', habitsTab: 'zakat', icon: Calculator },
      { id: 'journal', label: 'دفتر الدعاء', keywords: 'محاسبة خواطر دعاء خاص', route: 'habits', habitsTab: 'journal', icon: Heart },
      { id: 'deceased', label: 'الدعاء للمتوفي والصدقة', keywords: 'صدقة جارية متوفي ختمة', route: 'deceased', icon: Heart },
      { id: 'stories', label: 'القصص الدينية', keywords: 'أنبياء صحابة عبر', route: 'stories', icon: BookOpen },
      { id: 'imams', label: 'الأئمة الأربعة', keywords: 'أبو حنيفة مالك الشافعي أحمد', route: 'calendar', calendarTab: 'imams', icon: BookOpen },
      { id: 'ten-promised', label: 'العشرة المبشرون بالجنة', keywords: 'صحابة بشارة جنة', route: 'calendar', calendarTab: 'ten-promised', icon: Star },
      { id: 'ramadan-quiz', label: 'مسابقة رمضان', keywords: 'سؤال يومي صيام', route: 'ramadan-quiz', icon: Award },
    ],
  },
  {
    id: 'media-libraries',
    title: 'المكتبات المرئية والوسائط',
    icon: Image,
    defaultOpen: true,
    items: [
      { id: 'nature-library', label: 'مكتبة الخلفيات الطبيعية', keywords: '120 خلفيات صور بحار جبال غابات حدائق سماء', route: 'nature-library', icon: Image, badge: '١٢٠' },
      { id: 'occasions-media', label: 'مكتبة المناسبات الإسلامية', keywords: '120 صور فيديو رمضان عيد عرفة جمعة ليلة القدر', route: 'occasions-media', icon: Film, badge: '١٢٠' },
      { id: 'cards', label: 'صانع البطاقات والفيديو', keywords: 'تصميم بطاقة فيديو آية دعاء', route: 'cards', icon: Palette },
      { id: 'downloads', label: 'مدير التنزيلات بدون نت', keywords: 'تحميل اوفلاين ملفات محفوظة', route: 'downloads', icon: Download, badge: 'جديد' },
    ],
  },
  {
    id: 'app-info',
    title: 'المساعد والإعدادات ومعلومات يقين',
    icon: Settings,
    defaultOpen: false,
    items: [
      { id: 'ask-ai', label: 'اسأل يقين', keywords: 'مساعد أسئلة', route: 'ask-ai', icon: Sparkles },
      { id: 'settings', label: 'الإعدادات والتنبيهات', keywords: 'أذان إشعارات مواقيت مدينة', specialAction: 'settings', icon: Settings },
      { id: 'whats-new', label: 'أضفنا إيه جديد', keywords: 'تحديثات إصدار', specialAction: 'whats-new', icon: Sparkles },
      { id: 'sitemap', label: 'خريطة الموقع', keywords: 'أقسام روابط', route: 'sitemap', icon: MapIcon },
      { id: 'privacy', label: 'الخصوصية', keywords: 'سياسة', route: 'privacy', icon: Shield },
      { id: 'terms', label: 'الشروط والأحكام', keywords: 'استخدام', route: 'terms', icon: FileText },
      { id: 'contact', label: 'تواصل معنا', keywords: 'رسالة دعم اقتراح', route: 'contact', icon: Mail },
    ],
  },
];
