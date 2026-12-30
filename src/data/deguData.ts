export type AppCategory = 'All' | 'Productivity' | 'Developer' | 'Creative' | 'Utilities';

export interface MarketplaceApp {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: Exclude<AppCategory, 'All'>;
  version: string;
  sizeMB: number;
  license: string;
  command: string;
  sha256: string;
  maintainer: string;
  featured?: boolean;
}

export type EditionId = 'desktop' | 'studio' | 'minimal';
export type TargetId = 'x86_64' | 'arm64';
export type MirrorId = 'global' | 'na' | 'eu' | 'ap';

export interface OsEdition {
  id: EditionId;
  name: string;
  shortLabel: string;
  summary: string;
  baseSizeGB: number;
  kernel: string;
  desktopEnvironment: string;
  includedHighlights: string[];
}

export interface TargetPlatform {
  id: TargetId;
  label: string;
  sublabel: string;
  sizeMultiplier: number;
}

export interface DownloadMirror {
  id: MirrorId;
  label: string;
  region: string;
  bandwidth: string;
}

export interface ShowcaseScene {
  id: string;
  label: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
}

export const SHOWCASE_SCENES: ShowcaseScene[] = [
  {
    id: 'workspace',
    label: 'Desktop Workspace',
    caption: 'Hardware-accelerated glass compositor with floating dock and instant window tiling.',
    imageSrc: '/src/assets/images/kde-plasma-desktop.png',
    imageAlt: 'Real KDE Plasma 6 Breeze Dark desktop running Dolphin and System Settings',
  },
  {
    id: 'developer',
    label: 'Developer Shell',
    caption: 'Sub-millisecond terminal rendering, native container runtime, and clean typography.',
    imageSrc: '/src/assets/images/laptop-studio.jpg',
    imageAlt: 'DeguOS Developer Shell running on a matte-graphite aluminum laptop',
  },
  {
    id: 'creator',
    label: 'Creator Studio',
    caption: 'Low-latency PipeWire audio graph and calibrated P3 color pipeline out of the box.',
    imageSrc: '/src/assets/images/creator-workstation.jpg',
    imageAlt: 'DeguOS Creator Studio audio timeline running on a matte workstation monitor',
  },
];

export const PERFORMANCE_METRICS = [
  { label: 'Cold Boot to Desktop', value: '5-15 s', detail: 'NVMe UEFI direct stage' },
  { label: 'Idle System Memory', value: '800-999 MB', detail: 'Full Wayland session' },
  { label: 'Compositor Frame Pacing', value: '0.8 ms', detail: '120 Hz zero-tear pipeline' },
  { label: 'Storage(NVMe)', value: '25 GB', detail: 'Full desktop · Zero bloat footprint' },
];

export const CAPABILITIES = [
  {
    index: '01',
    title: 'Speed Without the Heavy Weight',
    summary:
      'Windows works well for everyday tasks, yet it often feels heavy and slowed down by background clutter. DeguOS keeps things light so apps open quickly and your computer stays fast.',
    metric: 'Light & fast',
    wide: true,
  },
  {
    index: '02',
    title: 'A Distro That Actually Fits You',
    summary:
      'Tried other Linux distros that felt confusing or built for someone else? DeguOS pairs Debian 13 reliability with a clean KDE Plasma desktop that simply works.',
    metric: 'Ready out of the box',
    wide: false,
  },
  {
    index: '03',
    title: 'Use DeguOS With Any Flavour',
    summary:
      'Pick the setup that matches your routine—whether you want a full workstation, a creative studio, or a minimal base—and customize your desktop without fighting defaults.',
    metric: 'Your way, any flavour',
    wide: false,
  },
  {
    index: '04',
    title: 'Clear Official Documentation',
    summary:
      'No more hunting through messy forum threads for basic answers. Follow straightforward official documentation for installation, drivers, safe updates, and everyday tips.',
    metric: 'Step-by-step guides',
    wide: true,
  },
];

export const MARKETPLACE_CATEGORIES: AppCategory[] = [
  'All',
  'Productivity',
  'Developer',
  'Creative',
  'Utilities',
];

