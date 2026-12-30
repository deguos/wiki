import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

export type LangCode = 'en' | 'ar' | 'ur';

export interface LanguageOption {
  code: LangCode;
  shortLabel: string;
  label: string;
  dir: 'ltr' | 'rtl';
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', shortLabel: 'EN', label: 'English', dir: 'ltr' },
  { code: 'ar', shortLabel: 'AR', label: 'العربية', dir: 'rtl' },
  { code: 'ur', shortLabel: 'UR', label: 'اردو', dir: 'rtl' },
];

export interface Translations {
  brandSuffix: string;
  visitSite: string;
  searchPlaceholder: string;
  searchLabel: string;
  selectLanguage: string;
  leftSidebarTitle: string;
  rightSidebarTitle: string;
  tools: {
    heading: string;
    link: string;
    linkCopied: string;
    share: string;
    print: string;
    pdf: string;
    epub: string;
    md: string;
    odt: string;
    docx: string;
    jpg: string;
    zip: string;
    zipHint: string;
  };
  appearance: {
    heading: string;
    text: string;
    small: string;
    standard: string;
    large: string;
    width: string;
    wide: string;
    focus: string;
    exitFocus: string;
    color: string;
    automatic: string;
    default: string;
    light: string;
    dark: string;
  };
  home: {
    title: string;
    welcomePrefix: string;
    welcomeHighlight: string;
    welcomeSuffix: string;
    maintainedLine: string;
  };
  pending: {
    kicker: string;
    heading: string;
    body: string;
    ctaInstall: string;
    ctaRelease: string;
  };
  mobileNav: {
    openNavigation: string;
    openTools: string;
    close: string;
  };
}

