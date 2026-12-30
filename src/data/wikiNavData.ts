export type WikiArticleKind =
  | 'home'
  | 'installation'
  | 'release-26-12'
  | 'requirements'
  | 'edition-desktop'
  | 'edition-studio'
  | 'edition-minimal'
  | 'unpublished';

export interface WikiNavItem {
  id: string;
  label: string;
  slug: string;
  sectionId: string;
  sectionLabel: string;
  kind: WikiArticleKind;
  hasPublishedContent: boolean;
  summary?: string;
  badge?: string;
}

export interface WikiNavSection {
  id: string;
  title: string;
  isDividerHeading?: boolean;
  collapsible?: boolean;
  subLabel?: string;
  items: WikiNavItem[];
}

export const WIKI_SITE_URL = 'https://deguos.github.io/';

export const WIKI_NAV_SECTIONS: WikiNavSection[] = [
  {
    id: 'get-start',
    title: 'Get Start',
    items: [
      {
        id: 'requirements',
        label: 'Requirements',
        slug: 'requirements',
        sectionId: 'get-start',
        sectionLabel: 'Get Start',
        kind: 'requirements',
        hasPublishedContent: true,
        summary: 'Minimum, Maximum, and Recommended CPU, RAM, and storage specifications for DeguOS 26.12.',
      },
      {
        id: 'installation',
        label: 'Installation',
        slug: 'installation',
        sectionId: 'get-start',
        sectionLabel: 'Get Start',
        kind: 'installation',
        hasPublishedContent: true,
        summary: 'How to Install DeguOS 26.12: Step-by-Step Calamares Installer Guide with screenshots.',
      },
      {
        id: 'upgrade',
        label: 'Upgrade',
        slug: 'upgrade',
        sectionId: 'get-start',
        sectionLabel: 'Get Start',
        kind: 'unpublished',
        hasPublishedContent: false,
      },
      {
        id: 'release-notes',
        label: 'Release Notes',
        slug: 'release-notes',
        sectionId: 'get-start',
        sectionLabel: 'Get Start',
        kind: 'release-26-12',
        hasPublishedContent: true,
        summary: 'DeguOS 26.12 release guide: benefits, KDE Plasma 6 screenshots, comparisons, and FAQs.',
      },
      {
        id: 'versions-26-12',
        label: 'Versions',
        slug: 'versions/deguos-26.12',
        sectionId: 'get-start',
        sectionLabel: 'Get Start',
        kind: 'release-26-12',
        hasPublishedContent: true,
        summary: 'Official documentation and highlights for DeguOS 26.12 (Debian 13 & KDE Plasma 6).',
      },
    ],
  },
  {
    id: 'guide',
    title: 'Guide',
    isDividerHeading: true,
    items: [],
  },
  {
    id: 'editions',
    title: 'Editions',
    collapsible: true,
    subLabel: 'Select DeguOS Edition',
    items: [
      {
        id: 'edition-desktop',
        label: 'DeguOS Desktop',
        slug: 'editions/desktop',
        sectionId: 'editions',
        sectionLabel: 'Editions',
        kind: 'edition-desktop',
        hasPublishedContent: true,
        summary: 'Complete daily-driver desktop with the Degu Glass shell, Lumen Browser, and signed hardware drivers.',
      },
      {
        id: 'edition-studio',
        label: 'DeguOS Creator Studio',
        slug: 'editions/studio',
        sectionId: 'editions',
        sectionLabel: 'Editions',
        kind: 'edition-studio',
        hasPublishedContent: true,
        summary: 'Pre-tuned low-latency audio kernel with Degu Studio, Prism Audio, Vectoria, and calibrated ICC profiles.',
      },
      {
        id: 'edition-minimal',
        label: 'DeguOS Minimal Core',
        slug: 'editions/minimal',
        sectionId: 'editions',
        sectionLabel: 'Editions',
        kind: 'edition-minimal',
        hasPublishedContent: true,
        summary: 'Streamlined base image with net-installer and container runtime for custom deployments.',
      },
    ],
  },
  {
    id: 'administration',
    title: 'Administration',
    collapsible: true,
    items: [
      'Networking, Network Stacks & Connectivity',
      'Users, Permissions & Security',
      'Storage & Filesystems',
      'Hardware & Peripherals',
      'Virtualization & Containers',
      'System Services & Boot Process',
      'Hardware, Power Management, Firmware & Desktop Backend',
      'Troubleshooting & Recovery',
      'Logs, Diagnostics & Bug Reporting',
      'System Configuration Tools',
      'APT & Package Administration',
      'Server Daemons & Infrastructure Services',
    ].map((label) => createUnpublishedItem('administration', 'Administration', label)),
  },
  {
    id: 'developers',
    title: 'Developers',
    collapsible: true,
    items: [
      'Development Environments & Toolchains',
      'Packaging & Distribution',
      'OS Internals, Kernel & Custom Images',
      'Containers, Cloud & CI/CD',
      'SDKs, APIs & OS Contribution',
      'System Programming & Low-Level Internals',
      'Desktop & GUI Application Development',
      'Cross-Compilation, Embedded & Multi-Arch',
      'Security Research, Sandboxing & Reproducibility',
      'Enterprise Automation & Infrastructure as Code',
      'ML, Machine Learning & GPU Compute',
      'Kernel Modules & Hardware Driver Development',
      'Performance Profiling & Systems Benchmarking',
      'Web, Database & Microservices Development',
      'Upstream Debian & Open-Source Contribution',
    ].map((label) => createUnpublishedItem('developers', 'Developers', label)),
  },
  {
    id: 'user-guide',
    title: 'User Guide & Desktop Experience',
    collapsible: true,
    items: [
      'Desktop Environment & Workspaces',
      'Appearance & Customization',
      'Default Applications & Workflows',
      'Accessibility & Input',
      'Privacy & Digital Wellbeing',
    ].map((label) => createUnpublishedItem('user-guide', 'User Guide & Desktop Experience', label)),
  },
  {
    id: 'software-ecosystem',
    title: 'Software, Apps & Ecosystem',
    collapsible: true,
    items: [
      'App Store & Graphical Software',
      'Universal App Formats',
      'Running Windows, Mac & Android Apps',
      'Multimedia, Codecs & Creative Tools',
      'UI Kits',
    ].map((label) => createUnpublishedItem('software-ecosystem', 'Software, Apps & Ecosystem', label)),
  },
  {
    id: 'enterprise',
    title: 'Enterprise, Server & Fleet Management',
    collapsible: true,
    items: [
      'Deployment & Provisioning',
      'Fleet & Endpoint Management',
      'Directory & Identity Integration',
      'High Availability & Clustering',
      'Air-Gapped & Offline Environments',
    ].map((label) => createUnpublishedItem('enterprise', 'Enterprise, Server & Fleet Management', label)),
  },
  {
    id: 'security-compliance',
    title: 'Security, Privacy & Compliance',
    collapsible: true,
    items: [
      'Security Architecture',
      'Security Advisories (CVEs)',
      'Compliance & Hardening Guides',
      'Incident Response & Forensics',
    ].map((label) => createUnpublishedItem('security-compliance', 'Security, Privacy & Compliance', label)),
  },
  {
    id: 'reference-architecture',
    title: 'Reference, Architecture & Specs',
    collapsible: true,
    items: [
      'System Architecture & Filesystem Hierarchy',
      'CLI Tools & Command Reference',
      'Environment Variables & Config Schemas',
      'Hardware Compatibility List (HCL)',
    ].map((label) => createUnpublishedItem('reference-architecture', 'Reference, Architecture & Specs', label)),
  },
  {
    id: 'releases-roadmap',
    title: 'Releases, Roadmap & Lifecycle',
    collapsible: true,
    items: [
      {
        id: 'releases-whats-new',
        label: "Release Notes & What's New",
        slug: 'releases/whats-new',
        sectionId: 'releases-roadmap',
        sectionLabel: 'Releases, Roadmap & Lifecycle',
        kind: 'release-26-12',
        hasPublishedContent: true,
        summary: "Highlights and full official guide for DeguOS 26.12.",
      },
      createUnpublishedItem('releases-roadmap', 'Releases, Roadmap & Lifecycle', 'Support Lifecycle & EOL Dates'),
      createUnpublishedItem('releases-roadmap', 'Releases, Roadmap & Lifecycle', 'Known Issues & Errata'),
      createUnpublishedItem('releases-roadmap', 'Releases, Roadmap & Lifecycle', 'Product Roadmap'),
    ],
  },
  {
    id: 'reference',
    title: 'Reference',
    collapsible: true,
    items: [
      'Troubleshooting',
      'Recovery',
      'Changelogs',
      'Contributing',
      'Community',
    ].map((label) => createUnpublishedItem('reference', 'Reference', label)),
  },
];

function slugifyLabel(label: string): string {
  return label
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function createUnpublishedItem(
  sectionId: string,
  sectionLabel: string,
  label: string
): WikiNavItem {
  const shortSlug = slugifyLabel(label);
  return {
    id: `${sectionId}-${shortSlug}`,
    label,
    slug: `${sectionId}/${shortSlug}`,
    sectionId,
    sectionLabel,
    kind: 'unpublished',
    hasPublishedContent: false,
  };
}

export const WIKI_HOME_ITEM: WikiNavItem = {
  id: 'home',
  label: 'Main Page',
  slug: '',
  sectionId: '',
  sectionLabel: 'DeguOS Wiki',
  kind: 'home',
  hasPublishedContent: false,
  summary: 'Official documentation home for DeguOS 26.12.',
};

export const ALL_WIKI_ITEMS: WikiNavItem[] = WIKI_NAV_SECTIONS.flatMap((section) => section.items);

export const DEFAULT_WIKI_ITEM_ID = 'home';

export function getWikiItemById(id: string): WikiNavItem {
  if (id === 'home') {
    return WIKI_HOME_ITEM;
  }
  return ALL_WIKI_ITEMS.find((item) => item.id === id) ?? WIKI_HOME_ITEM;
}
