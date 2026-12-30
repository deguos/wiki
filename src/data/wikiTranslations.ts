import type { LangCode } from '../contexts/LanguageContext';
import type {
  CalamaresStep,
  ComparisonRow,
  DeguBenefit,
  FaqItem,
  InstallUsbTool,
  KdeShowcaseFigure,
  PostInstallTask,
} from './blogData';
import type { EditionId } from './deguData';

export const NAV_SECTION_TITLE_I18N: Record<string, { ar: string; ur: string }> = {
  'get-start': { ar: 'ابدأ الآن', ur: 'آغاز کریں' },
  guide: { ar: 'الدليل', ur: 'گائیڈ' },
  editions: { ar: 'الإصدارات', ur: 'ایڈیشنز' },
  administration: { ar: 'الإدارة', ur: 'انتظام و انصرام' },
  developers: { ar: 'المطورون', ur: 'ڈویلپرز' },
  'user-guide': { ar: 'دليل المستخدم وتجربة سطح المكتب', ur: 'صارف گائیڈ اور ڈیسک ٹاپ تجربہ' },
  'software-ecosystem': { ar: 'البرامج والتطبيقات والمنظومة', ur: 'سافٹ ویئر، ایپس اور ایکوسسٹم' },
  enterprise: { ar: 'المؤسسات والخوادم وإدارة الأساطيل', ur: 'انٹرپرائز، سرور اور فلیٹ مینجمنٹ' },
  'security-compliance': { ar: 'الأمان والخصوصية والامتثال', ur: 'سیکیورٹی، پرائیویسی اور کمپلائنس' },
  'reference-architecture': { ar: 'المرجع والمعمارية والمواصفات', ur: 'حوالہ، آرکیٹیکچر اور خصوصیات' },
  'releases-roadmap': { ar: 'الإصدارات وخارطة الطريق ودورة الحياة', ur: 'ریلیزز، روڈ میپ اور لائف سائیکل' },
  reference: { ar: 'المراجع', ur: 'حوالہ جات' },
};

export const NAV_SECTION_SUBLABEL_I18N: Record<string, { ar: string; ur: string }> = {
  editions: { ar: 'اختر إصدار DeguOS', ur: 'DeguOS ایڈیشن منتخب کریں' },
};

export const NAV_ITEM_LABEL_I18N: Record<string, { ar: string; ur: string }> = {
  // Get Start
  requirements: { ar: 'متطلبات النظام', ur: 'سسٹم ضروریات' },
  installation: { ar: 'التثبيت', ur: 'انسٹالیشن' },
  upgrade: { ar: 'الترقية', ur: 'اپ گریڈ' },
  'release-notes': { ar: 'ملاحظات الإصدار', ur: 'ریلیز نوٹس' },
  'versions-26-12': { ar: 'الإصدارات', ur: 'ورژنز' },
  // Editions
  'edition-desktop': { ar: 'DeguOS سطح المكتب', ur: 'DeguOS ڈیسک ٹاپ' },
  'edition-studio': { ar: 'DeguOS استوديو المبدعين', ur: 'DeguOS کریئیٹر اسٹوڈیو' },
  'edition-minimal': { ar: 'DeguOS النواة المصغّرة', ur: 'DeguOS منیمل کور' },
  // Administration
  'Networking, Network Stacks & Connectivity': {
    ar: 'الشبكات وحزم الشبكة والاتصال',
    ur: 'نیٹ ورکنگ، نیٹ ورک اسٹیکس اور کنیکٹیویٹی',
  },
  'Users, Permissions & Security': {
    ar: 'المستخدمون والصلاحيات والأمان',
    ur: 'صارفین، اجازتیں اور سیکیورٹی',
  },
  'Storage & Filesystems': {
    ar: 'التخزين وأنظمة الملفات',
    ur: 'اسٹوریج اور فائل سسٹمز',
  },
  'Hardware & Peripherals': {
    ar: 'العتاد والأجهزة الطرفية',
    ur: 'ہارڈویئر اور اضافی آلات',
  },
  'Virtualization & Containers': {
    ar: 'المحاكاة الافتراضية والحاويات',
    ur: 'ورچوئلائزیشن اور کنٹینرز',
  },
  'System Services & Boot Process': {
    ar: 'خدمات النظام وعملية الإقلاع',
    ur: 'سسٹم سروسز اور بوٹ عمل',
  },
  'Hardware, Power Management, Firmware & Desktop Backend': {
    ar: 'العتاد وإدارة الطاقة والبرمجيات الثابتة وخلفية سطح المكتب',
    ur: 'ہارڈویئر، پاور مینجمنٹ، فرم ویئر اور ڈیسک ٹاپ بیک اینڈ',
  },
  'Troubleshooting & Recovery': {
    ar: 'استكشاف الأخطاء والاسترداد',
    ur: 'مسائل کا حل اور ریکوری',
  },
  'Logs, Diagnostics & Bug Reporting': {
    ar: 'السجلات والتشخيص والإبلاغ عن الأخطاء',
    ur: 'لاگز، تشخیص اور بگ رپورٹنگ',
  },
  'System Configuration Tools': {
    ar: 'أدوات تهيئة النظام',
    ur: 'سسٹم کنفیگریشن ٹولز',
  },
  'APT & Package Administration': {
    ar: 'إدارة حزم APT والنظام',
    ur: 'APT اور پیکج انتظام',
  },
  'Server Daemons & Infrastructure Services': {
    ar: 'خدمات الخوادم والبنية التحتية',
    ur: 'سرور ڈیمنز اور انفراسٹرکچر سروسز',
  },
  // Developers
  'Development Environments & Toolchains': {
    ar: 'بيئات التطوير وسلاسل الأدوات',
    ur: 'ڈویلپمنٹ ماحول اور ٹول چینز',
  },
  'Packaging & Distribution': {
    ar: 'تحزيم البرامج والتوزيع',
    ur: 'پیکجنگ اور تقسیم',
  },
  'OS Internals, Kernel & Custom Images': {
    ar: 'داخليات النظام والنواة والصور المخصصة',
    ur: 'آپریٹنگ سسٹم اندرونیات، کرنل اور کسٹم امیجز',
  },
  'Containers, Cloud & CI/CD': {
    ar: 'الحاويات والسحابة وCI/CD',
    ur: 'کنٹینرز، کلاؤڈ اور CI/CD',
  },
  'SDKs, APIs & OS Contribution': {
    ar: 'حزم التطوير وواجهات البرمجة والمساهمة في النظام',
    ur: 'SDKs، APIs اور نظام میں شراکت',
  },
  'System Programming & Low-Level Internals': {
    ar: 'برمجة الأنظمة والمستوى المنخفض',
    ur: 'سسٹم پروگرامنگ اور نچلی سطح کی تفصیلات',
  },
  'Desktop & GUI Application Development': {
    ar: 'تطوير تطبيقات سطح المكتب والواجهات الرسومية',
    ur: 'ڈیسک ٹاپ اور GUI ایپلیکیشن ڈویلپمنٹ',
  },
  'Cross-Compilation, Embedded & Multi-Arch': {
    ar: 'التجميع المتقاطع والأنظمة المدمجة والمعماريات المتعددة',
    ur: 'کراس کمپائلیشن، ایمبیڈڈ اور ملٹی آرک',
  },
  'Security Research, Sandboxing & Reproducibility': {
    ar: 'الأبحاث الأمنية والعزل وقابلية التكرار',
    ur: 'سیکیورٹی ریسرچ، سینڈ باکسنگ اور ریپروڈیوسیبلٹی',
  },
  'Enterprise Automation & Infrastructure as Code': {
    ar: 'أتمتة المؤسسات والبنية التحتية كشفرة برمجية',
    ur: 'انٹرپرائز آٹومیشن اور انفراسٹرکچر بطور کوڈ',
  },
  'ML, Machine Learning & GPU Compute': {
    ar: 'تعلم الآلة وحوسبة معالجات الرسوميات',
    ur: 'مشین لرننگ اور GPU کمپیوٹ',
  },
  'Kernel Modules & Hardware Driver Development': {
    ar: 'وحدات النواة وتطوير تعريفات العتاد',
    ur: 'کرنل ماڈیولز اور ہارڈویئر ڈرائیور ڈویلپمنٹ',
  },
  'Performance Profiling & Systems Benchmarking': {
    ar: 'تحليل الأداء وقياس كفاءة الأنظمة',
    ur: 'پرفارمنس پروفائلنگ اور سسٹم بینچ مارکنگ',
  },
  'Web, Database & Microservices Development': {
    ar: 'تطوير الويب وقواعد البيانات والخدمات المصغرة',
    ur: 'ویب، ڈیٹا بیس اور مائیکروسروسز ڈویلپمنٹ',
  },
  'Upstream Debian & Open-Source Contribution': {
    ar: 'المساهمة في Debian والمصادر المفتوحة',
    ur: 'اپ اسٹریم Debian اور اوپن سورس شراکت',
  },
  // User Guide
  'Desktop Environment & Workspaces': {
    ar: 'بيئة سطح المكتب ومساحات العمل',
    ur: 'ڈیسک ٹاپ ماحول اور ورک اسپیسز',
  },
  'Appearance & Customization': {
    ar: 'المظهر والتخصيص',
    ur: 'ظاہری شکل اور حسبِ منشا ترتیب',
  },
  'Default Applications & Workflows': {
    ar: 'التطبيقات الافتراضية وسير العمل',
    ur: 'ڈیفالٹ ایپلیکیشنز اور ورک فلو',
  },
  'Accessibility & Input': {
    ar: 'إمكانية الوصول والإدخال',
    ur: 'رسائی اور ان پٹ',
  },
  'Privacy & Digital Wellbeing': {
    ar: 'الخصوصية والرفاه الرقمي',
    ur: 'پرائیویسی اور ڈیجیٹل فلاح',
  },
  // Software & Ecosystem
  'App Store & Graphical Software': {
    ar: 'متجر التطبيقات والبرامج الرسومية',
    ur: 'ایپ اسٹور اور گرافیکل سافٹ ویئر',
  },
  'Universal App Formats': {
    ar: 'صيغ التطبيقات الشاملة',
    ur: 'یونیورسل ایپ فارمیٹس',
  },
  'Running Windows, Mac & Android Apps': {
    ar: 'تشغيل تطبيقات Windows وMac وAndroid',
    ur: 'Windows، Mac اور Android ایپس چلانا',
  },
  'Multimedia, Codecs & Creative Tools': {
    ar: 'الوسائط المتعددة والترميزات والأدوات الإبداعية',
    ur: 'ملٹی میڈیا، کوڈیکس اور تخلیقی ٹولز',
  },
  'UI Kits': {
    ar: 'أطقم واجهات المستخدم',
    ur: 'UI کٹس',
  },
  // Enterprise
  'Deployment & Provisioning': {
    ar: 'النشر والتزويد',
    ur: 'ڈپلائمنٹ اور پروویژننگ',
  },
  'Fleet & Endpoint Management': {
    ar: 'إدارة الأساطيل والأجهزة الطرفية',
    ur: 'فلیٹ اور اینڈ پوائنٹ مینجمنٹ',
  },
  'Directory & Identity Integration': {
    ar: 'تكامل الدليل وإدارة الهوية',
    ur: 'ڈائریکٹری اور آئیڈینٹٹی انٹیگریشن',
  },
  'High Availability & Clustering': {
    ar: 'التوافر العالي والعناقيد',
    ur: 'ہائی اویلیبلٹی اور کلسٹرنگ',
  },
  'Air-Gapped & Offline Environments': {
    ar: 'البيئات المعزولة وغير المتصلة',
    ur: 'ایئر گیپڈ اور آف لائن ماحول',
  },
  // Security
  'Security Architecture': {
    ar: 'المعمارية الأمنية',
    ur: 'سیکیورٹی آرکیٹیکچر',
  },
  'Security Advisories (CVEs)': {
    ar: 'التنبيهات الأمنية (CVEs)',
    ur: 'سیکیورٹی ایڈوائزریز (CVEs)',
  },
  'Compliance & Hardening Guides': {
    ar: 'أدلة الامتثال والتحصين الأمني',
    ur: 'کمپلائنس اور ہارڈننگ گائیڈز',
  },
  'Incident Response & Forensics': {
    ar: 'الاستجابة للحوادث والتحليل الجنائي الرقمي',
    ur: 'واقعات کا تدارک اور فارنزکس',
  },
  // Reference Architecture
  'System Architecture & Filesystem Hierarchy': {
    ar: 'معمارية النظام وتسلسل نظام الملفات',
    ur: 'سسٹم آرکیٹیکچر اور فائل سسٹم ترتیب',
  },
  'CLI Tools & Command Reference': {
    ar: 'أدوات سطر الأوامر ومرجع الأوامر',
    ur: 'CLI ٹولز اور کمانڈ حوالہ',
  },
  'Environment Variables & Config Schemas': {
    ar: 'متغيرات البيئة ومخططات الإعداد',
    ur: 'ماحول کے متغیرات اور کنفیگ اسکیماز',
  },
  'Hardware Compatibility List (HCL)': {
    ar: 'قائمة توافق العتاد (HCL)',
    ur: 'ہارڈویئر ہم آہنگی کی فہرست (HCL)',
  },
  // Releases & Roadmap
  'releases-whats-new': {
    ar: 'ملاحظات الإصدار وما الجديد',
    ur: 'ریلیز نوٹس اور نئی خصوصیات',
  },
  'Support Lifecycle & EOL Dates': {
    ar: 'دورة حياة الدعم وتواريخ الانتهاء',
    ur: 'سپورٹ لائف سائیکل اور اختتامی تاریخیں',
  },
  'Known Issues & Errata': {
    ar: 'المشكلات المعروفة والتصحيحات',
    ur: 'معلوم مسائل اور تصحیحات',
  },
  'Product Roadmap': {
    ar: 'خارطة طريق المنتج',
    ur: 'پروڈکٹ روڈ میپ',
  },
  // Reference
  Troubleshooting: { ar: 'استكشاف الأخطاء', ur: 'مسائل کا حل' },
  Recovery: { ar: 'الاسترداد', ur: 'ریکوری' },
  Changelogs: { ar: 'سجل التغييرات', ur: 'تبدیلیوں کی تفصیل' },
  Contributing: { ar: 'المساهمة', ur: 'شراکت' },
  Community: { ar: 'المجتمع', ur: 'کمیونٹی' },
};

