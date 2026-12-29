export const ASSETS = {
  logo: '/assets/aistudio/IMG_20261226_111656_585__2__2e25022a.jpg',
  heroSubstation: '/src/assets/images/hero_power_substation_1798539661593.jpg',
  pt20kv: '/src/assets/images/transformer_20kv_cutout_1798539661452.jpg',
  pt33kvSilicone: '/src/assets/images/transformer_33kv_silicone_1798539663281.jpg',
  recloserUnit: '/src/assets/images/switchgear_recloser_cutout_1798539662353.jpg',
  fieldPole: '/src/assets/images/service_installation_field_1798539663221.jpg',
  gridEngineer: '/src/assets/images/advantages_grid_engineer_1798539663531.jpg',
  factoryWinding: '/src/assets/images/factory_winding_line_1798540992692.jpg',
  hvTestingLab: '/src/assets/images/hv_testing_laboratory_1798540993293.jpg',
  ptProductionRow: '/src/assets/images/pt_production_row_1798540992770.jpg',
  bushingMacro: '/src/assets/images/bushing_detail_macro_1798540992501.jpg',
  oilTankDetail: '/src/assets/images/oil_tank_control_panel_1798540994204.jpg',
} as const;

export interface GalleryItem {
  id: string;
  image: string;
  title: string;
  caption: string;
}

export const FACTORY_GALLERY: GalleryItem[] = [
  {
    id: 'production-line',
    image: ASSETS.ptProductionRow,
    title: 'خط مونتاژ ترانس‌های تغذیه ۲۰kV',
    caption: 'آماده‌سازی سری S.R.A 300/600 با پوشش الکترواستاتیک ۸۰ تا ۱۰۰ میکرون جهت آزمون کنترل کیفیت.',
  },
  {
    id: 'copper-winding',
    image: ASSETS.factoryWinding,
    title: 'سالن سیم‌پیچی مس و هسته کم‌تلفات',
    caption: 'استفاده از سیم‌پیچ تمام مس (CU) و هسته با ضخامت ورق ۰.۳ میلی‌متر برای دستیابی به تلفات بی‌باری ۲ وات.',
  },
  {
    id: 'hv-lab',
    image: ASSETS.hvTestingLab,
    title: 'آزمون ضربه صاعقه و عایقی فشارقوی',
    caption: 'تست دی‌الکتریک ۵۰kV و ضربه صاعقه تا ۱۲۵kV مطابق استاندارد IEC 61869-3.',
  },
  {
    id: 'bushings',
    image: ASSETS.bushingMacro,
    title: 'بوشینگ‌های سرامیکی و سیلیکونی',
    caption: 'مجهز به برق‌گیر الکترودی قابل تنظیم و گزینه بوشینگ سیلیکونی با فاصله خزشی ۷۸۰ میلی‌متر.',
  },
  {
    id: 'tank-details',
    image: ASSETS.oilTankDetail,
    title: 'تجهیزات ایمنی و کنترل مخزن روغن',
    caption: 'نشانگر شفاف سطح روغن، سوپاپ اطمینان (PRD)، مخزن سیلیکاژل و ترمینال ارت استاندارد.',
  },
];

export interface VoltageQuickSpec {
  id: '11kV' | '20kV' | '33kV';
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  note: string;
  metrics: Array<{ label: string; value: string; unit: string }>;
}

