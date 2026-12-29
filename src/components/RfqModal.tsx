import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { COMPANY } from '../data/catalog';

interface RfqModalProps {
  isOpen: boolean;
  initialPreset?: string;
  onClose: () => void;
}

export function RfqModal({ isOpen, initialPreset = '20kV', onClose }: RfqModalProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(initialPreset);
  const [burden, setBurden] = useState<'300VA' | '600VA'>('300VA');
  const [bushing, setBushing] = useState<'سرامیکی' | 'سیلیکونی ۷۸۰mm'>('سرامیکی');
  const [quantity, setQuantity] = useState('10');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSubject(initialPreset || '20kV');
      setError('');
      setSubmittedCode(null);
    }
  }, [isOpen, initialPreset]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isTransformer = ['11kV', '20kV', '33kV'].includes(subject);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();

    if (!name.trim()) {
      setError('لطفاً نام و نام خانوادگی را وارد کنید.');
      return;
    }
    if (!cleanPhone || cleanPhone.length < 8) {
      setError('لطفاً یک شماره تماس معتبر وارد کنید.');
      return;
    }
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('فرمت ایمیل واردشده صحیح نیست.');
      return;
    }

    setError('');
    const code = `SRA-${Math.floor(10000 + Math.random() * 89999)}`;
    setSubmittedCode(code);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D1C29]/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rfq-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-[28px] bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="rfq-modal-title" className="text-[20px] font-extrabold text-sra-ink">
              درخواست استعلام قیمت و مشاوره فنی
            </h2>
            <p className="mt-1 text-[13.5px] text-sra-slate">
              مشخصات تجهیز موردنیاز خود را ثبت کنید تا تیم فروش کارخانه مشهد پاسخ دهد.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sra-line text-sra-slate hover:bg-sra-mist hover:text-sra-ink cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submittedCode ? (
          <div className="mt-6 rounded-2xl border border-sra-sky-mid/50 bg-sra-sky-soft/60 p-6 text-center">
            <CheckCircle2 className="mx-auto h-11 w-11 text-sra-blue" />
            <h3 className="mt-3 text-[18px] font-bold text-sra-ink">
              درخواست شما با موفقیت ثبت شد
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-sra-slate">
              کد پیگیری استعلام:{' '}
              <span className="font-mono font-semibold text-sra-blue-deep tabular-nums" dir="ltr">
                {submittedCode}
              </span>
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-sra-slate">
              این پیش‌نمایش فرم سمت کلاینت است. برای ارسال مستقیم و فوری، با شماره{' '}
              <span className="font-mono font-semibold text-sra-ink" dir="ltr">
                {COMPANY.mobile}
              </span>{' '}
              یا ایمیل{' '}
              <span className="font-mono font-semibold text-sra-ink" dir="ltr">
                {COMPANY.email}
              </span>{' '}
              در ارتباط باشید.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-sra-ink px-6 py-2.5 text-[13.5px] font-semibold text-white hover:bg-sra-blue cursor-pointer"
            >
              بازگشت به صفحه
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4" noValidate>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-[13px] font-medium text-sra-ink">
                نام و نام خانوادگی *
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثلاً مهندس رضایی"
                  className="rounded-xl border border-sra-line bg-sra-mist/50 px-3.5 py-2.5 text-[14px] focus:border-sra-blue focus:bg-white focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-[13px] font-medium text-sra-ink">
                سازمان / شرکت توزیع
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="نام شرکت یا کارفرما"
                  className="rounded-xl border border-sra-line bg-sra-mist/50 px-3.5 py-2.5 text-[14px] focus:border-sra-blue focus:bg-white focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-[13px] font-medium text-sra-ink">
                شماره تماس *
                <input
                  type="tel"
                  required
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0915..."
                  className="rounded-xl border border-sra-line bg-sra-mist/50 px-3.5 py-2.5 text-left font-mono text-[14px] focus:border-sra-blue focus:bg-white focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-[13px] font-medium text-sra-ink">
                ایمیل (اختیاری)
                <input
                  type="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.ir"
                  className="rounded-xl border border-sra-line bg-sra-mist/50 px-3.5 py-2.5 text-left font-mono text-[14px] focus:border-sra-blue focus:bg-white focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-[13px] font-medium text-sra-ink">
                موضوع درخواست
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="rounded-xl border border-sra-line bg-sra-mist/50 px-3.5 py-2.5 text-[14px] focus:border-sra-blue focus:bg-white focus:outline-none"
                >
                  <option value="20kV">ترانس تغذیه روغنی 20kV</option>
                  <option value="33kV">ترانس تغذیه روغنی 33kV</option>
                  <option value="11kV">ترانس تغذیه روغنی 11kV</option>
                  <option value="تعمیرات کلید 20kV">تعمیرات کلید، ریکلوزر یا سکسیونر</option>
                  <option value="مناقصه / وندورلیست">مدارک مناقصه و وندورلیست</option>
                  <option value="مشاوره فنی نصب و گارانتی">مشاوره فنی نصب و گارانتی</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5 text-[13px] font-medium text-sra-ink">
                تعداد تقریبی
                <input
                  type="number"
                  min={1}
                  dir="ltr"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="rounded-xl border border-sra-line bg-sra-mist/50 px-3.5 py-2.5 text-left font-mono text-[14px] tabular-nums focus:border-sra-blue focus:bg-white focus:outline-none"
                />
              </label>
            </div>

            {isTransformer && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5 text-[13px] font-medium text-sra-ink">
                  توان نامی (Burden)
                  <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-sra-mist p-1 border border-sra-line">
                    {(['300VA', '600VA'] as const).map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBurden(b)}
                        className={`rounded-lg py-2 font-mono text-[13px] font-semibold transition-colors cursor-pointer ${
                          burden === b
                            ? 'bg-white text-sra-ink shadow-sm'
                            : 'text-sra-slate hover:text-sra-ink'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 text-[13px] font-medium text-sra-ink">
                  نوع بوشینگ
                  <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-sra-mist p-1 border border-sra-line">
                    {(['سرامیکی', 'سیلیکونی ۷۸۰mm'] as const).map((bt) => (
                      <button
                        key={bt}
                        type="button"
                        onClick={() => setBushing(bt)}
                        className={`rounded-lg py-2 text-[12px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          bushing === bt
                            ? 'bg-white text-sra-ink shadow-sm'
                            : 'text-sra-slate hover:text-sra-ink'
                        }`}
                      >
                        {bt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <label className="flex flex-col gap-1.5 text-[13px] font-medium text-sra-ink">
              توضیحات تکمیلی
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="شرایط محیطی نصب، نوع کلید (ریکلوزر / سکسیونر) یا تاریخ موردنیاز تحویل..."
                className="rounded-xl border border-sra-line bg-sra-mist/50 px-3.5 py-2.5 text-[14px] focus:border-sra-blue focus:bg-white focus:outline-none"
              />
            </label>

            {error && (
              <p role="alert" className="text-[13px] font-medium text-red-700">
                {error}
              </p>
            )}

            <div className="mt-2 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-sra-line px-5 py-2.5 text-[13.5px] font-semibold text-sra-slate hover:bg-sra-mist cursor-pointer"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="rounded-xl bg-sra-ink px-6 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-sra-blue cursor-pointer"
              >
                ثبت درخواست استعلام
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