export function translateSectionTitle(sectionId: string, fallback: string, lang: LangCode): string {
  if (lang === 'en') return fallback;
  return NAV_SECTION_TITLE_I18N[sectionId]?.[lang] ?? fallback;
}

export function translateSectionSubLabel(sectionId: string, fallback: string | undefined, lang: LangCode): string | undefined {
  if (!fallback || lang === 'en') return fallback;
  return NAV_SECTION_SUBLABEL_I18N[sectionId]?.[lang] ?? fallback;
}

export function translateNavItemLabel(itemId: string, fallback: string, lang: LangCode): string {
  if (lang === 'en') return fallback;
  return NAV_ITEM_LABEL_I18N[itemId]?.[lang] ?? NAV_ITEM_LABEL_I18N[fallback]?.[lang] ?? fallback;
}

export interface LocalizedWikiUi {
  wikiBrand: string;
  publishedBadge: string;
  pendingBadge: string;
  noSearchResults: (q: string) => string;
  clearSearch: string;
  linkCopied: string;
  copyBlocked: string;
  sharedPage: string;
  downloadedFile: (name: string) => string;
  exportFailed: (fmt: string) => string;
  faqPlaceholderInstall: string;
  faqAriaInstall: string;
  faqPlaceholderRelease: string;
  faqAriaRelease: string;
  faqShowing: (shown: number, total: number) => string;
  faqNoMatch: (q: string) => string;
  faqTryKeyword: string;
  // Article common
  installKicker: string;
  installUpdated: string;
  installMeta: string;
  installH1: string;
  installLead: string;
  quickAnswerLabel: string;
  onThisPage: string;
  toc1: string;
  toc2: string;
  toc3: string;
  toc4: string;
  toc5: string;
  toc6: string;
  sec1Heading: string;
  sec1Sub: string;
  viewReq: string;
  cpuLabel: string;
  ramLabel: string;
  storageLabel: string;
  tierLabels: { Minimum: string; Maximum: string; Recommended: string };
  optimalLabel: string;
  prepKicker: string;
  sec2Heading: string;
  sec2Sub: string;
  uefiKicker: string;
  sec3Heading: string;
  bootStep1Title: string;
  bootStep1Rest: string;
  bootStep2Title: string;
  bootStep2Rest: string;
  bootStep3Title: string;
  bootStep3Rest: string;
  guidedKicker: string;
  sec4Heading: string;
  sec4Sub: string;
  screenWord: string;
  stepOf8: (n: number) => string;
  tipLabel: string;
  cautionLabel: string;
  firstBootKicker: string;
  sec5Heading: string;
  sec5Sub: string;
  sec6Heading: string;
  // Release article
  releaseKicker: string;
  releaseDate: string;
  releaseMeta: string;
  releaseH1: string;
  releaseLead: string;
  quickOverviewLabel: string;
  benefitsHeading: string;
  benefitsSub: string;
  kdeHeading: string;
  kdeSub: string;
  compareHeading: string;
  cmpCategory: string;
  cmpWindows: string;
  cmpOther: string;
  cmpDegu: string;
  releaseFaqHeading: string;
  // Requirements page
  reqH1: string;
  reqSub: string;
  cpuArchLabel: string;
  storageSpaceLabel: string;
  openInstallBtn: string;
  releaseNotesBtn: string;
  // Editions page
  editionKicker: string;
  isoSizeLabel: string;
  kernelLabel: string;
  deLabel: string;
  highlightsHeading: string;
  installPrefix: string;
  checkReqBtn: string;
}