export const VOLTAGE_QUICK_SPECS: VoltageQuickSpec[] = [
  {
    id: '11kV',
    title: 'ترانس تغذیه ۱۱ کیلوولت',
    subtitle: 'مدل S.R.A 300 / 600 · ولتاژ 11000/230V',
    image: ASSETS.recloserUnit,
    imageAlt: 'ترانس تغذیه و کلید فشار متوسط ۱۱ کیلوولت',
    note: 'مناسب شبکه‌های ۱۱kV با عایق کلاس A و سیم‌پیچ تمام مس (CU).',
    metrics: [
      { label: 'ضربه صاعقه (BIL)', value: '60', unit: 'کیلوولت' },
      { label: 'فرکانس قدرت', value: '50 / 3.5', unit: 'کیلوولت' },
      { label: 'حجم روغن عایق', value: '30', unit: 'لیتر' },
      { label: 'وزن کل / بدون روغن', value: '75 / 25', unit: 'کیلوگرم' },
      { label: 'جریان بی‌باری', value: '0.2', unit: 'آمپر' },
      { label: 'توان نامی (Burden)', value: '300 / 600', unit: 'ولت‌آمپر' },
    ],
  },
  {
    id: '20kV',
    title: 'ترانس تغذیه ۲۰ کیلوولت',
    subtitle: 'مدل ESUN-42448 · پرفروش‌ترین سری شبکه توزیع',
    image: ASSETS.pt20kv,
    imageAlt: 'ترانس تغذیه روغنی ۲۰ کیلوولت سرامیکی',
    note: 'دارای گزارش آزمون آزمایشگاه مرجع پژوهشگاه نیرو (TH95131) و تأییدیه ۱۲ استان.',
    metrics: [
      { label: 'ضربه صاعقه (BIL)', value: '125', unit: 'کیلوولت' },
      { label: 'فرکانس قدرت', value: '50 / 50', unit: 'کیلوولت' },
      { label: 'حجم روغن عایق', value: '30', unit: 'لیتر' },
      { label: 'وزن کل / بدون روغن', value: '75 / 25', unit: 'کیلوگرم' },
      { label: 'جریان بی‌باری', value: '0.2', unit: 'آمپر' },
      { label: 'توان نامی (Burden)', value: '300 / 600', unit: 'ولت‌آمپر' },
    ],
  },
  {
    id: '33kV',
    title: 'ترانس تغذیه ۳۳ کیلوولت',
    subtitle: 'بوشینگ سرامیکی یا سیلیکونی ۷۸۰ میلی‌متر',
    image: ASSETS.pt33kvSilicone,
    imageAlt: 'ترانس تغذیه روغنی ۳۳ کیلوولت با بوشینگ سیلیکونی',
    note: 'طراحی‌شده برای مناطق مرطوب و آلودگی محیطی فوق‌سنگین با جیب حرارتی.',
    metrics: [
      { label: 'ضربه صاعقه (BIL)', value: '170', unit: 'کیلوولت' },
      { label: 'فرکانس قدرت', value: '70 / 3.5', unit: 'کیلوولت' },
      { label: 'حجم روغن عایق', value: '47', unit: 'لیتر' },
      { label: 'وزن کل / بدون روغن', value: '93 / 41', unit: 'کیلوگرم' },
      { label: 'جریان بی‌باری', value: '0.2', unit: 'آمپر' },
      { label: 'توان نامی (Burden)', value: '300 / 600', unit: 'ولت‌آمپر' },
    ],
  },
];

export const COMPANY = {
  nameFa: 'سامان ره آورد اترک',
  legalName: 'شرکت سامان ره آورد اترک (سهامی خاص)',
  nameEn: 'Saman Rahavard Atrak',
  shortCode: 'S.R.A',
  established: '۱۳۸۷',
  manufacturerCode: '3778-22-46-1400-01-',
  address: 'مشهد، شهرک صنعتی فناوری‌های برتر، خیابان صنعت، صنعت ۲، واحد ۱۱۱',
  addressEn: 'No. 111, Sanat 2, Sanat St., High Technologies Industrial Park, Mashhad',
  phone: '051-32400777',
  phoneAlt: '051-32400776',
  mobile: '09151091607',
  email: 'samanrahavard20kv@gmail.com',
  instagramHandle: '@samanrahavard',
  domain: 'samanrahavardco.ir',
  afterSalesYears: 15,
  expertExperienceYears: 35,
};

export interface CoreServiceItem {
  id: 'pt-supply' | 'silicone-hv' | 'repair-service';
  theme: 'light' | 'sky' | 'dark';
  title: string;
  shortDesc: string;
  previewImage: string;
  previewAlt: string;
  captionPrimaryTitle: string;
  captionPrimaryText: string;
  captionSecondaryTitle: string;
  captionSecondaryText: string;
}

