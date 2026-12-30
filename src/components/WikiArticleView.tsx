import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FileQuestion,
  HardDrive,
  ShieldCheck,
  Usb,
} from 'lucide-react';
import {
  CALAMARES_INSTALL_STEPS,
  DEGUOS_ALL_BENEFITS,
  DEGUOS_COMPARISON_ROWS,
  INSTALL_FAQS,
  INSTALL_QUICK_ANSWER,
  INSTALL_USB_TOOLS,
  KDE_PLASMA_FIGURES,
  POST_INSTALL_CHECKLIST,
  RELEASE_FAQS,
  RELEASE_QUICK_ANSWER,
} from '../data/blogData';
import { useLanguage } from '../contexts/LanguageContext';
import { OS_EDITIONS, PERFORMANCE_METRICS, SYSTEM_REQUIREMENTS } from '../data/deguData';
import { WIKI_HOME_ITEM, WikiNavItem } from '../data/wikiNavData';
import {
  BENEFITS_I18N,
  CALAMARES_TEXT_I18N,
  COMPARISON_ROWS_I18N,
  EDITIONS_I18N,
  INSTALL_FAQS_I18N,
  INSTALL_QUICK_ANSWER_I18N,
  KDE_FIGURES_TEXT_I18N,
  PERFORMANCE_METRICS_I18N,
  POST_INSTALL_I18N,
  RELEASE_FAQS_I18N,
  RELEASE_QUICK_ANSWER_I18N,
  USB_TOOLS_I18N,
  WIKI_UI_I18N,
  translateNavItemLabel,
  translateSectionTitle,
} from '../data/wikiTranslations';
import { getWikiPathForItem } from '../utils/wikiLogic';
import { DeguLogo } from './DeguLogo';
import { FaqSearchList } from './FaqSearchList';
import { OptimizedImage } from './OptimizedImage';

interface WikiArticleViewProps {
  item: WikiNavItem;
  onSelectItem: (itemId: string) => void;
}

function getAssetDimensions(path: string): { width: number; height: number } {
  if (path.includes('kde-plasma-')) {
    return { width: 1920, height: 1080 };
  }
  return { width: 1280, height: 720 };
}

