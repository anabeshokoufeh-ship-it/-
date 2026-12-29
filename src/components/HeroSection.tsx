import { ArrowDownLeft } from 'lucide-react';
import { ASSETS, COMPANY } from '../data/catalog';

interface HeroSectionProps {
  onOpenRfq: (preset?: string) => void;
}

const PROOF_METRICS = [
  { value: '1,613', unit: 'دستگاه', label: 'ترانس تغذیه PT در حال بهره‌برداری (۱۳۹۲ تا ۱۴۰۲)' },
  { value: '12', unit: 'استان', label: 'حضور رسمی در وندورلیست شرکت‌های توزیع برق کشور' },
  { value: '0.2', unit: 'آمپر', label: 'جریان بی‌باری نامی؛ ۶ برابر کمتر از نمونه خارجی' },
  { value: '15', unit: 'سال', label: 'پشتیبانی فنی و خدمات پس از فروش واقعی از کارخانه' },
];

export function HeroSection({ onOpenRfq }: HeroSectionProps) {
  return (
    <section id="top" className="mx-auto max-w-[1280px] px-5 pt-4 pb-12 sm:px-8 sm:pt-6 lg:px-10 lg:pb-16">
      {/* Architectural editorial hero frame inspired directly by the Blend Bend cutout reference */}
      <div className="relative overflow-hidden rounded-[28px] bg-[#E8F2F8]">
        {/* Full-bleed background substation photography */}
        <img
          src={ASSETS.heroSubstation}
          alt="پست برق و ترانسفورماتورهای فشار متوسط در فضای باز"
          referrerPolicy="no-referrer"
          className="h-[460px] w-full object-cover object-center sm:h-[520px] lg:h-[600px]"
        />
        {/* Gentle top-right light scrim for crisp mobile legibility & cool atmosphere */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#0F2738]/20 via-transparent to-transparent"
        />

        {/* Top-right white cutout headline block (RTL equivalent of the Blend Bend top-left cutout) */}
        <div className="absolute top-0 right-0 z-10 w-full max-w-[92%] rounded-bl-[32px] bg-white pb-5 pl-6 pr-2 pt-2 sm:max-w-[74%] sm:pb-7 sm:pl-9 sm:pt-3 lg:max-w-[60%] lg:rounded-bl-[40px]">
          <h1
            className="font-extrabold leading-[1.18] tracking-tight"
            style={{ fontSize: 'clamp(1.85rem, 3.8vw, 3.45rem)', textWrap: 'balance' }}
          >
            <span className="block text-[#7CB9DC]">تجهیزات فشار متوسط هوشمند</span>
            <span className="block text-sra-ink">تولید تخصصی ترانس تغذیه PT</span>
            <span className="block text-sra-ink">و تعمیرات کلیدهای شبکه</span>
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-[13px] font-medium text-sra-slate sm:mt-5">
            <span>تأسیس {COMPANY.established} · مشهد</span>
            <span aria-hidden="true" className="text-sra-sky-mid">/</span>
            <span>استاندارد IEC-60044</span>
            <span aria-hidden="true" className="text-sra-sky-mid">/</span>
            <span>ولتاژ ۱۱، ۲۰ و ۳۳ کیلوولت</span>
          </div>
        </div>

        {/* Inverted corner soft filler visual cue on desktop top-left side of headline */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute top-0 right-[60%] h-8 w-8 rounded-tr-[24px] bg-transparent shadow-[12px_-12px_0_0_#ffffff]"
        />

        {/* Floating crisp editorial callout inside photo (left side in RTL) */}
        <div className="absolute bottom-24 left-5 z-10 max-w-[290px] rounded-2xl bg-white/95 px-5 py-3.5 shadow-[0_8px_28px_rgba(15,39,56,0.12)] backdrop-blur-sm sm:bottom-auto sm:left-7 sm:top-[44%] sm:max-w-[340px]">
          <p className="text-[13.5px] font-semibold leading-relaxed text-sra-ink sm:text-[14.5px]">
            کاهش حدود ۲ مگاوات مصرف سالانه شبکه با جریان بی‌باری ۰.۲ آمپر در برابر نمونه‌های خارجی
          </p>
        </div>

        {/* Bottom-right Sky Blue Company Bar integrated cleanly into the cutout frame */}
        <div className="absolute bottom-0 right-0 z-10 flex w-full flex-col gap-3 rounded-tl-[28px] bg-white pt-3 pl-3 pr-1 pb-1 sm:w-auto sm:min-w-[490px] sm:flex-row sm:items-stretch lg:min-w-[600px]">
          <div className="flex flex-1 items-center gap-3.5 rounded-[22px] bg-[#96CBE7] px-5 py-3.5 text-[#0F2738]">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-white/80 bg-[#2E7DA3]">
              <img
                src={ASSETS.logo}
                alt={`لوگوی ${COMPANY.nameFa}`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-left scale-150 translate-x-1"
              />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[14px] font-bold sm:text-[15px]">
                {COMPANY.legalName}
              </p>
              <p className="mt-0.5 truncate font-mono text-[11.5px] font-medium text-[#0F2738]/80 tabular-nums" dir="ltr">
                {COMPANY.nameEn} · {COMPANY.manufacturerCode}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenRfq('20kV')}
            className="inline-flex items-center justify-center gap-2 rounded-[22px] bg-sra-ink px-6 py-3.5 text-[13.5px] font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-sra-blue cursor-pointer"
          >
            <span>درخواست پیش‌فاکتور</span>
            <ArrowDownLeft className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Full-width 4-column ABB-style Proof Strip directly below the hero */}
      <div className="mt-8 grid grid-cols-1 gap-6 border-y border-sra-line py-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        {PROOF_METRICS.map((item, idx) => (
          <div
            key={item.label}
            className={`flex flex-col gap-1.5 ${
              idx !== 0 ? 'lg:border-r lg:border-sra-line lg:pr-8' : ''
            } ${idx !== PROOF_METRICS.length - 1 ? 'lg:pl-8' : ''}`}
          >
            <div className="flex items-baseline gap-2">
              <span className="text-[32px] font-extrabold leading-none tracking-tight text-sra-ink tabular-nums sm:text-[38px]">
                {item.value}
              </span>
              <span className="text-[14px] font-semibold text-sra-blue">{item.unit}</span>
            </div>
            <p className="text-[13.5px] leading-relaxed text-sra-slate">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
