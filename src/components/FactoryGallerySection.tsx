import { useState } from 'react';
import { X } from 'lucide-react';
import { FACTORY_GALLERY, type GalleryItem } from '../data/catalog';

export function FactoryGallerySection() {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            className="font-extrabold tracking-tight"
            style={{ fontSize: 'clamp(1.55rem, 2.6vw, 2.3rem)' }}
          >
            <span className="text-sra-ink">خط تولید، آزمون </span>
            <span className="text-[#7CB9DC]">و جزئیات ساخت</span>
          </h2>
          <p className="mt-1.5 max-w-xl text-[14.5px] leading-relaxed text-sra-slate">
            نگاهی نزدیک به فرآیند سیم‌پیچی مس، مونتاژ ترانس‌های تغذیه ۲۰ کیلوولت، بوشینگ‌ها و آزمون‌های عایقی فشارقوی.
          </p>
        </div>
        <span className="text-[12.5px] font-medium text-sra-slate whitespace-nowrap shrink-0">
          برای بزرگ‌نمایی روی تصویر کلیک کنید
        </span>
      </div>

      {/* Balanced asymmetric industrial photo bento */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
        {FACTORY_GALLERY.map((item, idx) => {
          const spanClass =
            idx === 0
              ? 'lg:col-span-7 h-[280px] sm:h-[320px]'
              : idx === 1
              ? 'lg:col-span-5 h-[280px] sm:h-[320px]'
              : 'lg:col-span-4 h-[230px] sm:h-[250px]';

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className={`group relative overflow-hidden rounded-[24px] bg-[#E8F2F8] text-right cursor-pointer ${spanClass}`}
            >
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1E2B]/82 via-[#0D1E2B]/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <h3 className="text-[15.5px] font-bold leading-snug">{item.title}</h3>
                <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-white/82">
                  {item.caption}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Clean Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1925]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-[28px] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="بستن تصویر"
              className="absolute top-4 left-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-sra-ink shadow-md hover:bg-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={selected.image}
              alt={selected.title}
              referrerPolicy="no-referrer"
              className="max-h-[68vh] w-full object-cover"
            />
            <div className="p-5 sm:p-6">
              <h3 className="text-[18px] font-bold text-sra-ink">{selected.title}</h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-sra-slate">{selected.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