export const WIKI_UI_I18N: Record<LangCode, LocalizedWikiUi> = {
  en: {
    wikiBrand: 'DeguOS Wiki',
    publishedBadge: 'Published',
    pendingBadge: 'Pending',
    noSearchResults: (q) => `No results found for "${q}"`,
    clearSearch: 'Clear search',
    linkCopied: 'Link copied to clipboard',
    copyBlocked: 'Copy blocked by browser',
    sharedPage: 'Shared page',
    downloadedFile: (n) => `Downloaded ${n}`,
    exportFailed: (f) => `Export failed (${f.toUpperCase()})`,
    faqPlaceholderInstall: 'Filter installation FAQs (e.g., Secure Boot, dual-boot, NVIDIA, RAM)...',
    faqAriaInstall: 'Search installation frequently asked questions',
    faqPlaceholderRelease: 'Filter release FAQs (e.g., Debian 13, RAM, flavours, docs)...',
    faqAriaRelease: 'Search DeguOS 26.12 release frequently asked questions',
    faqShowing: (s, t) => `Showing ${s} of ${t} ${t === 1 ? 'question' : 'questions'}`,
    faqNoMatch: (q) => `No matching questions found for "${q}"`,
    faqTryKeyword: 'Try a different keyword like "RAM", "UEFI", "Debian", or "dual-boot".',
    installKicker: 'Official Installation Documentation',
    installUpdated: 'Updated December 29, 2026',
    installMeta: 'Calamares Installer · Debian 13 & KDE Plasma',
    installH1: 'How to Install DeguOS 26.12: Step-by-Step Calamares Installer Guide',
    installLead:
      'Whether you are replacing a slow Windows installation or dual-booting alongside it, the visual Calamares Installer walks you through every screen cleanly—from region and keyboard tests to drive partitioning and first reboot.',
    quickAnswerLabel: 'Quick Answer',
    onThisPage: 'On This Page',
    toc1: '1. Before You Begin & Requirements',
    toc2: '2. Download, Verify & Flash Bootable USB',
    toc3: '3. Boot UEFI / BIOS Into Live KDE Desktop',
    toc4: '4. Calamares Installer (Steps 1–8 With Images)',
    toc5: '5. First Boot & Post-Install Checklist',
    toc6: '6. Frequently Asked Questions',
    sec1Heading: '1. Before You Begin & Hardware Checklist',
    sec1Sub:
      'Make sure you have an 8 GB or larger USB flash drive, a backup of any important personal files, and hardware meeting DeguOS 26.12 specifications.',
    viewReq: 'View Requirements →',
    cpuLabel: 'CPU',
    ramLabel: 'RAM',
    storageLabel: 'Storage',
    tierLabels: { Minimum: 'Minimum', Maximum: 'Maximum', Recommended: 'Recommended' },
    optimalLabel: 'Optimal',
    prepKicker: 'Preparation',
    sec2Heading: '2. Verify ISO & Create Your Bootable USB Drive',
    sec2Sub:
      'Pick your preferred flavour (Workstation, Creator Studio, or Minimal Core), verify its SHA-256 checksum, then flash it onto an empty USB stick.',
    uefiKicker: 'UEFI & Live Environment',
    sec3Heading: '3. Boot From USB Into the DeguOS 26.12 Live Session',
    bootStep1Title: 'Open your One-Time Boot Menu:',
    bootStep1Rest:
      'Plug in your flashed DeguOS USB drive, power on your PC, and tap your manufacturer boot key (F12 on Dell/Lenovo, F8 on ASUS, F9 on HP, or F11 on MSI).',
    bootStep2Title: 'Select UEFI USB Boot:',
    bootStep2Rest:
      'Pick the entry labeled UEFI: [Your USB Drive]. On the DeguOS GRUB screen, press Enter on Start DeguOS 26.12 Live (KDE Plasma).',
    bootStep3Title: 'Test hardware, then launch Calamares:',
    bootStep3Rest:
      'Once the KDE Plasma live desktop loads, double-click Install DeguOS 26.12 on the desktop to start the 8-step Calamares Installer shown below.',
    guidedKicker: 'Guided Installer Reference',
    sec4Heading: '4. Complete Calamares Installer Walkthrough (Steps 1–8)',
    sec4Sub:
      'Each screen below matches the exact Calamares progress rail on the left side of the DeguOS 26.12 installer: Welcome, Location, Keyboard, Partitions, Users, Summary, Install, and Finish.',
    screenWord: 'Screen',
    stepOf8: (n) => `Step ${n} of 8`,
    tipLabel: 'Tip:',
    cautionLabel: 'Caution:',
    firstBootKicker: 'First Boot',
    sec5Heading: '5. First Boot & Post-Install Checklist',
    sec5Sub:
      'Once you sign into your new DeguOS 26.12 KDE Plasma desktop, take two minutes to complete these four quick checks.',
    sec6Heading: '6. Installation Frequently Asked Questions',
    releaseKicker: 'DeguOS 26.12 Official Release',
    releaseDate: 'December 29, 2026',
    releaseMeta: 'Debian 13 & KDE Plasma 6',
    releaseH1: 'DeguOS 26.12 Release: Fast, Freemium Linux Desktop Built for Speed and Any Flavour',
    releaseLead:
      'DeguOS gives you a fast, clutter-free desktop where apps open right away and updates never slow you down—combining Debian 13 stability with real KDE Plasma customization and clear official documentation.',
    quickOverviewLabel: 'Quick Overview',
    benefitsHeading: 'All Benefits of DeguOS 26.12',
    benefitsSub:
      'Whether you are moving away from a heavy Windows setup or leaving behind complicated Linux distros, here is everything DeguOS 26.12 delivers out of the box.',
    kdeHeading: 'Inside DeguOS 26.12 with Real KDE Plasma 6',
    kdeSub:
      'Real KDE Plasma desktop views showing everyday navigation, instant application search, panel customization for any flavour, and clean global theme settings.',
    compareHeading: 'How DeguOS 26.12 Compares to Windows and Other Distros',
    cmpCategory: 'Category',
    cmpWindows: 'Windows',
    cmpOther: 'Other Linux Distros',
    cmpDegu: 'DeguOS 26.12',
    releaseFaqHeading: 'Frequently Asked Questions',
    reqH1: 'System Requirements',
    reqSub:
      'Hardware tiers for running DeguOS 26.12 reliably on older 64-bit laptops and modern NVMe workstations.',
    cpuArchLabel: 'CPU Architecture',
    storageSpaceLabel: 'Storage Space',
    openInstallBtn: 'Open Installation Guide',
    releaseNotesBtn: 'DeguOS 26.12 Release Notes',
    editionKicker: 'DeguOS 26.12 Edition',
    isoSizeLabel: 'Base ISO Size',
    kernelLabel: 'Kernel',
    deLabel: 'Desktop Environment',
    highlightsHeading: 'Included Highlights',
    installPrefix: 'Install',
    checkReqBtn: 'Check Requirements',
  },
  ar: {
    wikiBrand: 'ويكي DeguOS',
    publishedBadge: 'منشور',
    pendingBadge: 'قيد الإعداد',
    noSearchResults: (q) => `لا توجد نتائج لـ "${q}"`,
    clearSearch: 'مسح البحث',
    linkCopied: 'تم نسخ الرابط إلى الحافظة',
    copyBlocked: 'منع المتصفح النسخ التلقائي',
    sharedPage: 'تمت مشاركة الصفحة',
    downloadedFile: (n) => `تم تحميل ${n}`,
    exportFailed: (f) => `فشل التصدير (${f.toUpperCase()})`,
    faqPlaceholderInstall: 'ابحث في أسئلة التثبيت (مثل Secure Boot، الإقلاع المزدوج، NVIDIA، RAM)...',
    faqAriaInstall: 'ابحث في الأسئلة الشائعة حول التثبيت',
    faqPlaceholderRelease: 'ابحث في أسئلة الإصدار (مثل Debian 13، RAM، النكهات، التوثيق)...',
    faqAriaRelease: 'ابحث في الأسئلة الشائعة لإصدار DeguOS 26.12',
    faqShowing: (s, t) => `عرض ${s} من أصل ${t} سؤال`,
    faqNoMatch: (q) => `لا توجد أسئلة مطابقة لـ "${q}"`,
    faqTryKeyword: 'جرّب كلمة أخرى مثل "RAM" أو "UEFI" أو "Debian" أو "dual-boot".',
    installKicker: 'التوثيق الرسمي للتثبيت',
    installUpdated: 'آخر تحديث 29 ديسمبر 2026',
    installMeta: 'مثبّت Calamares · Debian 13 وKDE Plasma',
    installH1: 'كيفية تثبيت DeguOS 26.12: دليل مثبّت Calamares خطوة بخطوة',
    installLead:
      'سواء كنت تستبدل نظام Windows بطيئاً أو تثبّت النظامين معاً بالإقلاع المزدوج، يرشدك مثبّت Calamares الرسومي عبر كل شاشة بوضوح—من اللغة ولوحة المفاتيح حتى تقسيم القرص وإعادة التشغيل.',
    quickAnswerLabel: 'إجابة سريعة',
    onThisPage: 'في هذه الصفحة',
    toc1: '1. قبل البدء ومتطلبات النظام',
    toc2: '2. تحميل والتحقق وحرق USB قابل للإقلاع',
    toc3: '3. الإقلاع عبر UEFI / BIOS إلى جلسة KDE المباشرة',
    toc4: '4. مثبّت Calamares (الخطوات 1–8 بالصور)',
    toc5: '5. الإقلاع الأول وقائمة ما بعد التثبيت',
    toc6: '6. الأسئلة الشائعة',
    sec1Heading: '1. قبل البدء وقائمة فحص العتاد',
    sec1Sub:
      'تأكد من توفر ذاكرة USB بسعة 8 جيجابايت أو أكبر، ونسخة احتياطية من ملفاتك المهمة، وعتاد يطابق مواصفات DeguOS 26.12.',
    viewReq: 'عرض المتطلبات ←',
    cpuLabel: 'المعالج',
    ramLabel: 'الذاكرة',
    storageLabel: 'التخزين',
    tierLabels: { Minimum: 'الحد الأدنى', Maximum: 'المتوسط / الأعلى', Recommended: 'الموصى به' },
    optimalLabel: 'الأمثل',
    prepKicker: 'التحضير',
    sec2Heading: '2. التحقق من ملف ISO وإنشاء فلاشة USB قابلة للإقلاع',
    sec2Sub:
      'اختر النسخة المناسبة (Workstation أو Creator Studio أو Minimal Core)، وتحقق من بصمة SHA-256، ثم احرقها على ذاكرة USB فارغة.',
    uefiKicker: 'UEFI والبيئة المباشرة',
    sec3Heading: '3. الإقلاع من USB إلى جلسة DeguOS 26.12 المباشرة',
    bootStep1Title: 'افتح قائمة الإقلاع لمرة واحدة:',
    bootStep1Rest:
      'وصّل ذاكرة USB المحروقة وشغّل الحاسوب ثم اضغط مفتاح قائمة الإقلاع (F12 في Dell/Lenovo، وF8 في ASUS، وF9 في HP، وF11 في MSI).',
    bootStep2Title: 'اختر إقلاع UEFI USB:',
    bootStep2Rest:
      'حدد الخيار UEFI: [Your USB Drive]. من شاشة GRUB اضغط Enter على Start DeguOS 26.12 Live (KDE Plasma).',
    bootStep3Title: 'اختبر العتاد ثم شغّل Calamares:',
    bootStep3Rest:
      'بعد تحميل سطح المكتب المباشر KDE Plasma، انقر مرتين على Install DeguOS 26.12 لبدء المثبّت المكون من 8 خطوات.',
    guidedKicker: 'مرجع المثبّت الإرشادي',
    sec4Heading: '4. شرح مثبّت Calamares الكامل (الخطوات 1–8)',
    sec4Sub:
      'كل شاشة أدناه تطابق شريط تقدم Calamares في DeguOS 26.12: الترحيب، الموقع، لوحة المفاتيح، الأقسام، المستخدمون، الملخص، التثبيت، والإنهاء.',
    screenWord: 'شاشة',
    stepOf8: (n) => `الخطوة ${n} من 8`,
    tipLabel: 'نصيحة:',
    cautionLabel: 'تنبيه:',
    firstBootKicker: 'الإقلاع الأول',
    sec5Heading: '5. الإقلاع الأول وقائمة ما بعد التثبيت',
    sec5Sub:
      'بعد تسجيل الدخول إلى سطح مكتب KDE Plasma الجديد، خصص دقيقتين لإتمام هذه الفحوصات الأربع السريعة.',
    sec6Heading: '6. الأسئلة الشائعة حول التثبيت',
    releaseKicker: 'الإصدار الرسمي DeguOS 26.12',
    releaseDate: '29 ديسمبر 2026',
    releaseMeta: 'Debian 13 وKDE Plasma 6',
    releaseH1: 'إصدار DeguOS 26.12: سطح مكتب Linux سريع ومرن ومهيأ لكل النكهات',
    releaseLead:
      'يمنحك DeguOS سطح مكتب سريعاً وخالياً من الفوضى حيث تفتح التطبيقات فوراً ولا تبطئك التحديثات—بدمج استقرار Debian 13 مع تخصيص KDE Plasma وتوثيق رسمي واضح.',
    quickOverviewLabel: 'نظرة سريعة',
    benefitsHeading: 'جميع مزايا DeguOS 26.12',
    benefitsSub:
      'سواء كنت تنتقل من نظام Windows ثقيل أو تترك توزيعات Linux معقدة، إليك كل ما يقدمه DeguOS 26.12 مباشرة.',
    kdeHeading: 'داخل DeguOS 26.12 مع واجهة KDE Plasma 6 الحقيقية',
    kdeSub:
      'لقطات حقيقية لسطح مكتب KDE Plasma تعرض التنقل اليومي والبحث الفوري وتخصيص الأشرطة وإعدادات السمات.',
    compareHeading: 'كيف يقارن DeguOS 26.12 بـ Windows والتوزيعات الأخرى',
    cmpCategory: 'الفئة',
    cmpWindows: 'Windows',
    cmpOther: 'توزيعات Linux الأخرى',
    cmpDegu: 'DeguOS 26.12',
    releaseFaqHeading: 'الأسئلة الشائعة',
    reqH1: 'متطلبات النظام',
    reqSub:
      'فئات العتاد لتشغيل DeguOS 26.12 بثبات على الحواسيب المحمولة القديمة ومحطات العمل الحديثة بذاكرة NVMe.',
    cpuArchLabel: 'معمارية المعالج',
    storageSpaceLabel: 'مساحة التخزين',
    openInstallBtn: 'فتح دليل التثبيت',
    releaseNotesBtn: 'ملاحظات إصدار DeguOS 26.12',
    editionKicker: 'إصدار DeguOS 26.12',
    isoSizeLabel: 'حجم ISO الأساسي',
    kernelLabel: 'النواة',
    deLabel: 'بيئة سطح المكتب',
    highlightsHeading: 'أبرز المكونات المضمّنة',
    installPrefix: 'تثبيت',
    checkReqBtn: 'فحص المتطلبات',
  },
  ur: {
    wikiBrand: 'DeguOS وکی',
    publishedBadge: 'شائع شدہ',
    pendingBadge: 'زیر تیاری',
    noSearchResults: (q) => `"${q}" کے لیے کوئی نتائج نہیں ملے`,
    clearSearch: 'تلاش صاف کریں',
    linkCopied: 'لنک کلپ بورڈ میں کاپی ہو گیا',
    copyBlocked: 'براؤزر نے کاپی روک دیا',
    sharedPage: 'صفحہ شیئر ہو گیا',
    downloadedFile: (n) => `${n} ڈاؤن لوڈ ہو گیا`,
    exportFailed: (f) => `ایکسپورٹ ناکام (${f.toUpperCase()})`,
    faqPlaceholderInstall: 'انسٹالیشن سوالات تلاش کریں (مثلاً Secure Boot، ڈوئل بوٹ، NVIDIA، RAM)...',
    faqAriaInstall: 'انسٹالیشن سے متعلق عمومی سوالات تلاش کریں',
    faqPlaceholderRelease: 'ریلیز سوالات تلاش کریں (مثلاً Debian 13، RAM، فلیورز، دستاویزات)...',
    faqAriaRelease: 'DeguOS 26.12 ریلیز سوالات تلاش کریں',
    faqShowing: (s, t) => `${t} میں سے ${s} سوالات دکھائے جا رہے ہیں`,
    faqNoMatch: (q) => `"${q}" سے متعلق کوئی سوال نہیں ملا`,
    faqTryKeyword: 'کوئی دوسرا لفظ آزمائیں جیسے "RAM"، "UEFI"، "Debian"، یا "dual-boot"۔',
    installKicker: 'باضابطہ انسٹالیشن دستاویزات',
    installUpdated: 'آخری اپڈیٹ 29 دسمبر 2026',
    installMeta: 'Calamares انسٹالر · Debian 13 اور KDE Plasma',
    installH1: 'DeguOS 26.12 انسٹال کرنے کا طریقہ: مرحلہ وار Calamares گائیڈ',
    installLead:
      'چاہے آپ سست Windows کو تبدیل کر رہے ہوں یا اس کے ساتھ ڈوئل بوٹ کر رہے ہوں، Calamares انسٹالر آپ کو زبان اور کی بورڈ ٹیسٹ سے لے کر ڈسک پارٹیشننگ اور پہلے ریبوٹ تک آسانی سے لے چلتا ہے۔',
    quickAnswerLabel: 'مختصر جواب',
    onThisPage: 'اس صفحے پر',
    toc1: '1. شروع کرنے سے پہلے اور سسٹم ضروریات',
    toc2: '2. ISO ڈاؤن لوڈ، تصدیق اور بوٹ ایبل USB بنائیں',
    toc3: '3. UEFI / BIOS کے ذریعے لائیو KDE ڈیسک ٹاپ بوٹ کریں',
    toc4: '4. Calamares انسٹالر (مراحل 1–8 تصاویر کے ساتھ)',
    toc5: '5. پہلا بوٹ اور انسٹالیشن کے بعد کی چیک لسٹ',
    toc6: '6. عمومی سوالات',
    sec1Heading: '1. شروع کرنے سے پہلے اور ہارڈویئر چیک لسٹ',
    sec1Sub:
      'یقینی بنائیں کہ آپ کے پاس 8 GB یا بڑی USB فلیش ڈرائیو، اہم فائلوں کا بیک اپ، اور DeguOS 26.12 کے مطابق ہارڈویئر موجود ہے۔',
    viewReq: 'ضروریات دیکھیں ←',
    cpuLabel: 'پروسیسر',
    ramLabel: 'ریم',
    storageLabel: 'اسٹوریج',
    tierLabels: { Minimum: 'کم از کم', Maximum: 'زیادہ سے زیادہ', Recommended: 'تجویز کردہ' },
    optimalLabel: 'بہترین',
    prepKicker: 'تیاری',
    sec2Heading: '2. ISO کی تصدیق کریں اور بوٹ ایبل USB ڈرائیو بنائیں',
    sec2Sub:
      'اپنی پسند کا ایڈیشن منتخب کریں (Workstation، Creator Studio، یا Minimal Core)، SHA-256 چیک سم کی تصدیق کریں، پھر خالی USB پر فلیش کریں۔',
    uefiKicker: 'UEFI اور لائیو ماحول',
    sec3Heading: '3. USB سے DeguOS 26.12 لائیو سیشن میں بوٹ کریں',
    bootStep1Title: 'ون ٹائم بوٹ مینو کھولیں:',
    bootStep1Rest:
      'تیار شدہ USB لگا کر کمپیوٹر آن کریں اور بوٹ کی دبائیں (Dell/Lenovo پر F12، ASUS پر F8، HP پر F9، MSI پر F11)۔',
    bootStep2Title: 'UEFI USB بوٹ منتخب کریں:',
    bootStep2Rest:
      'UEFI: [Your USB Drive] منتخب کریں۔ GRUB اسکرین پر Start DeguOS 26.12 Live (KDE Plasma) پر Enter دبائیں۔',
    bootStep3Title: 'ہارڈویئر چیک کریں اور Calamares شروع کریں:',
    bootStep3Rest:
      'KDE Plasma لائیو ڈیسک ٹاپ لوڈ ہونے کے بعد Install DeguOS 26.12 پر ڈبل کلک کریں تاکہ 8 مراحل کا انسٹالر کھل جائے۔',
    guidedKicker: 'انسٹالر رہنمائی حوالہ',
    sec4Heading: '4. مکمل Calamares انسٹالر گائیڈ (مراحل 1–8)',
    sec4Sub:
      'نیچے دی گئی ہر اسکرین Calamares کے مراحل کے مطابق ہے: خوش آمدید، مقام، کی بورڈ، پارٹیشنز، صارفین، خلاصہ، انسٹال اور اختتام۔',
    screenWord: 'اسکرین',
    stepOf8: (n) => `مرحلہ ${n} از 8`,
    tipLabel: 'مشورہ:',
    cautionLabel: 'احتیاط:',
    firstBootKicker: 'پہلا بوٹ',
    sec5Heading: '5. پہلا بوٹ اور انسٹالیشن کے بعد کی چیک لسٹ',
    sec5Sub:
      'نئے DeguOS 26.12 KDE Plasma ڈیسک ٹاپ میں لاگ ان ہونے کے بعد دو منٹ نکال کر یہ چار اہم مراحل مکمل کریں۔',
    sec6Heading: '6. انسٹالیشن سے متعلق عمومی سوالات',
    releaseKicker: 'DeguOS 26.12 باضابطہ ریلیز',
    releaseDate: '29 دسمبر 2026',
    releaseMeta: 'Debian 13 اور KDE Plasma 6',
    releaseH1: 'DeguOS 26.12 ریلیز: تیز اور ہر فلیور کے لیے تیار Linux ڈیسک ٹاپ',
    releaseLead:
      'DeguOS آپ کو تیز اور صاف ڈیسک ٹاپ دیتا ہے جہاں ایپس فوراً کھلتی ہیں اور اپڈیٹس سسٹم کو سست نہیں کرتیں—Debian 13 کی مضبوطی اور KDE Plasma کی لچک کے ساتھ۔',
    quickOverviewLabel: 'مختصر جائزہ',
    benefitsHeading: 'DeguOS 26.12 کے تمام فوائد',
    benefitsSub:
      'چاہے آپ بھاری Windows سے منتقل ہو رہے ہوں یا پیچیدہ Linux ڈسٹروز چھوڑ رہے ہوں، DeguOS 26.12 سب کچھ تیار حالت میں پیش کرتا ہے۔',
    kdeHeading: 'اصلی KDE Plasma 6 کے ساتھ DeguOS 26.12 کی جھلکیاں',
    kdeSub:
      'حقیقی KDE Plasma ڈیسک ٹاپ کے مناظر جو روزمرہ استعمال، فوری تلاش اور پینل سیٹنگز دکھاتے ہیں۔',
    compareHeading: 'Windows اور دیگر ڈسٹروز کے مقابلے میں DeguOS 26.12',
    cmpCategory: 'زمرہ',
    cmpWindows: 'Windows',
    cmpOther: 'دیگر Linux ڈسٹروز',
    cmpDegu: 'DeguOS 26.12',
    releaseFaqHeading: 'عمومی سوالات',
    reqH1: 'سسٹم ضروریات',
    reqSub:
      'پرانے 64-bit لیپ ٹاپس اور جدید NVMe ورک اسٹیشنز پر DeguOS 26.12 چلانے کے لیے ہارڈویئر تفصیلات۔',
    cpuArchLabel: 'پروسیسر آرکیٹیکچر',
    storageSpaceLabel: 'اسٹوریج اسپیس',
    openInstallBtn: 'انسٹالیشن گائیڈ کھولیں',
    releaseNotesBtn: 'DeguOS 26.12 ریلیز نوٹس',
    editionKicker: 'DeguOS 26.12 ایڈیشن',
    isoSizeLabel: 'بیس ISO سائز',
    kernelLabel: 'کرنل',
    deLabel: 'ڈیسک ٹاپ ماحول',
    highlightsHeading: 'شامل اہم خصوصیات',
    installPrefix: 'انسٹال کریں',
    checkReqBtn: 'ضروریات چیک کریں',
  },
};

