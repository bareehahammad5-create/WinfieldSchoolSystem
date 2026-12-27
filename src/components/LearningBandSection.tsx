import {
  ArrowRight,
  Award,
  BookOpen,
  FlaskConical,
  GraduationCap,
  Heart,
  MapPin,
  Monitor,
  School,
  ShieldCheck,
} from 'lucide-react';
import { SCHOOL_IMAGES, STATS_STRIP, type StatsStripItem } from '../data/schoolData';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';

interface LearningBandSectionProps {
  onDiscover: () => void;
  onApply: () => void;
}

const RIGHT_FEATURES = [
  { icon: School, label: 'Modern Sunlit Classrooms' },
  { icon: FlaskConical, label: 'Guided Science Learning' },
  { icon: Monitor, label: 'Computer Education Lab' },
  { icon: BookOpen, label: 'Quiet Library & Reading' },
  { icon: Heart, label: 'Values & Student Wellbeing' },
];

const STAT_ICON_MAP: Record<StatsStripItem['iconName'], typeof Award> = {
  Award,
  GraduationCap,
  ShieldCheck,
  MapPin,
};

export function LearningBandSection({ onDiscover, onApply }: LearningBandSectionProps) {
  return (
    <section id="about" className="relative bg-gradient-to-b from-[#F7FAFE] to-[#FFFFFF] py-12 lg:py-16 border-y border-[#0B254B]/6">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
        {/* 3-zone editorial band matching the reference */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-7 items-center">
          {/* Left: Heading + story + gold CTA */}
          <Reveal className="lg:col-span-4">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#52627A] mb-2">
              More Than a School
            </p>
            <h2 className="font-serif font-bold text-[clamp(1.9rem,3vw,2.55rem)] leading-[1.1] text-[#0B254B]">
              Where Learning Meets Life
            </h2>
            <p className="mt-4 text-[14.5px] leading-[1.7] text-[#52627A]">
              At Winfield School System, education goes beyond textbooks. Serving
              Township, Lahore for 25 years, we nurture curious minds, strong discipline,
              and confident character prepared for future success.
            </p>
            <button
              type="button"
              onClick={onDiscover}
              className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F4C430] text-[#0B254B] text-[13.5px] font-semibold hover:bg-[#E0B222] hover:-translate-y-0.5 transition-all duration-150 shadow-[0_4px_14px_rgba(244,196,48,0.35)]"
            >
              <span>Discover Our School</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </Reveal>

          {/* Center: Enhanced real Winfield student speaking event photo */}
          <Reveal delayMs={80} className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden shadow-[0_14px_34px_rgba(11,37,75,0.1)] border border-white aspect-[4/3] bg-[#EEF5FB]">
              <SafeImage
                src={SCHOOL_IMAGES.speechEvent}
                alt="Winfield boys in navy tracksuits presenting with a microphone in front of the Winfield School System banner"
                fallbackTitle="Winfield Student Events"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </Reveal>

          {/* Right: 5 crisp icon rows */}
          <Reveal delayMs={140} className="lg:col-span-3 space-y-3.5 lg:pl-2">
            {RIGHT_FEATURES.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 text-[13.5px] font-semibold text-[#0B254B]"
              >
                <div className="h-9 w-9 rounded-lg bg-white border border-[#0B254B]/10 shadow-xs flex items-center justify-center text-[#0B254B] shrink-0">
                  <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <span className="leading-snug">{label}</span>
              </div>
            ))}
          </Reveal>
        </div>

        {/* Floating white 4-stat & mini CTA strip matching the reference */}
        <Reveal delayMs={100} className="mt-10">
          <div className="bg-white rounded-2xl border border-[#0B254B]/10 shadow-[0_10px_30px_rgba(11,37,75,0.06)] p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-0 sm:divide-x sm:divide-[#0B254B]/10">
              {STATS_STRIP.map((stat) => {
                const Icon = STAT_ICON_MAP[stat.iconName];
                return (
                  <div
                    key={stat.id}
                    className="flex items-center justify-center sm:px-3 gap-2.5"
                  >
                    <Icon
                      className="h-6 w-6 text-[#0B254B]/80 shrink-0"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div className="leading-tight">
                      <p className="font-serif font-bold text-[19px] text-[#0B254B] tabular-nums whitespace-nowrap">
                        {stat.value}
                      </p>
                      <p className="text-[11px] text-[#52627A] whitespace-nowrap">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Rightmost compact thumbnail feature CTA */}
            <div className="lg:col-span-4 lg:border-l lg:border-[#0B254B]/10 lg:pl-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-12 w-20 rounded-lg overflow-hidden shrink-0 bg-[#EEF5FB]">
                  <SafeImage
                    src={SCHOOL_IMAGES.sportsGala}
                    alt="Winfield School Sports Gala celebration"
                    fallbackTitle="Winfield"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-serif font-bold text-[15px] leading-snug text-[#0B254B]">
                  Nurturing Future Leaders
                </p>
              </div>
              <button
                type="button"
                onClick={onApply}
                aria-label="Apply for admission"
                className="h-9 w-9 rounded-full bg-[#F4C430] text-[#0B254B] flex items-center justify-center hover:bg-[#E0B222] transition-colors shrink-0"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
