import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ASSETS, COMPANY } from '../data/catalog';

interface NavbarProps {
  onOpenRfq: (preset?: string) => void;
}

const NAV_LINKS = [
  { href: '#services', label: 'خدمات' },
  { href: '#equipment', label: 'محصولات' },
  { href: '#advantages', label: 'مزایا' },
  { href: '#specs', label: 'مشخصات فنی' },
  { href: '#records', label: 'سوابق و تاییدیه‌ها' },
];

export function Navbar({ onOpenRfq }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-sra-line'
          : 'bg-white border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Single-line Brand Mark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-sra-ink hover:opacity-90 transition-opacity"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-sra-line bg-[#307DA3] shrink-0">
            <img
              src={ASSETS.logo}
              alt={COMPANY.nameFa}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-left scale-150 translate-x-1"
            />
          </span>
          <span className="text-[16px] font-bold tracking-tight whitespace-nowrap shrink-0">
            {COMPANY.nameFa}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="منوی اصلی"
          className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-sra-slate"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-sra-ink after:absolute after:bottom-0 after:right-0 after:h-[1.5px] after:w-0 after:bg-sra-blue after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenRfq('20kV')}
            className="hidden sm:inline-flex items-center justify-center rounded-xl bg-sra-ink px-5 py-2.5 text-[13px] font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-sra-blue cursor-pointer"
          >
            استعلام قیمت
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'بستن منو' : 'باز کردن منو'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sra-line text-sra-ink lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-sra-line bg-white lg:hidden">
          <nav className="mx-auto flex max-w-[1280px] flex-col gap-1 px-5 py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-[15px] font-medium text-sra-ink hover:bg-sra-mist"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenRfq('20kV');
              }}
              className="mt-2 inline-flex w-full items-center justify-center rounded-xl bg-sra-ink px-5 py-3 text-[14px] font-semibold text-white hover:bg-sra-blue cursor-pointer"
            >
              استعلام قیمت و پیش‌فاکتور
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