export const MARKETPLACE_APPS: MarketplaceApp[] = [
  {
    id: 'kestrel-code',
    name: 'Kestrel Code',
    tagline: 'GPU-rendered multi-cursor editor with native LSP routing',
    description:
      'Starts in under 45 ms on large monorepos. Includes built-in tree-sitter highlighting, integrated split terminals, and zero-overhead Git diff inspection.',
    category: 'Developer',
    version: '4.2.1',
    sizeMB: 68,
    license: 'MIT',
    command: 'degu install kestrel-code',
    sha256: '8f4c19d2b07e53a14c99e62f70a1b84d3c5e9021a7b4f6e8d2c1093a4b5f6e7d',
    maintainer: 'Degu Core Team',
    featured: true,
  },
  {
    id: 'degu-studio',
    name: 'Degu Studio',
    tagline: 'Real-time 4K non-linear video & timeline compositor',
    description:
      'Hardware-accelerated VA-API and Vulkan video editor built for crisp scrubbing across multi-track ProRes and AV1 timelines without proxy transcoding.',
    category: 'Creative',
    version: '2.8.0',
    sizeMB: 142,
    license: 'GPL-3.0',
    command: 'degu install degu-studio',
    sha256: '3a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b',
    maintainer: 'Degu Media Lab',
    featured: true,
  },
  {
    id: 'chrono-shell',
    name: 'Chrono Terminal',
    tagline: 'Ligature-ready Vulkan terminal with persistent mux tabs',
    description:
      'Ultra-low-latency terminal emulator featuring subpixel font rendering, zero-flicker scrollback buffers, and native SSH session restoration.',
    category: 'Developer',
    version: '3.1.4',
    sizeMB: 18,
    license: 'Apache-2.0',
    command: 'degu install chrono-shell',
    sha256: 'c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5',
    maintainer: 'Nordic Systems',
  },
  {
    id: 'prism-audio',
    name: 'Prism Audio',
    tagline: 'Bit-perfect PipeWire studio mixer and mastering rack',
    description:
      'Route virtual instruments, USB interfaces, and spatial headphone EQ curves with deterministic sub-2 ms buffer scheduling.',
    category: 'Creative',
    version: '1.9.2',
    sizeMB: 54,
    license: 'MIT',
    command: 'degu install prism-audio',
    sha256: '5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f',
    maintainer: 'Degu Media Lab',
  },
  {
    id: 'lumen-browser',
    name: 'Lumen Browser',
    tagline: 'Sandboxed, telemetry-free web engine with vertical tabs',
    description:
      'Stripped of background telemetry beacons and ad trackers. Features hardware-decoded video playback, strict per-site container isolation, and keyboard command palette.',
    category: 'Productivity',
    version: '14.0.3',
    sizeMB: 112,
    license: 'MPL-2.0',
    command: 'degu install lumen-browser',
    sha256: '9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c',
    maintainer: 'Lumen Project',
    featured: true,
  },
  {
    id: 'vectoria',
    name: 'Vectoria',
    tagline: 'Precision Bézier illustration & UI layout workbench',
    description:
      'GPU-accelerated vector canvas supporting multi-page design tokens, SVG boolean geometry, and live CSS export.',
    category: 'Creative',
    version: '2.4.0',
    sizeMB: 86,
    license: 'GPL-3.0',
    command: 'degu install vectoria',
    sha256: '1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e',
    maintainer: 'Studio Kinetix',
  },
  {
    id: 'vault-sync',
    name: 'Vault Sync',
    tagline: 'End-to-end encrypted local notes and peer folder sync',
    description:
      'Keep markdown journals, project specs, and credentials encrypted on disk with zero-knowledge LAN or private-node synchronization.',
    category: 'Productivity',
    version: '3.5.0',
    sizeMB: 29,
    license: 'MIT',
    command: 'degu install vault-sync',
    sha256: '7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b',
    maintainer: 'Degu Core Team',
  },
  {
    id: 'pulse-bench',
    name: 'SysMon Inspector',
    tagline: 'Real-time kernel profiler, thermals, and NVMe health monitor',
    description:
      'Inspect per-core power draw, GPU shader utilization, fan curves, and S.M.A.R.T. wear counters in an unobtrusive glass utility.',
    category: 'Utilities',
    version: '1.6.8',
    sizeMB: 14,
    license: 'MIT',
    command: 'degu install pulse-bench',
    sha256: '2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a',
    maintainer: 'Degu Core Team',
  },
];

