import {
  ALL_WIKI_ITEMS,
  DEFAULT_WIKI_ITEM_ID,
  WikiNavItem,
} from '../data/wikiNavData';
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
import {
  OS_EDITIONS,
  PERFORMANCE_METRICS,
  SYSTEM_REQUIREMENTS,
} from '../data/deguData';

export type TextScale = 'small' | 'standard' | 'large';
export type ContentWidth = 'standard' | 'wide' | 'focus';
export type ColorMode = 'automatic' | 'default' | 'light' | 'dark';

export interface WikiSearchResult {
  item: WikiNavItem;
  matchSnippet: string;
  anchor?: string;
  score: number;
}

export interface ExportDocument {
  title: string;
  subtitle: string;
  filenameBase: string;
  sectionLabel: string;
  updatedAt: string;
  canonicalUrl: string;
  blocks: ExportBlock[];
}

export type ExportBlock =
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'callout'; label: string; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'code'; code: string }
  | { type: 'table'; headers: string[]; rows: string[][] };

function normalizeBasePath(basePath: string): string {
  const cleaned = basePath.trim().replace(/\/+$/, '');
  return cleaned === '' || cleaned === '/' ? '' : cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
}

function getRuntimeBasePath(): string {
  const envBase =
    typeof import.meta !== 'undefined'
      ? (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL
      : undefined;
  if (!envBase || envBase === '/') {
    return '';
  }
  return normalizeBasePath(envBase);
}

/**
 * Resolves wiki item ID from URL pathname.
 * Supports `/`, `/wiki`, `/wiki/<slug>`, `/<slug>`, and legacy blog paths
 * such as `/blog/how-to-install`, `/blog/release/26.12`, and `/requirements`.
 */
export function resolveWikiItemIdFromPath(
  pathname: string,
  basePath = getRuntimeBasePath()
): string {
  const cleanBase = normalizeBasePath(basePath);
  let relative = pathname;
  if (cleanBase && (relative === cleanBase || relative.startsWith(`${cleanBase}/`))) {
    relative = relative.slice(cleanBase.length);
  }
  relative = relative.replace(/\/+$/, '') || '/';

  // Strip leading `/wiki` so both `mysite.com/wiki/installation` and `/installation` resolve
  if (relative === '/wiki') {
    return DEFAULT_WIKI_ITEM_ID;
  }
  if (relative.startsWith('/wiki/')) {
    relative = relative.slice('/wiki'.length);
  }

  const normalized = relative.replace(/^\/+|\/+$/g, '');
  if (!normalized) {
    return DEFAULT_WIKI_ITEM_ID;
  }

  // Legacy / alias mappings from remixed main website
  if (normalized === 'blog/how-to-install' || normalized === 'how-to-install') {
    return 'installation';
  }
  if (
    normalized === 'blog/release/26.12' ||
    normalized === 'release/26.12' ||
    normalized === 'deguos-26.12' ||
    normalized === '26.12'
  ) {
    return 'versions-26-12';
  }
  if (normalized === 'blog' || normalized === 'overview') {
    return DEFAULT_WIKI_ITEM_ID;
  }

  const exactMatch = ALL_WIKI_ITEMS.find((item) => item.slug === normalized);
  if (exactMatch) {
    return exactMatch.id;
  }

  return DEFAULT_WIKI_ITEM_ID;
}

/**
 * Builds clean wiki URL under `/wiki/<slug>` (avoiding `/wiki/wiki` if basePath already ends with `/wiki`).
 */
export function getWikiPathForItem(item: WikiNavItem, basePath = getRuntimeBasePath()): string {
  const cleanBase = normalizeBasePath(basePath);
  const wikiPrefix = cleanBase.endsWith('/wiki') ? cleanBase : `${cleanBase}/wiki`;
  return item.slug ? `${wikiPrefix}/${item.slug}` : wikiPrefix;
}

export function slugifyFilename(title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  return slug || 'deguos-wiki-document';
}

const SEARCHABLE_INDEX_ENTRIES: Array<{
  itemId: string;
  text: string;
  snippet: string;
  anchor?: string;
  boost: number;
}> = [
  {
    itemId: 'installation',
    text: `${INSTALL_QUICK_ANSWER.question} ${INSTALL_QUICK_ANSWER.answer} calamares usb rufus balenaetcher ventoy uefi bios dual boot windows`,
    snippet: INSTALL_QUICK_ANSWER.answer,
    boost: 25,
  },
  ...CALAMARES_INSTALL_STEPS.map((step) => ({
    itemId: 'installation',
    text: `${step.title} ${step.sidebarLabel} ${step.summary} ${step.instructions.join(' ')} ${step.tip}`,
    snippet: step.summary,
    anchor: step.id,
    boost: 16,
  })),
  ...INSTALL_FAQS.map((faq) => ({
    itemId: 'installation',
    text: `${faq.question} ${faq.answer}`,
    snippet: faq.answer,
    anchor: 'install-faq',
    boost: 14,
  })),
  {
    itemId: 'versions-26-12',
    text: `${RELEASE_QUICK_ANSWER.question} ${RELEASE_QUICK_ANSWER.answer} debian 13 kde plasma 6 breeze dark wayland`,
    snippet: RELEASE_QUICK_ANSWER.answer,
    boost: 24,
  },
  ...DEGUOS_ALL_BENEFITS.map((benefit) => ({
    itemId: 'versions-26-12',
    text: `${benefit.title} ${benefit.summary} ${benefit.highlight}`,
    snippet: benefit.summary,
    anchor: 'all-benefits-heading',
    boost: 12,
  })),
  ...RELEASE_FAQS.map((faq) => ({
    itemId: 'versions-26-12',
    text: `${faq.question} ${faq.answer}`,
    snippet: faq.answer,
    anchor: 'release-faq-heading',
    boost: 12,
  })),
  {
    itemId: 'requirements',
    text: SYSTEM_REQUIREMENTS.map((r) => `${r.tier} ${r.cpu} ${r.ram} ${r.storage}`).join(' ') + ' hardware specs minimum recommended maximum',
    snippet: 'Minimum: 2 GB RAM, 10 GB storage, 64-bit CPU. Recommended: 8 GB+ RAM, 50 GB+ SSD/NVMe.',
    boost: 20,
  },
];

export function searchWiki(query: string, items: WikiNavItem[] = ALL_WIKI_ITEMS): WikiSearchResult[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return items.filter((item) => item.hasPublishedContent).map((item) => ({
      item,
      matchSnippet: item.summary ?? `${item.sectionLabel} documentation`,
      score: 100,
    }));
  }

  const tokens = normalized.split(/\s+/).filter(Boolean);
  const byItem = new Map<string, WikiSearchResult>();

  for (const item of items) {
    const labelLower = item.label.toLowerCase();
    const metaLower = `${item.sectionLabel} ${item.summary ?? ''} ${item.slug}`.toLowerCase();
    const haystack = `${labelLower} ${metaLower}`;
    if (tokens.every((token) => haystack.includes(token))) {
      let score = item.hasPublishedContent ? 50 : 15;
      if (labelLower.includes(normalized)) score += 30;
      if (labelLower.startsWith(normalized)) score += 15;
      byItem.set(item.id, {
        item,
        matchSnippet: item.hasPublishedContent
          ? item.summary ?? `${item.sectionLabel} · Published guide`
          : `${item.sectionLabel} · Documentation pending`,
        score,
      });
    }
  }

  for (const entry of SEARCHABLE_INDEX_ENTRIES) {
    const haystack = entry.text.toLowerCase();
    if (!tokens.every((token) => haystack.includes(token))) continue;
    const item = items.find((i) => i.id === entry.itemId);
    if (!item) continue;

    const existing = byItem.get(item.id);
    const candidateScore = 30 + entry.boost + (haystack.includes(normalized) ? 20 : 0);
    if (!existing || candidateScore > existing.score) {
      byItem.set(item.id, {
        item,
        matchSnippet: entry.snippet,
        anchor: entry.anchor,
        score: candidateScore,
      });
    }
  }

  return Array.from(byItem.values())
    .sort((a, b) => b.score - a.score || a.item.label.localeCompare(b.item.label))
    .slice(0, 12);
}

