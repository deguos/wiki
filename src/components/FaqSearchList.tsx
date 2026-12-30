import { Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import type { FaqItem } from '../data/blogData';
import { WIKI_UI_I18N } from '../data/wikiTranslations';
import { filterFaqs } from '../utils/deguLogic';

interface FaqSearchListProps {
  faqs: FaqItem[];
  inputId: string;
  placeholder?: string;
  ariaLabel?: string;
}

export function FaqSearchList({
  faqs,
  inputId,
  placeholder = 'Search technical questions (e.g., Secure Boot, NVIDIA, RAM, dual-boot)...',
  ariaLabel = 'Search frequently asked questions',
}: FaqSearchListProps) {
  const { lang } = useLanguage();
  const ui = WIKI_UI_I18N[lang];
  const [query, setQuery] = useState('');

  useEffect(() => {
    setQuery('');
  }, [faqs]);

  const filteredFaqs = useMemo(() => filterFaqs(faqs, query), [faqs, query]);
  const hasQuery = query.trim().length > 0;

  return (
    <div className="mt-6">
      <div className="relative">
        <label htmlFor={inputId} className="sr-only">
          {ariaLabel}
        </label>
        <Search
          className="pointer-events-none absolute start-4 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-[var(--wiki-text-muted)]"
          aria-hidden="true"
        />
        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape' && query) {
              e.preventDefault();
              setQuery('');
            }
          }}
          placeholder={placeholder}
          autoComplete="off"
          className="wiki-input w-full rounded-xl py-2.5 ps-11 pe-11 text-sm [&::-webkit-search-cancel-button]:hidden"
        />
        {hasQuery && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label={ui.clearSearch}
            className="absolute end-3 top-1/2 z-10 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg border border-[var(--wiki-border)] bg-[var(--wiki-surface)] text-[var(--wiki-text-muted)] transition-colors hover:text-[var(--wiki-text)] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {hasQuery && (
        <p className="mt-3 text-xs text-[var(--wiki-text-muted)]" aria-live="polite">
          {ui.faqShowing(filteredFaqs.length, faqs.length)}
        </p>
      )}

      {filteredFaqs.length > 0 ? (
        <dl className="mt-5 space-y-4">
          {filteredFaqs.map((faq) => (
            <div key={faq.question} className="wiki-card rounded-2xl p-6">
              <dt className="font-display text-base font-semibold text-[var(--wiki-text)] sm:text-lg">
                {faq.question}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-[var(--wiki-text-secondary)] sm:text-base">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <div className="wiki-card mt-5 rounded-2xl p-8 text-center">
          <p className="text-sm font-medium text-[var(--wiki-text)]">
            {ui.faqNoMatch(query.trim())}
          </p>
          <p className="mt-1.5 text-xs text-[var(--wiki-text-muted)]">
            {ui.faqTryKeyword}
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="glass-btn-secondary mt-5 inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-medium cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            {ui.clearSearch}
          </button>
        </div>
      )}
    </div>
  );
}