export const OS_EDITIONS: OsEdition[] = [
  {
    id: 'desktop',
    name: 'DeguOS Desktop',
    shortLabel: 'Desktop',
    summary: 'Complete daily-driver desktop with the Degu Glass shell, Lumen Browser, and hardware driver suite.',
    baseSizeGB: 1.84,
    kernel: 'Linux 6.14 LTS-Degu',
    desktopEnvironment: 'Degu Shell 26.12 (Wayland)',
    includedHighlights: ['Degu Glass Compositor', 'Lumen Browser & Vault Sync', 'Signed GPU & Wi-Fi 7 Drivers'],
  },
  {
    id: 'studio',
    name: 'DeguOS Creator Studio',
    shortLabel: 'Creator Studio',
    summary: 'Pre-tuned low-latency audio kernel with Degu Studio, Prism Audio, Vectoria, and calibrated ICC profiles.',
    baseSizeGB: 2.62,
    kernel: 'Linux 6.14 Low-Latency',
    desktopEnvironment: 'Degu Shell 26.12 Studio',
    includedHighlights: ['Real-Time PipeWire Graph', 'Degu Studio + Vectoria Suite', '10-bit P3 Color Calibration'],
  },
  {
    id: 'minimal',
    name: 'DeguOS Minimal Core',
    shortLabel: 'Minimal Core',
    summary: 'Streamlined immutable base image with net-installer and container runtime for custom deployments.',
    baseSizeGB: 0.92,
    kernel: 'Linux 6.14 Hardened',
    desktopEnvironment: 'Headless / Custom TTY',
    includedHighlights: ['920 MB Net-Install ISO', 'Rootless Container Runtime', 'Declarative System Manifest'],
  },
];

export const TARGET_PLATFORMS: TargetPlatform[] = [
  {
    id: 'x86_64',
    label: 'x86_64',
    sublabel: 'Intel & AMD 64-bit',
    sizeMultiplier: 1.0,
  },
  {
    id: 'arm64',
    label: 'ARM64',
    sublabel: 'Apple Silicon & Snapdragon',
    sizeMultiplier: 0.94,
  },
];

export const DOWNLOAD_MIRRORS: DownloadMirror[] = [
  { id: 'global', label: 'Global CDN', region: 'Anycast Edge (Auto)', bandwidth: '10 Gbps' },
  { id: 'na', label: 'North America', region: 'Ashburn, US-East', bandwidth: '40 Gbps' },
  { id: 'eu', label: 'Europe', region: 'Frankfurt, DE', bandwidth: '40 Gbps' },
  { id: 'ap', label: 'Asia-Pacific', region: 'Tokyo, JP', bandwidth: '25 Gbps' },
];

export const ABOUT_PRINCIPLES = [
  {
    title: 'Zero Background Telemetry',
    description:
      'No usage beacons, crash pings, or advertising identifiers ever leave your machine. Every network call is initiated explicitly by you.',
  },
  {
    title: 'Reproducible System Images',
    description:
      'Each release is compiled deterministically from signed manifests, letting security teams verify bit-for-bit parity against public source.',
  },
  {
    title: 'Instant Recovery Snapshots',
    description:
      'The root filesystem stays read-only while user workspaces live in encrypted subvolumes, keeping upgrades atomic and reversible.',
  },
  {
    title: 'Modern Hardware First',
    description:
      'Engineered for NVMe Gen5 storage, high-refresh OLED panels, Thunderbolt 4 docks, and unified-memory silicon without legacy baggage.',
  },
];

export const HARDWARE_SUPPORT = [
  { family: 'Desktop & Tower Workstations', specs: 'AMD Ryzen 5000–9000, Intel Core 12th–15th Gen, Radeon & GeForce RTX' },
  { family: 'Ultrabooks & Mobile Workstations', specs: 'HiDPI fractional scaling, Precision Trackpad gestures, S0ix deep sleep' },
  { family: 'ARM64 Silicon', specs: 'Apple M1–M4 series (native display/audio) & Snapdragon X Elite laptops' },
  { family: 'Minimum Requirements', specs: '2-core 64-bit CPU, 4 GB RAM (8 GB recommended), 20 GB NVMe/SSD storage' },
];