export const CORE_SERVICES: CoreServiceItem[] = [
  {
    id: 'pt-supply',
    theme: 'light',
    title: 'ترانس تغذیه روغنی کلید هوشمند',
    shortDesc:
      'مدل‌های S.R.A 300 و S.R.A 600 ویژه تأمین برق کنترلر ریکلوزر و سکسیونر بدون نیاز به شبکه فشار ضعیف و حذف کامل تنش‌های ناشی از سوختن کات‌اوت یا قطع نول.',
    previewImage: ASSETS.fieldPole,
    previewAlt: 'نصب ترانس تغذیه روغنی PT در کنار کلید هوشمند روی پایه شبکه فشار متوسط',
    captionPrimaryTitle: 'جریان بی‌باری ۰.۲ آمپر',
    captionPrimaryText: 'حدود ۶ برابر کمتر از نمونه‌های مشابه کره‌ای با تلفات بی‌باری ۲ وات.',
    captionSecondaryTitle: 'سرویس‌پذیری کامل داخلی',
    captionSecondaryText: 'بوشینگ، مخزن سیلیکاژل و تجهیزات داخلی کاملاً قابل تعویض و تعمیر.',
  },
  {
    id: 'silicone-hv',
    theme: 'sky',
    title: 'سری ۳۳kV و بوشینگ سیلیکونی',
    shortDesc:
      'طراحی‌شده برای مناطق با آلودگی محیطی سنگین و فوق‌سنگین با فاصله خزشی ۷۸۰ میلی‌متر، برق‌گیر الکترودی قابل تنظیم و رنگ الکترواستاتیک ۸۰ تا ۱۰۰ میکرون.',
    previewImage: ASSETS.heroSubstation,
    previewAlt: 'پست برق فشار متوسط مدرن با ترانس‌های روغنی در شرایط محیطی سنگین',
    captionPrimaryTitle: 'مقاومت ضربه تا ۱۷۰ کیلوولت',
    captionPrimaryText: 'پاسخ‌گوی استانداردهای IEC-60044 و شرایط آب‌وهوایی مرطوب و گردوغبار.',
    captionSecondaryTitle: 'تولید محصول رفع حریم',
    captionSecondaryText: 'امکان سفارشی‌سازی جهت کاهش آرک‌زدگی و پیشگیری از خاموشی شبکه.',
  },
  {
    id: 'repair-service',
    theme: 'dark',
    title: 'تعمیرات تخصصی کلیدهای ۲۰kV',
    shortDesc:
      'تنها واحد تخصصی تعمیر و بازسازی سکسیونرهای هوایی و زمینی، ریکلوزرها و دژنکتورهای خلا، گازی و روغنی با سابقه همکاری گسترده با شرکت‌های توزیع برق کشور.',
    previewImage: ASSETS.gridEngineer,
    previewAlt: 'مهندس شبکه برق در حال بازرسی تجهیزات فشار متوسط پست برق',
    captionPrimaryTitle: 'همکاری با توزیع برق سراسر کشور',
    captionPrimaryText: 'نماینده خدمات پس از فروش شرکت‌های خصوصی و سازندگان کلید هوشمند.',
    captionSecondaryTitle: 'نظارت دائم واحد QC و آزمایشگاه',
    captionSecondaryText: 'تحویل تجهیزات پس از تست کامل عایقی با ۶ ماه ضمانت تعمیرات.',
  },
];

export interface EquipmentColumn {
  index: string;
  id: '11kV' | '20kV' | '33kV';
  title: string;
  subtitle: string;
  specs: string[];
  approvalsNote: string;
  image: string;
  imageAlt: string;
  rfqPreset: string;
}

