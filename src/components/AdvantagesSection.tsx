import { Award, Plus, ShieldCheck, Zap } from 'lucide-react';
import { ASSETS, STRATEGIC_ADVANTAGES, type AdvantageGroup } from '../data/catalog';

function AdvantageIcon({ icon }: { icon: AdvantageGroup['icon'] }) {
  if (icon === 'zap') return <Zap className="h-5 w-5" />;
  if (icon === 'shield') return <ShieldCheck className="h-5 w-5" />;
  return <Award className="h-5 w-5" />;
}

export function AdvantagesSection() {
  return (
    <section id="advantages" className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-10 lg:py-22">
      {/* Main rounded photographic stage inspired by Blend Bend Slide 3 */}
      <div className="relative overflow-hidden rounded-[32px] bg-[#163147]">
        <img
          src={ASSETS.gridEngineer}
          alt="مهندس شبکه برق در حال بررسی تجهیزات پست فشار متوسط"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        {/* Measured cool-blue/dark gradient scrim ensuring WCAG AA readability for frosted glass cards */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C2132]/82 via-[#153F61]/36 to-[#0E283E]/25"
        />

        {/* Top-right white cutout title block matching Blend Bend Slide 3 */}
        <div className="relative z-10 inline-block max-w-[92%] rounded-bl-[32px] bg-white pb-5 pl-8 pr-2 pt-2 sm:max-w-[460px] sm:pb-6 sm:pl-10 sm:pt-3">
          <h2
            className="font-extrabold leading-[1.2] tracking-tight"
            style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.5rem)' }}
          >
            <span className="block text-sra-ink">مزایای راهبردی</span>
            <span className="block text-[#7CB9DC]">سامان ره آورد اترک</span>
          </h2>
        </div>

        {/* Spacer showing engineer's silhouette and bright safety helmet clearly */}
        <div className="relative z-10 h-28 sm:h-36 lg:h-44" aria-hidden="true" />

        {/* 3 Frosted-Glass Cards aligned across the lower frame */}
        <div className="relative z-10 grid grid-cols-1 gap-4 px-5 pb-6 sm:px-8 sm:pb-8 lg:grid-cols-3 lg:gap-5 lg:px-10 lg:pb-10">
          {STRATEGIC_ADVANTAGES.map((group) => (
            <div
              key={group.id}
              className="sra-glass-card flex flex-col rounded-[24px] p-6 text-white"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/18 text-white border border-white/25">
                <AdvantageIcon icon={group.icon} />
              </span>

              <h3 className="mt-5 text-[19px] font-bold leading-snug">{group.title}</h3>

              <ul className="mt-4 flex flex-col gap-3">
                {group.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-white/92">
                    <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white text-[#0F2738]">
                      <Plus className="h-3 w-3 stroke-[2.5]" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
