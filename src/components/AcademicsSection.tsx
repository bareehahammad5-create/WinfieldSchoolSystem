import { ArrowRight, ShieldCheck } from 'lucide-react';
import { ACADEMIC_PROGRAMS } from '../data/schoolData';
import { SafeImage } from './SafeImage';
import { TiltCard } from './TiltCard';
import { Reveal } from './Reveal';

interface AcademicsSectionProps {
  onInquireClass: (classLabel: string) => void;
}

export function AcademicsSection({ onInquireClass }: AcademicsSectionProps) {
  return (
    <section
      id="academics"
      className="py-18 lg:py-22 bg-[#F5F8FC] border-y border-[#082B63]/8"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Centered symmetrical section heading */}
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[13px] font-semibold text-[#8F6B0E] tracking-[0.06em] uppercase mb-2.5">
            Academic Programs
          </p>
          <h2 className="font-serif font-bold text-[#082B63] text-[clamp(2rem,3.2vw,2.85rem)] leading-[1.12] tracking-tight">
            Structured Learning From Pre-School to Matriculation
          </h2>
          <p className="mt-3.5 text-[15.5px] leading-[1.7] text-[#4A5B75]">
            Six clear academic stages guided by attentive teaching — featuring dedicated
            Girls-Only classrooms for 9th and 10th Matriculation.
          </p>
        </Reveal>

        {/* Perfectly symmetrical 3x2 grid with 3D hover tilt */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {ACADEMIC_PROGRAMS.map((program, idx) => (
            <Reveal key={program.id} delayMs={idx * 50}>
              <TiltCard
                maxTilt={4.5}
                className="group bg-white rounded-xl overflow-hidden border border-[#082B63]/10 shadow-[0_6px_22px_rgba(8,43,99,0.06)] hover:shadow-[0_18px_38px_rgba(8,43,99,0.13)] flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#082B63]/5">
                  <SafeImage
                    src={program.image}
                    alt={program.imageAlt}
                    fallbackTitle={program.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-[12px] font-semibold">
                    <span className="text-[#8F6B0E] tabular-nums">{program.index}</span>
                    <span aria-hidden="true" className="text-[#082B63]/25">
                      ·
                    </span>
                    <span className={program.girlsOnly ? 'text-[#082B63]' : 'text-[#4A5B75]'}>
                      {program.stageLabel}
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif font-bold text-[24px] text-[#082B63] leading-tight">
                    {program.title}
                  </h3>

                  <p className="mt-2 text-[14px] leading-[1.68] text-[#4A5B75] flex-1">
                    {program.summary}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#082B63]/8">
                    <button
                      type="button"
                      onClick={() => onInquireClass(program.inquiryClass)}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#082B63] hover:text-[#123F85] transition-colors"
                    >
                      <span>Inquire for {program.title}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-[#8F6B0E] transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        {/* Compact symmetrical Girls-Only 9th & 10th banner */}
        <Reveal delayMs={100} className="mt-10">
          <div className="rounded-xl bg-[#082B63] text-white px-7 py-6 sm:px-9 sm:py-7 flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left shadow-[0_14px_34px_rgba(8,43,99,0.16)]">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="h-12 w-12 rounded-lg bg-[#D8AD38]/15 border border-[#D8AD38]/40 text-[#D8AD38] flex items-center justify-center shrink-0">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-[22px] sm:text-[24px] leading-tight text-white">
                  Dedicated Girls-Only Environment — 9th &amp; 10th Classes
                </h3>
                <p className="mt-1 text-[14px] text-white/82">
                  A calm, respectful, and disciplined academic space designed exclusively for young women.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onInquireClass('9th Class (Girls-Only)')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D8AD38] text-[#082B63] text-[13.5px] font-semibold whitespace-nowrap shrink-0 hover:bg-[#C49827] hover:-translate-y-0.5 transition-all duration-150"
            >
              <span>Inquire Now</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
