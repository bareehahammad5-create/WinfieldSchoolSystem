import { ArrowRight, BookOpen, ShieldCheck, Star, Users } from 'lucide-react';
import { SCHOOL_IMAGES, SCHOOL_INFO } from '../data/schoolData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onApply: () => void;
  onExplore: () => void;
}

const TRUST_ITEMS = [
  { icon: BookOpen, title: 'PG – Matric', subtitle: 'Complete Pathway' },
  { icon: Users, title: 'Qualified', subtitle: 'Teaching Staff' },
  { icon: ShieldCheck, title: 'Girls-Only', subtitle: '9th & 10th Classes' },
  { icon: Star, title: '25+ Years', subtitle: 'Of Excellence' },
];

export function HeroSection({ onApply, onExplore }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#F4F8FD] via-[#FFFFFF] to-[#EBF3FB] border-b border-[#0B254B]/6"
    >
      {/* Right-aligned sunlit classroom photo smoothly fading into the airy left canvas */}
      <div className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[62%]">
        <SafeImage
          src={SCHOOL_IMAGES.heroInterior}
          alt="Smiling Pakistani students in neat navy and white uniforms inside a bright modern classroom"
          loading="eager"
          fallbackTitle="Winfield School System"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#F4F8FD] via-[#F4F8FD]/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF]/70 via-transparent to-[#F4F8FD]/25"
        />
      </div>

      {/* Subtle handwritten note matching the reference aesthetic */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:block absolute top-10 left-[38%] z-10 -rotate-6 text-[#0B254B]/80 font-hand text-[24px] leading-[1.05]"
      >
        <p>Curious</p>
        <p>Confident</p>
        <p>Kind</p>
        <p className="text-[#D6960C]">Bright Future</p>
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-6 py-14 sm:py-16 lg:py-20">
        <div className="max-w-[540px]">
          <p className="animate-fade-up text-[11.5px] font-semibold tracking-[0.2em] uppercase text-[#0B254B]/75 mb-3">
            Learn · Grow · {SCHOOL_INFO.slogan}
          </p>

          <h1 className="animate-fade-up font-serif font-extrabold text-[clamp(2.8rem,5.2vw,4.35rem)] leading-[1.04] tracking-tight text-[#0B254B]">
            Brighter Futures
            <span className="block text-[#E5A918]">Begin Here</span>
          </h1>

          <p className="animate-fade-up-delay mt-5 text-[15.5px] sm:text-[16.5px] leading-[1.68] text-[#52627A] max-w-[46ch]">
            A nurturing environment in Township, Lahore delivering disciplined education
            and character development from Pre-School to Matriculation.
          </p>

          <div className="animate-fade-up-delay mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onApply}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F4C430] text-[#0B254B] text-[14.5px] font-semibold whitespace-nowrap hover:bg-[#E0B222] hover:-translate-y-0.5 transition-all duration-150 shadow-[0_6px_20px_rgba(244,196,48,0.4)]"
            >
              <span>Apply for Admission</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onExplore}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0B254B] border border-[#0B254B]/20 text-[14.5px] font-semibold whitespace-nowrap hover:border-[#0B254B]/45 hover:-translate-y-0.5 transition-all duration-150 shadow-xs"
            >
              <span>Explore Programs</span>
            </button>
          </div>

          {/* 4-icon micro trust row matching the reference */}
          <div className="animate-fade-up-delay mt-10 grid grid-cols-2 sm:grid-cols-4 gap-5 max-w-[520px]">
            {TRUST_ITEMS.map(({ icon: Icon, title, subtitle }) => (
              <div key={title} className="flex flex-col items-start sm:items-center sm:text-center">
                <div className="h-9 w-9 rounded-full bg-white border border-[#0B254B]/12 flex items-center justify-center text-[#0B254B] shadow-xs mb-2">
                  <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <p className="text-[12.5px] font-bold text-[#0B254B] leading-tight">
                  {title}
                </p>
                <p className="text-[11px] text-[#52627A] leading-tight mt-0.5">
                  {subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile/tablet interior hero photo */}
        <div className="lg:hidden mt-10 rounded-2xl overflow-hidden shadow-[0_14px_34px_rgba(11,37,75,0.12)] border border-white aspect-[16/10]">
          <SafeImage
            src={SCHOOL_IMAGES.heroInterior}
            alt="Smiling Pakistani students in neat navy and white uniforms inside a bright modern classroom"
            loading="eager"
            fallbackTitle="Winfield School System"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
