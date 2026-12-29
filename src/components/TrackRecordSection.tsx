import { useMemo, useState } from 'react';
import { Award, CheckCircle2, ChevronDown, ChevronUp, MapPin, Search } from 'lucide-react';
import {
  ASSETS,
  CERTIFICATES,
  INSTALLATION_STEPS,
  SALES_RECORDS,
  VENDOR_PROVINCES,
} from '../data/catalog';

type RecordTab = 'sales' | 'certs' | 'install';

interface TrackRecordSectionProps {
  onOpenRfq: (preset?: string) => void;
}

export function TrackRecordSection({ onOpenRfq }: TrackRecordSectionProps) {
  const [activeTab, setActiveTab] = useState<RecordTab>('sales');
  const [showAllClients, setShowAllClients] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const maxUnits = SALES_RECORDS[0]?.units ?? 410;

  const visibleClients = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = query
      ? SALES_RECORDS.filter((r) => r.client.toLowerCase().includes(query))
      : SALES_RECORDS;
    return showAllClients || query ? filtered : filtered.slice(0, 6);
  }, [searchQuery, showAllClients]);

  return (
    <section id="records" className="bg-sra-mist/70 py-14 lg:py-18">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Compact Heading + Switcher */}
        <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              className="font-extrabold tracking-tight"
              style={{ fontSize: 'clamp(1.55rem, 2.6vw, 2.35rem)' }}
            >
              <span className="text-sra-ink">سوابق، تأییدیه‌ها </span>
              <span className="text-[#7CB9DC]">و مستندات</span>
            </h2>
            <p className="mt-1.5 text-[14.5px] text-sra-slate">
              بیش از ۱,۶۱۳ دستگاه ترانس تغذیه PT در حال بهره‌برداری در ۱۸ کارفرما و ۱۲ شرکت توزیع برق کشور.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="بخش مستندات و سوابق"
            className="inline-flex self-start overflow-x-auto rounded-xl border border-sra-line bg-white p-1"
          >
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'sales'}
              onClick={() => setActiveTab('sales')}
              className={`rounded-lg px-4 py-2 text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === 'sales' ? 'bg-sra-ink text-white' : 'text-sra-slate hover:text-sra-ink'
              }`}
            >
              سوابق و وندورلیست
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'certs'}
              onClick={() => setActiveTab('certs')}
              className={`rounded-lg px-4 py-2 text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === 'certs' ? 'bg-sra-ink text-white' : 'text-sra-slate hover:text-sra-ink'
              }`}
            >
              گواهینامه‌ها و تست
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'install'}
              onClick={() => setActiveTab('install')}
              className={`rounded-lg px-4 py-2 text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === 'install' ? 'bg-sra-ink text-white' : 'text-sra-slate hover:text-sra-ink'
              }`}
            >
              راهنمای نصب
            </button>
          </div>
        </div>

        {/* TAB 1: Compact Client Leaderboard + 12 Vendor Provinces */}
        {activeTab === 'sales' && (
          <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
            {/* Compact Top-6 Visual Bar List (expandable to all 18) */}
            <div className="flex flex-col justify-between rounded-[24px] border border-sra-line bg-white p-5 sm:p-6 lg:col-span-8">
              <div className="flex flex-col gap-3 pb-4 border-b border-sra-line sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-[16.5px] font-bold text-sra-ink">
                    بزرگ‌ترین کارفرمایان (۱۳۹۲ تا ۱۴۰۲)
                  </h3>
                  <p className="text-[12.5px] text-sra-slate">
                    جمع کل تحویلی: <span className="font-bold text-sra-blue-deep tabular-nums">1,613 دستگاه PT</span>
                  </p>
                </div>

                <div className="relative w-full sm:w-56">
                  <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sra-slate" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="جستجوی کارفرما..."
                    className="w-full rounded-xl border border-sra-line bg-sra-mist/60 py-1.5 pr-9 pl-3 text-[13px] text-sra-ink placeholder:text-sra-slate/70 focus:border-sra-blue focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3.5 sm:grid-cols-2">
                {visibleClients.map((row) => {
                  const pct = Math.max(8, Math.round((row.units / maxUnits) * 100));
                  return (
                    <div key={row.id} className="flex flex-col gap-1.5">
                      <div className="flex items-baseline justify-between gap-2 text-[13.5px]">
                        <span className="truncate font-semibold text-sra-ink">
                          {row.client}
                        </span>
                        <span className="shrink-0 font-bold text-sra-blue-deep tabular-nums">
                          {row.units} دستگاه
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-sra-mist">
                        <div
                          className="h-full rounded-full bg-gradient-to-l from-sra-blue to-[#8DC6E6]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {visibleClients.length === 0 && (
                <p className="py-6 text-center text-[13.5px] text-sra-slate">
                  موردی با عبارت جستجو‌شده پیدا نشد.
                </p>
              )}

              {!searchQuery.trim() && (
                <div className="mt-5 flex items-center justify-center border-t border-sra-line/80 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAllClients((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-sra-blue hover:text-sra-ink cursor-pointer"
                  >
                    <span>
                      {showAllClients ? 'نمایش خلاصه (۶ کارفرمای اول)' : 'مشاهده همه ۱۸ کارفرما'}
                    </span>
                    {showAllClients ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* Compact 12 Vendor List Provinces Card */}
            <div className="flex flex-col justify-between rounded-[24px] bg-[#14191F] p-5 text-white sm:p-6 lg:col-span-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-[#93C8E5]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-[16px] font-bold">وندورلیست ۱۲ استان</h3>
                    <p className="text-[12px] text-white/68">توزیع برق استانی و منطقه‌ای</p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-white/12 pt-4">
                  {VENDOR_PROVINCES.map((province) => (
                    <div key={province} className="flex items-center gap-1.5 text-[13px] text-white/90">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#93C8E5]" />
                      <span className="truncate">{province}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenRfq('مناقصه / وندورلیست')}
                className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-[#93C8E5] px-4 py-2.5 text-[13px] font-bold text-[#0F2738] transition-colors hover:bg-white cursor-pointer"
              >
                درخواست مدارک مناقصه
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: Compact Certificates & High-Voltage Lab Photo */}
        {activeTab === 'certs' && (
          <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
            {/* Featured NRI Lab Photo Card */}
            <div className="relative overflow-hidden rounded-[24px] bg-[#142B3E] lg:col-span-5 min-h-[280px]">
              <img
                src={ASSETS.hvTestingLab}
                alt="آزمایشگاه مرجع تست ضربه صاعقه فشارقوی"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1E2B]/90 via-[#0D1E2B]/35 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="font-mono text-[12px] font-semibold text-[#93C8E5]" dir="ltr">
                  {CERTIFICATES[0].reference}
                </p>
                <h3 className="mt-1 text-[18px] font-bold">{CERTIFICATES[0].title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/85">
                  {CERTIFICATES[0].summary}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenRfq(`درخواست گزارش آزمون: ${CERTIFICATES[0].reference}`)}
                  className="mt-4 inline-flex items-center justify-center rounded-xl bg-white px-4 py-2 text-[12.5px] font-bold text-sra-ink hover:bg-[#93C8E5] cursor-pointer"
                >
                  درخواست فایل PDF گزارش
                </button>
              </div>
            </div>

            {/* Compact 2×2 ISO & QC Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {CERTIFICATES.slice(1).map((cert) => (
                <div
                  key={cert.title}
                  className="flex flex-col justify-between rounded-[22px] border border-sra-line bg-white p-5"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sra-sky-soft text-sra-blue">
                        <Award className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="truncate text-[15.5px] font-bold text-sra-ink">{cert.title}</h3>
                        <p className="truncate font-mono text-[11.5px] text-sra-blue-deep" dir="ltr">
                          {cert.reference}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-[13px] leading-relaxed text-sra-slate">
                      {cert.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenRfq(`درخواست نسخه رسمی: ${cert.title}`)}
                    className="mt-4 self-start text-[12.5px] font-semibold text-sra-blue hover:text-sra-ink cursor-pointer"
                  >
                    دریافت نسخه رسمی ←
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: Compact Installation Checklist + Oil Tank Detail Photo */}
        {activeTab === 'install' && (
          <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
            <div className="rounded-[24px] border border-sra-line bg-white p-5 sm:p-6 lg:col-span-7">
              <h3 className="text-[17px] font-bold text-sra-ink">
                چک‌لیست پیش از نصب و بهره‌برداری (PT)
              </h3>
              <ol className="mt-4 divide-y divide-sra-line/70">
                {INSTALLATION_STEPS.map((step, i) => (
                  <li key={step} className="flex items-start gap-3 py-2.5">
                    <span className="mt-0.5 text-[13px] font-extrabold text-sra-blue tabular-nums shrink-0">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p className="text-[13.5px] leading-relaxed text-sra-ink">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="relative overflow-hidden rounded-[24px] bg-[#142B3E] lg:col-span-5 min-h-[260px]">
              <img
                src={ASSETS.oilTankDetail}
                alt="جزئیات نشانگر روغن، سوپاپ اطمینان و سیلیکاژل مخزن ترانس"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1E2B]/88 via-[#0D1E2B]/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <h3 className="text-[17px] font-bold">پشتیبانی و گارانتی رسمی</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/85">
                  کنترل سطح روغن، نصب گلند استاندارد و فیوز حفاظتی شرط بهره‌برداری ایمن است. ۱۵ سال خدمات پس از فروش واقعی از کارخانه مشهد.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
