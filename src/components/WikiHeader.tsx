import {
  ChevronDown,
  ExternalLink,
  Languages,
  ListTree,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { LANGUAGE_OPTIONS, useLanguage } from '../contexts/LanguageContext';
import { WIKI_HOME_ITEM, WIKI_SITE_URL, WikiNavItem } from '../data/wikiNavData';
import {
  WIKI_UI_I18N,
  translateNavItemLabel,
  translateSectionTitle,
} from '../data/wikiTranslations';
import { getWikiPathForItem, searchWiki } from '../utils/wikiLogic';
import { DeguLogo } from './DeguLogo';

interface WikiHeaderProps {
  activeItem: WikiNavItem;
  onSelectItem: (itemId: string, anchor?: string) => void;
  onOpenMobileTools: () => void;
  onOpenMobileNav: () => void;
}

export function WikiHeader({
  activeItem,
  onSelectItem,
  onOpenMobileTools,
  onOpenMobileNav,
}: WikiHeaderProps) {
  const { lang, setLang, t, currentOption } = useLanguage();
  const ui = WIKI_UI_I18N[lang];
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => searchWiki(query), [query]);
  const showResults = searchFocused && (query.trim().length > 0 || results.length > 0);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (event.key === '/' && !isEditable && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
      } else if (event.key === 'Escape') {
        setLangMenuOpen(false);
        setSearchFocused(false);
        if (document.activeElement === searchInputRef.current) {
          searchInputRef.current?.blur();
        }
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
        setSearchFocused(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSelectResult = (item: WikiNavItem, anchor?: string) => {
    setQuery('');
    setSearchFocused(false);
    searchInputRef.current?.blur();
    onSelectItem(item.id, anchor);
  };

  return (
    <header ref={headerRef} className="wiki-header-shell sticky top-0 z-40 w-full no-print">
      <div className="mx-auto flex h-16 max-w-[1680px] items-center justify-between gap-2 px-3 sm:gap-5 sm:px-6">
        {/* Left zone: Logo + Wiki */}
        <div className="flex items-center gap-2 shrink-0 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileTools}
            aria-label={t.leftSidebarTitle}
            className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-[var(--wiki-border)] bg-[var(--wiki-surface)] text-[var(--wiki-text-secondary)] hover:text-[var(--wiki-text)] xl:hidden shrink-0 cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          </button>

          <a
            href={getWikiPathForItem(WIKI_HOME_ITEM)}
            onClick={(e) => {
              e.preventDefault();
              onSelectItem('home');
            }}
            className="flex items-center gap-2 sm:gap-2.5 rounded-md text-base sm:text-lg font-semibold tracking-tight text-[var(--wiki-text)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <DeguLogo className="h-8 w-8 sm:h-10 sm:w-10 shrink-0" />
            <span className="font-display">{ui.wikiBrand}</span>
          </a>
        </div>

        {/* Center zone: Search bar + / shortcut */}
        <div className="relative flex-1 max-w-md hidden sm:block">
          <label htmlFor="wiki-global-search" className="sr-only">
            {t.searchLabel}
          </label>
          <Search
            className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--wiki-text-muted)]"
            aria-hidden="true"
          />
          <input
            ref={searchInputRef}
            id="wiki-global-search"
            type="search"
            value={query}
            onFocus={() => setSearchFocused(true)}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && results.length > 0) {
                e.preventDefault();
                handleSelectResult(results[0].item, results[0].anchor);
              }
            }}
            placeholder={t.searchPlaceholder}
            autoComplete="off"
            className="wiki-input w-full rounded-lg py-1.5 ps-9 pe-10 text-sm [&::-webkit-search-cancel-button]:hidden"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={ui.clearSearch}
              className="absolute end-2 top-1/2 -translate-y-1/2 rounded p-1 text-[var(--wiki-text-muted)] hover:text-[var(--wiki-text)] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : (
            <kbd
              aria-hidden="true"
              className="pointer-events-none absolute end-2.5 top-1/2 -translate-y-1/2 rounded border border-[var(--wiki-border)] px-1.5 py-0.5 font-mono text-[11px] leading-none text-[var(--wiki-text-muted)]"
            >
              /
            </kbd>
          )}

          {showResults && (
            <div
              role="listbox"
              aria-label="Search results"
              className="wiki-card absolute inset-x-0 top-full mt-2 max-h-96 overflow-y-auto rounded-xl p-1.5 shadow-2xl wiki-scroll"
              style={{ backgroundColor: 'var(--wiki-surface-solid)' }}
            >
              {results.length > 0 ? (
                results.map((result) => (
                  <button
                    key={`${result.item.id}-${result.anchor ?? 'root'}`}
                    type="button"
                    role="option"
                    aria-selected={activeItem.id === result.item.id}
                    onClick={() => handleSelectResult(result.item, result.anchor)}
                    className="flex w-full flex-col gap-0.5 rounded-lg px-3 py-2 text-start transition-colors hover:bg-[var(--wiki-surface-hover)] cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-[var(--wiki-text-muted)]">
                      <span>{translateSectionTitle(result.item.sectionId, result.item.sectionLabel, lang)}</span>
                      <span>
                        {result.item.hasPublishedContent ? ui.publishedBadge : ui.pendingBadge}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-[var(--wiki-text)]">
                      {translateNavItemLabel(result.item.id, result.item.label, lang)}
                    </span>
                    <span className="line-clamp-1 text-xs text-[var(--wiki-text-muted)]">
                      {result.matchSnippet}
                    </span>
                  </button>
                ))
              ) : (
                <div className="px-3 py-6 text-center text-xs text-[var(--wiki-text-muted)]">
                  {ui.noSearchResults(query.trim())}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right zone: Visit Site + Language switcher + mobile index toggle */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <a
            href={WIKI_SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.visitSite}
            title={t.visitSite}
            className="inline-flex h-8 w-8 sm:h-auto sm:w-auto items-center justify-center gap-1.5 rounded-lg border border-[var(--wiki-border)] sm:border-transparent bg-[var(--wiki-surface)] sm:bg-transparent sm:px-2.5 sm:py-1.5 text-sm font-medium text-[var(--wiki-text-secondary)] hover:bg-[var(--wiki-surface-hover)] hover:text-[var(--wiki-text)] transition-colors whitespace-nowrap shrink-0"
          >
            <span className="hidden sm:inline">{t.visitSite}</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
          </a>

          <div className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-expanded={langMenuOpen}
              aria-haspopup="menu"
              aria-label={t.selectLanguage}
              className="inline-flex h-8 sm:h-auto items-center gap-1 sm:gap-1.5 rounded-lg border border-[var(--wiki-border)] bg-[var(--wiki-surface)] px-2 sm:px-2.5 sm:py-1.5 text-xs font-medium text-[var(--wiki-text)] hover:bg-[var(--wiki-surface-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Languages className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{currentOption.shortLabel}</span>
              <ChevronDown
                className={`h-3 w-3 transition-transform duration-150 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {langMenuOpen && (
              <div
                role="menu"
                className="wiki-card absolute end-0 top-full z-50 mt-2 w-40 rounded-xl p-1.5 shadow-2xl"
                style={{ backgroundColor: 'var(--wiki-surface-solid)' }}
              >
                {LANGUAGE_OPTIONS.map((option) => (
                  <button
                    key={option.code}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setLang(option.code);
                      setLangMenuOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium cursor-pointer transition-colors ${
                      lang === option.code
                        ? 'bg-[var(--wiki-accent-soft)] text-[var(--wiki-accent)]'
                        : 'text-[var(--wiki-text-secondary)] hover:bg-[var(--wiki-surface-hover)] hover:text-[var(--wiki-text)]'
                    }`}
                  >
                    <span>{option.label}</span>
                    <span className="text-xs opacity-70">{option.shortLabel}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenMobileNav}
            aria-label={t.rightSidebarTitle}
            className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-[var(--wiki-border)] bg-[var(--wiki-surface)] text-[var(--wiki-text-secondary)] hover:text-[var(--wiki-text)] lg:hidden shrink-0 cursor-pointer"
          >
            <ListTree className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Compact mobile search bar inside header only on extra-small screens */}
      <div className="border-t border-[var(--wiki-border)] px-4 py-2 sm:hidden">
        <div className="relative">
          <label htmlFor="wiki-mobile-search" className="sr-only">
            {t.searchLabel}
          </label>
          <Search
            className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--wiki-text-muted)]"
            aria-hidden="true"
          />
          <input
            id="wiki-mobile-search"
            type="search"
            value={query}
            onFocus={() => setSearchFocused(true)}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            autoComplete="off"
            className="wiki-input w-full rounded-lg py-1.5 ps-9 pe-9 text-sm [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={ui.clearSearch}
              className="absolute end-2 top-1/2 -translate-y-1/2 rounded p-1 text-[var(--wiki-text-muted)] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
          {searchFocused && query.trim().length > 0 && (
            <div
              role="listbox"
              aria-label="Mobile search results"
              className="wiki-card absolute inset-x-0 top-full z-50 mt-2 max-h-72 overflow-y-auto rounded-xl p-1.5 shadow-2xl"
              style={{ backgroundColor: 'var(--wiki-surface-solid)' }}
            >
              {results.length > 0 ? (
                results.map((result) => (
                  <button
                    key={`m-${result.item.id}-${result.anchor ?? 'root'}`}
                    type="button"
                    role="option"
                    aria-selected={activeItem.id === result.item.id}
                    onClick={() => handleSelectResult(result.item, result.anchor)}
                    className="flex w-full flex-col gap-0.5 rounded-lg px-3 py-2 text-start hover:bg-[var(--wiki-surface-hover)] cursor-pointer"
                  >
                    <span className="text-[11px] text-[var(--wiki-text-muted)]">
                      {translateSectionTitle(result.item.sectionId, result.item.sectionLabel, lang)}
                    </span>
                    <span className="text-sm font-medium text-[var(--wiki-text)]">
                      {translateNavItemLabel(result.item.id, result.item.label, lang)}
                    </span>
                  </button>
                ))
              ) : (
                <div className="px-3 py-4 text-center text-xs text-[var(--wiki-text-muted)]">
                  {ui.noSearchResults(query.trim())}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
