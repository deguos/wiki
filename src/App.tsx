import { PanelLeftOpen, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { WikiArticleView } from './components/WikiArticleView';
import { WikiHeader } from './components/WikiHeader';
import { WikiLeftSidebar } from './components/WikiLeftSidebar';
import { WikiRightSidebar } from './components/WikiRightSidebar';
import { useLanguage } from './contexts/LanguageContext';
import { DEFAULT_WIKI_ITEM_ID, getWikiItemById } from './data/wikiNavData';
import { WIKI_UI_I18N, translateNavItemLabel } from './data/wikiTranslations';
import {
  ColorMode,
  ContentWidth,
  TextScale,
  getWikiPathForItem,
  resolveEffectiveTheme,
  resolveWikiItemIdFromPath,
} from './utils/wikiLogic';

const PREFS_STORAGE_KEY = 'deguos_wiki_appearance';

interface AppearancePrefs {
  textScale: TextScale;
  contentWidth: ContentWidth;
  colorMode: ColorMode;
}

const DEFAULT_PREFS: AppearancePrefs = {
  textScale: 'standard',
  contentWidth: 'standard',
  colorMode: 'default',
};

function loadAppearancePrefs(): AppearancePrefs {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<AppearancePrefs>;
    return {
      textScale:
        parsed.textScale === 'small' || parsed.textScale === 'standard' || parsed.textScale === 'large'
          ? parsed.textScale
          : 'standard',
      contentWidth:
        parsed.contentWidth === 'standard' || parsed.contentWidth === 'wide' || parsed.contentWidth === 'focus'
          ? parsed.contentWidth
          : 'standard',
      colorMode:
        parsed.colorMode === 'automatic' ||
        parsed.colorMode === 'default' ||
        parsed.colorMode === 'light' ||
        parsed.colorMode === 'dark'
          ? parsed.colorMode
          : 'default',
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export default function App() {
  const { lang, t } = useLanguage();
  const [activeItemId, setActiveItemId] = useState<string>(() =>
    typeof window !== 'undefined' ? resolveWikiItemIdFromPath(window.location.pathname) : DEFAULT_WIKI_ITEM_ID
  );
  const [prefs, setPrefs] = useState<AppearancePrefs>(loadAppearancePrefs);
  const [prefersDark, setPrefersDark] = useState<boolean>(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : true
  );
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const activeItem = getWikiItemById(activeItemId);
  const isFocusMode = prefs.contentWidth === 'focus';

  // Persist appearance preferences
  useEffect(() => {
    try {
      localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage errors
    }
  }, [prefs]);

  // Listen to OS color-scheme changes for Automatic mode
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (event: MediaQueryListEvent) => setPrefersDark(event.matches);
    setPrefersDark(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Apply resolved theme and text scale to <html>
  useEffect(() => {
    const effectiveTheme = resolveEffectiveTheme(prefs.colorMode, prefersDark);
    const root = document.documentElement;
    root.dataset.theme = effectiveTheme;
    root.dataset.textScale = prefs.textScale;
    if (effectiveTheme === 'light') {
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
    }
  }, [prefs.colorMode, prefs.textScale, prefersDark]);

  // Sync URL popstate
  useEffect(() => {
    const handlePopState = () => {
      setActiveItemId(resolveWikiItemIdFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update document metadata
  useEffect(() => {
    const ui = WIKI_UI_I18N[lang];
    const label = translateNavItemLabel(activeItem.id, activeItem.label, lang);
    const title =
      activeItem.kind === 'home'
        ? `${ui.wikiBrand}`
        : activeItem.kind === 'installation'
        ? `${ui.installH1} — ${ui.wikiBrand}`
        : activeItem.kind === 'release-26-12'
        ? `${ui.releaseH1} — ${ui.wikiBrand}`
        : `${label} — ${ui.wikiBrand}`;
    document.title = title;

    const description =
      activeItem.summary ??
      `${label} documentation inside ${ui.wikiBrand}.`;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', description);
    const ogTitleEl = document.querySelector('meta[property="og:title"]');
    if (ogTitleEl) ogTitleEl.setAttribute('content', title);
    const ogDescEl = document.querySelector('meta[property="og:description"]');
    if (ogDescEl) ogDescEl.setAttribute('content', description);
  }, [activeItem, lang]);

  // Close mobile drawers on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileToolsOpen(false);
        setMobileNavOpen(false);
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, []);

  const handleSelectItem = (itemId: string, anchor?: string) => {
    const nextItem = getWikiItemById(itemId);
    setActiveItemId(nextItem.id);
    setMobileNavOpen(false);
    setMobileToolsOpen(false);

    const targetPath = getWikiPathForItem(nextItem);
    const nextUrl = anchor ? `${targetPath}#${anchor}` : targetPath;
    if (window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }

    if (anchor) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const mainContainerWidthClass =
    prefs.contentWidth === 'focus'
      ? 'max-w-3xl mx-auto'
      : prefs.contentWidth === 'wide'
      ? 'max-w-none'
      : 'max-w-3xl mx-auto';

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-clip">
      {/* Ambient blurred light fields so frosted-glass header & sidebars shine smoothly */}
      <div
        aria-hidden="true"
        className="wiki-orb no-print -top-28 start-[4%] h-96 w-96 bg-blue-500/30"
      />
      <div
        aria-hidden="true"
        className="wiki-orb no-print -top-16 end-[6%] h-96 w-96 bg-cyan-400/24"
      />
      <div
        aria-hidden="true"
        className="wiki-orb no-print top-[36%] start-[-4rem] h-[26rem] w-[26rem] bg-indigo-500/26"
      />
      <div
        aria-hidden="true"
        className="wiki-orb no-print top-[32%] end-[-3rem] h-[26rem] w-[26rem] bg-sky-500/24"
      />
      <div
        aria-hidden="true"
        className="wiki-orb no-print bottom-[-6rem] start-[36%] h-80 w-96 bg-blue-600/22"
      />

      <WikiHeader
        activeItem={activeItem}
        onSelectItem={handleSelectItem}
        onOpenMobileTools={() => {
          setMobileNavOpen(false);
          setMobileToolsOpen(true);
        }}
        onOpenMobileNav={() => {
          setMobileToolsOpen(false);
          setMobileNavOpen(true);
        }}
      />

      {isFocusMode && (
        <button
          type="button"
          onClick={() => setPrefs((p) => ({ ...p, contentWidth: 'standard' }))}
          className="wiki-card no-print fixed bottom-5 end-5 z-30 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[var(--wiki-text)] shadow-xl cursor-pointer"
        >
          <PanelLeftOpen className="h-3.5 w-3.5 text-[var(--wiki-accent)]" aria-hidden="true" />
          {t.appearance.exitFocus}
        </button>
      )}

      {/* Three-column Wiki Shell (No Footer) */}
      <div
        className={`relative z-10 mx-auto w-full flex-1 px-4 sm:px-6 pt-6 pb-16 ${
          prefs.contentWidth === 'wide' || isFocusMode ? 'max-w-[1680px]' : 'max-w-[1520px]'
        }`}
      >
        <div
          className={
            isFocusMode
              ? 'block'
              : 'grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_280px] xl:grid-cols-[256px_minmax(0,1fr)_292px]'
          }
        >
          {/* Left Sidebar (Print/Share/Export + Appearance) */}
          {!isFocusMode && (
            <aside
              data-wiki-sidebar="true"
              aria-label={t.leftSidebarTitle}
              className="hidden xl:block"
            >
              <div className="wiki-glass-panel sticky top-[5.25rem] max-h-[calc(100vh-6.25rem)] overflow-y-auto rounded-2xl p-4 wiki-scroll">
                <WikiLeftSidebar
                  activeItem={activeItem}
                  textScale={prefs.textScale}
                  contentWidth={prefs.contentWidth}
                  colorMode={prefs.colorMode}
                  onChangeTextScale={(textScale) => setPrefs((p) => ({ ...p, textScale }))}
                  onChangeContentWidth={(contentWidth) => setPrefs((p) => ({ ...p, contentWidth }))}
                  onChangeColorMode={(colorMode) => setPrefs((p) => ({ ...p, colorMode }))}
                />
              </div>
            </aside>
          )}

          {/* Center Main Article */}
          <main className={`min-w-0 w-full ${mainContainerWidthClass}`}>
            <WikiArticleView item={activeItem} onSelectItem={handleSelectItem} />
          </main>

          {/* Right Sidebar (Documentation Navigation) */}
          {!isFocusMode && (
            <aside
              data-wiki-sidebar="true"
              aria-label={t.rightSidebarTitle}
              className="hidden lg:block"
            >
              <div className="wiki-glass-panel sticky top-[5.25rem] max-h-[calc(100vh-6.25rem)] overflow-y-auto rounded-2xl p-3.5 wiki-scroll">
                <WikiRightSidebar
                  activeItemId={activeItem.id}
                  onSelectItem={(id) => handleSelectItem(id)}
                />
              </div>
            </aside>
          )}
        </div>
      </div>

      {/* Mobile / Tablet Left Drawer (Tools & Appearance) */}
      {mobileToolsOpen && (
        <div
          className="fixed inset-0 z-50 flex xl:hidden no-print"
          role="dialog"
          aria-modal="true"
          aria-label={t.leftSidebarTitle}
        >
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileToolsOpen(false)}
            aria-hidden="true"
          />
          <div
            className="wiki-glass-panel relative z-10 flex h-full w-72 max-w-[85vw] flex-col rounded-none border-y-0 border-s-0 border-e border-[var(--wiki-border)] p-5 overflow-y-auto wiki-scroll shadow-2xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-sm font-semibold text-[var(--wiki-text)]">
                {t.leftSidebarTitle}
              </span>
              <button
                type="button"
                onClick={() => setMobileToolsOpen(false)}
                aria-label={t.mobileNav.close}
                className="rounded-lg p-1.5 text-[var(--wiki-text-muted)] hover:bg-[var(--wiki-surface-hover)] hover:text-[var(--wiki-text)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <WikiLeftSidebar
              activeItem={activeItem}
              textScale={prefs.textScale}
              contentWidth={prefs.contentWidth}
              colorMode={prefs.colorMode}
              onChangeTextScale={(textScale) => setPrefs((p) => ({ ...p, textScale }))}
              onChangeContentWidth={(contentWidth) => {
                setPrefs((p) => ({ ...p, contentWidth }));
                if (contentWidth === 'focus') setMobileToolsOpen(false);
              }}
              onChangeColorMode={(colorMode) => setPrefs((p) => ({ ...p, colorMode }))}
            />
          </div>
        </div>
      )}

      {/* Mobile / Tablet Right Drawer (Documentation Navigation) */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end lg:hidden no-print"
          role="dialog"
          aria-modal="true"
          aria-label={t.rightSidebarTitle}
        >
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
          <div
            className="wiki-glass-panel relative z-10 flex h-full w-80 max-w-[88vw] flex-col rounded-none border-y-0 border-e-0 border-s border-[var(--wiki-border)] p-5 overflow-y-auto wiki-scroll shadow-2xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-sm font-semibold text-[var(--wiki-text)]">
                {t.rightSidebarTitle}
              </span>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                aria-label={t.mobileNav.close}
                className="rounded-lg p-1.5 text-[var(--wiki-text-muted)] hover:bg-[var(--wiki-surface-hover)] hover:text-[var(--wiki-text)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <WikiRightSidebar
              activeItemId={activeItem.id}
              onSelectItem={(id) => handleSelectItem(id)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
