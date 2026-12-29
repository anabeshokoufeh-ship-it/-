import { ArrowUpLeft } from 'lucide-react';
import { EQUIPMENT_SHOWCASE } from '../data/catalog';

interface EquipmentShowcaseProps {
  onSelectVoltage: (voltage: '11kV' | '20kV' | '33kV') => void;
  onOpenRfq: (preset: string) => void;
}

export function EquipmentShowcase({ onSelectVoltage, onOpenRfq }: EquipmentShowcaseProps) {
  return (
    <section id="equipment" className="bg-sra-mist/70 py-16 lg:py-22">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Heading mirroring Blend Bend Slide 2 Right */}
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              className="font-extrabold tracking-tight"
              style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.5rem)' }}
            >
              <span className="text-sra-ink">خطوط تولید </span>
              <span className="text-[#7CB9DC]">و تجهیزات فشار متوسط</span>
            </h2>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-sra-slate">
              سه رده اصلی محصولات و خدمات مهندسی مجموعه، مطابق با شرایط اقلیمی، آلودگی محیطی و طراحی شبکه توزیع داخلی کشور.
            </p>
          </div>
          <a
            href="#specs"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-sra-blue hover:text-sra-ink transition-colors whitespace-nowrap shrink-0"
          >
            <span>جدول مقایسه کامل</span>
            <ArrowUpLeft className="h-4 w-4" />
          </a>
        </div>

        {/* 3-Column Equipment Catalog with Hairline Vertical Dividers & Duotone Blue Hardware Renders */}
        <div className="grid grid-cols-1 divide-y divide-sra-line overflow-hidden rounded-[28px] border border-sra-line bg-white lg:grid-cols-3 lg:divide-x lg:divide-x-reverse lg:divide-y-0">
          {EQUIPMENT_SHOWCASE.map((item) => (
            <article
              key={item.id}
              className="flex h-full flex-col justify-between p-6 sm:p-8 transition-colors hover:bg-[#FAFCFE]"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-[19px] font-bold leading-snug text-sra-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[13px] font-medium text-sra-slate">{item.subtitle}</p>
                  </div>
                  <span className="font-mono text-[13px] font-semibold text-sra-sky-mid tabular-nums shrink-0">
                    {item.index}
                  </span>
                </div>

                {/* Clean unboxed technical specifications (zero pill clutter) */}
                <div className="mt-5 border-y border-sra-line/80 py-3.5">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[12.5px] font-medium text-sra-blue-deep tabular-nums" dir="ltr">
                    {item.specs.map((spec, sIdx) => (
                      <span key={spec} className="inline-flex items-center gap-2.5">
                        <span>{spec}</span>
                        {sIdx < item.specs.length - 1 && (
                          <span aria-hidden="true" className="text-sra-sky-mid">·</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-[13.5px] leading-relaxed text-sra-slate">
                  {item.approvalsNote}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenRfq(item.rfqPreset)}
                    className="inline-flex items-center justify-center rounded-xl bg-sra-ink px-4 py-2 text-[13px] font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-sra-blue cursor-pointer"
                  >
                    استعلام این مدل
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectVoltage(item.id)}
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-sra-blue hover:text-sra-ink whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    <span>جزئیات فنی</span>
                    <ArrowUpLeft className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Cerulean-blue duotone hardware cutout anchored cleanly at bottom */}
              <div className="mt-7 flex h-[220px] items-end justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-transparent to-[#EBF5FA]/70 p-3">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  referrerPolicy="no-referrer"
                  className="max-h-full w-auto object-contain mix-blend-multiply transition-transform duration-300 hover:scale-[1.03]"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
