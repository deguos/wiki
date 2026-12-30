import { ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { WIKI_NAV_SECTIONS, getWikiItemById } from '../data/wikiNavData';
import {
  translateNavItemLabel,
  translateSectionSubLabel,
  translateSectionTitle,
} from '../data/wikiTranslations';
import { getWikiPathForItem } from '../utils/wikiLogic';

interface WikiRightSidebarProps {
  activeItemId: string;
  onSelectItem: (itemId: string) => void;
}

export function WikiRightSidebar({ activeItemId, onSelectItem }: WikiRightSidebarProps) {
  const { lang } = useLanguage();
  const [openSections, setOpenSections] = useState<Record<string, boolean>>(() => {
    const activeItem = getWikiItemById(activeItemId);
    const initial: Record<string, boolean> = {};
    if (activeItem?.sectionId) {
      initial[activeItem.sectionId] = true;
    }
    return initial;
  });

  useEffect(() => {
    const activeItem = getWikiItemById(activeItemId);
    if (activeItem?.sectionId) {
      setOpenSections((prev) =>
        prev[activeItem.sectionId] ? prev : { ...prev, [activeItem.sectionId]: true }
      );
    }
  }, [activeItemId]);

  const toggleSection = (sectionId: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  return (
    <nav aria-label="Wiki documentation navigation" className="space-y-2 pb-10">
      {WIKI_NAV_SECTIONS.map((section) => {
        const sectionTitle = translateSectionTitle(section.id, section.title, lang);
        const sectionSubLabel = translateSectionSubLabel(section.id, section.subLabel, lang);

        if (section.isDividerHeading) {
          return (
            <div
              key={section.id}
              className="mt-4 border-t border-[var(--wiki-border)] pt-4 pb-1"
            >
              <h2 className="px-2.5 text-sm font-semibold tracking-tight text-[var(--wiki-text)]">
                {sectionTitle}
              </h2>
            </div>
          );
        }

        if (section.collapsible) {
          const isOpen = Boolean(openSections[section.id]);
          return (
            <div key={section.id} className="space-y-1">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleSection(section.id)}
                className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-start text-[13px] font-medium transition-all duration-150 cursor-pointer ${
                  isOpen
                    ? 'bg-[var(--wiki-surface-hover)] text-[var(--wiki-text)] border border-[var(--wiki-border)]'
                    : 'text-[var(--wiki-text-secondary)] border border-transparent hover:bg-[var(--wiki-surface-hover)] hover:text-[var(--wiki-text)]'
                }`}
              >
                <span className="leading-snug">{sectionTitle}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--wiki-text-muted)] transition-transform duration-150 ${
                    isOpen ? 'rotate-180 text-[var(--wiki-accent)]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="ms-2.5 border-s border-[var(--wiki-border)] ps-2.5 pt-1 pb-2 space-y-1">
                  {sectionSubLabel && (
                    <p className="px-2 py-1 text-[11px] font-medium text-[var(--wiki-text-muted)]">
                      {sectionSubLabel}
                    </p>
                  )}
                  <ul className="space-y-0.5">
                    {section.items.map((item) => {
                      const isActive = activeItemId === item.id;
                      return (
                        <li key={item.id}>
                          <a
                            href={getWikiPathForItem(item)}
                            onClick={(e) => {
                              e.preventDefault();
                              onSelectItem(item.id);
                            }}
                            aria-current={isActive ? 'page' : undefined}
                            className={`block rounded-lg px-2.5 py-1.5 text-[13px] leading-snug transition-colors ${
                              isActive
                                ? 'bg-[var(--wiki-surface-active)] font-medium text-[var(--wiki-accent)]'
                                : item.hasPublishedContent
                                ? 'text-[var(--wiki-text-secondary)] hover:bg-[var(--wiki-surface-hover)] hover:text-[var(--wiki-text)]'
                                : 'text-[var(--wiki-text-muted)] hover:bg-[var(--wiki-surface-hover)] hover:text-[var(--wiki-text-secondary)]'
                            }`}
                          >
                            {translateNavItemLabel(item.id, item.label, lang)}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          );
        }

        return (
          <div key={section.id} className="space-y-1.5 pb-1">
            <h2 className="px-2.5 text-xs font-semibold tracking-wide text-[var(--wiki-text-muted)]">
              {sectionTitle}
            </h2>
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const isActive = activeItemId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={getWikiPathForItem(item)}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectItem(item.id);
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className={`block rounded-lg px-2.5 py-1.5 text-[13px] leading-snug transition-colors ${
                        isActive
                          ? 'bg-[var(--wiki-surface-active)] font-medium text-[var(--wiki-accent)]'
                          : item.hasPublishedContent
                          ? 'text-[var(--wiki-text-secondary)] hover:bg-[var(--wiki-surface-hover)] hover:text-[var(--wiki-text)]'
                          : 'text-[var(--wiki-text-muted)] hover:bg-[var(--wiki-surface-hover)] hover:text-[var(--wiki-text-secondary)]'
                      }`}
                    >
                      {translateNavItemLabel(item.id, item.label, lang)}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}