export interface RequirementTier {
  tier: 'Minimum' | 'Maximum' | 'Recommended';
  cpu: string;
  ram: string;
  storage: string;
  highlighted?: boolean;
}

export const SYSTEM_REQUIREMENTS: RequirementTier[] = [
  {
    tier: 'Minimum',
    cpu: '64-bit (amd64 / arm64)',
    ram: '2 GB',
    storage: '10 GB',
  },
  {
    tier: 'Maximum',
    cpu: 'Dual-core 64-bit',
    ram: '4 GB',
    storage: '25 GB',
  },
  {
    tier: 'Recommended',
    cpu: 'Quad-core 64-bit or newer',
    ram: '8 GB+',
    storage: '50 GB+ SSD / NVMe',
    highlighted: true,
  },
];

export interface CommunityChannel {
  id: 'asani' | 'socioon' | 'facebook' | 'youtube' | 'instagram';
  name: string;
  platformType: string;
  handle: string;
  url: string;
  description: string;
}

export const COMMUNITY_CHANNELS: CommunityChannel[] = [
  {
    id: 'asani',
    name: 'Asani',
    platformType: 'Community Network',
    handle: '@deguos',
    url: 'https://asani.pk/profile/deguos',
    description:
      'Follow official DeguOS updates, desktop showcases, and discussions with community members on Asani.',
  },
  {
    id: 'socioon',
    name: 'Socioon',
    platformType: 'Social Community',
    handle: 'DeguOS Official',
    url: 'https://socioon.com/user-profile/6178',
    description:
      'Connect with fellow DeguOS users, ask setup questions, and share tips across our Socioon profile.',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    platformType: 'Official Page',
    handle: 'facebook.com/deguos',
    url: 'https://www.facebook.com/deguos',
    description:
      'Join release announcements, ISO mirror news, and community help threads on the official DeguOS Facebook page.',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    platformType: 'Video & Walkthroughs',
    handle: '@deguosofficial',
    url: 'http://youtube.com/@deguosofficial',
    description:
      'Watch KDE Plasma customization guides, step-by-step installation walkthroughs, and release previews.',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    platformType: 'Visual Updates',
    handle: '@deguosofficial',
    url: 'https://www.instagram.com/deguosofficial',
    description:
      'See visual desktop setups, flavour highlights, and quick DeguOS 26.12 news straight from the team.',
  },
];

export interface CommunityGroup {
  id: 'islamic' | 'khilafitical-uik' | 'technological-uin-min';
  title: string;
  description: string;
}

export const COMMUNITY_GROUPS: CommunityGroup[] = [
  {
    id: 'islamic',
    title: 'Islamic communities',
    description:
      'Connect with Islamic learning circles, faith-centered discussions, and shared community spaces.',
  },
  {
    id: 'khilafitical-uik',
    title: 'Khilafitical/UIK communities',
    description:
      'Explore Khilafitical and UIK community discussions, updates, and collective initiatives.',
  },
  {
    id: 'technological-uin-min',
    title: 'Technological/Technical/UIN/MIN communities',
    description:
      'Collaborate across technological, technical, UIN, and MIN groups covering software, systems, and innovation.',
  },
];

export interface AboutSectionBlock {
  id: string;
  heading: string;
  body: string[];
}

export interface AboutFaqItem {
  question: string;
  answer: string;
}

export const ABOUT_META_SUMMARY =
  'DeguOS is an independent, privacy-focused desktop operating system (Future-based: United Islamic Khilafat (UIK) · Today-based: Kasur,Pakistan) maintained by Awaiz Azam—built to protect everyday computing from surveillance and the New World Order while standing for an independent Palestinian state and a united world empire with Islam as the default religion.';

export const ABOUT_FACTS = [
  { label: 'Future-based', value: 'United Islamic Khilafat (UIK)' },
  { label: 'Today-based', value: 'Kasur,Pakistan' },
  { label: 'Maintainer', value: 'Awaiz Azam' },
  { label: 'Core Focus', value: 'Privacy & Digital Independence' },
];

