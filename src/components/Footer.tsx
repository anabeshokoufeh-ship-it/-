import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { ASSETS, COMPANY } from '../data/catalog';

interface FooterProps {
  onOpenRfq: (preset?: string) => void;
}

export function Footer({ onOpenRfq }: FooterProps) {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  const handleCopy = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  return (
    <footer className="bg-white pt-14 pb-10">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Clean CTA Banner */}
        <div className="mb-14 flex flex-col gap-6 rounded-[28px] bg-[#14191F] p-8 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[22px] font-extrabold leading-snug sm:text-[26px]">
              آماده تأمین پروژه یا تعمیر کلیدهای فشار متوسط هستید؟
            </h2>
            <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-white/75">
              واحد مهندسی فروش {COMPANY.nameFa} در شهرک صنعتی فناوری‌های برتر مشهد آماده ارائه دیتاشیت رسمی، مدارک وندورلیست و پیش‌فاکتور است.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenRfq('20kV')}
            className="inline-flex items-center justify-center rounded-xl bg-[#93C8E5] px-7 py-3.5 text-[14px] font-bold text-[#0F2738] whitespace-nowrap shrink-0 transition-colors hover:bg-white cursor-pointer"
          >
            درخواست پیش‌فاکتور رسمی
          </button>
        </div>

        {/* Footer columns */}
        <div className="grid grid-cols-1 gap-10 border-b border-sra-line pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-sra-line bg-[#307DA3]">
                <img
                  src={ASSETS.logo}
                  alt={COMPANY.nameFa}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-left scale-150 translate-x-1"
                />
              </span>
              <div>
                <p className="text-[16px] font-bold text-sra-ink">{COMPANY.legalName}</p>
                <p className="font-mono text-[11.5px] text-sra-slate" dir="ltr">
                  {COMPANY.nameEn} · Est. 2008
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-[14px] leading-relaxed text-sra-slate">
              تولیدکننده ترانسفورماتورهای تغذیه روغنی کلیدهای هوشمند فشار متوسط (PT) و ارائه خدمات تخصصی تعمیرات سکسیونر، ریکلوزر و دژنکتور ۲۰ کیلوولت با نظارت دائم واحد QC.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[14px] font-bold text-sra-ink">دسترسی سریع</h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-[14px] text-sra-slate">
              <li><a href="#services" className="hover:text-sra-ink transition-colors">محصولات و خدمات</a></li>
              <li><a href="#equipment" className="hover:text-sra-ink transition-colors">خطوط تولید PT</a></li>
              <li><a href="#advantages" className="hover:text-sra-ink transition-colors">مزایای راهبردی</a></li>
              <li><a href="#specs" className="hover:text-sra-ink transition-colors">جدول مشخصات فنی</a></li>
              <li><a href="#records" className="hover:text-sra-ink transition-colors">سوابق و وندورلیست</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[14px] font-bold text-sra-ink">اطلاعات تماس کارخانه</h3>
            <ul className="mt-4 flex flex-col gap-3 text-[13.5px] text-sra-slate">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sra-blue" />
                <span>{COMPANY.address}</span>
              </li>

              <li className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-sra-blue" />
                  <span className="font-mono text-sra-ink tabular-nums" dir="ltr">
                    {COMPANY.phone} / {COMPANY.mobile}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(COMPANY.phone, 'phone')}
                  aria-label="کپی شماره تلفن"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-sra-line text-sra-slate hover:bg-sra-mist hover:text-sra-ink cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-3.5 w-3.5 text-sra-blue" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </li>

              <li className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-sra-blue" />
                  <span className="font-mono text-sra-ink" dir="ltr">
                    {COMPANY.email}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(COMPANY.email, 'email')}
                  aria-label="کپی ایمیل"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-sra-line text-sra-slate hover:bg-sra-mist hover:text-sra-ink cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-3.5 w-3.5 text-sra-blue" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-[12.5px] text-sra-slate sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {COMPANY.legalName} — تمامی حقوق محفوظ است.</p>
          <p className="font-mono" dir="ltr">
            {COMPANY.domain} · {COMPANY.instagramHandle}
          </p>
        </div>
      </div>
    </footer>
  );
}