export function WikiArticleView({ item, onSelectItem }: WikiArticleViewProps) {
  const { lang, t } = useLanguage();
  const ui = WIKI_UI_I18N[lang];
  const itemLabel = translateNavItemLabel(item.id, item.label, lang);
  const sectionLabel = translateSectionTitle(item.sectionId, item.sectionLabel, lang);

  const installQuickAnswer = lang === 'en' ? INSTALL_QUICK_ANSWER : INSTALL_QUICK_ANSWER_I18N[lang];
  const releaseQuickAnswer = lang === 'en' ? RELEASE_QUICK_ANSWER : RELEASE_QUICK_ANSWER_I18N[lang];
  const usbTools = lang === 'en' ? INSTALL_USB_TOOLS : USB_TOOLS_I18N[lang];
  const perfMetrics = lang === 'en' ? PERFORMANCE_METRICS : PERFORMANCE_METRICS_I18N[lang];
  const benefits = lang === 'en' ? DEGUOS_ALL_BENEFITS : BENEFITS_I18N[lang];
  const comparisonRows = lang === 'en' ? DEGUOS_COMPARISON_ROWS : COMPARISON_ROWS_I18N[lang];
  const installFaqs = lang === 'en' ? INSTALL_FAQS : INSTALL_FAQS_I18N[lang];
  const releaseFaqs = lang === 'en' ? RELEASE_FAQS : RELEASE_FAQS_I18N[lang];
  const kdeFigures =
    lang === 'en'
      ? KDE_PLASMA_FIGURES
      : KDE_PLASMA_FIGURES.map((fig, idx) => ({
          ...fig,
          ...KDE_FIGURES_TEXT_I18N[lang][idx],
        }));
  const calamaresSteps =
    lang === 'en'
      ? CALAMARES_INSTALL_STEPS
      : CALAMARES_INSTALL_STEPS.map((step, idx) => ({
          ...step,
          ...CALAMARES_TEXT_I18N[lang][idx],
        }));
  const postInstallTasks =
    lang === 'en'
      ? POST_INSTALL_CHECKLIST
      : POST_INSTALL_CHECKLIST.map((task, idx) => ({
          ...task,
          ...POST_INSTALL_I18N[lang][idx],
        }));

  const breadcrumb = (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center gap-2 text-xs text-[var(--wiki-text-muted)]"
    >
      <a
        href={getWikiPathForItem(WIKI_HOME_ITEM)}
        onClick={(e) => {
          e.preventDefault();
          onSelectItem('home');
        }}
        className="hover:text-[var(--wiki-accent)] transition-colors"
      >
        {ui.wikiBrand}
      </a>
      <span aria-hidden="true">/</span>
      <span>{sectionLabel}</span>
      <span aria-hidden="true">/</span>
      <span className="text-[var(--wiki-text-secondary)]">{itemLabel}</span>
    </nav>
  );

  if (item.kind === 'home') {
    return (
      <article className="flex min-h-[calc(100vh-11rem)] items-center justify-center py-12">
        <div className="flex w-full max-w-3xl flex-col items-start gap-7 sm:flex-row sm:items-center sm:gap-12 md:gap-16">
          <DeguLogo className="h-24 w-24 shrink-0 sm:h-32 sm:w-32 md:h-40 md:w-40" />

          <div className="min-w-0">
            <h1
              className="font-display text-4xl font-bold tracking-tight text-[var(--wiki-text)] sm:text-5xl md:text-6xl leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              {t.home.title}
            </h1>
            <p className="mt-3 text-xl font-light tracking-tight text-[var(--wiki-text-secondary)] sm:text-2xl md:text-[1.9rem] leading-snug">
              {t.home.welcomePrefix}
              <strong className="font-semibold text-[var(--wiki-text)]">
                {t.home.welcomeHighlight}
              </strong>
              {t.home.welcomeSuffix}
            </p>
            <p className="mt-4 text-sm text-[var(--wiki-text-muted)] sm:text-base">
              {t.home.maintainedLine}
            </p>
          </div>
        </div>
      </article>
    );
  }

  if (item.kind === 'installation') {
    return (
      <article className="wiki-article-prose">
        {breadcrumb}

        <header className="mt-5">
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[var(--wiki-text-muted)]">
            <span className="font-medium text-[var(--wiki-accent)]">
              {ui.installKicker}
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime="2026-12-29">{ui.installUpdated}</time>
            <span aria-hidden="true">·</span>
            <span>{ui.installMeta}</span>
          </div>

          <h1
            className="mt-3 font-display font-semibold tracking-tight text-[var(--wiki-text)]"
            style={{ textWrap: 'balance' }}
          >
            {ui.installH1}
          </h1>

          <p className="mt-4 max-w-3xl leading-relaxed text-[var(--wiki-text-secondary)]">
            {ui.installLead}
          </p>
        </header>

        <aside
          aria-label="Quick Installation Summary"
          className="wiki-callout mt-8 rounded-2xl p-6"
        >
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[var(--wiki-accent)]">
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{ui.quickAnswerLabel} — {installQuickAnswer.question}</span>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--wiki-text-secondary)] sm:text-base">
            {installQuickAnswer.answer}
          </p>
        </aside>

        <nav
          aria-label="Installation guide sections"
          className="wiki-card mt-8 rounded-2xl p-6"
        >
          <h2 className="text-xs font-semibold tracking-wide text-[var(--wiki-text-muted)]">
            {ui.onThisPage}
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2">
            <a href="#prerequisites" className="text-[var(--wiki-text-secondary)] hover:text-[var(--wiki-accent)] transition-colors">
              {ui.toc1}
            </a>
            <a href="#bootable-usb" className="text-[var(--wiki-text-secondary)] hover:text-[var(--wiki-accent)] transition-colors">
              {ui.toc2}
            </a>
            <a href="#boot-live-media" className="text-[var(--wiki-text-secondary)] hover:text-[var(--wiki-accent)] transition-colors">
              {ui.toc3}
            </a>
            <a href="#calamares-walkthrough" className="text-[var(--wiki-text-secondary)] hover:text-[var(--wiki-accent)] transition-colors">
              {ui.toc4}
            </a>
            <a href="#post-install" className="text-[var(--wiki-text-secondary)] hover:text-[var(--wiki-accent)] transition-colors">
              {ui.toc5}
            </a>
            <a href="#install-faq" className="text-[var(--wiki-text-secondary)] hover:text-[var(--wiki-accent)] transition-colors">
              {ui.toc6}
            </a>
          </div>
        </nav>

        <section id="prerequisites" aria-labelledby="prereq-heading" className="mt-12 scroll-mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="prereq-heading"
                className="font-display font-semibold tracking-tight text-[var(--wiki-text)]"
              >
                {ui.sec1Heading}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--wiki-text-muted)] sm:text-base">
                {ui.sec1Sub}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectItem('requirements')}
              className="text-sm font-medium text-[var(--wiki-accent)] hover:underline cursor-pointer"
            >
              {ui.viewReq}
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {SYSTEM_REQUIREMENTS.map((tier) => (
              <div key={tier.tier} className="wiki-card rounded-2xl p-5">
                <h3 className="font-display text-base font-semibold text-[var(--wiki-text)]">
                  {ui.tierLabels[tier.tier]}
                </h3>
                <dl className="mt-4 space-y-2.5 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[var(--wiki-text-muted)]">{ui.cpuLabel}</dt>
                    <dd className="text-end font-medium text-[var(--wiki-text)]" dir="ltr">{tier.cpu}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[var(--wiki-text-muted)]">{ui.ramLabel}</dt>
                    <dd className="text-end font-medium tabular-nums text-[var(--wiki-text)]" dir="ltr">
                      {tier.ram}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[var(--wiki-text-muted)]">{ui.storageLabel}</dt>
                    <dd className="text-end font-medium tabular-nums text-[var(--wiki-text)]" dir="ltr">
                      {tier.storage}
                    </dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </section>

        <section id="bootable-usb" aria-labelledby="usb-heading" className="mt-14 scroll-mt-20">
          <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[var(--wiki-accent)]">
            <Usb className="h-4 w-4" aria-hidden="true" />
            <span>{ui.prepKicker}</span>
          </div>
          <h2
            id="usb-heading"
            className="mt-1.5 font-display font-semibold tracking-tight text-[var(--wiki-text)]"
          >
            {ui.sec2Heading}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--wiki-text-muted)] sm:text-base">
            {ui.sec2Sub}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {usbTools.map((tool) => (
              <div key={tool.name} className="wiki-card rounded-2xl p-5">
                <p className="text-xs font-medium text-[var(--wiki-accent)]">{tool.platforms}</p>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-[var(--wiki-text)]">
                  {tool.name}
                </h3>
                <p className="mt-1 text-xs text-[var(--wiki-text-muted)]">{tool.recommendedFor}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--wiki-text-secondary)]">
                  {tool.steps}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="boot-live-media" aria-labelledby="boot-live-heading" className="mt-14 scroll-mt-20">
          <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[var(--wiki-accent)]">
            <HardDrive className="h-4 w-4" aria-hidden="true" />
            <span>{ui.uefiKicker}</span>
          </div>
          <h2
            id="boot-live-heading"
            className="mt-1.5 font-display font-semibold tracking-tight text-[var(--wiki-text)]"
          >
            {ui.sec3Heading}
          </h2>
          <div className="wiki-card mt-5 rounded-2xl p-6">
            <ol className="space-y-4 text-sm leading-relaxed text-[var(--wiki-text-secondary)] sm:text-base">
              <li>
                <strong className="text-[var(--wiki-text)]">{ui.bootStep1Title}</strong>{' '}
                {ui.bootStep1Rest}
              </li>
              <li>
                <strong className="text-[var(--wiki-text)]">{ui.bootStep2Title}</strong>{' '}
                {ui.bootStep2Rest}
              </li>
              <li>
                <strong className="text-[var(--wiki-text)]">{ui.bootStep3Title}</strong>{' '}
                {ui.bootStep3Rest}
              </li>
            </ol>
          </div>
        </section>

        <section
          id="calamares-walkthrough"
          aria-labelledby="calamares-heading"
          className="mt-14 scroll-mt-20"
        >
          <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[var(--wiki-accent)]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>{ui.guidedKicker}</span>
          </div>
          <h2
            id="calamares-heading"
            className="mt-1.5 font-display font-semibold tracking-tight text-[var(--wiki-text)]"
          >
            {ui.sec4Heading}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--wiki-text-muted)] sm:text-base">
            {ui.sec4Sub}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {calamaresSteps.map((step) => (
              <a
                key={step.id}
                href={`#${step.id}`}
                className="wiki-card rounded-lg px-3 py-1.5 text-xs font-medium text-[var(--wiki-text-secondary)] hover:text-[var(--wiki-accent)] transition-colors whitespace-nowrap"
              >
                {step.stepNumber}. {step.sidebarLabel}
              </a>
            ))}
          </div>

          <div className="mt-8 space-y-10">
            {calamaresSteps.map((step) => (
              <section
                key={step.id}
                id={step.id}
                className="wiki-card scroll-mt-20 overflow-hidden rounded-2xl"
              >
                <div className="border-b border-[var(--wiki-border)] px-6 py-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--wiki-text-muted)]">
                    <span className="font-mono font-medium text-[var(--wiki-accent)]">
                      {ui.screenWord} 0{step.stepNumber} · {step.sidebarLabel}
                    </span>
                    <span className="tabular-nums">{ui.stepOf8(step.stepNumber)}</span>
                  </div>
                  <h3 className="mt-2 font-display font-semibold text-[var(--wiki-text)]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--wiki-text-secondary)] sm:text-base">
                    {step.summary}
                  </p>
                </div>

                <figure className="bg-black/40">
                  <OptimizedImage
                    src={step.imageSrc}
                    alt={step.imageAlt}
                    {...getAssetDimensions(step.imageSrc)}
                    loading={step.stepNumber === 1 ? 'eager' : 'lazy'}
                    decoding="async"
                    fetchPriority={step.stepNumber === 1 ? 'high' : undefined}
                    referrerPolicy="no-referrer"
                    className="aspect-[16/9] w-full object-cover"
                  />
                  <figcaption className="border-t border-[var(--wiki-border)] bg-[var(--wiki-surface)] px-6 py-3 text-xs text-[var(--wiki-text-muted)]">
                    {step.caption}
                  </figcaption>
                </figure>

                <div className="space-y-4 p-6">
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--wiki-text-secondary)]">
                    {step.instructions.map((instruction) => (
                      <li key={instruction} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--wiki-accent)]"
                          aria-hidden="true"
                        />
                        <span>{instruction}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="wiki-callout rounded-xl px-4 py-3 text-xs leading-relaxed text-[var(--wiki-text-secondary)] sm:text-sm">
                    <strong className="text-[var(--wiki-accent)]">{ui.tipLabel}</strong> {step.tip}
                  </div>

                  {step.warning && (
                    <div className="wiki-warning flex items-start gap-2.5 rounded-xl px-4 py-3 text-xs leading-relaxed sm:text-sm">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <div>
                        <strong className="font-semibold">{ui.cautionLabel}</strong> {step.warning}
                      </div>
                    </div>
                  )}
                </div>
              </section>
            ))}
          </div>
        </section>

        <section id="post-install" aria-labelledby="post-install-heading" className="mt-14 scroll-mt-20">
          <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[var(--wiki-accent)]">
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            <span>{ui.firstBootKicker}</span>
          </div>
          <h2
            id="post-install-heading"
            className="mt-1.5 font-display font-semibold tracking-tight text-[var(--wiki-text)]"
          >
            {ui.sec5Heading}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--wiki-text-muted)] sm:text-base">
            {ui.sec5Sub}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {postInstallTasks.map((task) => (
              <div key={task.title} className="wiki-card rounded-2xl p-6">
                <h3 className="font-display font-semibold text-[var(--wiki-text)]">{task.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--wiki-text-secondary)]">
                  {task.description}
                </p>
                {task.command && (
                  <pre className="wiki-code mt-3 overflow-x-auto rounded-lg px-3 py-2 font-mono text-xs" dir="ltr">
                    <code>{task.command}</code>
                  </pre>
                )}
              </div>
            ))}
          </div>
        </section>

        <section id="install-faq" aria-labelledby="install-faq-heading" className="mt-14 scroll-mt-20">
          <h2
            id="install-faq-heading"
            className="font-display font-semibold tracking-tight text-[var(--wiki-text)]"
          >
            {ui.sec6Heading}
          </h2>
          <FaqSearchList
            faqs={installFaqs}
            inputId="install-faq-search"
            placeholder={ui.faqPlaceholderInstall}
            ariaLabel={ui.faqAriaInstall}
          />
        </section>
      </article>
    );
  }

  if (item.kind === 'release-26-12') {
    return (
      <article className="wiki-article-prose">
        {breadcrumb}

        <header className="mt-5">
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[var(--wiki-text-muted)]">
            <span className="font-medium text-[var(--wiki-accent)]">
              {ui.releaseKicker}
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime="2026-12-29">{ui.releaseDate}</time>
            <span aria-hidden="true">·</span>
            <span>{ui.releaseMeta}</span>
          </div>

          <h1
            className="mt-3 font-display font-semibold tracking-tight text-[var(--wiki-text)]"
            style={{ textWrap: 'balance' }}
          >
            {ui.releaseH1}
          </h1>

          <p className="mt-4 max-w-3xl leading-relaxed text-[var(--wiki-text-secondary)]">
            {ui.releaseLead}
          </p>
        </header>

        <aside aria-label="Quick Answer Summary" className="wiki-callout mt-8 rounded-2xl p-6">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[var(--wiki-accent)]">
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{ui.quickOverviewLabel} — {releaseQuickAnswer.question}</span>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--wiki-text-secondary)] sm:text-base">
            {releaseQuickAnswer.answer}
          </p>
        </aside>

        <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {perfMetrics.map((metric) => (
            <div key={metric.label} className="wiki-card rounded-2xl p-5">
              <p className="text-xs font-medium text-[var(--wiki-text-muted)]">{metric.label}</p>
              <p className="mt-1.5 font-display text-xl font-semibold tabular-nums text-[var(--wiki-text)] sm:text-2xl">
                <span dir="ltr" className="inline-block">{metric.value}</span>
              </p>
              <p className="mt-1 text-xs text-[var(--wiki-text-muted)]">{metric.detail}</p>
            </div>
          ))}
        </div>

        <section aria-labelledby="all-benefits-heading" className="mt-14">
          <h2
            id="all-benefits-heading"
            className="font-display font-semibold tracking-tight text-[var(--wiki-text)]"
          >
            {ui.benefitsHeading}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--wiki-text-muted)] sm:text-base">
            {ui.benefitsSub}
          </p>

          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
            {benefits.map((benefit) => (
              <div key={benefit.number} className="wiki-card rounded-2xl p-6">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="font-mono text-[var(--wiki-accent)]">{benefit.number}.</span>
                  <span className="text-[var(--wiki-text-muted)]">{benefit.highlight}</span>
                </div>
                <h3 className="mt-3 font-display font-semibold text-[var(--wiki-text)]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--wiki-text-secondary)]">
                  {benefit.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="kde-visual-tour-heading" className="mt-14">
          <h2
            id="kde-visual-tour-heading"
            className="font-display font-semibold tracking-tight text-[var(--wiki-text)]"
          >
            {ui.kdeHeading}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--wiki-text-muted)] sm:text-base">
            {ui.kdeSub}
          </p>

          <div className="mt-8 space-y-8">
            {kdeFigures.map((fig, idx) => (
              <figure key={fig.title} className="wiki-card overflow-hidden rounded-2xl">
                <div className="bg-black/40">
                  <OptimizedImage
                    src={fig.imageSrc}
                    alt={fig.imageAlt}
                    {...getAssetDimensions(fig.imageSrc)}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    fetchPriority={idx === 0 ? 'high' : undefined}
                    referrerPolicy="no-referrer"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
                <figcaption className="p-6">
                  <h3 className="font-display font-semibold text-[var(--wiki-text)]">{fig.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--wiki-text-secondary)]">
                    {fig.details}
                  </p>
                  <p className="mt-2 text-xs text-[var(--wiki-text-muted)]">{fig.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section aria-labelledby="comparison-heading" className="mt-14">
          <h2
            id="comparison-heading"
            className="font-display font-semibold tracking-tight text-[var(--wiki-text)]"
          >
            {ui.compareHeading}
          </h2>
          <div className="wiki-card mt-6 overflow-x-auto rounded-2xl">
            <table className="w-full min-w-[600px] text-start text-sm">
              <thead>
                <tr className="border-b border-[var(--wiki-border)] text-xs font-medium text-[var(--wiki-text-muted)]">
                  <th className="px-5 py-3.5 text-start">{ui.cmpCategory}</th>
                  <th className="px-5 py-3.5 text-start">{ui.cmpWindows}</th>
                  <th className="px-5 py-3.5 text-start">{ui.cmpOther}</th>
                  <th className="px-5 py-3.5 text-start text-[var(--wiki-accent)]">{ui.cmpDegu}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--wiki-border)]">
                {comparisonRows.map((row) => (
                  <tr key={row.topic} className="align-top">
                    <td className="px-5 py-4 font-medium text-[var(--wiki-text)]">{row.topic}</td>
                    <td className="px-5 py-4 text-[var(--wiki-text-muted)]">{row.windows}</td>
                    <td className="px-5 py-4 text-[var(--wiki-text-muted)]">{row.otherDistros}</td>
                    <td className="px-5 py-4 font-medium text-[var(--wiki-text)]">
                      <span className="inline-flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--wiki-accent)]"
                          aria-hidden="true"
                        />
                        <span>{row.deguos}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="release-faq-heading" className="mt-14 scroll-mt-20">
          <h2
            id="release-faq-heading"
            className="font-display font-semibold tracking-tight text-[var(--wiki-text)]"
          >
            {ui.releaseFaqHeading}
          </h2>
          <FaqSearchList
            faqs={releaseFaqs}
            inputId="release-faq-search"
            placeholder={ui.faqPlaceholderRelease}
            ariaLabel={ui.faqAriaRelease}
          />
        </section>
      </article>
    );
  }

  if (item.kind === 'requirements') {
    return (
      <article className="wiki-article-prose">
        {breadcrumb}

        <header className="mt-5">
          <p className="text-xs font-medium tracking-wide text-[var(--wiki-accent)]">
            {ui.cmpDegu}
          </p>
          <h1
            className="mt-2 font-display font-semibold tracking-tight text-[var(--wiki-text)]"
            style={{ textWrap: 'balance' }}
          >
            {ui.reqH1}
          </h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-[var(--wiki-text-secondary)]">
            {ui.reqSub}
          </p>
        </header>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {SYSTEM_REQUIREMENTS.map((tier) => (
            <section
              key={tier.tier}
              className={`rounded-2xl p-6 ${
                tier.highlighted ? 'wiki-callout' : 'wiki-card'
              }`}
            >
              <div className="flex items-center justify-between gap-3 border-b border-[var(--wiki-border)] pb-3.5">
                <h2 className="font-display text-lg font-semibold text-[var(--wiki-text)]">
                  {ui.tierLabels[tier.tier]}
                </h2>
                {tier.highlighted && (
                  <span className="text-xs font-medium text-[var(--wiki-accent)]">
                    {ui.optimalLabel}
                  </span>
                )}
              </div>

              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="text-xs text-[var(--wiki-text-muted)]">{ui.cpuArchLabel}</dt>
                  <dd className="mt-1 font-medium text-[var(--wiki-text)]">
                    <span dir="ltr" className="inline-block">{tier.cpu}</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--wiki-text-muted)]">{ui.ramLabel}</dt>
                  <dd className="mt-1 font-display text-lg font-semibold tabular-nums text-[var(--wiki-text)]">
                    <span dir="ltr" className="inline-block">{tier.ram}</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--wiki-text-muted)]">{ui.storageSpaceLabel}</dt>
                  <dd className="mt-1 font-display text-lg font-semibold tabular-nums text-[var(--wiki-text)]">
                    <span dir="ltr" className="inline-block">{tier.storage}</span>
                  </dd>
                </div>
              </dl>
            </section>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onSelectItem('installation')}
            className="glass-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium cursor-pointer"
          >
            {ui.openInstallBtn}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onSelectItem('versions-26-12')}
            className="glass-btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium cursor-pointer"
          >
            {ui.releaseNotesBtn}
          </button>
        </div>
      </article>
    );
  }

  if (item.kind.startsWith('edition-')) {
    const editionId = item.kind.replace('edition-', '');
    const edition = OS_EDITIONS.find((e) => e.id === editionId) ?? OS_EDITIONS[0];
    const localizedEdition = lang === 'en' ? null : EDITIONS_I18N[lang][edition.id];
    const editionName = localizedEdition?.name ?? edition.name;
    const editionShortLabel = localizedEdition?.shortLabel ?? edition.shortLabel;
    const editionSummary = localizedEdition?.summary ?? edition.summary;
    const editionDe = localizedEdition?.desktopEnvironment ?? edition.desktopEnvironment;
    const editionHighlights = localizedEdition?.includedHighlights ?? edition.includedHighlights;

    return (
      <article className="wiki-article-prose">
        {breadcrumb}

        <header className="mt-5">
          <p className="text-xs font-medium tracking-wide text-[var(--wiki-accent)]">
            {ui.editionKicker}
          </p>
          <h1
            className="mt-2 font-display font-semibold tracking-tight text-[var(--wiki-text)]"
            style={{ textWrap: 'balance' }}
          >
            {editionName}
          </h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-[var(--wiki-text-secondary)]">
            {editionSummary}
          </p>
        </header>

        <div className="mt-6 flex flex-wrap gap-2">
          {OS_EDITIONS.map((ed) => {
            const active = ed.id === edition.id;
            const tabLabel = lang === 'en' ? ed.shortLabel : EDITIONS_I18N[lang][ed.id].shortLabel;
            return (
              <button
                key={ed.id}
                type="button"
                onClick={() => onSelectItem(`edition-${ed.id}`)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--wiki-accent-soft)] text-[var(--wiki-accent)] border border-[var(--wiki-accent-border)]'
                    : 'wiki-card text-[var(--wiki-text-secondary)] hover:text-[var(--wiki-text)]'
                }`}
              >
                {tabLabel}
              </button>
            );
          })}
        </div>

        <div className="wiki-card mt-6 rounded-2xl p-6">
          <dl className="grid grid-cols-1 gap-5 sm:grid-cols-3 text-sm">
            <div>
              <dt className="text-xs text-[var(--wiki-text-muted)]">{ui.isoSizeLabel}</dt>
              <dd className="mt-1 font-display text-lg font-semibold tabular-nums text-[var(--wiki-text)]">
                <span dir="ltr" className="inline-block">{edition.baseSizeGB.toFixed(2)} GB</span>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--wiki-text-muted)]">{ui.kernelLabel}</dt>
              <dd className="mt-1 font-medium text-[var(--wiki-text)]">
                <span dir="ltr" className="inline-block">{edition.kernel}</span>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--wiki-text-muted)]">{ui.deLabel}</dt>
              <dd className="mt-1 font-medium text-[var(--wiki-text)]">{editionDe}</dd>
            </div>
          </dl>

          <div className="mt-6 border-t border-[var(--wiki-border)] pt-5">
            <h2 className="font-display text-base font-semibold text-[var(--wiki-text)]">
              {ui.highlightsHeading}
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[var(--wiki-text-secondary)]">
              {editionHighlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--wiki-accent)]"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onSelectItem('installation')}
            className="glass-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium cursor-pointer"
          >
            {ui.installPrefix} {editionShortLabel}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onSelectItem('requirements')}
            className="glass-btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium cursor-pointer"
          >
            {ui.checkReqBtn}
          </button>
        </div>
      </article>
    );
  }

  // Honest pending state — zero dummy article content
  return (
    <article className="wiki-article-prose">
      {breadcrumb}

      <div className="wiki-card mt-8 rounded-2xl p-8 sm:p-10">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--wiki-accent-soft)] text-[var(--wiki-accent)]">
          <FileQuestion className="h-5 w-5" aria-hidden="true" />
        </div>

        <p className="mt-5 text-xs font-medium tracking-wide text-[var(--wiki-accent)]">
          {t.pending.kicker}
        </p>
        <h1 className="mt-2 font-display font-semibold tracking-tight text-[var(--wiki-text)]">
          {itemLabel}
        </h1>
        <p className="mt-3 text-base font-medium text-[var(--wiki-text-secondary)]">
          {t.pending.heading}
        </p>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--wiki-text-muted)]">
          {t.pending.body}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={getWikiPathForItem({ ...item, slug: 'installation' })}
            onClick={(e) => {
              e.preventDefault();
              onSelectItem('installation');
            }}
            className="glass-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium"
          >
            {t.pending.ctaInstall}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </a>
          <a
            href={getWikiPathForItem({ ...item, slug: 'versions/deguos-26.12' })}
            onClick={(e) => {
              e.preventDefault();
              onSelectItem('versions-26-12');
            }}
            className="glass-btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium"
          >
            {t.pending.ctaRelease}
          </a>
        </div>
      </div>
    </article>
  );
}
