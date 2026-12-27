import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { NAV_ITEMS, SCHOOL_INFO } from '../data/schoolData';
import { SchoolLogo } from './SchoolLogo';
import { FacebookIcon } from './FacebookIcon';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-[#0B254B]/10 text-[#17263D]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-9 items-start">
          {/* Col 1: Brand + social icons */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-2.5">
              <SchoolLogo className="h-11 w-11" />
              <div className="leading-tight">
                <div className="font-serif font-bold text-[19px] text-[#0B254B]">
                  {SCHOOL_INFO.shortName}
                </div>
                <div className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#52627A]">
                  School System
                </div>
              </div>
            </div>
            <p className="mt-3 text-[13px] text-[#52627A] leading-relaxed">
              Within Knowledge.
              <br />
              25 Years of Excellence in Lahore.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <a
                href={SCHOOL_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="h-8 w-8 rounded-full bg-[#F7F9FC] border border-[#0B254B]/10 flex items-center justify-center text-[#0B254B] hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2] transition-colors"
              >
                <FacebookIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={`https://wa.me/${SCHOOL_INFO.whatsappE164}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="h-8 w-8 rounded-full bg-[#F7F9FC] border border-[#0B254B]/10 flex items-center justify-center text-[#0B254B] hover:bg-[#25D366] hover:text-[#052B19] hover:border-[#25D366] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={`tel:${SCHOOL_INFO.primaryPhone}`}
                aria-label="Call Winfield School System"
                className="h-8 w-8 rounded-full bg-[#F7F9FC] border border-[#0B254B]/10 flex items-center justify-center text-[#0B254B] hover:bg-[#0B254B] hover:text-white transition-colors"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${SCHOOL_INFO.admissionsEmail}`}
                aria-label="Email admissions"
                className="h-8 w-8 rounded-full bg-[#F7F9FC] border border-[#0B254B]/10 flex items-center justify-center text-[#0B254B] hover:bg-[#0B254B] hover:text-white transition-colors"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[13px] font-bold text-[#0B254B] mb-3">Quick Links</h3>
            <ul className="space-y-2 text-[13px] text-[#52627A]">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="hover:text-[#0B254B] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Programs */}
          <div className="lg:col-span-2">
            <h3 className="text-[13px] font-bold text-[#0B254B] mb-3">Our Programs</h3>
            <ul className="space-y-2 text-[13px] text-[#52627A]">
              <li>Pre-School (PG – Prep)</li>
              <li>Primary School</li>
              <li>Middle School</li>
              <li>9th Class (Girls-Only)</li>
              <li>10th Class (Girls-Only)</li>
            </ul>
          </div>

          {/* Col 4: Contact Us */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-bold text-[#0B254B] mb-3">Contact Us</h3>
            <div className="space-y-2.5 text-[13px] text-[#52627A]">
              <p className="flex items-start gap-2 leading-snug">
                <MapPin className="h-4 w-4 text-[#0B254B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SCHOOL_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2 tabular-nums">
                <Phone className="h-4 w-4 text-[#0B254B] shrink-0" aria-hidden="true" />
                <a href={`tel:${SCHOOL_INFO.primaryPhone}`} className="hover:text-[#0B254B]">
                  {SCHOOL_INFO.primaryPhone}
                </a>
              </p>
              <p className="flex items-center gap-2 tabular-nums">
                <MessageCircle className="h-4 w-4 text-[#075E54] shrink-0" aria-hidden="true" />
                <a
                  href={`https://wa.me/${SCHOOL_INFO.whatsappE164}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0B254B]"
                >
                  WhatsApp: {SCHOOL_INFO.whatsappDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#0B254B] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${SCHOOL_INFO.admissionsEmail}`}
                  className="hover:text-[#0B254B] break-all"
                >
                  {SCHOOL_INFO.admissionsEmail}
                </a>
              </p>
            </div>
          </div>

          {/* Col 5: Signature handwritten closing accent matching the reference */}
          <div className="lg:col-span-2 flex lg:justify-end">
            <p className="font-hand text-[28px] leading-[1.05] text-[#0B254B] -rotate-6 select-none">
              Curious
              <br />
              Minds
              <br />
              <span className="text-[#D6960C]">Brighter</span>
              <br />
              Futures
            </p>
          </div>
        </div>

        <div className="mt-10 pt-5 border-t border-[#0B254B]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[12px] text-[#52627A]">
          <p>
            &copy; {year} {SCHOOL_INFO.name}. All rights reserved.
          </p>
          <a
            href={SCHOOL_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0B254B] transition-colors"
          >
            facebook.com/WinfieldSchoolSystem
          </a>
        </div>
      </div>
    </footer>
  );
}