export const EQUIPMENT_SHOWCASE: EquipmentColumn[] = [
  {
    index: '01',
    id: '20kV',
    title: 'ترانس تغذیه روغنی ۲۰ کیلوولت',
    subtitle: 'مدل ESUN-42448 · سری S.R.A 300 / 600',
    specs: ['20000V / 230V', '300VA & 600VA', 'BIL 125 kV', 'ONAN · 75 kg'],
    approvalsNote:
      'اولین بهره‌برداری در سال ۱۳۹۱ روی کلیدهای JIN-KWANG و تاییدیه آزمایشگاه مرجع پژوهشگاه نیرو (TH95131).',
    image: ASSETS.pt20kv,
    imageAlt: 'ترانس تغذیه روغنی ۲۰ کیلوولت با دو بوشینگ سرامیکی و برق‌گیر الکترودی',
    rfqPreset: '20kV',
  },
  {
    index: '02',
    id: '33kV',
    title: 'ترانس ۳۳ کیلوولت و بوشینگ سیلیکونی',
    subtitle: 'ویژه مناطق با آلودگی فوق‌سنگین و مرطوب',
    specs: ['33000V / 230V', 'Creepage 780 mm', 'BIL 170 kV', 'Oil 47 L · 93 kg'],
    approvalsNote:
      'قابل ارائه با بوشینگ سرامیکی یا سیلیکونی؛ مجهز به سوپاپ اطمینان، نشانگر سطح روغن و جیب حرارتی.',
    image: ASSETS.pt33kvSilicone,
    imageAlt: 'ترانس تغذیه ۳۳ کیلوولت با بوشینگ سیلیکونی و مخزن سیلیکاژل',
    rfqPreset: '33kV',
  },
  {
    index: '03',
    id: '11kV',
    title: 'ترانس ۱۱ کیلوولت و تعمیرات کلیدها',
    subtitle: 'پوشش شبکه ۱۱kV و سرویس ریکلوزر و سکسیونر',
    specs: ['11000V / 230V', 'BIL 60 kV', '15Y Support', 'Repair Lab 20kV'],
    approvalsNote:
      'تأمین ترانس تغذیه ۱۱kV با سیم‌پیچ تمام مس (CU) در کنار تعمیرات تخصصی ریکلوزر، سکسیونر و دژنکتور.',
    image: ASSETS.recloserUnit,
    imageAlt: 'کلید اتوریکلوزر فشار متوسط جهت سرویس و تعمیرات تخصصی',
    rfqPreset: '11kV',
  },
];

export interface AdvantageGroup {
  id: string;
  title: string;
  icon: 'zap' | 'shield' | 'award';
  points: string[];
}

export const STRATEGIC_ADVANTAGES: AdvantageGroup[] = [
  {
    id: 'efficiency',
    title: 'کاهش تلفات و حفاظت RTU',
    icon: 'zap',
    points: [
      'جریان بی‌باری ۰.۲ آمپر در مقایسه با ۱.۲ آمپر نمونه مشابه خارجی (۶ برابر کمتر)',
      'حذف تغذیه از شبکه فشار ضعیف و محافظت کامل از برد RTU کلیدهای گران‌قیمت',
      'برق‌گیر حفاظتی الکترودی قابل تنظیم روی بوشینگ‌ها (مزیت متمایز نسبت به وارداتی)',
    ],
  },
  {
    id: 'engineering',
    title: 'کیفیت ساخت و نگهداری آسان',
    icon: 'shield',
    points: [
      'سیم‌پیچ تمام مس (CU) و هسته کم‌تلفات با ضخامت ورق استاندارد ۰.۳ میلی‌متر',
      'رنگ پودری الکترواستاتیک ۸۰ تا ۱۰۰ میکرون مقاوم در برابر رطوبت و آلودگی سنگین',
      'مجهز به سوپاپ اطمینان، نشانگر سطح روغن، سکو نصب استاندارد و قطعات کاملاً داخلی',
    ],
  },
  {
    id: 'reliability',
    title: 'تأییدیه‌های ملی و پشتیبانی بلندمدت',
    icon: 'award',
    points: [
      'بیش از ۱,۶۱۳ دستگاه در حال بهره‌برداری در ۱۸ شرکت توزیع و سازنده کلید کشور',
      'گزارش آزمون معتبر از آزمایشگاه مرجع فشارقوی پژوهشگاه نیرو مطابق IEC 61869-3',
      'پشتیبانی تخصصی واحد R&D و ۱۵ سال خدمات پس از فروش واقعی از کارخانه مشهد',
    ],
  },
];