export interface LocalizedEdition {
  name: string;
  shortLabel: string;
  summary: string;
  desktopEnvironment: string;
  includedHighlights: string[];
}

export const EDITIONS_I18N: Record<'ar' | 'ur', Record<EditionId, LocalizedEdition>> = {
  ar: {
    desktop: {
      name: 'DeguOS سطح المكتب',
      shortLabel: 'سطح المكتب',
      summary: 'سطح مكتب متكامل للاستخدام اليومي مع واجهة Degu Glass ومتصفح Lumen وحزمة تعريفات العتاد الموقعة.',
      desktopEnvironment: 'Degu Shell 26.12 (Wayland)',
      includedHighlights: ['مؤلف Degu Glass الزجاجي', 'متصفح Lumen وVault Sync', 'تعريفات GPU وWi-Fi 7 موثقة'],
    },
    studio: {
      name: 'DeguOS استوديو المبدعين',
      shortLabel: 'استوديو المبدعين',
      summary: 'نواة صوتية منخفضة الكمون مهيأة مسبقاً مع Degu Studio وPrism Audio وVectoria وملفات ألوان معيرة.',
      desktopEnvironment: 'Degu Shell 26.12 Studio',
      includedHighlights: ['رسوميات PipeWire الصوتية اللحظية', 'حزمة Degu Studio وVectoria', 'معايرة ألوان P3 بدقة 10-bit'],
    },
    minimal: {
      name: 'DeguOS النواة المصغّرة',
      shortLabel: 'النواة المصغّرة',
      summary: 'صورة أساسية خفيفة مع مثبّت شبكي وبيئة حاويات للنشر والتخصيص.',
      desktopEnvironment: 'بدون واجهة / TTY مخصص',
      includedHighlights: ['صورة تثبيت شبكي بحجم 920 MB', 'بيئة حاويات بدون جذر', 'بيان نظام تصريحي'],
    },
  },
  ur: {
    desktop: {
      name: 'DeguOS ڈیسک ٹاپ',
      shortLabel: 'ڈیسک ٹاپ',
      summary: 'روزمرہ استعمال کے لیے مکمل ڈیسک ٹاپ، Degu Glass شیل، Lumen براؤزر اور ہارڈویئر ڈرائیورز کے ساتھ۔',
      desktopEnvironment: 'Degu Shell 26.12 (Wayland)',
      includedHighlights: ['Degu Glass کمپوزیٹر', 'Lumen براؤزر اور Vault Sync', 'مصدقہ GPU اور Wi-Fi 7 ڈرائیورز'],
    },
    studio: {
      name: 'DeguOS کریئیٹر اسٹوڈیو',
      shortLabel: 'کریئیٹر اسٹوڈیو',
      summary: 'کم لیٹینسی آڈیو کرنل کے ساتھ Degu Studio، Prism Audio، Vectoria اور رنگوں کی کیلیبریشن۔',
      desktopEnvironment: 'Degu Shell 26.12 Studio',
      includedHighlights: ['ریئل ٹائم PipeWire آڈیو گراف', 'Degu Studio اور Vectoria سویٹ', '10-bit P3 کلر کیلیبریشن'],
    },
    minimal: {
      name: 'DeguOS منیمل کور',
      shortLabel: 'منیمل کور',
      summary: 'حسبِ ضرورت ڈپلائمنٹ کے لیے ہلکی بیس امیج، نیٹ انسٹالر اور کنٹینر رن ٹائم کے ساتھ۔',
      desktopEnvironment: 'ہیڈ لیس / کسٹم TTY',
      includedHighlights: ['920 MB نیٹ انسٹال ISO', 'روٹ لیس کنٹینر رن ٹائم', 'ڈیکلیریٹیو سسٹم مینی فیسٹ'],
    },
  },
};

