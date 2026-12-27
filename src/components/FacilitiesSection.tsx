import { FACILITIES } from '../data/schoolData';
import { SafeImage } from './SafeImage';
import { TiltCard } from './TiltCard';
import { Reveal } from './Reveal';

export function FacilitiesSection() {
  return (
    <section id="facilities" className="py-18 lg:py-22 bg-white">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[13px] font-semibold text-[#8F6B0E] tracking-[0.06em] uppercase mb-2.5">
            School Facilities
          </p>
          <h2 className="font-serif font-bold text-[#082B63] text-[clamp(2rem,3.2vw,2.85rem)] leading-[1.12] tracking-tight">
            Purposeful Spaces Built for Focused Learning
          </h2>
          <p className="mt-3.5 text-[15.5px] leading-[1.7] text-[#4A5B75]">
            Well-lit classrooms, guided science and computer labs, and a quiet library
            supporting steady daily progress.
          </p>
        </Reveal>

        {/* Perfectly symmetrical 2x2 photo grid with 3D hover tilt */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FACILITIES.map((facility, idx) => (
            <Reveal key={facility.id} delayMs={idx * 60}>
              <TiltCard
                maxTilt={3.8}
                className="group bg-[#F5F8FC] rounded-xl overflow-hidden border border-[#082B63]/10 shadow-[0_6px_22px_rgba(8,43,99,0.05)] hover:shadow-[0_18px_40px_rgba(8,43,99,0.12)] flex flex-col"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#082B63]/5">
                  <SafeImage
                    src={facility.image}
                    alt={facility.imageAlt}
                    fallbackTitle={facility.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6 sm:p-7 flex flex-col flex-1 bg-white">
                  <div className="flex items-center gap-2 text-[12px] font-semibold">
                    <span className="text-[#8F6B0E] tabular-nums">{facility.index}</span>
                    <span aria-hidden="true" className="text-[#082B63]/25">
                      ·
                    </span>
                    <span className="text-[#4A5B75]">{facility.subtitle}</span>
                  </div>
                  <h3 className="mt-2 font-serif font-bold text-[25px] text-[#082B63] leading-tight">
                    {facility.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.68] text-[#4A5B75]">
                    {facility.description}
                  </p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
