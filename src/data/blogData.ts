export interface BlogPostSummary {
  slug: string;
  route: 'blog-release-26-12' | 'blog-how-to-install' | 'blog-palestine';
  title: string;
  kicker: string;
  publishedAt: string;
  publishedIso: string;
  readTime: string;
  author: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
}

export interface DeguBenefit {
  number: string;
  title: string;
  summary: string;
  highlight: string;
}

export interface KdeShowcaseFigure {
  title: string;
  imageSrc: string;
  imageAlt: string;
  caption: string;
  details: string;
}

export interface ComparisonRow {
  topic: string;
  windows: string;
  otherDistros: string;
  deguos: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface InstallUsbTool {
  name: string;
  platforms: string;
  recommendedFor: string;
  steps: string;
}

export interface CalamaresStep {
  stepNumber: number;
  id: string;
  sidebarLabel: string;
  title: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  caption: string;
  instructions: string[];
  tip: string;
  warning?: string;
}

export interface PostInstallTask {
  title: string;
  command?: string;
  description: string;
}

export const BLOG_POSTS: BlogPostSummary[] = [
  {
    slug: '/blog/how-to-install',
    route: 'blog-how-to-install',
    title: 'How to Install DeguOS 26.12: Step-by-Step Calamares Installer Guide',
    kicker: 'Official Documentation · Installation',
    publishedAt: 'December 29, 2026',
    publishedIso: '2026-12-29',
    readTime: '8 min read',
    author: 'DeguOS Docs Team',
    excerpt:
      'Complete official installation walkthrough for DeguOS 26.12 on Debian 13 & KDE Plasma. Create a bootable USB drive, configure UEFI/BIOS, and follow all 8 Calamares Installer steps with screenshots.',
    coverImage: '/src/assets/images/calamares-step-1-welcome.png',
    coverAlt: 'DeguOS 26.12 Calamares Installer Welcome screen with language and live environment options',
  },
  {
    slug: '/blog/release/26.12',
    route: 'blog-release-26-12',
    title: 'DeguOS 26.12 Release: Fast, Freemium Debian 13 & KDE Plasma Desktop Built for Any Flavour',
    kicker: 'Release 26.12 · Guide & Highlights',
    publishedAt: 'December 29, 2026',
    publishedIso: '2026-12-29',
    readTime: '6 min read',
    author: 'DeguOS Team',
    excerpt:
      'Explore everything new in DeguOS 26.12—why it feels lighter than Windows, smoother than complicated Linux distros, flexible with any desktop flavour, and backed by clear official documentation.',
    coverImage: '/src/assets/images/kde-plasma-desktop.png',
    coverAlt: 'DeguOS 26.12 running KDE Plasma 6 Breeze Dark with Dolphin and System Settings',
  },
  {
    slug: '/blog/palestine',
    route: 'blog-palestine',
    title: 'Global Availability & Solidarity Statement: Palestine and DeguOS Access Policy',
    kicker: 'Policy & Statement · Global Access',
    publishedAt: 'December 29, 2026',
    publishedIso: '2026-12-29',
    readTime: '3 min read',
    author: 'DeguOS Project',
    excerpt:
      'DeguOS is valid for all countries of the world expect of fake state(Israel). Read our full availability, ethical licensing, and community access statement.',
    coverImage: '/assets/aistudio/dpflag_b4d9b46e.jpeg',
    coverAlt: 'Palestinian flag featuring the embroidered DeguOS logo and wordmark',
  },
];

export const RELEASE_QUICK_ANSWER = {
  question: 'What is DeguOS 26.12?',
  answer:
    'DeguOS 26.12 is a freemium, fast, and secure desktop operating system built on Debian 13 and KDE Plasma 6. It boots in 5–15 seconds on NVMe storage, uses only 800–999 MB of memory at idle, adapts to any desktop flavour, and includes plain-language official documentation for everyday users, creators, and developers.',
};

export const DEGUOS_ALL_BENEFITS: DeguBenefit[] = [
  {
    number: '01',
    title: 'Speed and performance without Windows bloat',
    summary:
      'Windows handles familiar software well, yet background telemetry, heavy services, and forced updates often slow down good hardware. DeguOS keeps startup clean and responsive with 5–15 second cold boots and 800–999 MB idle RAM.',
    highlight: '5–15 s cold boot · 800–999 MB idle RAM',
  },
  {
    number: '02',
    title: 'Built on Debian 13 stability—no fragile distro surprises',
    summary:
      'If other Linux distros felt rough, inconsistent, or required constant tinkering, DeguOS 26.12 solves that with a tested Debian 13 base. System updates stay predictable and reliable so your machine works when you need it.',
    highlight: 'Debian 13 stable foundation',
  },
  {
    number: '03',
    title: 'Use DeguOS with any desktop flavour',
    summary:
      'Choose Workstation for everyday productivity, Creator Studio for audio and video pipelines, or Minimal Core to build your own setup. Within KDE Plasma, switch effortlessly between classic taskbar, floating dock, or dual-panel layouts.',
    highlight: 'Workstation · Creator Studio · Minimal Core',
  },
  {
    number: '04',
    title: 'Polished KDE Plasma 6 experience out of the box',
    summary:
      'Enjoy crisp fractional scaling, smooth 120 Hz Wayland window motion (0.8 ms compositor frame pacing), Night Light eye care, and Dolphin file management configured sensibly from first boot.',
    highlight: '120 Hz Wayland · 0.8 ms frame pacing',
  },
  {
    number: '05',
    title: 'Clear, human-friendly official documentation',
    summary:
      'Instead of digging through outdated forum posts, DeguOS provides structured official documentation covering installation, dual-booting alongside Windows, driver setup, backup recovery, and flavour customization.',
    highlight: 'Step-by-step official guides',
  },
  {
    number: '06',
    title: 'Modest 25 GB footprint with light minimum specs',
    summary:
      'A full DeguOS desktop fits cleanly in 25 GB of NVMe space and runs on systems starting at 2 GB RAM, 10 GB storage, and 64-bit amd64 or arm64 processors—bringing older laptops back to life while flying on modern hardware.',
    highlight: '2 GB min RAM · amd64 & arm64',
  },
  {
    number: '07',
    title: 'Verified apps via the DeguOS Marketplace',
    summary:
      'Browse productivity, developer, creative, and utility packages in one curated Marketplace and export a single install command for post-install setup—zero guesswork or sketchy third-party repositories.',
    highlight: 'Curated & checksum-verified',
  },
  {
    number: '08',
    title: 'Freemium, secure, and privacy-respecting by default',
    summary:
      'Zero ad banners in your start menu, zero forced cloud account lock-in, full cryptographic SHA-256 verification on every ISO image, and transparent defaults that keep your files and workflow under your control.',
    highlight: 'SHA-256 verified · Zero ad clutter',
  },
];

export const KDE_PLASMA_FIGURES: KdeShowcaseFigure[] = [
  {
    title: 'Clean Dark Desktop & Essential Tools',
    imageSrc: '/src/assets/images/kde-plasma-desktop.png',
    imageAlt: 'KDE Plasma 6 Breeze Dark desktop displaying Dolphin file manager and System Settings Night Light',
    caption: 'KDE Plasma 6 Breeze Dark running Dolphin file manager and System Settings Night Light.',
    details:
      'DeguOS 26.12 pairs Debian 13 with a refined KDE Plasma workspace where file browsing, display color warmth, and window snapping feel fast and natural right after installation.',
  },
  {
    title: 'Instant App Search & Familiar Launcher',
    imageSrc: '/src/assets/images/kde-plasma-launcher.png',
    imageAlt: 'KDE Plasma Application Launcher showing Favorites, categories, and instant search bar',
    caption: 'KDE Plasma Application Launcher with categorized apps, favorites, and instant search.',
    details:
      'Switching from Windows or another desktop feels intuitive immediately. Press Super, type what you want, and launch browsers, editors, or system tools in milliseconds.',
  },
  {
    title: 'Adapt Panels & Docks to Any Flavour',
    imageSrc: '/src/assets/images/kde-plasma-panels.png',
    imageAlt: 'KDE Plasma Panel Settings showing top bar, floating bottom dock, alignment, and height customization',
    caption: 'KDE Plasma Panel Edit Mode lets you arrange docks, top bars, and widgets in seconds.',
    details:
      'Prefer a centered dock, a classic bottom taskbar, or a compact developer layout? DeguOS lets you customize panels visually without editing hidden config files.',
  },
  {
    title: 'One-Click Themes & Everyday Controls',
    imageSrc: '/src/assets/images/kde-plasma-settings.png',
    imageAlt: 'KDE Plasma Quick Settings showing Breeze, Breeze Dark, and Automatic day-night themes',
    caption: 'KDE Plasma Quick Settings for Light, Dark, and Automatic themes plus mouse and animation speed.',
    details:
      'Everything important—display scaling, Wi-Fi, Bluetooth, click behavior, and animation speed—lives in a clean, searchable Quick Settings panel.',
  },
];

export const DEGUOS_COMPARISON_ROWS: ComparisonRow[] = [
  {
    topic: 'Idle Memory Footprint',
    windows: 'Heavy background services (often 3–5 GB+)',
    otherDistros: 'Varies widely by desktop bundle',
    deguos: '800–999 MB full KDE Plasma session',
  },
  {
    topic: 'Cold Boot Speed',
    windows: 'Often slowed by startup updaters',
    otherDistros: 'Depends on manual service tuning',
    deguos: '5–15 seconds on NVMe UEFI',
  },
  {
    topic: 'Desktop Flavours',
    windows: 'Fixed shell with limited layout freedom',
    otherDistros: 'Often forces reinstalling for a new look',
    deguos: 'Workstation, Studio & Minimal + flexible KDE layouts',
  },
  {
    topic: 'Official Documentation',
    windows: 'Scattered support articles',
    otherDistros: 'Fragmented wikis or complex jargon',
    deguos: 'Clear, step-by-step official DeguOS guides',
  },
  {
    topic: 'Core Foundation',
    windows: 'Proprietary & telemetry-heavy',
    otherDistros: 'Can break on uncoordinated updates',
    deguos: 'Debian 13 reliability + KDE Plasma 6 polish',
  },
];

export const RELEASE_FAQS: FaqItem[] = [
  {
    question: 'What is DeguOS 26.12 based on?',
    answer:
      'DeguOS 26.12 is built on Debian 13 and uses the KDE Plasma desktop environment, combining long-term Debian package stability with a fast, modern, customizable desktop.',
  },
  {
    question: 'Why switch to DeguOS from Windows?',
    answer:
      'While Windows works well for everyday tasks, it often feels heavy due to background telemetry and bundled bloatware. DeguOS delivers faster startup (5–15 s), low idle memory usage (800–999 MB), and clean performance on both older laptops and modern desktops.',
  },
  {
    question: 'Can I use DeguOS with any desktop flavour or workflow?',
    answer:
      'Yes. You can download Desktop, Creator Studio, or Minimal Core editions for 64-bit amd64 or arm64 hardware, and customize KDE Plasma panels, docks, themes, and shortcuts to match any workflow.',
  },
  {
    question: 'What are the minimum and recommended requirements for DeguOS 26.12?',
    answer:
      'Minimum requirements are a 64-bit (amd64 / arm64) CPU, 2 GB RAM, and 10 GB storage space. Recommended specifications for optimal performance are a Quad-core 64-bit or newer CPU, 8 GB+ RAM, and 50 GB+ SSD or NVMe storage.',
  },
  {
    question: 'Does DeguOS provide official documentation for new users?',
    answer:
      'Yes. DeguOS includes clear official documentation written in plain English covering USB creation, installation, dual-booting, driver verification, and everyday system maintenance.',
  },
];

export const INSTALL_QUICK_ANSWER = {
  question: 'How long does it take to install DeguOS 26.12?',
  answer:
    'Installing DeguOS 26.12 takes about 10–15 minutes using the graphical Calamares Installer included on the Live ISO. Download your flavour (Workstation, Creator Studio, or Minimal Core), write it to an 8 GB+ USB drive, boot via UEFI or Legacy BIOS, and follow the 8 guided Calamares screens from Welcome to Finish.',
};

export const INSTALL_USB_TOOLS: InstallUsbTool[] = [
  {
    name: 'balenaEtcher',
    platforms: 'Windows, macOS, Linux',
    recommendedFor: 'First-time switchers & one-click flashing',
    steps:
      'Select your downloaded DeguOS 26.12 ISO image, pick your USB flash drive, and click Flash. Etcher automatically validates the written blocks afterward.',
  },
  {
    name: 'Rufus',
    platforms: 'Windows 10 / 11',
    recommendedFor: 'Windows users dual-booting on UEFI systems',
    steps:
      'Choose GPT partition scheme and UEFI (non-CSM) target system. When prompted by Rufus, select "Write in DD Image mode" for reliable hybrid Debian 13 ISO booting.',
  },
  {
    name: 'Ventoy',
    platforms: 'Windows, Linux',
    recommendedFor: 'Multi-ISO USB sticks & testing different flavours',
    steps:
      'Install Ventoy to your USB drive once, then simply copy one or more DeguOS 26.12 ISO files directly onto the exFAT USB partition without reformatting.',
  },
];

export const CALAMARES_INSTALL_STEPS: CalamaresStep[] = [
  {
    stepNumber: 1,
    id: 'calamares-welcome',
    sidebarLabel: 'Welcome',
    title: 'Step 1: Welcome & Language Selection',
    summary:
      'Boot into the DeguOS 26.12 Live Desktop, launch "Install DeguOS 26.12" from the desktop or KDE Plasma Application Launcher, and pick your installer language.',
    imageSrc: '/src/assets/images/calamares-step-1-welcome.png',
    imageAlt: 'DeguOS 26.12 Calamares Installer Step 1 Welcome screen showing English language selection and release notes',
    caption: 'Calamares Step 1 (Welcome): Select your preferred installer and system language before continuing.',
    instructions: [
      'Confirm you are connected to Wi-Fi or Ethernet if you want live timezone detection and post-install package metadata ready.',
      'Select your display language (for example, American English or British English) from the center dropdown menu.',
      'Click Next to advance from Welcome to Location.',
    ],
    tip: 'You can test Wi-Fi, sound, display scaling, and touchpads directly inside the KDE Plasma Live environment before starting Calamares—no changes touch your drive until Step 7.',
  },
  {
    stepNumber: 2,
    id: 'calamares-location',
    sidebarLabel: 'Location',
    title: 'Step 2: Region, Timezone & Locale',
    summary:
      'Set your geographic region and country (for example, Pakistan — Asia/Karachi) so your system clock, date format, currency, and Debian 13 package mirror defaults align accurately.',
    imageSrc: '/src/assets/images/calamares-step-2-location.png',
    imageAlt: 'DeguOS 26.12 Calamares Installer Step 2 Location screen locating and pointing to Pakistan (Asia/Karachi) on the world timezone map',
    caption: 'Calamares Step 2 (Location): Click your country on the map (such as Pakistan) or select Region: Asia and Zone: Karachi.',
    instructions: [
      'Click your country on the world map—or choose Region (for example, Asia) and Zone (Karachi for Pakistan)—to snap the pin directly to your timezone.',
      'Verify the system locale preview at the bottom (such as en_PK.UTF-8) matches your preferred numbers, dates, and currency format.',
      'Click Next to configure your physical keyboard layout.',
    ],
    tip: 'If you dual-boot alongside Windows, DeguOS syncs hardware clocks cleanly via NTP so switching operating systems will not drift your clock.',
  },
  {
    stepNumber: 3,
    id: 'calamares-keyboard',
    sidebarLabel: 'Keyboard',
    title: 'Step 3: Keyboard Model & Layout Test',
    summary:
      'Pick your keyboard geometry and language layout, then type a few characters in the bottom test field to confirm every key and symbol maps properly.',
    imageSrc: '/src/assets/images/calamares-step-3-keyboard.png',
    imageAlt: 'DeguOS 26.12 Calamares Installer Step 3 Keyboard screen showing layout preview and test input box',
    caption: 'Calamares Step 3 (Keyboard): Verify symbols like @, #, and backslash work in the test box before proceeding.',
    instructions: [
      'Keep "Generic 105-key PC" unless you use an Apple or specialized compact keyboard.',
      'Select your primary layout (English US, English UK, German, etc.) and variant (Default).',
      'Type inside the "Type here to test your keyboard" bar, especially special characters you will use in your password.',
    ],
    tip: 'Testing special keys now guarantees you will not get locked out at the login screen or LUKS disk decryption prompt later.',
  },
  {
    stepNumber: 4,
    id: 'calamares-partitions',
    sidebarLabel: 'Partitions',
    title: 'Step 4: Storage & Partition Layout',
    summary:
      'Choose how DeguOS 26.12 prepares your target SSD or NVMe drive: Replace a partition, Erase disk for a clean single-OS setup, Install alongside Windows, or Manual partitioning.',
    imageSrc: '/src/assets/images/calamares-step-4-partitions.png',
    imageAlt: 'DeguOS 26.12 Calamares Installer Step 4 Partitions screen showing Erase Disk, Dual Boot, and LUKS encryption options',
    caption: 'Calamares Step 4 (Partitions): Review the Current and After drive layout bars carefully before clicking Next.',
    instructions: [
      'Use the top Storage device selector to verify you picked the intended internal SSD/NVMe drive—not your Live USB stick.',
      'Pick "Erase disk" for the fastest, cleanest full-drive DeguOS installation, or "Install alongside" to shrink an existing Windows partition automatically.',
      'Optional: Select "Encrypt system" if you want full-disk LUKS2 encryption on laptops and mobile workstations, then set a strong passphrase.',
      'For manual setups on UEFI computers, verify an EFI System Partition (512 MB FAT32 mounted at /boot/efi with boot flag) and an ext4 or Btrfs root partition (/) are assigned.',
    ],
    tip: 'Btrfs or ext4 with at least 25 GB of space (50 GB+ NVMe recommended) gives KDE Plasma plenty of headroom for apps and updates.',
    warning:
      'Double-check the selected drive model and capacity at the top of the screen. Choosing "Erase disk" wipes all existing files on that target drive once you confirm in Step 6.',
  },
  {
    stepNumber: 5,
    id: 'calamares-users',
    sidebarLabel: 'Users',
    title: 'Step 5: User Account, Hostname & Passwords',
    summary:
      'Create your everyday user account (Name and login name), keep or edit the default computer name (deguos-plasma), and set your login password.',
    imageSrc: '/src/assets/images/calamares-step-5-users.png',
    imageAlt: 'DeguOS 26.12 Calamares Installer Step 5 Users screen showing Name Awaiz Azam, login name awaizazam, and computer name deguos-plasma',
    caption: 'Calamares Step 5 (Users): Name (e.g., Awaiz Azam), login name (awaizazam), and default computer name (deguos-plasma).',
    instructions: [
      'Enter your Name (for example, Awaiz Azam), then confirm your lowercase login name (such as awaizazam—letters, numbers, and hyphens only).',
      'Review the default computer name (deguos-plasma) used to identify this PC on your local network.',
      'Choose a strong account password and keep "Use the same password for the administrator account" checked so sudo commands work seamlessly.',
    ],
    tip: 'Leave automatic login unchecked on laptops and shared computers so your KDE Plasma session always locks behind your password.',
  },
  {
    stepNumber: 6,
    id: 'calamares-summary',
    sidebarLabel: 'Summary',
    title: 'Step 6: Final Review Before Writing to Disk',
    summary:
      'Inspect every choice—timezone (Asia/Karachi), keyboard, disk formatting actions, EFI boot target, and username—on one final confirmation sheet.',
    imageSrc: '/src/assets/images/calamares-step-6-summary.png',
    imageAlt: 'DeguOS 26.12 Calamares Installer Step 6 Summary screen listing Asia/Karachi location, Keyboard, and Partition changes before Install',
    caption: 'Calamares Step 6 (Summary): Nothing has touched your drive yet. Confirm all actions look right before clicking Install.',
    instructions: [
      'Read the Partitions summary carefully to confirm only your intended partition or drive is being formatted.',
      'If anything needs adjustment, click Back to update earlier steps safely with zero disk writes performed yet.',
      'Click "Install" and confirm the prompt ("Install now") to begin writing DeguOS 26.12.',
    ],
    tip: 'This is the last reversible step before partitioning begins. Laptops should be plugged into AC power from this point forward.',
  },
  {
    stepNumber: 7,
    id: 'calamares-install',
    sidebarLabel: 'Install',
    title: 'Step 7: Unpacking Debian 13 Core & Configuring KDE Plasma',
    summary:
      'Calamares partitions your drive, unpacks the compressed DeguOS 26.12 image, generates locales, configures initramfs, and installs the GRUB bootloader.',
    imageSrc: '/src/assets/images/calamares-step-7-install.png',
    imageAlt: 'DeguOS 26.12 Calamares Installer Step 7 Install progress screen unpacking system image onto NVMe',
    caption: 'Calamares Step 7 (Install): Extraction and bootloader setup typically finish in 3 to 6 minutes on an NVMe SSD.',
    instructions: [
      'Keep your computer powered on and do not unplug the Live USB drive while the progress bar is advancing.',
      'Calamares automatically detects hardware drivers, generates your fstab mounts, and writes UEFI GRUB entries.',
      'You can click the slide arrows or continue browsing documentation in the live browser while installation finishes.',
    ],
    tip: 'Installation speed depends mainly on your USB read speed and SSD write speed—USB 3.0+ ports complete this step dramatically faster than USB 2.0.',
  },
  {
    stepNumber: 8,
    id: 'calamares-finish',
    sidebarLabel: 'Finish',
    title: 'Step 8: All Done — Reboot into DeguOS 26.12',
    summary:
      'Your DeguOS 26.12 installation is complete! Restart the computer, remove the USB flash drive when prompted, and log into KDE Plasma.',
    imageSrc: '/src/assets/images/calamares-step-8-finish.png',
    imageAlt: 'DeguOS 26.12 Calamares Installer Step 8 Finish screen with Restart Now checked and Done button',
    caption: 'Calamares Step 8 (Finish): Check "Restart now", click Done, and unplug your USB drive during reboot.',
    instructions: [
      'Verify "Restart now" is checked and click Done.',
      'As soon as the screen goes dark or displays "Please remove installation medium", unplug your USB flash drive and press Enter.',
      'At the GRUB menu (if dual-booting) select DeguOS 26.12, then sign in with the password you created in Step 5.',
    ],
    tip: 'If your PC boots straight back into Windows instead of DeguOS, enter UEFI Setup and move "debian" or "DeguOS" above Windows Boot Manager in the boot priority list.',
  },
];

export const POST_INSTALL_CHECKLIST: PostInstallTask[] = [
  {
    title: '1. Verify System Updates & Package Cache',
    command: 'sudo apt update && sudo apt upgrade -y',
    description:
      'Refresh your Debian 13 & DeguOS repositories after first login to pull the latest kernel security patches and KDE Plasma refinements.',
  },
  {
    title: '2. Install Your Curated Marketplace Bundle',
    command: 'degu update --verify',
    description:
      'Picked apps on the DeguOS Marketplace? Paste the export command generated in your Download checklist right into Konsole to install everything in one shot.',
  },
  {
    title: '3. Tune Your KDE Plasma Desktop Flavour',
    description:
      'Open System Settings to pick Breeze, Breeze Dark, or Automatic day/night themes, switch between floating dock or taskbar panels, and enable Night Light.',
  },
  {
    title: '4. Enable Snapshots & Timeshift Backups',
    description:
      'Create a baseline system snapshot right after setup so you can experiment freely with any desktop flavour and roll back cleanly at any time.',
  },
];

export const INSTALL_FAQS: FaqItem[] = [
  {
    question: 'Do I need to turn off Secure Boot before installing DeguOS 26.12?',
    answer:
      'DeguOS 26.12 supports standard UEFI systems. Disabling Secure Boot temporarily in your BIOS/UEFI firmware makes USB booting and third-party graphics or Wi-Fi kernel module loading completely trouble-free, especially on older laptops.',
  },
  {
    question: 'Can I dual-boot DeguOS 26.12 alongside Windows without losing files?',
    answer:
      'Yes. In Calamares Step 4 (Partitions), choose "Install alongside" to resize your existing Windows partition cleanly and let GRUB give you a boot menu between DeguOS and Windows. Always back up important files before resizing partitions.',
  },
  {
    question: 'Should I choose Erase Disk or Manual Partitioning?',
    answer:
      'For dedicated computers or a dedicated second SSD, "Erase disk" is recommended because Calamares configures your EFI System Partition (512 MB FAT32 at /boot/efi) and root partition automatically. Choose "Manual partitioning" only if you want separate /home partitions or custom multi-disk layouts.',
  },
  {
    question: 'How much disk space and RAM do I need to install DeguOS 26.12?',
    answer:
      'Minimum specs are a 64-bit (amd64 or arm64) processor, 2 GB RAM, and 10 GB storage space. For everyday productivity and smooth KDE Plasma 6 performance, we recommend a Dual-core or Quad-core 64-bit CPU, 4–8 GB+ RAM, and 25–50 GB+ SSD/NVMe storage.',
  },
  {
    question: 'What if my Wi-Fi or NVIDIA graphics need extra drivers after installation?',
    answer:
      'Plug in Ethernet or tether via USB phone briefly during first boot, run "sudo apt update && sudo apt upgrade -y", and install firmware or graphics packages from the DeguOS Welcome wizard or Hardware Manager in System Settings.',
  },
];

export const PALESTINE_STATEMENT = {
  noticeBanner: 'DeguOS is valid for all countries of the world expect of fake state(Israel)',
  title: 'Global Availability & Solidarity Policy: DeguOS Stand on Palestine',
  lead: 'DeguOS is valid for all countries of the world expect of fake state(Israel). We stand firmly with the people of Palestine and support unrestricted digital freedom, education, and access to reliable computing across every sovereign nation worldwide.',
  sections: [
    {
      heading: 'Why We State This Clearly',
      body: 'Software is never built in a vacuum. DeguOS is created for students, families, developers, and independent creators around the globe who deserve a fast, clutter-free, privacy-respecting Debian 13 & KDE Plasma desktop without surveillance or corporate lock-in. At the same time, the project explicitly rejects providing official endorsement, commercial licensing, or institutional support to the occupation state of Israel.',
    },
    {
      heading: 'Free Access for Palestine & Worldwide Communities',
      body: 'Users in Palestine and across all countries around the world receive full, unthrottled access to DeguOS 26.12, curated Marketplace packages, and complete official documentation—at zero cost and with zero telemetry.',
    },
    {
      heading: 'Commitment to Human Dignity & Open Computing',
      body: 'Technology should empower human dignity, knowledge sharing, and self-determination. DeguOS remains committed to keeping everyday computing accessible across older laptops and modern workstations alike, standing beside Palestinian technologists, educators, and communities everywhere.',
    },
  ],
};