export const INSTALL_QUICK_ANSWER_I18N: Record<'ar' | 'ur', { question: string; answer: string }> = {
  ar: {
    question: 'كم يستغرق تثبيت DeguOS 26.12؟',
    answer:
      'يستغرق تثبيت DeguOS 26.12 نحو 10–15 دقيقة باستخدام مثبّت Calamares الرسومي المضمّن. حمّل نسختك واكتبها على ذاكرة USB بحجم 8 جيجابايت أو أكثر، وأقلع عبر UEFI أو BIOS واتبع الشاشات الثماني حتى الإنهاء.',
  },
  ur: {
    question: 'DeguOS 26.12 انسٹال ہونے میں کتنا وقت لگتا ہے؟',
    answer:
      'Calamares گرافیکل انسٹالر کے ساتھ DeguOS 26.12 انسٹال کرنے میں تقریباً 10 سے 15 منٹ لگتے ہیں۔ اپنا ایڈیشن 8 GB یا بڑی USB پر لکھیں، UEFI یا BIOS سے بوٹ کریں اور 8 آسان مراحل مکمل کریں۔',
  },
};

export const RELEASE_QUICK_ANSWER_I18N: Record<'ar' | 'ur', { question: string; answer: string }> = {
  ar: {
    question: 'ما هو DeguOS 26.12؟',
    answer:
      'DeguOS 26.12 نظام تشغيل مكتبي سريع وآمن مبني على Debian 13 وKDE Plasma 6. يقلع خلال 5–15 ثانية على NVMe ويستخدم 800–999 ميجابايت من الذاكرة في وضع الخمول مع توثيق رسمي واضح.',
  },
  ur: {
    question: 'DeguOS 26.12 کیا ہے؟',
    answer:
      'DeguOS 26.12 ایک تیز اور محفوظ ڈیسک ٹاپ آپریٹنگ سسٹم ہے جو Debian 13 اور KDE Plasma 6 پر مبنی ہے۔ یہ NVMe پر 5–15 سیکنڈ میں بوٹ ہوتا ہے اور خالی حالت میں صرف 800–999 MB ریم استعمال کرتا ہے۔',
  },
};

export const USB_TOOLS_I18N: Record<'ar' | 'ur', InstallUsbTool[]> = {
  ar: [
    {
      name: 'balenaEtcher',
      platforms: 'Windows, macOS, Linux',
      recommendedFor: 'المنتقلون لأول مرة والحرق بنقرة واحدة',
      steps: 'اختر صورة DeguOS 26.12 ISO وحدد ذاكرة USB ثم اضغط Flash. يتحقق Etcher من البيانات تلقائياً.',
    },
    {
      name: 'Rufus',
      platforms: 'Windows 10 / 11',
      recommendedFor: 'مستخدمو Windows مع الإقلاع المزدوج UEFI',
      steps: 'اختر مخطط GPT ونظام UEFI. عند السؤال اختر وضع DD Image لضمان إقلاع Debian 13 بسلاسة.',
    },
    {
      name: 'Ventoy',
      platforms: 'Windows, Linux',
      recommendedFor: 'ذاكرة USB متعددة الصور وتجربة عدة نكهات',
      steps: 'ثبّت Ventoy مرة واحدة ثم انسخ ملفات ISO مباشرة إلى الذاكرة بدون إعادة تهيئة.',
    },
  ],
  ur: [
    {
      name: 'balenaEtcher',
      platforms: 'Windows, macOS, Linux',
      recommendedFor: 'نئے صارفین اور ایک کلک فلیشنگ کے لیے',
      steps: 'ڈاؤن لوڈ کردہ DeguOS 26.12 ISO منتخب کریں، USB چنیں اور Flash پر کلک کریں۔ یہ خودکار تصدیق بھی کرتا ہے۔',
    },
    {
      name: 'Rufus',
      platforms: 'Windows 10 / 11',
      recommendedFor: 'UEFI پر ڈوئل بوٹ کرنے والے Windows صارفین',
      steps: 'GPT اور UEFI منتخب کریں۔ پوچھے جانے پر DD Image mode چنیں تاکہ Debian 13 آسانی سے بوٹ ہو۔',
    },
    {
      name: 'Ventoy',
      platforms: 'Windows, Linux',
      recommendedFor: 'ایک USB میں متعدد ISO فائلیں رکھنے کے لیے',
      steps: 'USB پر ایک بار Ventoy انسٹال کریں، پھر ISO فائلیں براہِ راست کاپی کر کے استعمال کریں۔',
    },
  ],
};

export const PERFORMANCE_METRICS_I18N: Record<'ar' | 'ur', Array<{ label: string; value: string; detail: string }>> = {
  ar: [
    { label: 'زمن الإقلاع البارد', value: '5-15 s', detail: 'NVMe UEFI مباشر' },
    { label: 'استهلاك الذاكرة بالخمول', value: '800-999 MB', detail: 'جلسة Wayland كاملة' },
    { label: 'تزامن الإطارات', value: '0.8 ms', detail: 'سلاسة 120 Hz' },
    { label: 'التخزين (NVMe)', value: '25 GB', detail: 'سطح مكتب كامل بلا حشو' },
  ],
  ur: [
    { label: 'کولڈ بوٹ وقت', value: '5-15 s', detail: 'NVMe UEFI ڈائریکٹ' },
    { label: 'خالی حالت میں ریم', value: '800-999 MB', detail: 'مکمل Wayland سیشن' },
    { label: 'فریم پیسنگ', value: '0.8 ms', detail: '120 Hz ہموار گرافکس' },
    { label: 'اسٹوریج (NVMe)', value: '25 GB', detail: 'مکمل ڈیسک ٹاپ · غیر ضروری فائلوں کے بغیر' },
  ],
};