export interface SpecRow {
  category: 'electrical' | 'insulation' | 'mechanical';
  parameter: string;
  unit: string;
  v11: string;
  v20: string;
  v33: string;
}

export const SPEC_MATRIX: SpecRow[] = [
  { category: 'electrical', parameter: 'استاندارد مرجع طراحی و تست', unit: '—', v11: 'IEC-60044', v20: 'IEC-60044 / 61869-3', v33: 'IEC-60044' },
  { category: 'electrical', parameter: 'تعداد فاز و محل نصب', unit: '—', v11: 'تک‌فاز · فضای باز', v20: 'تک‌فاز · فضای باز', v33: 'تک‌فاز · فضای باز' },
  { category: 'electrical', parameter: 'ولتاژ نامی اولیه / ثانویه', unit: 'V', v11: '11000 / 230', v20: '20000 / 230', v33: '33000 / 230' },
  { category: 'electrical', parameter: 'توان پیوسته نامی (Burden)', unit: 'VA', v11: '300 / 600', v20: '300 / 600', v33: '300 / 600' },
  { category: 'electrical', parameter: 'فرکانس نامی', unit: 'Hz', v11: '50', v20: '50', v33: '50' },
  { category: 'electrical', parameter: 'جنس سیم‌پیچ اولیه و ثانویه', unit: '—', v11: 'مس (CU)', v20: 'مس (CU)', v33: 'مس (CU)' },
  { category: 'electrical', parameter: 'امپدانس اتصال کوتاه (Uk)', unit: '%', v11: '4%', v20: '4%', v33: '4%' },
  { category: 'electrical', parameter: 'تلفات بی‌باری / بار کامل (۷۵°C)', unit: 'W', v11: '2 / 12', v20: '2 / 12', v33: '2 / 12' },
  { category: 'electrical', parameter: 'جریان بی‌باری نامی', unit: 'A', v11: '0.2', v20: '0.2', v33: '0.2' },
  { category: 'insulation', parameter: 'استقامت ضربه صاعقه (BIL) اولیه', unit: 'kV', v11: '60', v20: '125', v33: '170' },
  { category: 'insulation', parameter: 'ولتاژ فرکانس قدرت (اولیه / ثانویه)', unit: 'kV', v11: '50 / 3.5', v20: '50 / 50', v33: '70 / 3.5' },
  { category: 'insulation', parameter: 'کلاس عایقی و سیستم خنک‌کننده', unit: '—', v11: 'Class A · ONAN', v20: 'Class A · ONAN', v33: 'Class A · ONAN' },
  { category: 'insulation', parameter: 'افزایش دما (روغن / سیم‌پیچ / هسته)', unit: '°C', v11: '50 / 60 / 60', v20: '50 / 60 / 60', v33: '50 / 60 / 60' },
  { category: 'insulation', parameter: 'حداکثر ارتفاع نصب از سطح دریا', unit: 'm', v11: '1000', v20: '1000', v33: '1000' },
  { category: 'mechanical', parameter: 'حجم روغن عایق', unit: 'L', v11: '30 (27 kg)', v20: '30 (27 kg)', v33: '47' },
  { category: 'mechanical', parameter: 'وزن بدون روغن / وزن کل', unit: 'kg', v11: '25 / 75', v20: '25 / 75', v33: '41 / 93' },
  { category: 'mechanical', parameter: 'ضخامت مخزن (بدنه / درب / کف)', unit: 'mm', v11: '3 / 5 / 3', v20: '3 / 5 / 3', v33: '3 / 5 / 3' },
  { category: 'mechanical', parameter: 'رنگ نهایی و پوشش سطح', unit: 'μm', v11: 'الکترواستاتیک 80–100', v20: 'الکترواستاتیک 80–100', v33: 'الکترواستاتیک 80–100' },
  { category: 'mechanical', parameter: 'تجهیزات ایمنی و جانبی', unit: '—', v11: 'PRD · ارت · نشانگر روغن', v20: 'PRD · ارت · نشانگر روغن', v33: 'PRD · ارت · جیب حرارتی' },
];

