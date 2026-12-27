import { useMemo, useState } from 'react';
import { ChevronDown, ChevronLeft, Search, X } from 'lucide-react';
import { SIDEBAR_NAV_GROUPS, type NavItemConfig } from '../data/navigationConfig';
import type {
  AppRoute,
  CalendarSubTab,
  HadithSubTab,
  HabitsSubTab,
  PrayerGuideSubTab,
} from '../types';

interface AppSidebarProps {
  route: AppRoute;
  prayerGuideTab: PrayerGuideSubTab;
  habitsTab: HabitsSubTab;
  calendarTab: CalendarSubTab;
  hadithTab: HadithSubTab;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onNavigate: (
    route: AppRoute,
    options?: {
      prayerGuideTab?: PrayerGuideSubTab;
      habitsTab?: HabitsSubTab;
      calendarTab?: CalendarSubTab;
      hadithTab?: HadithSubTab;
    }
  ) => void;
  onOpenSerenity: () => void;
  onOpenSettings: () => void;
  onOpenWhatsNew: () => void;
  isBadgeNew?: (id: string) => boolean;
}

export function AppSidebar({
  route,
  prayerGuideTab,
  habitsTab,
  calendarTab,
  hadithTab,
  mobileOpen,
  onCloseMobile,
  onNavigate,
  onOpenSerenity,
  onOpenSettings,
  onOpenWhatsNew,
  isBadgeNew,
}: AppSidebarProps) {
  const [query, setQuery] = useState('');
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const g of SIDEBAR_NAV_GROUPS) {
      initial[g.id] = Boolean(g.defaultOpen);
    }
    return initial;
  });

  const isItemActive = (item: NavItemConfig): boolean => {
    if (!item.route || item.route !== route) return false;
    if (item.prayerGuideTab) return item.prayerGuideTab === prayerGuideTab;
    if (item.habitsTab) return item.habitsTab === habitsTab;
    if (item.calendarTab) return item.calendarTab === calendarTab;
    if (item.hadithTab) return item.hadithTab === hadithTab;
    return true;
  };

  const handleSelectItem = (item: NavItemConfig) => {
    if (item.specialAction === 'serenity') {
      onCloseMobile();
      onOpenSerenity();
      return;
    }
    if (item.specialAction === 'settings') {
      onCloseMobile();
      onOpenSettings();
      return;
    }
    if (item.specialAction === 'whats-new') {
      onCloseMobile();
      onOpenWhatsNew();
      return;
    }
    if (item.route) {
      onNavigate(item.route, {
        prayerGuideTab: item.prayerGuideTab,
        habitsTab: item.habitsTab,
        calendarTab: item.calendarTab,
        hadithTab: item.hadithTab,
      });
      onCloseMobile();
    }
  };

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SIDEBAR_NAV_GROUPS;
    return SIDEBAR_NAV_GROUPS.map((group) => ({
      ...group,
      items: group.items.filter(
        (it) =>
          it.label.toLowerCase().includes(q) ||
          (it.keywords && it.keywords.toLowerCase().includes(q)) ||
          group.title.toLowerCase().includes(q)
      ),
    })).filter((g) => g.items.length > 0);
  }, [query]);

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const sidebarContent = (isDrawer: boolean) => (
    <div className="flex flex-col h-full bg-[#FBF8F1] dark:bg-[#0D1512] border-l border-[#181A18]/10 dark:border-white/10">
      {/* Sidebar Header */}
      <div className="px-4 py-3.5 border-b border-[#181A18]/10 dark:border-white/10 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-sm font-bold text-[#14533C] dark:text-[#66C7A3] truncate">
            أقسام يقين
          </span>
        </div>
        {isDrawer && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="إغلاق القائمة"
            className="w-9 h-9 rounded-xl border border-[#181A18]/12 dark:border-white/12 bg-white dark:bg-[#14201C] flex items-center justify-center text-[#181A18] dark:text-[#F2EFE9] hover:bg-[#EFECE5] dark:hover:bg-white/10 transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Live Section Search */}
      <div className="px-3.5 py-3 border-b border-[#181A18]/8 dark:border-white/8 shrink-0">
        <div className="relative">
          <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6E68]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن أي قسم..."
            aria-label="البحث في أقسام الموقع"
            className="w-full pr-9 pl-3 py-2 rounded-xl bg-white dark:bg-[#121D19] border border-[#181A18]/12 dark:border-white/12 text-xs text-[#181A18] dark:text-[#F2EFE9] placeholder:text-[#7E827C] focus:outline-none focus:ring-2 focus:ring-[#14533C]/35"
          />
        </div>
      </div>

      {/* Scrollable Accordion Groups */}
      <nav
        aria-label="القائمة الجانبية لجميع أقسام يقين"
        className="flex-1 overflow-y-auto px-2.5 py-3 space-y-2"
      >
        {filteredGroups.length === 0 ? (
          <p className="px-3 py-6 text-center text-xs text-[#6B6E68] dark:text-[#9CA5A0]">
            لا توجد أقسام مطابقة لبحثك.
          </p>
        ) : (
          filteredGroups.map((group) => {
            const GroupIcon = group.icon;
            const hasActiveChild = group.items.some(isItemActive);
            const isOpen = Boolean(query.trim()) || openGroups[group.id] || hasActiveChild;

            return (
              <div
                key={group.id}
                className="rounded-xl border border-[#181A18]/8 dark:border-white/8 bg-white/70 dark:bg-[#111B17]/70 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleGroup(group.id)}
                  aria-expanded={isOpen}
                  className="w-full px-3 py-2.5 flex items-center justify-between gap-2 text-right hover:bg-[#14533C]/5 dark:hover:bg-white/5 transition-colors"
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <GroupIcon className="w-4 h-4 text-[#14533C] dark:text-[#66C7A3] shrink-0" />
                    <span className="text-xs font-bold text-[#1F2420] dark:text-[#EAE7E1] truncate">
                      {group.title}
                    </span>
                  </span>
                  {isOpen ? (
                    <ChevronDown className="w-3.5 h-3.5 text-[#6B6E68] shrink-0" />
                  ) : (
                    <ChevronLeft className="w-3.5 h-3.5 text-[#6B6E68] shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-1.5 pb-2 pt-0.5 space-y-0.5 border-t border-[#181A18]/6 dark:border-white/6">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const active = isItemActive(item);
                      const showNew = item.badge || (item.route && isBadgeNew?.(item.route));
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectItem(item)}
                          aria-current={active ? 'page' : undefined}
                          className={`w-full px-2.5 py-2 rounded-lg flex items-center justify-between gap-2 text-right text-xs transition-colors ${
                            active
                              ? 'bg-[#14533C] text-white font-semibold shadow-sm dark:bg-[#226B50]'
                              : 'text-[#3A3F3A] dark:text-[#CDD4CF] hover:bg-[#EFECE5] dark:hover:bg-white/8'
                          }`}
                        >
                          <span className="inline-flex items-center gap-2 min-w-0">
                            <Icon
                              className={`w-3.5 h-3.5 shrink-0 ${
                                active ? 'text-[#F2D68B]' : 'text-[#14533C]/80 dark:text-[#66C7A3]'
                              }`}
                            />
                            <span className="truncate">{item.label}</span>
                          </span>
                          {showNew && (
                            <span
                              className={`shrink-0 px-1.5 py-0.5 rounded text-[9px] font-bold leading-none ${
                                active
                                  ? 'bg-[#E2C27A] text-[#0E241C]'
                                  : 'bg-[#D4B46E]/30 text-[#7B5E22] dark:bg-[#D4B46E]/20 dark:text-[#F0D58C]'
                              }`}
                            >
                              {item.badge || 'جديد'}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })
        )}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Right Sidebar */}
      <aside className="hidden lg:block w-64 xl:w-72 shrink-0 sticky top-16 h-[calc(100vh-4rem)] z-20">
        {sidebarContent(false)}
      </aside>

      {/* Mobile / Tablet Slide-Over Drawer (opened from top-right menu button) */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex justify-start bg-black/50 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label="قائمة أقسام يقين"
          onClick={onCloseMobile}
        >
          <div
            className="w-[min(86vw,320px)] h-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent(true)}
          </div>
        </div>
      )}
    </>
  );
}
