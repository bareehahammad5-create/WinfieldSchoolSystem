import { MapPin, Phone } from 'lucide-react';
import { NAV_ITEMS, SCHOOL_INFO } from '../data/schoolData';
import { SchoolLogo } from './SchoolLogo';
import { FacebookIcon } from './FacebookIcon';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#051D44] text-white">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand */}
          <div>
            <div className="flex items-center gap-3">
              <SchoolLogo className="h-12 w-12 rounded-lg bg-white p-1" />
              <div>
                <div className="font-serif font-bold text-[20px] leading-tight text-white">
                  {SCHOOL_INFO.name}
                </div>
                <div className="text-[12px] font-medium text-[#EBD07A] tracking-[0.06em] mt-0.5">
                  {SCHOOL_INFO.slogan}
                </div>
              </div>
            </div>
            <p className="mt-4 text-[13.5px] leading-[1.7] text-white/75">
              {SCHOOL_INFO.legacy} — nurturing academic clarity, character, and
              confidence in Township, Lahore.
            </p>
            <a
              href={SCHOOL_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 border border-white/18 text-[13px] font-medium text-white hover:bg-[#1877F2] hover:border-[#1877F2] transition-colors"
            >
              <FacebookIcon className="h-4 w-4" />
              <span>Follow on Facebook</span>
            </a>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="font-sans font-semibold text-[13.5px] text-[#EBD07A] uppercase tracking-[0.05em] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-white/78 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Academic Programs */}
          <div>
            <h3 className="font-sans font-semibold text-[13.5px] text-[#EBD07A] uppercase tracking-[0.05em] mb-4">
              Programs
            </h3>
            <ul className="space-y-2.5 text-[14px] text-white/78">
              <li>Pre-School (PG – Prep)</li>
              <li>Primary Education</li>
              <li>Middle School</li>
              <li>9th Class (Girls-Only)</li>
              <li>10th Class (Girls-Only)</li>
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h3 className="font-sans font-semibold text-[13.5px] text-[#EBD07A] uppercase tracking-[0.05em] mb-4">
              Campus Contact
            </h3>
            <div className="space-y-3 text-[13.5px] text-white/80">
              <p className="flex items-start gap-2.5 leading-[1.6]">
                <MapPin className="h-4 w-4 text-[#D8AD38] shrink-0 mt-1" aria-hidden="true" />
                <span>{SCHOOL_INFO.address}</span>
              </p>
              <p className="flex items-start gap-2.5 tabular-nums">
                <Phone className="h-4 w-4 text-[#D8AD38] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <a
                    href={`tel:${SCHOOL_INFO.primaryPhone}`}
                    className="hover:text-white transition-colors block"
                  >
                    {SCHOOL_INFO.primaryPhone}
                  </a>
                  <a
                    href={`tel:${SCHOOL_INFO.secondaryPhone}`}
                    className="text-[12.5px] text-white/65 hover:text-white transition-colors block mt-0.5"
                  >
                    Alt: {SCHOOL_INFO.secondaryPhone}
                  </a>
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12.5px] text-white/65">
          <p>
            &copy; {year} {SCHOOL_INFO.name}. All rights reserved.
          </p>
          <a
            href={SCHOOL_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#EBD07A] transition-colors"
          >
            facebook.com/WinfieldSchoolSystem
          </a>
        </div>
      </div>
    </footer>
  );
}