export interface ClientSaleRecord {
  id: number;
  client: string;
  units: number;
  period: string;
  type: 'توزیع برق' | 'سازنده کلید';
}

export const SALES_RECORDS: ClientSaleRecord[] = [
  { id: 1, client: 'اصفهان', units: 410, period: '۱۳۹۲ تا ۱۴۰۲', type: 'توزیع برق' },
  { id: 2, client: 'نوآوران برق آریا', units: 310, period: '۱۳۹۲ تا ۱۴۰۲', type: 'سازنده کلید' },
  { id: 3, client: 'شهرستان تهران', units: 130, period: '۱۳۹۲ تا ۱۴۰۲', type: 'توزیع برق' },
  { id: 4, client: 'فارس کلید شیراز', units: 100, period: '۱۳۹۲ تا ۱۴۰۲', type: 'سازنده کلید' },
  { id: 5, client: 'گلستان', units: 100, period: '۱۳۹۲ تا ۱۴۰۲', type: 'توزیع برق' },
  { id: 6, client: 'شهرستان مشهد', units: 95, period: '۱۳۹۲ تا ۱۴۰۲', type: 'توزیع برق' },
  { id: 7, client: 'برنا کلید البرز', units: 80, period: '۱۳۹۲ تا ۱۴۰۲', type: 'سازنده کلید' },
  { id: 8, client: 'آرین کلید پارس', units: 62, period: '۱۳۹۲ تا ۱۴۰۲', type: 'سازنده کلید' },
  { id: 9, client: 'استان خراسان رضوی', units: 60, period: '۱۳۹۲ تا ۱۴۰۲', type: 'توزیع برق' },
  { id: 10, client: 'بیرجند', units: 55, period: '۱۳۹۲ تا ۱۴۰۲', type: 'توزیع برق' },
  { id: 11, client: 'سمنان', units: 55, period: '۱۳۹۲ تا ۱۴۰۲', type: 'توزیع برق' },
  { id: 12, client: 'کرمانشاه', units: 42, period: '۱۳۹۲ تا ۱۴۰۲', type: 'توزیع برق' },
  { id: 13, client: 'تبریز', units: 35, period: '۱۳۹۲ تا ۱۴۰۲', type: 'توزیع برق' },
  { id: 14, client: 'بجنورد', units: 23, period: '۱۳۹۲ تا ۱۴۰۲', type: 'توزیع برق' },
  { id: 15, client: 'ایلام', units: 21, period: '۱۳۹۲ تا ۱۴۰۲', type: 'توزیع برق' },
  { id: 16, client: 'شیراز', units: 18, period: '۱۳۹۲ تا ۱۴۰۲', type: 'توزیع برق' },
  { id: 17, client: 'ارومیه', units: 15, period: '۱۳۹۲ تا ۱۴۰۲', type: 'توزیع برق' },
  { id: 18, client: 'سنندج', units: 2, period: '۱۳۹۲ تا ۱۴۰۲', type: 'توزیع برق' },
];

export const VENDOR_PROVINCES = [
  'استان تهران',
  'اصفهان',
  'شهرستان مشهد',
  'گلستان',
  'کرمانشاه',
  'لرستان',
  'ایلام',
  'بوشهر',
  'آذربایجان غربی',
  'سمنان',
  'تبریز',
  'اردبیل',
];

