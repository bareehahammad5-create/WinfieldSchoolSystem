import { ArrowRight } from 'lucide-react';
import { ABOUT_PILLARS, SCHOOL_IMAGES, SCHOOL_INFO } from '../data/schoolData';
import { SafeImage } from './SafeImage';
import { TiltCard } from './TiltCard';
import { Reveal } from './Reveal';

interface AboutSectionProps {
  onViewPrograms: () => void;
}

export function AboutSection({ onViewPrograms }: AboutSectionProps) {
  return (
    <section id="about" className="py-18 lg:py-22 bg-white">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14 items-stretch">
          {/* Left: Narrative + Symmetrical 2x2 pillars */}
          <Reveal className="flex flex-col justify-center">
            <p className="text-[13px] font-semibold text-[#8F6B0E] tracking-[0.06em] uppercase mb-2.5">
              About Us · {SCHOOL_INFO.slogan}
            </p>
            <h2 className="font-serif font-bold text-[#082B63] text-[clamp(2rem,3.2vw,2.85rem)] leading-[1.12] tracking-tight">
              Welcome to Winfield School System
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.75] text-[#33445E]">
              Winfield School System is dedicated to creating a calm, disciplined, and
              inspiring learning environment where students develop academic clarity,
              confidence, and strong moral values from Pre-School through Matriculation.
            </p>

            {/* Symmetrical 2x2 pillars grid */}
            <div className="mt-8 pt-7 border-t border-[#082B63]/12 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              {ABOUT_PILLARS.map((pillar) => (
                <div key={pillar.index}>
                  <span className="text-[12px] font-semibold text-[#8F6B0E] tabular-nums">
                    {pillar.index}.
                  </span>
                  <h3 className="mt-1 font-serif font-bold text-[20px] text-[#082B63]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[#4A5B75]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onViewPrograms}
                className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#082B63] hover:text-[#123F85] transition-colors group"
              >
                <span className="border-b-2 border-[#D8AD38] pb-0.5">
                  Explore Academic Programs
                </span>
                <ArrowRight
                  className="h-4 w-4 text-[#8F6B0E] transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </Reveal>

          {/* Right: 3D Tilt Photography Panel */}
          <Reveal delayMs={120} className="flex flex-col">
            <TiltCard maxTilt={4} className="rounded-2xl overflow-hidden shadow-[0_18px_42px_rgba(8,43,99,0.12)] border border-[#082B63]/8 flex-1 min-h-[380px]">
              <SafeImage
                src={SCHOOL_IMAGES.library}
                alt="Pakistani students reading quietly in the sunlit oak school library at Winfield School System"
                fallbackTitle="Quiet Study & Reading Culture"
                className="w-full h-full object-cover object-center"
              />
            </TiltCard>
            <p className="mt-3 text-[12.5px] text-[#4A5B75] flex items-center justify-between gap-4">
              <span>Quiet reading &amp; study culture at Township Campus</span>
              <span className="text-[#8F6B0E] font-semibold tabular-nums whitespace-nowrap">
                25 Years Strong
              </span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
