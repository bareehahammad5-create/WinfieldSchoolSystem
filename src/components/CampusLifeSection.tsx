import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CAMPUS_LIFE_ITEMS } from '../data/schoolData';
import { SafeImage } from './SafeImage';
import { TiltCard } from './TiltCard';
import { Reveal } from './Reveal';

export function CampusLifeSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((p) => (p === null ? null : (p + 1) % CAMPUS_LIFE_ITEMS.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((p) =>
          p === null ? null : (p - 1 + CAMPUS_LIFE_ITEMS.length) % CAMPUS_LIFE_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  const activeItem =
    selectedIndex !== null ? CAMPUS_LIFE_ITEMS[selectedIndex] ?? null : null;

  return (
    <section id="life" className="py-14 lg:py-16 bg-white">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-7">
          <h2 className="font-serif font-bold text-[clamp(1.75rem,2.8vw,2.25rem)] text-[#0B254B] leading-tight">
            Life at Winfield
          </h2>
          <p className="text-[13.5px] text-[#52627A]">
            Purposeful spaces built for focused learning, curiosity, and confidence.
          </p>
        </div>

        {/* Symmetrical 4-card photo strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CAMPUS_LIFE_ITEMS.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 50}>
              <TiltCard
                maxTilt={4}
                className="group bg-white rounded-xl overflow-hidden border border-[#0B254B]/10 shadow-[0_4px_16px_rgba(11,37,75,0.05)] hover:shadow-[0_14px_30px_rgba(11,37,75,0.12)]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="text-left w-full flex flex-col h-full"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#EEF5FB]">
                    <SafeImage
                      src={item.image}
                      alt={item.imageAlt}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="px-4 py-3.5 bg-white">
                    <h3 className="font-serif font-bold text-[16.5px] text-[#0B254B]">
                      {item.title}
                    </h3>
                  </div>
                </button>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox modal */}
      {activeItem && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071A36]/90 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#0B254B]/10 flex items-center justify-between">
              <h3 className="font-serif font-bold text-[19px] text-[#0B254B]">
                {activeItem.title}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close photo preview"
                className="h-9 w-9 inline-flex items-center justify-center rounded-lg text-[#0B254B] hover:bg-[#F7F9FC]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative bg-[#071A36] flex items-center justify-center max-h-[65vh]">
              <SafeImage
                src={activeItem.image}
                alt={activeItem.imageAlt}
                fallbackTitle={activeItem.title}
                className="max-h-[65vh] w-auto max-w-full object-contain"
              />
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + CAMPUS_LIFE_ITEMS.length) %
                      CAMPUS_LIFE_ITEMS.length
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-white/90 text-[#0B254B] hover:bg-white flex items-center justify-center shadow"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % CAMPUS_LIFE_ITEMS.length)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-white/90 text-[#0B254B] hover:bg-white flex items-center justify-center shadow"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <p className="px-5 py-4 text-[14px] text-[#52627A]">{activeItem.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