export const BENEFITS_I18N: Record<'ar' | 'ur', DeguBenefit[]> = {
  ar: [
    { number: '01', title: 'سرعة وأداء بلا ثقل Windows', summary: 'يُبقي DeguOS بدء التشغيل خفيفاً وسريعاً بإقلاع 5–15 ثانية واستهلاك ذاكرة 800–999 ميجابايت فقط.', highlight: 'إقلاع 5–15 ث · ذاكرة منخفضة' },
    { number: '02', title: 'مبني على استقرار Debian 13', summary: 'تحديثات مستقرة ومتوقعة بفضل قاعدة Debian 13 الموثوقة دون مفاجآت أو أعطال غير متوقعة.', highlight: 'قاعدة Debian 13 المستقرة' },
    { number: '03', title: 'يعمل مع أي نكهة لسطح المكتب', summary: 'اختر Workstation أو Creator Studio أو Minimal Core وخصّص أشرطة KDE Plasma كما تفضل.', highlight: 'ثلاث نسخ رسمية مرنة' },
    { number: '04', title: 'تجربة KDE Plasma 6 مصقولة', summary: 'تحجيم دقيق للشاشة وحركة 120 Hz سلسة ووضع الإضاءة الليلية ومدير ملفات Dolphin جاهزاً.', highlight: '120 Hz Wayland · 0.8 ms' },
    { number: '05', title: 'توثيق رسمي واضح وبسيط', summary: 'أدلة خطوة بخطوة للتثبيت والإقلاع المزدوج والتعريفات والنسخ الاحتياطي بدلاً من البحث في المنتديات.', highlight: 'أدلة رسمية منظمة' },
    { number: '06', title: 'مساحة خفيفة ومتطلبات بسيطة', summary: 'يعمل بدءاً من 2 جيجابايت RAM و10 جيجابايت تخزين على معالجات 64-bit amd64 وarm64.', highlight: '2 GB RAM · amd64 وarm64' },
    { number: '07', title: 'تطبيقات موثقة عبر المتجر', summary: 'حزم منتقاة ومفحوصة مع أمر تثبيت موحد لتجهيز بيئتك بسرعة وأمان.', highlight: 'موثوق ومفحوص بـ SHA-256' },
    { number: '08', title: 'خصوصية وأمان افتراضياً', summary: 'بلا إعلانات في القائمة وبلا تتبع وبلا إلزام بحساب سحابي مع تحقق SHA-256 لكل صورة.', highlight: 'خالٍ من الإعلانات والتتبع' },
  ],
  ur: [
    { number: '01', title: 'Windows کے بوجھ کے بغیر تیز رفتار', summary: '5–15 سیکنڈ میں بوٹ اور صرف 800–999 MB ریم استعمال کر کے سسٹم کو ہلکا اور تیز رکھتا ہے۔', highlight: '5–15 s بوٹ · کم ریم' },
    { number: '02', title: 'Debian 13 کی مضبوط بنیاد', summary: 'آزمائے ہوئے Debian 13 بیس کی بدولت اپڈیٹس مستحکم اور قابلِ اعتماد رہتی ہیں۔', highlight: 'Debian 13 مستحکم بنیاد' },
    { number: '03', title: 'ہر ڈیسک ٹاپ فلیور کے لیے موزوں', summary: 'Workstation، Creator Studio یا Minimal Core چنیں اور KDE Plasma پینل اپنی مرضی سے ڈھالیں۔', highlight: 'تین باضابطہ ایڈیشنز' },
    { number: '04', title: 'نکھرا ہوا KDE Plasma 6 تجربہ', summary: '120 Hz Wayland ہمواری، فریکشنل اسکیلنگ، نائٹ لائٹ اور Dolphin فائل مینیجر تیار حالت میں۔', highlight: '120 Hz Wayland · 0.8 ms' },
    { number: '05', title: 'واضح اور آسان باضابطہ دستاویزات', summary: 'انسٹالیشن، ڈوئل بوٹ، ڈرائیورز اور بیک اپ کی مکمل مرحلہ وار رہنمائی۔', highlight: 'باضابطہ گائیڈز' },
    { number: '06', title: 'کم جگہ اور ہلکی ضروریات', summary: 'صرف 2 GB ریم اور 10 GB اسٹوریج سے 64-bit amd64 اور arm64 پر آسانی سے چلتا ہے۔', highlight: '2 GB RAM · amd64 و arm64' },
    { number: '07', title: 'مصدقہ ایپس مارکیٹ پلیس کے ذریعے', summary: 'منتخب کردہ محفوظ پیکجز اور ایک کمانڈ سے فوری سیٹ اپ۔', highlight: 'SHA-256 تصدیق شدہ' },
    { number: '08', title: 'پرائیویسی اور سیکیورٹی بطورِ ڈیفالٹ', summary: 'نہ اشتہارات، نہ ٹریکنگ اور نہ جبری کلاؤڈ اکاؤنٹ کی پابندی۔', highlight: 'اشتہارات اور ٹریکنگ سے پاک' },
  ],
};

export const COMPARISON_ROWS_I18N: Record<'ar' | 'ur', ComparisonRow[]> = {
  ar: [
    { topic: 'استهلاك الذاكرة بالخمول', windows: 'خدمات خلفية ثقيلة (غالباً 3–5 GB+)', otherDistros: 'يختلف بشدة حسب الواجهة', deguos: '800–999 MB مع KDE Plasma الكامل' },
    { topic: 'سرعة الإقلاع البارد', windows: 'يتباطأ غالباً بسبب محدّثات البدء', otherDistros: 'يعتمد على الضبط اليدوي', deguos: '5–15 ثانية على NVMe UEFI' },
    { topic: 'نكهات سطح المكتب', windows: 'واجهة ثابتة وحرية محدودة', otherDistros: 'غالباً تتطلب إعادة تثبيت', deguos: 'Workstation وStudio وMinimal ومرونة KDE' },
    { topic: 'التوثيق الرسمي', windows: 'مقالات دعم متفرقة', otherDistros: 'مواضيع مبعثرة أو مصطلحات معقدة', deguos: 'أدلة DeguOS رسمية واضحة' },
    { topic: 'الأساس البرمجي', windows: 'مغلق المصدر وكثيف التتبع', otherDistros: 'قد يتأثر بتحديثات غير متناسقة', deguos: 'استقرار Debian 13 وجمال KDE Plasma 6' },
  ],
  ur: [
    { topic: 'خالی حالت میں ریم', windows: 'بھاری بیک گراؤنڈ سروسز (اکثر 3–5 GB+)', otherDistros: 'ڈیسک ٹاپ کے مطابق مختلف', deguos: '800–999 MB مکمل KDE Plasma سیشن' },
    { topic: 'کولڈ بوٹ رفتار', windows: 'اسٹارٹ اپ اپڈیٹرز کی وجہ سے سست', otherDistros: 'دستی سیٹنگ پر منحصر', deguos: 'NVMe UEFI پر 5–15 سیکنڈ' },
    { topic: 'ڈیسک ٹاپ فلیورز', windows: 'محدود تبدیلی کی گنجائش', otherDistros: 'نئے انداز کے لیے اکثر دوبارہ انسٹال', deguos: 'Workstation، Studio اور Minimal مع KDE لچک' },
    { topic: 'باضابطہ دستاویزات', windows: 'بکھرے ہوئے سپورٹ آرٹیکلز', otherDistros: 'پیچیدہ اصطلاحات', deguos: 'واضح اور مرحلہ وار DeguOS گائیڈز' },
    { topic: 'بنیادی ڈھانچہ', windows: 'کلوزڈ سورس اور زیادہ ٹیلی میٹری', otherDistros: 'بے ترتیب اپڈیٹس سے مسائل کا خطرہ', deguos: 'Debian 13 مضبوطی اور KDE Plasma 6' },
  ],
};

export const KDE_FIGURES_TEXT_I18N: Record<'ar' | 'ur', Array<{ title: string; caption: string; details: string }>> = {
  ar: [
    { title: 'سطح مكتب داكن نظيف وأدوات أساسية', caption: 'KDE Plasma 6 Breeze Dark مع مدير الملفات Dolphin والإضاءة الليلية.', details: 'يجمع DeguOS 26.12 بين Debian 13 وواجهة KDE Plasma المصقولة لتصفح سريع وإدارة نوافذ سلسة.' },
    { title: 'بحث فوري للتطبيقات وقائمة مألوفة', caption: 'مشغل تطبيقات KDE Plasma مع المفضلة والفئات والبحث الفوري.', details: 'اضغط مفتاح Super واكتب اسم التطبيق ليفتح خلال أجزاء من الثانية.' },
    { title: 'تخصيص الأشرطة لأي نكهة', caption: 'وضع تعديل لوحات KDE Plasma لترتيب الأشرطة والأدوات في ثوانٍ.', details: 'بدّل بسهولة بين شريط مهام كلاسيكي أو شريط عائم أو تخطيط مطورين دون ملفات إعداد معقدة.' },
    { title: 'سمات بنقرة واحدة وتحكم يومي', caption: 'إعدادات KDE Plasma السريعة للسمة الفاتحة والداكنة والتلقائية.', details: 'كل ما تحتاجه من تحجيم الشاشة والشبكة والبلوتوث في لوحة واحدة نظيفة.' },
  ],
  ur: [
    { title: 'صاف ڈارک ڈیسک ٹاپ اور ضروری ٹولز', caption: 'Dolphin فائل مینیجر اور نائٹ لائٹ کے ساتھ KDE Plasma 6 Breeze Dark۔', details: 'DeguOS 26.12 اور KDE Plasma تیز فائل براؤزنگ اور ہموار ونڈو کنٹرول فراہم کرتے ہیں۔' },
    { title: 'فوری ایپ سرچ اور مانوس لانچر', caption: 'پسندیدہ ایپس اور فوری تلاش کے ساتھ KDE Plasma لانچر۔', details: 'Super بٹن دبائیں، ایپ کا نام لکھیں اور فوراً لانچ کریں۔' },
    { title: 'کسی بھی فلیور کے لیے پینل ترتیب', caption: 'ڈاک اور ٹاپ بار ترتیب دینے کے لیے KDE Plasma پینل ایڈٹ موڈ۔', details: 'بغیر کسی پیچیدہ کنفیگ فائل کے کلاسک ٹاسک بار یا فلوٹنگ ڈاک سیٹ کریں۔' },
    { title: 'ایک کلک تھیمز اور روزمرہ کنٹرولز', caption: 'لائٹ، ڈارک اور خودکار تھیم کے لیے KDE Plasma کوئیک سیٹنگز۔', details: 'اسکیلنگ، وائی فائی، بلوٹوتھ اور اینیمیشن رفتار ایک ہی صاف پینل میں۔' },
  ],
};

