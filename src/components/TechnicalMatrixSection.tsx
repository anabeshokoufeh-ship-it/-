import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { SPEC_MATRIX, VOLTAGE_QUICK_SPECS } from '../data/catalog';

interface TechnicalMatrixSectionProps {
  selectedVoltage: 'all' | '11kV' | '20kV' | '33kV';
  onChangeVoltage: (value: 'all' | '11kV' | '20kV' | '33kV') => void;
}

const VOLTAGE_BUTTONS: Array<{ id: '11kV' | '20kV' | '33kV'; label: string }> = [
  { id: '11kV', label: '11 kV' },
  { id: '20kV', label: '20 kV' },
  { id: '33kV', label: '33 kV' },
];

export function TechnicalMatrixSection({
  selectedVoltage,
  onChangeVoltage,
}: TechnicalMatrixSectionProps) {
  const [showFullTable, setShowFullTable] = useState(false);

  const activeVoltage: '11kV' | '20kV' | '33kV' =
    selectedVoltage === 'all' ? '20kV' : selectedVoltage;

  const activeSpec =
    VOLTAGE_QUICK_SPECS.find((item) => item.id === activeVoltage) ?? VOLTAGE_QUICK_SPECS[1];

  return (
    <section id="specs" className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:px-10 lg:py-18">
      {/* Compact Header + Voltage Selector */}
      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            className="font-extrabold tracking-tight"
            style={{ fontSize: 'clamp(1.55rem, 2.6vw, 2.35rem)' }}
          >
            <span className="text-sra-ink">مشخصات فنی </span>
            <span className="text-[#7CB9DC]">به‌صورت خلاصه</span>
          </h2>
          <p className="mt-1.5 text-[14.5px] text-sra-slate">
            سطح ولتاژ را انتخاب کنید تا پارامترهای کلیدی ترانس تغذیه PT نمایش داده شوند.
          </p>
        </div>

        <div className="inline-flex self-start rounded-xl border border-sra-line bg-sra-mist p-1">
          {VOLTAGE_BUTTONS.map((btn) => {
            const isActive = activeVoltage === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => onChangeVoltage(btn.id)}
                className={`rounded-lg px-4 py-2 text-[13.5px] font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums ${
                  isActive
                    ? 'bg-sra-ink text-white shadow-sm'
                    : 'text-sra-slate hover:text-sra-ink'
                }`}
                dir="ltr"
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact Visual Engineering Bento (Hardware Preview + 2×3 Bold Spec Tiles) */}
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        {/* Visual Model Card */}
        <div className="flex flex-col justify-between overflow-hidden rounded-[26px] border border-sra-line bg-gradient-to-b from-[#F4F9FC] to-[#E6F2F8] p-6 lg:col-span-5">
          <div>
            <p className="text-[12.5px] font-semibold text-sra-blue-deep">
              {activeSpec.subtitle}
            </p>
            <h3 className="mt-1 text-[21px] font-extrabold text-sra-ink">
              {activeSpec.title}
            </h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-sra-slate">
              {activeSpec.note}
            </p>
          </div>

          <div className="mt-4 flex h-[190px] items-center justify-center sm:h-[210px]">
            <img
              key={activeSpec.id}
              src={activeSpec.image}
              alt={activeSpec.imageAlt}
              referrerPolicy="no-referrer"
              className="max-h-full w-auto object-contain mix-blend-multiply transition-transform duration-300"
            />
          </div>
        </div>

        {/* 6 Crisp Visual KPI Cards */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-7">
          {activeSpec.metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`flex flex-col justify-between rounded-[22px] p-5 transition-colors ${
                idx === 0
                  ? 'bg-[#14191F] text-white'
                  : idx === 4
                  ? 'bg-[#93C8E5] text-[#0F2738]'
                  : 'border border-sra-line bg-white text-sra-ink'
              }`}
            >
              <span
                className={`text-[13px] font-medium ${
                  idx === 0
                    ? 'text-white/75'
                    : idx === 4
                    ? 'text-[#0F2738]/80'
                    : 'text-sra-slate'
                }`}
              >
                {metric.label}
              </span>
              <div className="mt-5">
                <p
                  className="text-[28px] font-extrabold leading-none tabular-nums sm:text-[32px]"
                  dir="ltr"
                >
                  {metric.value}
                </p>
                <p
                  className={`mt-1.5 text-[12.5px] font-medium ${
                    idx === 0
                      ? 'text-[#93C8E5]'
                      : idx === 4
                      ? 'text-[#0F2738]/80'
                      : 'text-sra-blue'
                  }`}
                >
                  {metric.unit}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Compact Comparison + Wiring Row */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Sleek Energy Efficiency Comparison */}
        <div className="flex flex-col justify-between rounded-[24px] border border-sra-line bg-sra-mist/60 p-6 lg:col-span-7">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-[17px] font-bold text-sra-ink">
              مقایسه جریان بی‌باری با نمونه کره‌ای
            </h3>
            <span className="text-[13px] font-bold text-sra-blue-deep whitespace-nowrap">
              ۶ برابر مصرف کمتر · حدود ۲ مگاوات صرفه‌جویی سالانه
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <div className="mb-1.5 flex items-baseline justify-between">
                <span className="text-[13px] font-bold text-sra-blue-deep">سامان ره آورد اترک</span>
                <span className="text-[15px] font-extrabold text-sra-blue-deep tabular-nums">
                  0.2 آمپر
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-white border border-sra-line">
                <div className="h-full w-[17%] rounded-full bg-sra-blue" />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-baseline justify-between">
                <span className="text-[13px] font-medium text-sra-slate">نمونه مشابه خارجی</span>
                <span className="text-[15px] font-bold text-sra-ink tabular-nums">
                  1.2 آمپر
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-white border border-sra-line">
                <div className="h-full w-full rounded-full bg-[#3A4652]" />
              </div>
            </div>
          </div>
        </div>

        {/* Compact Vector Wiring Schematic */}
        <div className="flex items-center justify-between gap-4 rounded-[24px] border border-sra-line bg-white px-6 py-4 lg:col-span-5">
          <div className="max-w-[190px]">
            <h3 className="text-[16px] font-bold text-sra-ink">نقشه وایرینگ PT</h3>
            <p className="mt-1 text-[12.5px] leading-relaxed text-sra-slate">
              فیوز ۲ آمپر در اولیه و ثانویه، اتصال ارت بدنه و یک سر خروجی.
            </p>
          </div>
          <svg
            viewBox="0 0 240 160"
            className="h-[110px] w-auto shrink-0"
            role="img"
            aria-label="دیاگرام شماتیک وایرینگ ترانس تغذیه PT"
          >
            <line x1="20" y1="22" x2="80" y2="22" stroke="#14191F" strokeWidth="2" />
            <line x1="220" y1="22" x2="160" y2="22" stroke="#14191F" strokeWidth="2" />
            <rect x="40" y="15" width="22" height="14" rx="2" fill="#FFFFFF" stroke="#1C7CB0" strokeWidth="1.8" />
            <text x="43" y="11" fontSize="9" fill="#1C7CB0" fontWeight="600" fontFamily="IBM Plex Mono">2A</text>
            <line x1="80" y1="22" x2="80" y2="56" stroke="#14191F" strokeWidth="2" />
            <line x1="160" y1="22" x2="160" y2="56" stroke="#14191F" strokeWidth="2" />
            <path d="M80 56 Q94 44 106 56 Q118 44 130 56 Q142 44 152 56 L160 56" fill="none" stroke="#1C7CB0" strokeWidth="2.2" />
            <line x1="74" y1="70" x2="166" y2="70" stroke="#4B5866" strokeWidth="2" />
            <line x1="74" y1="76" x2="166" y2="76" stroke="#4B5866" strokeWidth="2" />
            <path d="M80 90 Q94 102 106 90 Q118 102 130 90 Q142 102 152 90 L160 90" fill="none" stroke="#14191F" strokeWidth="2.2" />
            <line x1="80" y1="90" x2="80" y2="132" stroke="#14191F" strokeWidth="2" />
            <line x1="160" y1="90" x2="160" y2="132" stroke="#14191F" strokeWidth="2" />
            <line x1="80" y1="132" x2="160" y2="132" stroke="#14191F" strokeWidth="2" />
            <circle cx="120" cy="132" r="12" fill="#EBF5FA" stroke="#1C7CB0" strokeWidth="1.8" />
            <text x="109" y="135" fontSize="8" fontWeight="600" fill="#0F5984" fontFamily="IBM Plex Mono">RTU</text>
            <line x1="160" y1="112" x2="195" y2="112" stroke="#4B5866" strokeWidth="1.6" />
            <line x1="195" y1="112" x2="195" y2="126" stroke="#4B5866" strokeWidth="1.6" />
            <line x1="184" y1="126" x2="206" y2="126" stroke="#4B5866" strokeWidth="1.8" />
            <line x1="188" y1="131" x2="202" y2="131" stroke="#4B5866" strokeWidth="1.8" />
            <text x="120" y="155" textAnchor="middle" fontSize="8.5" fill="#4B5866" fontFamily="IBM Plex Mono">1.5A MAX · 300/600VA</text>
          </svg>
        </div>
      </div>

      {/* Expandable Full Spec Sheet Toggle */}
      <div className="mt-6 flex flex-col items-center">
        <button
          type="button"
          onClick={() => setShowFullTable((prev) => !prev)}
          aria-expanded={showFullTable}
          className="inline-flex items-center gap-2 rounded-xl border border-sra-line bg-white px-5 py-2.5 text-[13.5px] font-semibold text-sra-ink transition-colors hover:border-sra-blue hover:text-sra-blue cursor-pointer"
        >
          <span>
            {showFullTable ? 'بستن جدول کامل مشخصات' : 'مشاهده جدول کامل مقایسه (۱۹ پارامتر فنی)'}
          </span>
          {showFullTable ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>

        {showFullTable && (
          <div className="mt-5 w-full overflow-x-auto rounded-[24px] border border-sra-line bg-white">
            <table className="w-full min-w-[620px] border-collapse text-right">
              <thead>
                <tr className="border-b border-sra-line bg-sra-mist text-[13px] font-semibold text-sra-slate">
                  <th className="px-5 py-3.5 text-right">پارامتر فنی</th>
                  <th className="px-3 py-3.5 text-center">واحد</th>
                  <th className="px-4 py-3.5 text-center text-sra-ink tabular-nums" dir="ltr">11 kV</th>
                  <th className="px-4 py-3.5 text-center text-sra-blue-deep bg-sra-sky-soft/70 tabular-nums" dir="ltr">20 kV</th>
                  <th className="px-4 py-3.5 text-center text-sra-ink tabular-nums" dir="ltr">33 kV</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sra-line/80 text-[13.5px]">
                {SPEC_MATRIX.map((row) => (
                  <tr key={row.parameter} className="hover:bg-[#F9FCFE]">
                    <td className="px-5 py-3 font-medium text-sra-ink">{row.parameter}</td>
                    <td className="px-3 py-3 text-center text-sra-slate" dir="ltr">{row.unit}</td>
                    <td className="px-4 py-3 text-center text-sra-ink tabular-nums" dir="ltr">{row.v11}</td>
                    <td className="px-4 py-3 text-center font-semibold text-sra-blue-deep bg-sra-sky-soft/35 tabular-nums" dir="ltr">{row.v20}</td>
                    <td className="px-4 py-3 text-center text-sra-ink tabular-nums" dir="ltr">{row.v33}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