const TRANSLATIONS: Record<LangCode, Translations> = {
  en: {
    brandSuffix: 'Wiki',
    visitSite: 'Visit Site',
    searchPlaceholder: 'Search wiki...',
    searchLabel: 'Search DeguOS Wiki',
    selectLanguage: 'Select language',
    leftSidebarTitle: 'Tools & Appearance',
    rightSidebarTitle: 'Documentation Navigation',
    tools: {
      heading: 'Print / Share / Export',
      link: 'Link',
      linkCopied: 'Copied',
      share: 'Share',
      print: 'Print',
      pdf: 'Download as PDF',
      epub: 'Download as EPUB',
      md: 'Download as MD',
      odt: 'Download as ODT',
      docx: 'Download as DOCX',
      jpg: 'Download as JPG',
      zip: 'Download zip',
      zipHint: 'PDF, EPUB, MD, ODT, DOCX & JPG',
    },
    appearance: {
      heading: 'Appearance',
      text: 'Text',
      small: 'Small',
      standard: 'Standard',
      large: 'Large',
      width: 'Width',
      wide: 'Wide',
      focus: 'Focus',
      exitFocus: 'Exit Focus',
      color: 'Color',
      automatic: 'Automatic',
      default: 'Default',
      light: 'Light',
      dark: 'Dark',
    },
    home: {
      title: 'DeguOS Wiki',
      welcomePrefix: 'Welcome to the ',
      welcomeHighlight: 'official',
      welcomeSuffix: " user's wiki",
      maintainedLine: 'This is the alpha version of the wiki, so you can only view because currently nothing is available to read.',
    },
    pending: {
      kicker: 'Documentation Pending',
      heading: 'No article published here yet',
      body: 'This wiki section is reserved in the official DeguOS documentation tree. Published articles are currently available for Installation, DeguOS 26.12 Release Notes, System Requirements, and Editions.',
      ctaInstall: 'Open Installation Guide',
      ctaRelease: 'Read DeguOS 26.12 Release',
    },
    mobileNav: {
      openNavigation: 'Index',
      openTools: 'Tools',
      close: 'Close',
    },
  },
  ar: {
    brandSuffix: 'ويكي',
    visitSite: 'زيارة الموقع',
    searchPlaceholder: 'ابحث في الويكي...',
    searchLabel: 'ابحث في ويكي DeguOS',
    selectLanguage: 'اختر اللغة',
    leftSidebarTitle: 'الأدوات والمظهر',
    rightSidebarTitle: 'تصفح التوثيق',
    tools: {
      heading: 'طباعة / مشاركة / تصدير',
      link: 'رابط',
      linkCopied: 'تم النسخ',
      share: 'مشاركة',
      print: 'طباعة',
      pdf: 'تحميل كـ PDF',
      epub: 'تحميل كـ EPUB',
      md: 'تحميل كـ MD',
      odt: 'تحميل كـ ODT',
      docx: 'تحميل كـ DOCX',
      jpg: 'تحميل كـ JPG',
      zip: 'تحميل zip',
      zipHint: 'PDF, EPUB, MD, ODT, DOCX و JPG',
    },
    appearance: {
      heading: 'المظهر',
      text: 'النص',
      small: 'صغير',
      standard: 'قياسي',
      large: 'كبير',
      width: 'العرض',
      wide: 'واسع',
      focus: 'تركيز',
      exitFocus: 'إنهاء التركيز',
      color: 'اللون',
      automatic: 'تلقائي',
      default: 'افتراضي',
      light: 'فاتح',
      dark: 'داكن',
    },
    home: {
      title: 'ويكي DeguOS',
      welcomePrefix: 'مرحباً بك في ',
      welcomeHighlight: 'ويكي المستخدمين الرسمي',
      welcomeSuffix: '',
      maintainedLine: 'هذه نسخة ألفا من الويكي، لذلك يمكنك التصفح فقط لأنه لا يتوفر حالياً محتوى للقراءة.',
    },
    pending: {
      kicker: 'التوثيق قيد الإعداد',
      heading: 'لا يوجد مقال منشور هنا بعد',
      body: 'هذا القسم محجوز ضمن هيكل التوثيق الرسمي لـ DeguOS. المقالات المنشورة حالياً تشمل دليل التثبيت، ملاحظات إصدار DeguOS 26.12، متطلبات النظام، والإصدارات.',
      ctaInstall: 'فتح دليل التثبيت',
      ctaRelease: 'قراءة إصدار DeguOS 26.12',
    },
    mobileNav: {
      openNavigation: 'الفهرس',
      openTools: 'الأدوات',
      close: 'إغلاق',
    },
  },
  ur: {
    brandSuffix: 'وکی',
    visitSite: 'سائٹ دیکھیں',
    searchPlaceholder: 'وکی تلاش کریں...',
    searchLabel: 'DeguOS وکی تلاش کریں',
    selectLanguage: 'زبان منتخب کریں',
    leftSidebarTitle: 'ٹولز اور ظاہری شکل',
    rightSidebarTitle: 'دستاویزات کی فہرست',
    tools: {
      heading: 'پرنٹ / شیئر / ایکسپورٹ',
      link: 'لنک',
      linkCopied: 'کاپی ہو گیا',
      share: 'شیئر',
      print: 'پرنٹ',
      pdf: 'PDF ڈاؤن لوڈ',
      epub: 'EPUB ڈاؤن لوڈ',
      md: 'MD ڈاؤن لوڈ',
      odt: 'ODT ڈاؤن لوڈ',
      docx: 'DOCX ڈاؤن لوڈ',
      jpg: 'JPG ڈاؤن لوڈ',
      zip: 'zip ڈاؤن لوڈ',
      zipHint: 'PDF, EPUB, MD, ODT, DOCX اور JPG',
    },
    appearance: {
      heading: 'ظاہری شکل',
      text: 'متن',
      small: 'چھوٹا',
      standard: 'معیاری',
      large: 'بڑا',
      width: 'چوڑائی',
      wide: 'کشادہ',
      focus: 'فوکس',
      exitFocus: 'فوکس بند کریں',
      color: 'رنگ',
      automatic: 'خودکار',
      default: 'ڈیفالٹ',
      light: 'ہلکا',
      dark: 'تاریک',
    },
    home: {
      title: 'DeguOS وکی',
      welcomePrefix: 'خوش آمدید، یہ ',
      welcomeHighlight: 'آفیشل',
      welcomeSuffix: ' صارفین کی وکی ہے',
      maintainedLine: 'یہ وکی کا الفا ورژن ہے، اس لیے آپ صرف دیکھ سکتے ہیں کیونکہ فی الحال پڑھنے کے لیے کچھ دستیاب نہیں۔',
    },
    pending: {
      kicker: 'دستاویز زیر تیاری',
      heading: 'یہاں ابھی کوئی مضمون شائع نہیں ہوا',
      body: 'یہ سیکشن DeguOS وکی کے باضابطہ ڈھانچے میں شامل ہے۔ فی الحال انسٹالیشن گائیڈ، DeguOS 26.12 ریلیز نوٹس، سسٹم ضروریات، اور ایڈیشنز دستیاب ہیں۔',
      ctaInstall: 'انسٹالیشن گائیڈ کھولیں',
      ctaRelease: 'DeguOS 26.12 ریلیز پڑھیں',
    },
    mobileNav: {
      openNavigation: 'فہرست',
      openTools: 'ٹولز',
      close: 'بند کریں',
    },
  },
};

const STORAGE_KEY = 'deguos_lang';

interface LanguageContextValue {
  lang: LangCode;
  setLang: (code: LangCode) => void;
  t: Translations;
  currentOption: LanguageOption;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'ar' || saved === 'ur') {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return 'en';
  });

  const currentOption = LANGUAGE_OPTIONS.find((item) => item.code === lang) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    document.documentElement.lang = currentOption.code;
    document.documentElement.dir = currentOption.dir;
    try {
      localStorage.setItem(STORAGE_KEY, currentOption.code);
    } catch {
      // Ignore storage errors
    }
  }, [currentOption]);

  const setLang = (code: LangCode) => {
    setLangState(code);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: TRANSLATIONS[lang], currentOption }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