export const POST_INSTALL_I18N: Record<'ar' | 'ur', Array<{ title: string; description: string }>> = {
  ar: [
    { title: '1. التحقق من تحديثات النظام', description: 'حدّث مستودعات Debian 13 وDeguOS بعد تسجيل الدخول الأول لجلب آخر التصحيحات الأمنية.' },
    { title: '2. تثبيت حزمة التطبيقات المختارة', description: 'الصق أمر التثبيت من قائمة المتجر داخل Konsole لتثبيت تطبيقاتك دفعة واحدة.' },
    { title: '3. ضبط نكهة سطح مكتب KDE Plasma', description: 'افتح إعدادات النظام لاختيار السمة الفاتحة أو الداكنة أو التلقائية وتعديل الأشرطة.' },
    { title: '4. تفعيل اللقطات والنسخ الاحتياطي', description: 'أنشئ لقطة نظام أساسية لتجربة الإعدادات بحرية مع إمكانية التراجع في أي وقت.' },
  ],
  ur: [
    { title: '1. سسٹم اپڈیٹس کی تصدیق کریں', description: 'پہلے لاگ ان کے بعد Debian 13 اور DeguOS ریپوزٹریز اپڈیٹ کریں تاکہ تازہ سیکیورٹی پیچز مل سکیں۔' },
    { title: '2. اپنی منتخب ایپس انسٹال کریں', description: 'مارکیٹ پلیس کمانڈ کو Konsole میں پیسٹ کر کے تمام منتخب ایپس ایک ساتھ انسٹال کریں۔' },
    { title: '3. KDE Plasma ڈیسک ٹاپ فلیور ترتیب دیں', description: 'سسٹم سیٹنگز سے لائٹ، ڈارک یا خودکار تھیم اور پینل اسٹائل چنیں۔' },
    { title: '4. اسنیپ شاٹس اور بیک اپ آن کریں', description: 'شروع میں ایک بیس لائن اسنیپ شاٹ بنا لیں تاکہ کسی بھی وقت آسانی سے رول بیک ہو سکے۔' },
  ],
};

export const CALAMARES_TEXT_I18N: Record<
  'ar' | 'ur',
  Array<{ sidebarLabel: string; title: string; summary: string; caption: string; instructions: string[]; tip: string; warning?: string }>
> = {
  ar: [
    { sidebarLabel: 'الترحيب', title: 'الخطوة 1: الترحيب واختيار اللغة', summary: 'أقلع إلى سطح مكتب DeguOS 26.12 المباشر وشغّل Install DeguOS 26.12 واختر لغتك.', caption: 'شاشة Calamares 1 (الترحيب): اختر لغة المثبّت والنظام المفضلة.', instructions: ['تأكد من الاتصال بالإنترنت لاكتشاف المنطقة الزمنية تلقائياً.', 'اختر لغة العرض من القائمة المنسدلة الوسطى.', 'اضغط Next للانتقال إلى الموقع.'], tip: 'يمكنك اختبار Wi-Fi والصوت واللمس داخل الجلسة المباشرة قبل أي تعديل على القرص.' },
    { sidebarLabel: 'الموقع', title: 'الخطوة 2: المنطقة والوقت واللغة المحلية', summary: 'حدد بلدك ومنطقتك الزمنية لضبط الساعة وتنسيق التاريخ وخوادم الحزم.', caption: 'شاشة Calamares 2 (الموقع): انقر على بلدك على الخريطة أو اختر المنطقة.', instructions: ['اختر بلدك على الخريطة أو من قوائم Region وZone.', 'تحقق من معاينة اللغة المحلية أسفل النافذة.', 'اضغط Next لضبط لوحة المفاتيح.'], tip: 'عند الإقلاع المزدوج مع Windows تتم مزامنة الساعة تلقائياً عبر NTP.' },
    { sidebarLabel: 'لوحة المفاتيح', title: 'الخطوة 3: طراز وتخطيط لوحة المفاتيح', summary: 'اختر تخطيط لوحة المفاتيح واختبر الرموز الخاصة في حقل التجربة بالأسفل.', caption: 'شاشة Calamares 3 (لوحة المفاتيح): جرّب الرموز مثل @ و# قبل المتابعة.', instructions: ['أبقِ خيار Generic 105-key PC ما لم تستخدم لوحة خاصة.', 'اختر لغتك وتخطيط لوحة المفاتيح الأساسي.', 'اكتب في مربع الاختبار للتأكد من صحة جميع الرموز.'], tip: 'اختبار الرموز الآن يضمن عدم حدوث مشكلة عند كتابة كلمة المرور لاحقاً.' },
    { sidebarLabel: 'الأقسام', title: 'الخطوة 4: التخزين وتقسيم القرص', summary: 'اختر مسح القرص بالكامل أو التثبيت بجانب Windows أو التقسيم اليدوي.', caption: 'شاشة Calamares 4 (الأقسام): راجع مخطط القرص الحالي وبعد التغيير بعناية.', instructions: ['تأكد من اختيار القرص الداخلي الصحيح وليس ذاكرة USB.', 'اختر Erase disk للتثبيت النظيف أو Install alongside للإقلاع المزدوج.', 'اختياري: فعّل Encrypt system لتشفير القرص بـ LUKS2.', 'في UEFI اليدوي يلزم قسم EFI بحجم 512 MB وجذر ext4 أو Btrfs.'], tip: 'توفر مساحة 50 GB+ على NVMe راحة كبيرة للتطبيقات والتحديثات.', warning: 'تأكد من سعة القرص المختار؛ خيار Erase disk يمسح جميع ملفات ذلك القرص بعد التأكيد.' },
    { sidebarLabel: 'المستخدمون', title: 'الخطوة 5: الحساب واسم الجهاز وكلمة المرور', summary: 'أنشئ حسابك اليومي واضبط اسم الجهاز (deguos-plasma) وكلمة المرور.', caption: 'شاشة Calamares 5 (المستخدمون): أدخل الاسم الكامل واسم الدخول وكلمة المرور.', instructions: ['أدخل اسمك وتأكد من اسم الدخول بأحرف صغيرة.', 'راجع اسم الجهاز على الشبكة المحلية.', 'اختر كلمة مرور قوية وأبقِ خيار استخدامها للمدير مفعّلاً.'], tip: 'اترك تسجيل الدخول التلقائي غير مفعّل على الحواسيب المحمولة لحماية خصوصيتك.' },
    { sidebarLabel: 'الملخص', title: 'الخطوة 6: المراجعة النهائية قبل الكتابة', summary: 'راجع الموقع ولوحة المفاتيح وإجراءات القرص واسم المستخدم قبل بدء التثبيت.', caption: 'شاشة Calamares 6 (الملخص): لم يُعدَّل قرصك بعد. راجع التفاصيل قبل النقر.', instructions: ['اقرأ ملخص الأقسام للتأكد من القرص المقصود فقط.', 'يمكنك الرجوع بالضغط على Back لتعديل أي خطوة بأمان.', 'اضغط Install ثم أكد البدء.'], tip: 'هذه آخر خطوة قابلة للتراجع؛ يُنصح بتوصيل الشاحن على الحواسيب المحمولة.' },
    { sidebarLabel: 'التثبيت', title: 'الخطوة 7: فك حزمة Debian 13 وتهيئة KDE Plasma', summary: 'يقوم Calamares بتقسيم القرص وفك ملفات النظام وتثبيت محمّل الإقلاع GRUB.', caption: 'شاشة Calamares 7 (التثبيت): تكتمل عادة خلال 3 إلى 6 دقائق على NVMe.', instructions: ['أبقِ الحاسوب متصلاً بالطاقة ولا تفصل ذاكرة USB.', 'تُهيّأ التعريفات وGRUB تلقائياً.', 'يمكنك تصفح الشرائح أثناء اكتمال التثبيت.'], tip: 'استخدام منفذ USB 3.0 يسرّع التثبيت بشكل ملحوظ.' },
    { sidebarLabel: 'الإنهاء', title: 'الخطوة 8: اكتمل التثبيت — أعد التشغيل', summary: 'تم تثبيت DeguOS 26.12 بنجاح. أعد التشغيل وافصل USB عند الطلب.', caption: 'شاشة Calamares 8 (الإنهاء): فعّل Restart now واضغط Done.', instructions: ['تأكد من تحديد Restart now واضغط Done.', 'افصل ذاكرة USB عند ظهور رسالة الإزالة واضغط Enter.', 'اختر DeguOS 26.12 من قائمة GRUB وسجّل الدخول.'], tip: 'إذا أقلع الحاسوب إلى Windows مباشرة، ارفع debian أو DeguOS في ترتيب الإقلاع داخل UEFI.' },
  ],
  ur: [
    { sidebarLabel: 'خوش آمدید', title: 'مرحلہ 1: خوش آمدید اور زبان کا انتخاب', summary: 'DeguOS 26.12 لائیو ڈیسک ٹاپ سے Install DeguOS 26.12 کھولیں اور زبان منتخب کریں۔', caption: 'Calamares اسکرین 1 (خوش آمدید): اپنی پسندیدہ زبان منتخب کریں۔', instructions: ['خودکار ٹائم زون کے لیے Wi-Fi یا ایتھرنیٹ جوڑیں۔', 'درمیانی مینو سے اپنی زبان منتخب کریں۔', 'آگے بڑھنے کے لیے Next دبائیں۔'], tip: 'انسٹالیشن شروع کرنے سے پہلے لائیو ماحول میں Wi-Fi اور آواز چیک کی جا سکتی ہے۔' },
    { sidebarLabel: 'مقام', title: 'مرحلہ 2: علاقہ اور ٹائم زون', summary: 'اپنا ملک اور ٹائم زون چنیں تاکہ گھڑی اور تاریخ درست رہیں۔', caption: 'Calamares اسکرین 2 (مقام): نقشے پر اپنا ملک یا علاقہ منتخب کریں۔', instructions: ['نقشے پر اپنا ملک چنیں یا Region اور Zone منتخب کریں۔', 'نیچے لوکیل کی تصدیق کریں۔', 'کی بورڈ سیٹنگ کے لیے Next دبائیں۔'], tip: 'Windows کے ساتھ ڈوئل بوٹ میں وقت NTP سے خودکار درست رہتا ہے۔' },
    { sidebarLabel: 'کی بورڈ', title: 'مرحلہ 3: کی بورڈ ماڈل اور ٹیسٹ', summary: 'کی بورڈ لے آؤٹ منتخب کر کے نیچے باکس میں حروف اور علامات چیک کریں۔', caption: 'Calamares اسکرین 3 (کی بورڈ): @، # جیسی علامات ٹیسٹ کریں۔', instructions: ['عام کی بورڈ کے لیے Generic 105-key PC رہنے دیں۔', 'بنیادی لے آؤٹ منتخب کریں۔', 'ٹیسٹ باکس میں پاس ورڈ والی علامات لکھ کر چیک کریں۔'], tip: 'علامات اب چیک کرنے سے لاگ ان میں آسانی رہتی ہے۔' },
    { sidebarLabel: 'پارٹیشنز', title: 'مرحلہ 4: اسٹوریج اور ڈسک لے آؤٹ', summary: 'Erase disk، ڈوئل بوٹ یا دستی پارٹیشننگ منتخب کریں۔', caption: 'Calamares اسکرین 4 (پارٹیشنز): موجودہ اور بعد کا لے آؤٹ دھیان سے دیکھیں۔', instructions: ['یقینی بنائیں کہ درست انٹرنل SSD/NVMe منتخب ہے، USB نہیں۔', 'صاف انسٹال کے لیے Erase disk یا Windows کے ساتھ Install alongside چنیں۔', 'اختیاری: لیپ ٹاپس پر Encrypt system (LUKS2) منتخب کریں۔', 'دستی UEFI میں 512 MB EFI اور ext4/Btrfs روٹ ضروری ہیں۔'], tip: '50 GB+ NVMe اسپیس ایپس اور اپڈیٹس کے لیے بہترین ہے۔', warning: 'منتخب ڈسک کی گنجائش دو بار چیک کریں۔ Erase disk تمام ڈیٹا صاف کر دیتا ہے۔' },
    { sidebarLabel: 'صارفین', title: 'مرحلہ 5: اکاؤنٹ، کمپیوٹر نام اور پاس ورڈ', summary: 'اپنا یوزر اکاؤنٹ بنائیں، کمپیوٹر نام (deguos-plasma) دیکھیں اور پاس ورڈ سیٹ کریں۔', caption: 'Calamares اسکرین 5 (صارفین): نام، لاگ ان نام اور پاس ورڈ درج کریں۔', instructions: ['اپنا نام اور چھوٹے حروف میں لاگ ان نام لکھیں۔', 'کمپیوٹر کا نام چیک کریں۔', 'مضبوط پاس ورڈ منتخب کریں اور ایڈمن کے لیے وہی پاس ورڈ فعال رکھیں۔'], tip: 'لیپ ٹاپس پر خودکار لاگ ان بند رکھنا بہتر ہے۔' },
    { sidebarLabel: 'خلاصہ', title: 'مرحلہ 6: ڈسک پر لکھنے سے پہلے آخری جائزہ', summary: 'ٹائم زون، کی بورڈ، ڈسک تبدیلیوں اور یوزر نام کا آخری بار جائزہ لیں۔', caption: 'Calamares اسکرین 6 (خلاصہ): ابھی ڈسک میں کوئی تبدیلی نہیں ہوئی۔', instructions: ['پارٹیشنز کا خلاصہ احتیاط سے پڑھیں۔', 'کچھ بدلنے کے لیے Back دبائیں۔', 'Install پر کلک کر کے تصدیق کریں۔'], tip: 'یہ آخری محفوظ مرحلہ ہے۔ لیپ ٹاپ چارجر سے لگا دیں۔' },
    { sidebarLabel: 'انسٹال', title: 'مرحلہ 7: Debian 13 اور KDE Plasma کی تنصیب', summary: 'Calamares سسٹم امیج نکال کر GRUB بوٹ لوڈر انسٹال کرتا ہے۔', caption: 'Calamares اسکرین 7 (انسٹال): NVMe پر عموماً 3 سے 6 منٹ لگتے ہیں۔', instructions: ['کمپیوٹر آن رکھیں اور USB مت نکالیں۔', 'ڈرائیورز اور GRUB خودکار سیٹ ہوتے ہیں۔', 'انسٹالیشن کے دوران سلائیڈز دیکھی جا سکتی ہیں۔'], tip: 'USB 3.0 پورٹ رفتار کو کافی بڑھا دیتا ہے۔' },
    { sidebarLabel: 'اختتام', title: 'مرحلہ 8: مکمل — DeguOS 26.12 میں ریبوٹ کریں', summary: 'انسٹالیشن مکمل ہو گئی۔ ریبوٹ کریں اور USB نکال کر لاگ ان کریں۔', caption: 'Calamares اسکرین 8 (اختتام): Restart now چنیں اور Done دبائیں۔', instructions: ['Restart now چیک کر کے Done دبائیں۔', 'ہدایت ملنے پر USB نکالیں اور Enter دبائیں۔', 'GRUB مینو میں DeguOS 26.12 منتخب کریں۔'], tip: 'اگر سیدھا Windows کھل جائے تو UEFI میں DeguOS کو اوپر کر دیں۔' },
  ],
};

