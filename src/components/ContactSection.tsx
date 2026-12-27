import { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, Phone } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';
import { FacebookIcon } from './FacebookIcon';
import { Reveal } from './Reveal';

export function ContactSection() {
  const [addressCopied, setAddressCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(SCHOOL_INFO.address);
      setAddressCopied(true);
      setTimeout(() => setAddressCopied(false), 2200);
    } catch {
      setAddressCopied(false);
    }
  };

  return (
    <section id="contact" className="py-18 lg:py-22 bg-white">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[13px] font-semibold text-[#8F6B0E] tracking-[0.06em] uppercase mb-2.5">
            Contact Us
          </p>
          <h2 className="font-serif font-bold text-[#082B63] text-[clamp(2rem,3.2vw,2.85rem)] leading-[1.12] tracking-tight">
            Visit Our Campus in Township, Lahore
          </h2>
        </Reveal>

        {/* Symmetrical 2-column Contact grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <Reveal className="bg-[#F5F8FC] rounded-2xl border border-[#082B63]/10 p-7 sm:p-9 flex flex-col justify-between gap-7">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-lg bg-[#082B63] text-[#D8AD38] flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-[20px] text-[#082B63]">
                    Campus Address
                  </h3>
                  <p className="mt-1 text-[14.5px] leading-[1.65] text-[#33445E]">
                    {SCHOOL_INFO.streetLine}
                    <br />
                    {SCHOOL_INFO.cityLine}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="mt-2 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#123F85] hover:text-[#082B63]"
                  >
                    {addressCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#8F6B0E]" />
                        <span>Address copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-5 border-t border-[#082B63]/10 flex items-start gap-4">
                <div className="h-10 w-10 rounded-lg bg-[#082B63] text-[#D8AD38] flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-[20px] text-[#082B63]">
                    Phone Numbers
                  </h3>
                  <div className="mt-1 space-y-1 tabular-nums">
                    <a
                      href={`tel:${SCHOOL_INFO.primaryPhone}`}
                      className="block text-[15.5px] font-semibold text-[#082B63] hover:text-[#123F85]"
                    >
                      {SCHOOL_INFO.primaryPhone}
                    </a>
                    <a
                      href={`tel:${SCHOOL_INFO.secondaryPhone}`}
                      className="block text-[13.5px] text-[#4A5B75] hover:text-[#082B63]"
                    >
                      Alternate admissions line: {SCHOOL_INFO.secondaryPhone}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-[#082B63]/10 flex flex-wrap gap-3">
              <a
                href={`tel:${SCHOOL_INFO.primaryPhone}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#082B63] text-white text-[13.5px] font-semibold hover:bg-[#123F85] transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Office</span>
              </a>
              <a
                href={SCHOOL_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1877F2] text-white text-[13.5px] font-semibold hover:bg-[#1465CE] transition-colors"
              >
                <FacebookIcon className="h-4 w-4" />
                <span>Facebook Page</span>
              </a>
            </div>
          </Reveal>

          <Reveal
            delayMs={100}
            className="relative rounded-2xl overflow-hidden bg-[#082B63] text-white min-h-[340px] shadow-[0_14px_38px_rgba(8,43,99,0.14)] flex flex-col justify-between p-8 sm:p-10"
          >
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.14]"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern
                  id="township-grid"
                  width="48"
                  height="48"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 48 0 L 0 0 0 48"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="0.75"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#township-grid)" />
              <line x1="0%" y1="62%" x2="100%" y2="48%" stroke="#D8AD38" strokeWidth="1.5" />
              <line x1="34%" y1="0%" x2="46%" y2="100%" stroke="#D8AD38" strokeWidth="1" />
            </svg>

            <div className="relative z-10 flex items-center justify-between text-[12.5px]">
              <span className="font-semibold text-[#EBD07A] tracking-[0.05em] uppercase">
                Campus Directions
              </span>
              <span className="text-white/75">Sector A-2 · Lahore</span>
            </div>

            <div className="relative z-10 my-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#D8AD38] text-[#082B63] shadow-lg mb-4">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-serif font-bold text-[28px] leading-tight text-white">
                {SCHOOL_INFO.name}
              </h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-white/85">
                30, 10, Township Block 5, Sector A-2, Lahore, Pakistan
              </p>
            </div>

            <div className="relative z-10 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[12.5px] text-white/72">
                Open directions for live route guidance.
              </p>
              <a
                href={SCHOOL_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D8AD38] text-[#082B63] text-[13.5px] font-semibold hover:bg-[#C49827] hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
