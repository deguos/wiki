import {
  Archive,
  Check,
  FileArchive,
  FileCode2,
  FileImage,
  FileText,
  Link2,
  Loader2,
  Printer,
  Share2,
} from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { WikiNavItem } from '../data/wikiNavData';
import { WIKI_UI_I18N } from '../data/wikiTranslations';
import { ExportFormat, exportWikiDocument } from '../utils/wikiExport';
import {
  ColorMode,
  ContentWidth,
  TextScale,
  buildExportDocument,
  getWikiPathForItem,
} from '../utils/wikiLogic';

interface WikiLeftSidebarProps {
  activeItem: WikiNavItem;
  textScale: TextScale;
  contentWidth: ContentWidth;
  colorMode: ColorMode;
  onChangeTextScale: (value: TextScale) => void;
  onChangeContentWidth: (value: ContentWidth) => void;
  onChangeColorMode: (value: ColorMode) => void;
  onActionComplete?: () => void;
}

export function WikiLeftSidebar({
  activeItem,
  textScale,
  contentWidth,
  colorMode,
  onChangeTextScale,
  onChangeContentWidth,
  onChangeColorMode,
}: WikiLeftSidebarProps) {
  const { lang, t } = useLanguage();
  const ui = WIKI_UI_I18N[lang];
  const [copiedLink, setCopiedLink] = useState(false);
  const [busyFormat, setBusyFormat] = useState<ExportFormat | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const getCanonicalUrl = () => {
    if (typeof window === 'undefined') {
      return `https://deguos.github.io${getWikiPathForItem(activeItem)}`;
    }
    return `${window.location.origin}${getWikiPathForItem(activeItem)}`;
  };

  const handleCopyLink = async () => {
    const url = getCanonicalUrl();
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setStatusMessage(ui.linkCopied);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setStatusMessage(ui.copyBlocked);
    }
  };

  const handleShare = async () => {
    const url = getCanonicalUrl();
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `${activeItem.label} — ${ui.wikiBrand}`,
          url,
        });
        setStatusMessage(ui.sharedPage);
        return;
      } catch {
        // User canceled share or share unsupported; fall back to copy
      }
    }
    await handleCopyLink();
  };

  const handlePrint = () => {
    setStatusMessage(null);
    window.print();
  };

  const handleExport = async (format: ExportFormat) => {
    setBusyFormat(format);
    setStatusMessage(null);
    try {
      const doc = buildExportDocument(activeItem, getCanonicalUrl());
      const filename = await exportWikiDocument(doc, format);
      setStatusMessage(ui.downloadedFile(filename));
    } catch {
      setStatusMessage(ui.exportFailed(format));
    } finally {
      setBusyFormat(null);
    }
  };

  const exportButtons: Array<{
    format: ExportFormat;
    label: string;
    icon: typeof FileText;
  }> = [
    { format: 'pdf', label: t.tools.pdf, icon: FileText },
    { format: 'epub', label: t.tools.epub, icon: FileArchive },
    { format: 'md', label: t.tools.md, icon: FileCode2 },
    { format: 'odt', label: t.tools.odt, icon: FileText },
    { format: 'docx', label: t.tools.docx, icon: FileText },
    { format: 'jpg', label: t.tools.jpg, icon: FileImage },
  ];

  const textOptions: Array<{ value: TextScale; label: string }> = [
    { value: 'small', label: t.appearance.small },
    { value: 'standard', label: t.appearance.standard },
    { value: 'large', label: t.appearance.large },
  ];

  const widthOptions: Array<{ value: ContentWidth; label: string }> = [
    { value: 'standard', label: t.appearance.standard },
    { value: 'wide', label: t.appearance.wide },
    { value: 'focus', label: t.appearance.focus },
  ];

  const colorOptions: Array<{ value: ColorMode; label: string }> = [
    { value: 'automatic', label: t.appearance.automatic },
    { value: 'default', label: t.appearance.default },
    { value: 'light', label: t.appearance.light },
    { value: 'dark', label: t.appearance.dark },
  ];

  return (
    <div className="space-y-4 pb-6">
      {/* Print / Share / Export */}
      <section aria-labelledby="wiki-export-heading">
        <h2
          id="wiki-export-heading"
          className="border-b border-[var(--wiki-border)] pb-1.5 text-xs font-semibold tracking-wide text-[var(--wiki-text-muted)]"
        >
          {t.tools.heading}
        </h2>

        <div className="mt-1.5 flex flex-col gap-0.5">
          <button
            type="button"
            onClick={handleCopyLink}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-start text-[13px] text-[var(--wiki-text-secondary)] transition-colors hover:bg-[var(--wiki-surface-hover)] hover:text-[var(--wiki-text)] cursor-pointer"
          >
            {copiedLink ? (
              <Check className="h-3.5 w-3.5 shrink-0 text-[var(--wiki-accent)]" aria-hidden="true" />
            ) : (
              <Link2 className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
            )}
            <span className="whitespace-nowrap">{copiedLink ? t.tools.linkCopied : t.tools.link}</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-start text-[13px] text-[var(--wiki-text-secondary)] transition-colors hover:bg-[var(--wiki-surface-hover)] hover:text-[var(--wiki-text)] cursor-pointer"
          >
            <Share2 className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
            <span className="whitespace-nowrap">{t.tools.share}</span>
          </button>

          {activeItem.hasPublishedContent && (
            <>
              <button
                type="button"
                onClick={handlePrint}
                className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-start text-[13px] text-[var(--wiki-text-secondary)] transition-colors hover:bg-[var(--wiki-surface-hover)] hover:text-[var(--wiki-text)] cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
                <span className="whitespace-nowrap">{t.tools.print}</span>
              </button>

              <div className="my-1 border-t border-[var(--wiki-border)]" aria-hidden="true" />

              {exportButtons.map(({ format, label, icon: Icon }) => {
                const isBusy = busyFormat === format;
                return (
                  <button
                    key={format}
                    type="button"
                    disabled={busyFormat !== null}
                    onClick={() => handleExport(format)}
                    className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-start text-[13px] text-[var(--wiki-text-secondary)] transition-colors hover:bg-[var(--wiki-surface-hover)] hover:text-[var(--wiki-text)] disabled:opacity-60 cursor-pointer disabled:cursor-wait"
                  >
                    {isBusy ? (
                      <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-[var(--wiki-accent)]" aria-hidden="true" />
                    ) : (
                      <Icon className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
                    )}
                    <span className="truncate">{label}</span>
                  </button>
                );
              })}

              <button
                type="button"
                disabled={busyFormat !== null}
                onClick={() => handleExport('zip')}
                className="mt-1 flex w-full flex-col items-start rounded-xl border border-[var(--wiki-accent-border)] bg-[var(--wiki-accent-soft)] px-2.5 py-2 text-start transition-colors hover:border-[var(--wiki-accent)] disabled:opacity-60 cursor-pointer disabled:cursor-wait"
              >
                <span className="flex items-center gap-2 text-[13px] font-medium text-[var(--wiki-accent)]">
                  {busyFormat === 'zip' ? (
                    <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" aria-hidden="true" />
                  ) : (
                    <Archive className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  )}
                  {t.tools.zip}
                </span>
                <span className="mt-0.5 ps-5.5 text-[11px] text-[var(--wiki-text-muted)]">
                  {t.tools.zipHint}
                </span>
              </button>
            </>
          )}
        </div>

        {statusMessage && (
          <p
            aria-live="polite"
            className="mt-2 rounded-lg border border-[var(--wiki-border)] bg-[var(--wiki-surface)] px-2.5 py-1.5 text-[11px] text-[var(--wiki-text-secondary)] break-words"
          >
            {statusMessage}
          </p>
        )}
      </section>

      {/* Appearance */}
      <section aria-labelledby="wiki-appearance-heading" className="space-y-3">
        <h2
          id="wiki-appearance-heading"
          className="border-b border-[var(--wiki-border)] pb-1.5 text-xs font-semibold tracking-wide text-[var(--wiki-text-muted)]"
        >
          {t.appearance.heading}
        </h2>

        {/* Text */}
        <fieldset className="space-y-1">
          <legend className="text-xs font-medium text-[var(--wiki-text)]">
            {t.appearance.text}
          </legend>
          <div className="flex flex-col gap-0.5">
            {textOptions.map((opt) => (
              <label
                key={opt.value}
                className="flex items-center gap-2 rounded-lg px-2 py-1 text-[13px] text-[var(--wiki-text-secondary)] hover:bg-[var(--wiki-surface-hover)] hover:text-[var(--wiki-text)] cursor-pointer transition-colors"
              >
                <input
                  type="radio"
                  name="wiki-text-scale"
                  value={opt.value}
                  checked={textScale === opt.value}
                  onChange={() => onChangeTextScale(opt.value)}
                  className="h-3.5 w-3.5 accent-blue-500 cursor-pointer"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Width */}
        <fieldset className="space-y-1 border-t border-[var(--wiki-border)] pt-2.5">
          <legend className="text-xs font-medium text-[var(--wiki-text)]">
            {t.appearance.width}
          </legend>
          <div className="flex flex-col gap-0.5">
            {widthOptions.map((opt) => (
              <label
                key={opt.value}
                className="flex items-center gap-2 rounded-lg px-2 py-1 text-[13px] text-[var(--wiki-text-secondary)] hover:bg-[var(--wiki-surface-hover)] hover:text-[var(--wiki-text)] cursor-pointer transition-colors"
              >
                <input
                  type="radio"
                  name="wiki-content-width"
                  value={opt.value}
                  checked={contentWidth === opt.value}
                  onChange={() => onChangeContentWidth(opt.value)}
                  className="h-3.5 w-3.5 accent-blue-500 cursor-pointer"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Color */}
        <fieldset className="space-y-1 border-t border-[var(--wiki-border)] pt-2.5">
          <legend className="text-xs font-medium text-[var(--wiki-text)]">
            {t.appearance.color}
          </legend>
          <div className="flex flex-col gap-0.5">
            {colorOptions.map((opt) => (
              <label
                key={opt.value}
                className="flex items-center gap-2 rounded-lg px-2 py-1 text-[13px] text-[var(--wiki-text-secondary)] hover:bg-[var(--wiki-surface-hover)] hover:text-[var(--wiki-text)] cursor-pointer transition-colors"
              >
                <input
                  type="radio"
                  name="wiki-color-mode"
                  value={opt.value}
                  checked={colorMode === opt.value}
                  onChange={() => onChangeColorMode(opt.value)}
                  className="h-3.5 w-3.5 accent-blue-500 cursor-pointer"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </section>
    </div>
  );
}
