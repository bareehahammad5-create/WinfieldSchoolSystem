import { ArrowRight } from 'lucide-react';
import { PROGRAM_CARDS } from '../data/schoolData';
import { SafeImage } from './SafeImage';
import { TiltCard } from './TiltCard';
import { Reveal } from './Reveal';

interface ProgramsSectionProps {
  onSelectClass: (classLabel: string) => void;
  onViewAll: () => void;
}

export function ProgramsSection({ onSelectClass, onViewAll }: ProgramsSectionProps) {
  return (
    <section id="programs" className="py-14 lg:py-16 bg-white">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
        <div className="flex items-end justify-between gap-4 mb-7">
          <h2 className="font-serif font-bold text-[clamp(1.75rem,2.8vw,2.25rem)] text-[#0B254B] leading-tight">
            Our Programs
          </h2>
          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0B254B] hover:text-[#D6960C] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Apply for Admission</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Crisp 5-card horizontal row matching the reference */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {PROGRAM_CARDS.map((card, idx) => (
            <Reveal key={card.id} delayMs={idx * 45}>
              <TiltCard
                maxTilt={5}
                className="group bg-white rounded-xl overflow-hidden border border-[#0B254B]/10 shadow-[0_4px_16px_rgba(11,37,75,0.05)] hover:shadow-[0_14px_30px_rgba(11,37,75,0.12)] flex flex-col cursor-pointer"
              >
                <button
                  type="button"
                  onClick={() => onSelectClass(card.inquiryClass)}
                  className="text-left flex flex-col h-full w-full"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#EEF5FB]">
                    <SafeImage
                      src={card.image}
                      alt={card.imageAlt}
                      fallbackTitle={card.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between gap-2 flex-1">
                    <div className="min-w-0">
                      <h3 className="font-serif font-bold text-[17px] text-[#0B254B] leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-[12px] text-[#52627A] truncate mt-0.5">
                        {card.tagline}
                      </p>
                      <p
                        className={`text-[11px] font-medium mt-1 ${
                          card.girlsOnly ? 'text-[#8F6808]' : 'text-[#52627A]/80'
                        }`}
                      >
                        {card.grades}
                      </p>
                    </div>
                    <span className="h-7 w-7 rounded-full border border-[#0B254B]/12 flex items-center justify-center text-[#0B254B] group-hover:bg-[#F4C430] group-hover:border-[#F4C430] transition-colors shrink-0">
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
