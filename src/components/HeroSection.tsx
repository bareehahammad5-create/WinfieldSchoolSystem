import { ArrowRight } from 'lucide-react';
import { SCHOOL_IMAGES, SCHOOL_INFO } from '../data/schoolData';
import { SafeImage } from './SafeImage';
import { SchoolLogo } from './SchoolLogo';

interface HeroSectionProps {
  onExplore: () => void;
  onApply: () => void;
}

export function HeroSection({ onExplore, onApply }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative w-full min-h-[580px] lg:min-h-[640px] flex items-center overflow-hidden bg-[#051D44]"
    >
      {/* Clean interior sunlit classroom photograph (no exterior building facade) */}
      <div className="absolute inset-0">
        <SafeImage
          src={SCHOOL_IMAGES.heroInterior}
          alt="Smiling Pakistani school students in crisp navy and white uniforms inside a bright modern sunlit classroom at Winfield School System"
          loading="eager"
          fallbackTitle="Winfield School System, Township Lahore"
          className="w-full h-full object-cover object-center scale-[1.01]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#051D44]/95 via-[#082B63]/82 to-[#082B63]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#051D44]/75 via-transparent to-[#051D44]/20"
        />
      </div>

      {/* Subtle floating official crest watermark panel on wide screens */}
      <div
        aria-hidden="true"
        className="hidden xl:flex flex-col items-center justify-center absolute right-14 bottom-12 z-10 w-44 py-5 px-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 animate-float-gentle shadow-2xl"
      >
        <SchoolLogo className="h-16 w-16 rounded-lg bg-white p-1.5 shadow-md" />
        <p className="mt-3 text-[12px] font-semibold text-[#EBD07A] tracking-[0.06em] text-center">
          {SCHOOL_INFO.legacy}
        </p>
        <p className="mt-0.5 text-[11.5px] text-white/80 text-center">
          Township, Lahore
        </p>
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] w-full px-5 sm:px-8 py-20 lg:py-24">
        <div className="max-w-2xl">
          <div className="animate-fade-up flex flex-wrap items-center gap-x-3 gap-y-1 text-[13.5px] font-medium text-[#EBD07A] tracking-[0.05em] mb-4">
            <span>{SCHOOL_INFO.legacy}</span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span className="text-white/90">{SCHOOL_INFO.slogan}</span>
          </div>

          <h1 className="animate-fade-up font-serif font-bold text-white leading-[1.08] tracking-tight text-[clamp(2.55rem,5vw,4.25rem)]">
            Building Bright Futures Through Quality Education
          </h1>

          <p className="animate-fade-up-delay mt-5 text-[16px] sm:text-[17px] leading-[1.72] text-white/88 max-w-[56ch]">
            At Winfield School System, we inspire young minds, nurture confidence, and
            prepare students from Pre-School to Matriculation with strong values and
            knowledge.
          </p>

          <div className="animate-fade-up-delay mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onApply}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#D8AD38] text-[#082B63] text-[14.5px] font-semibold whitespace-nowrap hover:bg-[#C49827] hover:-translate-y-0.5 transition-all duration-150 shadow-[0_8px_24px_rgba(216,173,56,0.34)]"
            >
              <span>Apply for Admission</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onExplore}
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg border border-white/45 bg-white/10 text-white text-[14.5px] font-medium whitespace-nowrap backdrop-blur-xs hover:bg-white/20 hover:-translate-y-0.5 transition-all duration-150"
            >
              Explore Our School
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