export const INSTALL_FAQS_I18N: Record<'ar' | 'ur', FaqItem[]> = {
  ar: [
    { question: 'هل أحتاج لتعطيل Secure Boot قبل التثبيت؟', answer: 'يدعم DeguOS 26.12 أنظمة UEFI القياسية، وتعطيل Secure Boot مؤقتاً يسهّل الإقلاع وتعريفات الرسوميات وWi-Fi.' },
    { question: 'هل يمكن الإقلاع المزدوج بجانب Windows؟', answer: 'نعم، اختر Install alongside في الخطوة 4 لتقليص قسم Windows بأمان وإظهار قائمة GRUB. احتفظ بنسخة احتياطية دائماً.' },
    { question: 'هل أختار مسح القرص أم التقسيم اليدوي؟', answer: 'للأقراص المخصصة يُنصح بخيار Erase disk لتهيئة EFI والجذر تلقائياً. اختر اليدوي فقط للتقسيمات المتقدمة.' },
    { question: 'ما مقدار الذاكرة والمساحة المطلوبة؟', answer: 'الحد الأدنى 2 GB RAM و10 GB تخزين. الموصى به 8 GB+ RAM و50 GB+ SSD/NVMe لأداء سلس.' },
    { question: 'ماذا لو احتجت لتعريفات Wi-Fi أو NVIDIA؟', answer: 'اتصل عبر الإيثرنت أو هاتفك مؤقتاً وشغّل sudo apt update && sudo apt upgrade -y ثم ثبّت التعريفات من إعدادات النظام.' },
  ],
  ur: [
    { question: 'کیا Secure Boot بند کرنا ضروری ہے؟', answer: 'DeguOS 26.12 معیاری UEFI سپورٹ کرتا ہے، تاہم عارضی طور پر Secure Boot بند کرنے سے USB بوٹ اور ڈرائیورز آسانی سے لوڈ ہوتے ہیں۔' },
    { question: 'کیا Windows کے ساتھ ڈوئل بوٹ ممکن ہے؟', answer: 'جی ہاں، مرحلہ 4 میں Install alongside منتخب کریں تاکہ دونوں سسٹم GRUB مینو میں دستیاب ہوں۔ پہلے بیک اپ ضرور لیں۔' },
    { question: 'Erase disk بہتر ہے یا دستی پارٹیشننگ؟', answer: 'الگ ڈسک پر Erase disk بہترین ہے کیونکہ EFI اور روٹ خودکار سیٹ ہوتے ہیں۔ دستی طریقہ صرف خاص سیٹ اپ کے لیے چنیں۔' },
    { question: 'کتنی ریم اور اسٹوریج درکار ہے؟', answer: 'کم از کم 2 GB RAM اور 10 GB اسٹوریج۔ بہتر کارکردگی کے لیے 8 GB+ RAM اور 50 GB+ SSD/NVMe تجویز کیا جاتا ہے۔' },
    { question: 'اگر Wi-Fi یا NVIDIA ڈرائیور درکار ہوں تو؟', answer: 'عارضی طور پر ایتھرنیٹ یا فون سے انٹرنیٹ جوڑ کر sudo apt update && sudo apt upgrade -y چلائیں۔' },
  ],
};

export const RELEASE_FAQS_I18N: Record<'ar' | 'ur', FaqItem[]> = {
  ar: [
    { question: 'على ماذا يعتمد DeguOS 26.12؟', answer: 'يعتمد DeguOS 26.12 على Debian 13 وواجهة KDE Plasma 6.' },
    { question: 'لماذا الانتقال من Windows إلى DeguOS؟', answer: 'بسبب الإقلاع الأسرع (5–15 ثانية) واستهلاك الذاكرة المنخفض (800–999 MB) وغياب البرامج الثقيلة والتتبع.' },
    { question: 'هل يمكن استخدام DeguOS بأي نكهة؟', answer: 'نعم، تتوفر إصدارات Desktop وCreator Studio وMinimal Core مع تخصيص كامل لواجهة KDE Plasma.' },
    { question: 'ما هي المتطلبات الدنيا والموصى بها؟', answer: 'الأدنى: 64-bit CPU و2 GB RAM و10 GB تخزين. الموصى به: معالج رباعي النوى و8 GB+ RAM و50 GB+ NVMe.' },
    { question: 'هل يتوفر توثيق رسمي للمستخدمين الجدد؟', answer: 'نعم، يشمل التوثيق إنشاء USB والتثبيت والإقلاع المزدوج والتعريفات والصيانة اليومية.' },
  ],
  ur: [
    { question: 'DeguOS 26.12 کس بنیاد پر تیار کیا گیا ہے؟', answer: 'یہ Debian 13 اور KDE Plasma 6 پر مبنی ہے۔' },
    { question: 'Windows سے DeguOS پر کیوں منتقل ہوں؟', answer: 'تیز بوٹ (5–15 سیکنڈ)، کم ریم استعمال (800–999 MB)، اور بغیر بوجھ یا ٹریکنگ کے صاف تجربے کے لیے۔' },
    { question: 'کیا کسی بھی ڈیسک ٹاپ فلیور میں استعمال ہو سکتا ہے؟', answer: 'جی ہاں، Desktop، Creator Studio اور Minimal Core دستیاب ہیں اور KDE Plasma مکمل کسٹمائز کیا جا سکتا ہے۔' },
    { question: 'کم از کم اور تجویز کردہ ضروریات کیا ہیں؟', answer: 'کم از کم: 64-bit CPU، 2 GB RAM، 10 GB اسٹوریج۔ تجویز کردہ: کواڈ کور CPU، 8 GB+ RAM، 50 GB+ NVMe۔' },
    { question: 'کیا نئے صارفین کے لیے باضابطہ دستاویزات موجود ہیں؟', answer: 'جی ہاں، USB بنانے، انسٹالیشن، ڈوئل بوٹ اور ڈرائیورز کے لیے مکمل رہنمائی موجود ہے۔' },
  ],
};

// Re-export helper types so components can use them cleanly
export type { CalamaresStep, ComparisonRow, DeguBenefit, FaqItem, InstallUsbTool, KdeShowcaseFigure, PostInstallTask };