export function buildExportDocument(item: WikiNavItem, canonicalUrl: string): ExportDocument {
  if (item.kind === 'installation') {
    return {
      title: 'How to Install DeguOS 26.12: Step-by-Step Calamares Installer Guide',
      subtitle: 'Official Installation Documentation · Calamares Installer · Debian 13 & KDE Plasma',
      filenameBase: 'deguos-26-12-installation-guide',
      sectionLabel: item.sectionLabel,
      updatedAt: 'December 29, 2026',
      canonicalUrl,
      blocks: [
        { type: 'callout', label: `Quick Answer — ${INSTALL_QUICK_ANSWER.question}`, text: INSTALL_QUICK_ANSWER.answer },
        { type: 'heading', level: 2, text: '1. Hardware Requirements Checklist' },
        {
          type: 'table',
          headers: ['Tier', 'CPU Architecture', 'RAM', 'Storage Space'],
          rows: SYSTEM_REQUIREMENTS.map((r) => [r.tier, r.cpu, r.ram, r.storage]),
        },
        { type: 'heading', level: 2, text: '2. Create Your Bootable USB Drive' },
        ...INSTALL_USB_TOOLS.flatMap((tool): ExportBlock[] => [
          { type: 'heading', level: 3, text: `${tool.name} (${tool.platforms})` },
          { type: 'paragraph', text: `${tool.recommendedFor}. ${tool.steps}` },
        ]),
        { type: 'heading', level: 2, text: '3. Boot From USB Into Live Session' },
        {
          type: 'list',
          items: [
            'Open your One-Time Boot Menu (F12 Dell/Lenovo, F8 ASUS, F9 HP, F11 MSI).',
            'Select UEFI: [Your USB Drive], then choose Start DeguOS 26.12 Live (KDE Plasma).',
            'Double-click Install DeguOS 26.12 on the desktop to launch Calamares.',
          ],
        },
        { type: 'heading', level: 2, text: '4. Calamares Installer Walkthrough (Steps 1–8)' },
        ...CALAMARES_INSTALL_STEPS.flatMap((step): ExportBlock[] => {
          const blocks: ExportBlock[] = [
            { type: 'heading', level: 3, text: step.title },
            { type: 'paragraph', text: step.summary },
            { type: 'list', items: step.instructions },
            { type: 'callout', label: 'Tip', text: step.tip },
          ];
          if (step.warning) {
            blocks.push({ type: 'callout', label: 'Caution', text: step.warning });
          }
          return blocks;
        }),
        { type: 'heading', level: 2, text: '5. Post-Install Checklist' },
        ...POST_INSTALL_CHECKLIST.flatMap((task): ExportBlock[] => {
          const blocks: ExportBlock[] = [
            { type: 'heading', level: 3, text: task.title },
            { type: 'paragraph', text: task.description },
          ];
          if (task.command) {
            blocks.push({ type: 'code', code: task.command });
          }
          return blocks;
        }),
        { type: 'heading', level: 2, text: '6. Installation Frequently Asked Questions' },
        ...INSTALL_FAQS.flatMap((faq): ExportBlock[] => [
          { type: 'heading', level: 3, text: faq.question },
          { type: 'paragraph', text: faq.answer },
        ]),
      ],
    };
  }

  if (item.kind === 'release-26-12') {
    return {
      title: 'DeguOS 26.12 Release: Fast, Freemium Linux Desktop Built for Speed and Any Flavour',
      subtitle: 'Official Release Notes · Debian 13 & KDE Plasma 6',
      filenameBase: 'deguos-26-12-release-notes',
      sectionLabel: item.sectionLabel,
      updatedAt: 'December 29, 2026',
      canonicalUrl,
      blocks: [
        { type: 'callout', label: `Quick Overview — ${RELEASE_QUICK_ANSWER.question}`, text: RELEASE_QUICK_ANSWER.answer },
        { type: 'heading', level: 2, text: 'Key Performance Figures' },
        {
          type: 'table',
          headers: ['Metric', 'Value', 'Detail'],
          rows: PERFORMANCE_METRICS.map((m) => [m.label, m.value, m.detail]),
        },
        { type: 'heading', level: 2, text: 'All Benefits of DeguOS 26.12' },
        ...DEGUOS_ALL_BENEFITS.flatMap((benefit): ExportBlock[] => [
          { type: 'heading', level: 3, text: `${benefit.number}. ${benefit.title}` },
          { type: 'paragraph', text: `${benefit.summary} (${benefit.highlight})` },
        ]),
        { type: 'heading', level: 2, text: 'KDE Plasma 6 Highlights' },
        ...KDE_PLASMA_FIGURES.flatMap((fig): ExportBlock[] => [
          { type: 'heading', level: 3, text: fig.title },
          { type: 'paragraph', text: `${fig.details} — ${fig.caption}` },
        ]),
        { type: 'heading', level: 2, text: 'Comparison vs Windows & Other Distros' },
        {
          type: 'table',
          headers: ['Category', 'Windows', 'Other Linux Distros', 'DeguOS 26.12'],
          rows: DEGUOS_COMPARISON_ROWS.map((row) => [row.topic, row.windows, row.otherDistros, row.deguos]),
        },
        { type: 'heading', level: 2, text: 'Release Frequently Asked Questions' },
        ...RELEASE_FAQS.flatMap((faq): ExportBlock[] => [
          { type: 'heading', level: 3, text: faq.question },
          { type: 'paragraph', text: faq.answer },
        ]),
      ],
    };
  }

  if (item.kind === 'requirements') {
    return {
      title: 'DeguOS 26.12 System Requirements',
      subtitle: 'Hardware specifications across Minimum, Maximum, and Recommended tiers',
      filenameBase: 'deguos-26-12-system-requirements',
      sectionLabel: item.sectionLabel,
      updatedAt: 'December 29, 2026',
      canonicalUrl,
      blocks: [
        {
          type: 'paragraph',
          text: 'DeguOS 26.12 runs smoothly on both older 64-bit hardware and modern NVMe workstations. Review the tiers below before preparing your bootable USB drive.',
        },
        {
          type: 'table',
          headers: ['Tier', 'CPU Architecture', 'RAM', 'Storage Space'],
          rows: SYSTEM_REQUIREMENTS.map((tier) => [tier.tier, tier.cpu, tier.ram, tier.storage]),
        },
      ],
    };
  }

  if (item.kind.startsWith('edition-')) {
    const editionId = item.kind.replace('edition-', '');
    const edition = OS_EDITIONS.find((e) => e.id === editionId) ?? OS_EDITIONS[0];
    return {
      title: edition.name,
      subtitle: `DeguOS 26.12 Edition · ${edition.desktopEnvironment}`,
      filenameBase: `deguos-26-12-edition-${edition.id}`,
      sectionLabel: item.sectionLabel,
      updatedAt: 'December 29, 2026',
      canonicalUrl,
      blocks: [
        { type: 'paragraph', text: edition.summary },
        {
          type: 'table',
          headers: ['Specification', 'Value'],
          rows: [
            ['Edition Name', edition.name],
            ['Base ISO Size', `${edition.baseSizeGB.toFixed(2)} GB`],
            ['Kernel', edition.kernel],
            ['Desktop Environment', edition.desktopEnvironment],
          ],
        },
        { type: 'heading', level: 2, text: 'Included Highlights' },
        { type: 'list', items: edition.includedHighlights },
      ],
    };
  }

  return {
    title: item.label,
    subtitle: `${item.sectionLabel} · Documentation Pending`,
    filenameBase: slugifyFilename(`deguos-wiki-${item.label}`),
    sectionLabel: item.sectionLabel,
    updatedAt: 'Pending Publication',
    canonicalUrl,
    blocks: [
      {
        type: 'paragraph',
        text: `No official article has been published yet for "${item.label}" under ${item.sectionLabel}. Check back as DeguOS Wiki documentation expands.`,
      },
      {
        type: 'list',
        items: [
          'Published guide: How to Install DeguOS 26.12: Step-by-Step Calamares Installer Guide',
          'Published guide: DeguOS 26.12 Release Notes & KDE Plasma 6 Highlights',
          'Published guide: DeguOS 26.12 System Requirements',
        ],
      },
    ],
  };
}