export interface CertificateItem {
  title: string;
  issuer: string;
  reference: string;
  summary: string;
  note: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    title: 'گزارش آزمون مرجع فشارقوی (پژوهشگاه نیرو)',
    issuer: 'مرکز آزمایشگاه‌های مرجع NRI — آزمایشگاه فشارقوی',
    reference: 'TH95131 · IEC 61869-3 (2011)',
    summary: 'موفقیت کامل در ۳۰ ضربه صاعقه مثبت و منفی تا پیک ۱۲۵ کیلوولت و آزمون فرکانس قدرت ۴۷ کیلوولت به مدت ۶۰ ثانیه بدون شکست عایقی.',
    note: 'تاریخ آزمون: ۱۳۹۵/۰۷/۱۲ · مدل ESUN-42448',
  },
  {
    title: 'ISO 14001:2015',
    issuer: 'TUV-INTERNATIONAL Limited · تحت اعتبار RCBH آلمان',
    reference: 'Ref: 4760094',
    summary: 'سیستم مدیریت زیست‌محیطی در طراحی، تولید و نگهداری تجهیزات برق فشار متوسط و ترانسفورماتورها.',
    note: 'جهت دریافت نسخه تمدیدشده سال جاری با واحد فروش تماس بگیرید.',
  },
  {
    title: 'ISO 45001:2018',
    issuer: 'TUV-INTERNATIONAL Limited · تحت اعتبار RCBH آلمان',
    reference: 'Ref: 4760092',
    summary: 'سیستم مدیریت ایمنی و بهداشت شغلی در فرآیندهای تولید و خدمات تعمیراتی کارخانه مشهد.',
    note: 'جهت دریافت نسخه تمدیدشده سال جاری با واحد فروش تماس بگیرید.',
  },
  {
    title: 'HSE-MS',
    issuer: 'TUV-INTERNATIONAL Limited · تحت اعتبار RCBH آلمان',
    reference: 'Ref: 4760093',
    summary: 'گواهینامه نظام مدیریت بهداشت، ایمنی و محیط زیست ویژه تولیدکنندگان تجهیزات فشار متوسط.',
    note: 'جهت دریافت نسخه تمدیدشده سال جاری با واحد فروش تماس بگیرید.',
  },
  {
    title: 'گزارش تست کارخانه‌ای و کنترل کیفیت',
    issuer: 'گروه صنعتی الکترو پژواک آرین / واحد QC سامان ره آورد اترک',
    reference: 'FR0831 · مطابق IEC-60076',
    summary: 'ثبت تست‌های بی‌باری، بار کامل، نسبت تبدیل و استقامت دی‌الکتریک ۵۰kV اولیه و ۳kV ثانویه برای هر دستگاه.',
    note: 'همراه هر ترانس ارسالی، برگه تست‌شیت اختصاصی با شماره سریال ارائه می‌شود.',
  },
];

export const INSTALLATION_STEPS = [
  'در هنگام حمل‌ونقل و جابه‌جایی از بوشینگ‌ها، برق‌گیرها، باکس ترمینال و مخزن سیلیکاژل به عنوان دستگیره استفاده نشود.',
  'پیش از نصب، سطح روغن از طریق نشانگر جانبی و عدم وجود نشتی بدنه بررسی شود.',
  'پلمب مخزن سیلیکاژل برداشته شده و پس از شارژ روغن جانبی تا خط نشان، کاور پیش از بهره‌برداری جدا گردد.',
  'برای پیشگیری از پرنده‌زدگی و حوادث شبکه، استفاده از کاورهای عایقی (نظیر RAYCHEM) روی بوشینگ‌ها پیشنهاد می‌شود.',
  'در خروجی ترمینال از سرسیم پرسی مناسب و گلند استاندارد استفاده شود و کابل خروجی با قیدبست مهار گردد.',
  'از اتصال مطمئن ارت بدنه اطمینان حاصل کرده و پیشنهاد می‌شود یک سر ثانویه PT نیز زمین شود.',
  'استفاده از فیوز مینیاتوری حفاظت خروجی و سیم فیوز ۲ آمپر در سمت اولیه شبکه جهت حفاظت در برابر اتصال کوتاه الزامی است.',
];
