import { ArrowRight, BookOpen, MapPin, ShieldCheck } from 'lucide-react';
import { SCHOOL_IMAGES } from '../data/schoolData';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';

interface AdmissionsBannerSectionProps {
  onEnquire: () => void;
}

export function AdmissionsBannerSection({ onEnquire }: AdmissionsBannerSectionProps) {
  return (
    <section
      aria-label="Admissions Open Banner"
      className="relative overflow-hidden bg-[#0B254B] text-white"
    >
      {/* Center blended student photo echoing the reference navy banner */}
      <div className="pointer-events-none hidden md:block absolute inset-y-0 left-[34%] right-[24%]">
        <SafeImage
          src={SCHOOL_IMAGES.sportsGround}
          alt="Winfield School System teachers and students gathered on the sunny campus ground"
          fallbackTitle="Admissions Open"
          className="w-full h-full object-cover object-center opacity-85"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B254B] via-transparent to-[#0B254B]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-6 py-11 lg:py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <Reveal className="max-w-md">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F4C430] mb-2">
            Admissions Open
          </p>
          <h2 className="font-serif font-bold text-[clamp(1.8rem,3vw,2.45rem)] leading-[1.12] text-white">
            Give Your Child a Brighter Tomorrow
          </h2>
          <p className="mt-2.5 text-[14.5px] leading-[1.6] text-white/82">
            Join a disciplined, caring community in Township, Lahore that inspires
            confidence, values, and academic strength.
          </p>
        </Reveal>

        <Reveal
          delayMs={100}
          className="flex flex-col items-start md:items-end gap-4 shrink-0"
        >
          <ul className="space-y-2 text-[13.5px] text-white/92">
            <li className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-[#F4C430] shrink-0" aria-hidden="true" />
              <span>Campus Visits &amp; Guidance</span>
            </li>
            <li className="flex items-center gap-2.5">
              <BookOpen className="h-4 w-4 text-[#F4C430] shrink-0" aria-hidden="true" />
              <span>Pre-School to Matriculation</span>
            </li>
            <li className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 text-[#F4C430] shrink-0" aria-hidden="true" />
              <span>Girls-Only 9th &amp; 10th Classes</span>
            </li>
          </ul>

          <button
            type="button"
            onClick={onEnquire}
            className="inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-[#F4C430] text-[#0B254B] text-[14px] font-semibold hover:bg-[#E0B222] hover:-translate-y-0.5 transition-all duration-150 shadow-[0_6px_18px_rgba(244,196,48,0.35)]"
          >
            <span>Enquire Now</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