export function serializeDocumentToMarkdown(doc: ExportDocument): string {
  const lines: string[] = [
    `# ${doc.title}`,
    '',
    `> ${doc.subtitle}`,
    `> Section: ${doc.sectionLabel} | Updated: ${doc.updatedAt}`,
    `> Source: ${doc.canonicalUrl}`,
    '',
  ];

  for (const block of doc.blocks) {
    switch (block.type) {
      case 'heading':
        lines.push(`${block.level === 2 ? '##' : '###'} ${block.text}`, '');
        break;
      case 'paragraph':
        lines.push(block.text, '');
        break;
      case 'callout':
        lines.push(`> **${block.label}:** ${block.text}`, '');
        break;
      case 'list':
        for (const entry of block.items) {
          lines.push(`- ${entry}`);
        }
        lines.push('');
        break;
      case 'code':
        lines.push('```bash', block.code, '```', '');
        break;
      case 'table':
        lines.push(`| ${block.headers.join(' | ')} |`);
        lines.push(`| ${block.headers.map(() => '---').join(' | ')} |`);
        for (const row of block.rows) {
          lines.push(`| ${row.join(' | ')} |`);
        }
        lines.push('');
        break;
    }
  }

  return lines.join('\n').trim() + '\n';
}

export function resolveEffectiveTheme(
  colorMode: ColorMode,
  prefersDark: boolean
): 'default' | 'dark' | 'light' {
  if (colorMode === 'automatic') {
    return prefersDark ? 'default' : 'light';
  }
  return colorMode;
}
