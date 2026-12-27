import { type FormEvent, useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';
import { buildWhatsAppUrl } from '../services/admissionsService';
import { SchoolLogo } from './SchoolLogo';

const QUICK_REPLIES = [
  'Assalam-o-Alaikum, I would like information about Admissions Open (PG to Matric).',
  'Assalam-o-Alaikum, please share details about Girls-Only 9th & 10th classes.',
  'Assalam-o-Alaikum, could you share fee details and campus timings?',
  'Assalam-o-Alaikum, I would like to visit the Township Lahore campus.',
];

const QUICK_LABELS = [
  'Admissions (PG–Matric)',
  'Girls-Only 9th & 10th',
  'Fees & Timings',
  'Campus Visit',
];

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');

  const openChat = (text: string) => {
    const trimmed = text.trim() || 'Assalam-o-Alaikum, I have a question about Winfield School System.';
    window.open(buildWhatsAppUrl(trimmed), '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    openChat(message);
    setMessage('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {/* Expandable quick-chat card */}
      {open && (
        <div
          role="dialog"
          aria-label="WhatsApp quick chat with Winfield School System"
          className="w-[315px] sm:w-[340px] rounded-2xl overflow-hidden bg-white shadow-[0_18px_48px_rgba(5,29,68,0.28)] border border-[#082B63]/12 animate-fade-up"
        >
          {/* Header */}
          <div className="bg-[#075E54] text-white px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <SchoolLogo className="h-9 w-9 rounded-full bg-white p-0.5 shrink-0" />
              <div className="leading-tight min-w-0">
                <p className="font-sans font-semibold text-[14px] truncate">
                  {SCHOOL_INFO.name}
                </p>
                <p className="text-[11.5px] text-white/85 tabular-nums">
                  WhatsApp · {SCHOOL_INFO.whatsappDisplay}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp chat"
              className="h-8 w-8 rounded-lg flex items-center justify-center text-white/90 hover:bg-white/15 transition-colors shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Greeting & quick prompts */}
          <div className="bg-[#ECE5DD] p-4 space-y-3">
            <div className="bg-white rounded-xl rounded-tl-xs p-3 shadow-xs text-[13px] leading-[1.55] text-[#17263D] max-w-[92%]">
              <p className="font-semibold text-[#082B63] mb-0.5">Assalam-o-Alaikum!</p>
              <p>
                Welcome to Winfield School System. Tap a quick topic below or write your
                question to chat with us directly on WhatsApp.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {QUICK_LABELS.map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => openChat(QUICK_REPLIES[idx])}
                  className="px-3 py-1.5 rounded-lg bg-white text-[#075E54] border border-[#075E54]/20 text-[12px] font-medium hover:bg-[#075E54] hover:text-white transition-colors"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Custom message box */}
          <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-[#082B63]/10 flex items-center gap-2">
            <label htmlFor="wa-widget-input" className="sr-only">
              Type your WhatsApp message
            </label>
            <input
              id="wa-widget-input"
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message..."
              className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-[#F5F8FC] border border-[#082B63]/15 text-[13px] text-[#17263D] focus:bg-white focus:border-[#25D366]"
            />
            <button
              type="submit"
              aria-label="Send message on WhatsApp"
              className="h-9 w-9 shrink-0 rounded-lg bg-[#25D366] text-[#052B19] flex items-center justify-center hover:bg-[#1FB858] transition-colors"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}

      {/* Floating toggle button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close WhatsApp chat widget' : 'Chat with us on WhatsApp'}
        className="group inline-flex items-center gap-2.5 h-13 px-4 rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.42)] hover:bg-[#1FB858] hover:-translate-y-0.5 transition-all duration-200"
      >
        {open ? (
          <X className="h-6 w-6" aria-hidden="true" />
        ) : (
          <>
            <MessageCircle className="h-6 w-6 fill-white stroke-[#25D366]" aria-hidden="true" />
            <span className="hidden sm:inline text-[13.5px] font-semibold pr-1">
              WhatsApp
            </span>
          </>
        )}
      </button>
    </div>
  );
}
