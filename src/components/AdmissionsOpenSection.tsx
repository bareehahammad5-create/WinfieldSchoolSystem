import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Eye, Phone, X } from 'lucide-react';
import { SCHOOL_HIGHLIGHTS, SCHOOL_IMAGES, SCHOOL_INFO, type HighlightItem } from '../data/schoolData';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';

interface AdmissionsOpenSectionProps {
  onApply: () => void;
}

function AnimatedStat({ item, start }: { item: HighlightItem; start: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start || !item.numericTarget) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(item.numericTarget);
      return;
    }

    const duration = 850;
    const target = item.numericTarget;
    const started = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - started) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, item.numericTarget]);

  if (item.numericTarget) {
    return (
      <span className="font-serif font-bold text-[38px] sm:text-[42px] leading-none text-[#082B63] tabular-nums">
        {start ? count : item.numericTarget}
        {item.suffix}
      </span>
    );
  }

  return (
    <span className="font-serif font-bold text-[30px] sm:text-[34px] leading-none text-[#082B63]">
      {item.displayLabel}
    </span>
  );
}

export function AdmissionsOpenSection({ onApply }: AdmissionsOpenSectionProps) {
  const [flyerOpen, setFlyerOpen] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="admissions-open"
      aria-label="Admissions Open and Highlights"
      className="bg-[#F5F8FC] border-b border-[#082B63]/10"
    >
      {/* Prominent symmetrical Admissions Open banner */}
      <div className="bg-[#082B63] text-white border-b border-[#D8AD38]/35">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-9 lg:py-10 flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
          <Reveal>
            <p className="text-[12.5px] font-semibold text-[#EBD07A] tracking-[0.08em] uppercase mb-1.5">
              Now Welcoming New Students
            </p>
            <h2 className="font-serif font-bold text-[clamp(1.9rem,3.2vw,2.6rem)] leading-[1.12] text-white">
              Admissions Open — PG to Matriculation
            </h2>
            <p className="mt-2 text-[14.5px] text-white/82">
              Pre-School Specialists · Primary &amp; Middle · Dedicated Girls-Only 9th &amp; 10th Classes
            </p>
          </Reveal>

          <Reveal
            delayMs={100}
            className="flex flex-wrap items-center justify-center lg:justify-end gap-3 shrink-0"
          >
            <button
              type="button"
              onClick={onApply}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D8AD38] text-[#082B63] text-[14px] font-semibold whitespace-nowrap hover:bg-[#C49827] hover:-translate-y-0.5 transition-all duration-150 shadow-md"
            >
              <span>Apply Online</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setFlyerOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/35 text-white text-[14px] font-medium whitespace-nowrap hover:bg-white/12 transition-colors"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>View Flyer</span>
            </button>
            <a
              href={`tel:${SCHOOL_INFO.primaryPhone}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#D8AD38]/55 text-[#EBD07A] text-[14px] font-semibold whitespace-nowrap hover:bg-[#D8AD38]/12 transition-colors tabular-nums"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{SCHOOL_INFO.primaryPhone}</span>
            </a>
          </Reveal>
        </div>
      </div>

      {/* Symmetrical 4-column Highlights strip */}
      <div ref={statsRef} className="mx-auto max-w-[1280px] px-5 sm:px-8 py-11 lg:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#082B63]/12 text-center">
          {SCHOOL_HIGHLIGHTS.map((item) => (
            <div
              key={item.id}
              className="px-4 flex flex-col items-center justify-center"
            >
              <AnimatedStat item={item} start={statsVisible} />
              <div className="h-[2px] w-8 bg-[#D8AD38] my-2.5" aria-hidden="true" />
              <h3 className="font-sans font-semibold text-[14.5px] text-[#082B63]">
                {item.title}
              </h3>
              <p className="mt-1 text-[13px] text-[#4A5B75]">{item.subtitle}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Official Flyer Modal */}
      {flyerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#051D44]/85 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Winfield School System Admissions Open Flyer"
          onClick={() => setFlyerOpen(false)}
        >
          <div
            className="relative max-w-lg w-full bg-white rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#082B63]/10">
              <div>
                <h4 className="font-serif font-bold text-[20px] text-[#082B63]">
                  Admissions Open — Official Flyer
                </h4>
                <p className="text-[12px] text-[#4A5B75]">{SCHOOL_INFO.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setFlyerOpen(false)}
                aria-label="Close flyer preview"
                className="h-9 w-9 inline-flex items-center justify-center rounded-lg text-[#082B63] hover:bg-[#F5F8FC]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="bg-[#F5F8FC] p-4 flex justify-center max-h-[78vh] overflow-y-auto">
              <SafeImage
                src={SCHOOL_IMAGES.officialFlyer}
                alt="Official Winfield School System admissions flyer"
                className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
                fallbackTitle="Official Admissions Flyer"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
