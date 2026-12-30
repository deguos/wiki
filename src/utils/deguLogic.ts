import {
  AppCategory,
  DOWNLOAD_MIRRORS,
  EditionId,
  MarketplaceApp,
  MirrorId,
  OS_EDITIONS,
  TARGET_PLATFORMS,
  TargetId,
} from '../data/deguData';
import type { FaqItem } from '../data/blogData';

export const DEGU_RELEASE_VERSION = '26.12';

export interface IsoArtifact {
  filename: string;
  sizeGB: string;
  sha256: string;
  mirrorUrl: string;
  mirrorLabel: string;
  editionName: string;
  targetLabel: string;
}

export function filterApps(
  apps: MarketplaceApp[],
  query: string,
  category: AppCategory
): MarketplaceApp[] {
  const normalizedQuery = query.trim().toLowerCase();

  return apps.filter((app) => {
    const matchesCategory = category === 'All' || app.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = `${app.name} ${app.tagline} ${app.description} ${app.category} ${app.maintainer}`.toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export function filterFaqs(faqs: FaqItem[], query: string): FaqItem[] {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) {
    return faqs;
  }

  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  return faqs.filter((faq) => {
    const haystack = `${faq.question} ${faq.answer}`.toLowerCase();
    return tokens.every((token) => haystack.includes(token));
  });
}

export function toggleBundleApp(bundleIds: string[], appId: string): string[] {
  if (bundleIds.includes(appId)) {
    return bundleIds.filter((id) => id !== appId);
  }
  return [...bundleIds, appId];
}

export function buildBundleSummary(bundleIds: string[], apps: MarketplaceApp[]) {
  const selectedApps = apps.filter((app) => bundleIds.includes(app.id));
  const totalSizeMB = selectedApps.reduce((acc, app) => acc + app.sizeMB, 0);
  const command =
    selectedApps.length > 0
      ? `degu install ${selectedApps.map((a) => a.id).join(' ')}`
      : 'degu update --verify';

  return {
    selectedApps,
    count: selectedApps.length,
    totalSizeMB,
    command,
  };
}

const ISO_CHECKSUMS: Record<`${EditionId}-${TargetId}`, string> = {
  'desktop-x86_64': 'f4a8d91c7b3e025a64d19c8e2b7a05f31d6c4e8a9b2f017c3d5e6a8b9c0d1e2f',
  'desktop-arm64': '2c9e4b1a7d8f036c51e28a9b4d7c06f18e3a5b7c9d0e1f2a3b4c5d6e7f8a9b0c',
  'studio-x86_64': '7e1d3f5a9c0b248e63a19c7d5b8e04f29a1c3d5e7f9b0a2c4e6d8f0a1b3c5e7d',
  'studio-arm64': '9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b',
  'minimal-x86_64': '4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c',
  'minimal-arm64': '6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e',
};

export function getIsoArtifact(
  editionId: EditionId,
  targetId: TargetId,
  mirrorId: MirrorId
): IsoArtifact {
  const edition = OS_EDITIONS.find((item) => item.id === editionId) ?? OS_EDITIONS[0];
  const target = TARGET_PLATFORMS.find((item) => item.id === targetId) ?? TARGET_PLATFORMS[0];
  const mirror = DOWNLOAD_MIRRORS.find((item) => item.id === mirrorId) ?? DOWNLOAD_MIRRORS[0];

  const filename = `deguos-${DEGU_RELEASE_VERSION}-${edition.id}-${target.id}.iso`;
  const computedSize = (edition.baseSizeGB * target.sizeMultiplier).toFixed(2);
  const sha256 = ISO_CHECKSUMS[`${edition.id}-${target.id}`];

  return {
    filename,
    sizeGB: `${computedSize} GB`,
    sha256,
    mirrorUrl: `https://${mirror.id}.cdn.deguos.org/releases/${DEGU_RELEASE_VERSION}/${filename}`,
    mirrorLabel: `${mirror.label} (${mirror.region})`,
    editionName: edition.name,
    targetLabel: `${target.label} · ${target.sublabel}`,
  };
}



export function containsForbiddenBrandTerms(text: string): boolean {
  return /\barch\b|pearos/i.test(text);
}

export type PageRoute =
  | 'overview'
  | 'marketplace'
  | 'blog'
  | 'blog-release-26-12'
  | 'blog-how-to-install'
  | 'blog-palestine'
  | 'communities'
  | 'about'
  | 'requirements'
  | 'download'
  | 'support'
  | 'privacy'
  | 'terms'
  | '404';

function getRuntimeBasePath(): string {
  const envBase =
    typeof import.meta !== 'undefined'
      ? (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL
      : undefined;
  if (!envBase || envBase === '/') {
    return '';
  }
  return `/${envBase.replace(/^\/+|\/+$/g, '')}`;
}

export function getPageFromPath(pathname: string, basePath = getRuntimeBasePath()): PageRoute {
  const cleanBase = basePath.replace(/\/+$/, '');
  const withoutBase =
    cleanBase && pathname.startsWith(cleanBase) ? pathname.slice(cleanBase.length) : pathname;
  const normalized = withoutBase.replace(/\/+$/, '') || '/';
  switch (normalized) {
    case '/':
      return 'overview';
    case '/marketplace':
      return 'marketplace';
    case '/blog':
      return 'blog';
    case '/blog/release/26.12':
      return 'blog-release-26-12';
    case '/blog/how-to-install':
      return 'blog-how-to-install';
    case '/blog/palestine':
      return 'blog-palestine';
    case '/communities':
      return 'communities';
    case '/about':
      return 'about';
    case '/requirements':
      return 'requirements';
    case '/download':
      return 'download';
    case '/support':
      return 'support';
    case '/privacy':
      return 'privacy';
    case '/terms':
      return 'terms';
    case '/404':
      return '404';
    default:
      return '404';
  }
}

export function getPathForPage(page: PageRoute, basePath = getRuntimeBasePath()): string {
  const cleanBase = basePath.replace(/\/+$/, '');
  switch (page) {
    case 'marketplace':
      return `${cleanBase}/marketplace`;
    case 'blog':
      return `${cleanBase}/blog`;
    case 'blog-release-26-12':
      return `${cleanBase}/blog/release/26.12`;
    case 'blog-how-to-install':
      return `${cleanBase}/blog/how-to-install`;
    case 'blog-palestine':
      return `${cleanBase}/blog/palestine`;
    case 'communities':
      return `${cleanBase}/communities`;
    case 'about':
      return `${cleanBase}/about`;
    case 'requirements':
      return `${cleanBase}/requirements`;
    case 'download':
      return `${cleanBase}/download`;
    case 'support':
      return `${cleanBase}/support`;
    case 'privacy':
      return `${cleanBase}/privacy`;
    case 'terms':
      return `${cleanBase}/terms`;
    case '404':
      return `${cleanBase}/404`;
    default:
      return cleanBase ? `${cleanBase}/` : '/';
  }
}