export const ABOUT_SECTIONS: AboutSectionBlock[] = [
  {
    id: 'who-we-are',
    heading: 'Who We Are',
    body: [
      'Future-based: United Islamic Khilafat (UIK). Today-based: Kasur,Pakistan. DeguOS is an independent operating system project maintained by Awaiz Azam. Created as a fast, lightweight, and privacy-respecting alternative to bloated commercial desktops, DeguOS puts control of personal computing directly back into the hands of everyday users, students, families, creators, and technologists.',
      'Our goal goes beyond shipping software packages and desktop wallpapers. DeguOS represents an independent digital foundation designed to stay transparent, resilient, and completely accountable to its community rather than distant corporate monopolies.',
    ],
  },
  {
    id: 'privacy-and-independence',
    heading: 'Privacy-Focused Computing & Protection from the New World Order',
    body: [
      'Modern operating systems increasingly rely on always-on telemetry, centralized cloud accounts, behavioral tracking, and remote control over personal devices. Our mission is to make the world privacy-focused and keep users safe from the New World Order by offering a dependable desktop built without hidden surveillance or forced corporate lock-in.',
      'Whether you use an older laptop or a modern workstation, DeguOS gives you a calm, responsive Debian 13 and KDE Plasma environment that boots quickly, respects your hardware, and prioritizes local ownership over your files, workflows, and identity.',
    ],
  },
  {
    id: 'palestine-mission',
    heading: 'Our Mission for Palestine & Rejecting the Fake State',
    body: [
      'DeguOS takes an open and principled stand on global justice. Part of our stated mission is supporting the establishment of a free, sovereign Palestinian state and rejecting the fake state (Israel). As stated across our platform, DeguOS is available for all countries of the world except the fake state (Israel).',
      'We believe technology should never serve occupation or silence communities. DeguOS stands beside Palestinian educators, developers, students, and families with unrestricted access to free, privacy-respecting computing tools and official documentation.',
    ],
  },
  {
    id: 'empire-and-unity',
    heading: 'One United Empire Inspired by Historic Muslim Empires',
    body: [
      'Looking back at the scholarship, governance, and global unity achieved by historic Muslim empires, our long-term vision is to help inspire and build our own sovereign empire grounded in shared values, independence, and dignity.',
      'Our mission is to unite the entire world into one empire with Islam as the default religion—bringing diverse communities together through knowledge, ethical technology, self-reliance, and mutual purpose rather than division and external control.',
    ],
  },
  {
    id: 'member-discounts',
    heading: 'Member & Impact Discounts',
    body: [
      'Member & Impact Discounts: UIK members get up to 60–70% off in Pakistan; UIN and MIN members get up to 13–40% off worldwide. Organizations donating 30% or more of their profits to Palestine can qualify for up to 80-100% off.',
    ],
  },
  {
    id: 'maintainer',
    heading: 'Maintained by Awaiz Azam',
    body: [
      'DeguOS is actively maintained by Awaiz Azam (Future-based: United Islamic Khilafat (UIK) · Today-based: Kasur,Pakistan). From documentation and installation walkthroughs to community outreach across Asani, Socioon, Facebook, YouTube, and Instagram, every update focuses on keeping DeguOS accessible, fast, and aligned with the project’s core privacy and ideological mission.',
      'As the ecosystem grows across Islamic, Khilafitical/UIK, and Technological/Technical/UIN/MIN communities, we welcome learners, builders, and advocates who share a commitment to digital privacy, independent infrastructure, and global unity.',
    ],
  },
];

export const ABOUT_FAQS: AboutFaqItem[] = [
  {
    question: 'Where is DeguOS based?',
    answer: 'Future-based: United Islamic Khilafat (UIK). Today-based: Kasur,Pakistan.',
  },
  {
    question: 'Who maintains DeguOS?',
    answer: 'DeguOS is created and maintained by Awaiz Azam.',
  },
  {
    question: 'What is the privacy mission of DeguOS?',
    answer:
      'DeguOS aims to make computing privacy-focused and help keep users safe from centralized tracking, hidden telemetry, and the New World Order through a fast, independent Debian 13 and KDE Plasma desktop.',
  },
  {
    question: 'What is DeguOS’s broader mission regarding Palestine and global unity?',
    answer:
      'DeguOS states its mission to support an independent Palestinian state, reject the fake state (Israel), build a sovereign empire inspired by historic Muslim empires, and unite the world in one empire with Islam as the default religion.',
  },
];




