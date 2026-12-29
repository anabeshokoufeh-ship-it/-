import { useState } from 'react';
import { ShieldCheck, Wrench, Zap } from 'lucide-react';
import { CORE_SERVICES, type CoreServiceItem } from '../data/catalog';

function ServiceIcon({ id, className }: { id: CoreServiceItem['id']; className?: string }) {
  if (id === 'pt-supply') return <Zap className={className} />;
  if (id === 'silicone-hv') return <ShieldCheck className={className} />;
  return <Wrench className={className} />;
}

export function CoreServicesSection() {
  const [activeId, setActiveId] = useState<CoreServiceItem['id']>('pt-supply');
  const activeService = CORE_SERVICES.find((s) => s.id === activeId) ?? CORE_SERVICES[0];

  return (
    <section id="services" className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
      {/* Section Heading in Blend Bend split tone */}
      <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            className="font-extrabold tracking-tight"
            style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.5rem)' }}
          >
            <span className="text-sra-ink">محصولات و </span>
            <span className="text-[#7CB9DC]">خدمات اصلی</span>
          </h2>
          <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-sra-slate">
            راهکارهای بومی‌شده برای پایداری شبکه فشار متوسط ایران؛ از تأمین برق مطمئن RTU کلیدهای هوشمند تا بازسازی تخصصی تجهیزات هوایی و زمینی.
          </p>
        </div>
        <span className="text-[13px] font-medium text-sra-slate whitespace-nowrap shrink-0">
          انتخاب حوزه برای مشاهده تصویر و جزئیات
        </span>
      </div>

      {/* 2-Column split matching Blend Bend Slide 2 Left (stacked light/sky/dark selector cards + tall rounded preview media) */}
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        {/* Stacked Selector Cards */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          {CORE_SERVICES.map((item) => {
            const isActive = item.id === activeId;
            const themeStyles =
              item.theme === 'light'
                ? 'bg-white text-sra-ink border border-sra-line hover:border-sra-sky-mid'
                : item.theme === 'sky'
                ? 'bg-[#93C8E5] text-[#0F2738] border border-transparent hover:bg-[#82BDDE]'
                : 'bg-[#14191F] text-white border border-transparent hover:bg-[#1E252E]';

            const iconWrapStyles =
              item.theme === 'light'
                ? 'bg-sra-sky-soft text-sra-blue'
                : item.theme === 'sky'
                ? 'bg-white/60 text-[#0F2738]'
                : 'bg-white/10 text-[#93C8E5]';

            const descStyles =
              item.theme === 'light'
                ? 'text-sra-slate'
                : item.theme === 'sky'
                ? 'text-[#0F2738]/85'
                : 'text-white/75';

            const toggleBg =
              item.theme === 'light'
                ? isActive
                  ? 'bg-sra-blue'
                  : 'bg-[#D6E2EA]'
                : item.theme === 'sky'
                ? isActive
                  ? 'bg-[#0F2738]'
                  : 'bg-white/50'
                : isActive
                ? 'bg-[#93C8E5]'
                : 'bg-white/20';

            const toggleKnob =
              item.theme === 'dark' && isActive ? 'bg-[#14191F]' : 'bg-white';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                aria-pressed={isActive}
                className={`group flex flex-1 flex-col justify-between rounded-[24px] p-6 text-right transition-all duration-200 cursor-pointer ${themeStyles} ${
                  isActive ? 'ring-2 ring-sra-blue/35 ring-offset-2' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-105 ${iconWrapStyles}`}
                  >
                    <ServiceIcon id={item.id} className="h-5 w-5" />
                  </span>

                  {/* Clean functional toggle affordance matching Blend Bend reference */}
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 ${toggleBg}`}
                  >
                    <span
                      className={`h-5 w-5 rounded-full transition-transform duration-200 ${toggleKnob} ${
                        isActive ? '-translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </span>
                </div>

                <div className="mt-5">
                  <h3 className="text-[18px] font-bold leading-snug">{item.title}</h3>
                  <p className={`mt-2 text-[13.5px] leading-relaxed ${descStyles}`}>
                    {item.shortDesc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Preview Media Card */}
        <div className="relative min-h-[380px] overflow-hidden rounded-[28px] bg-[#E8F2F8] lg:col-span-7 lg:h-full">
          <img
            key={activeService.id}
            src={activeService.previewImage}
            alt={activeService.previewAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center transition-opacity duration-300"
          />
          {/* Measured dark bottom gradient scrim for WCAG AA contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1E2B]/85 via-[#0D1E2B]/30 to-transparent"
          />

          <div className="absolute inset-x-0 bottom-0 grid grid-cols-1 gap-4 p-6 text-white sm:grid-cols-2 sm:gap-6 sm:p-8">
            <div className="border-t border-white/25 pt-4">
              <h4 className="text-[15px] font-bold">{activeService.captionPrimaryTitle}</h4>
              <p className="mt-1.5 text-[13px] leading-relaxed text-white/85">
                {activeService.captionPrimaryText}
              </p>
            </div>
            <div className="border-t border-white/25 pt-4">
              <h4 className="text-[15px] font-bold">{activeService.captionSecondaryTitle}</h4>
              <p className="mt-1.5 text-[13px] leading-relaxed text-white/85">
                {activeService.captionSecondaryText}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
