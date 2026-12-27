import { type FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  X,
} from 'lucide-react';
import {
  AVAILABLE_CLASSES,
  REQUIRED_DOCUMENTS,
  SCHOOL_IMAGES,
  SCHOOL_INFO,
} from '../data/schoolData';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  formatInquirySummary,
  submitAdmissionInquiry,
  validateAdmissionInquiry,
  type AdmissionInquiryPayload,
  type InquiryDeliveryStatus,
  type ValidationErrors,
} from '../services/admissionsService';
import { SafeImage } from './SafeImage';
import { FacebookIcon } from './FacebookIcon';
import { Reveal } from './Reveal';

interface AdmissionsContactSectionProps {
  preselectedClass: string;
}

const INITIAL_FORM = {
  studentName: '',
  parentName: '',
  contactNumber: '',
  whatsappNumber: '',
  email: '',
  applyingClass: '',
  previousSchool: '',
  message: '',
};

export function AdmissionsContactSection({
  preselectedClass,
}: AdmissionsContactSectionProps) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    status: InquiryDeliveryStatus;
    statusMessage: string;
    referenceCode: string;
    payload: AdmissionInquiryPayload;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [addressCopied, setAddressCopied] = useState(false);
  const [flyerOpen, setFlyerOpen] = useState(false);
  const [formBannerError, setFormBannerError] = useState('');

  useEffect(() => {
    if (preselectedClass) {
      setForm((prev) => ({ ...prev, applyingClass: preselectedClass }));
      setErrors((prev) => ({ ...prev, applyingClass: undefined }));
    }
  }, [preselectedClass]);

  const handleFieldChange = (field: keyof typeof INITIAL_FORM, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof ValidationErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (formBannerError) setFormBannerError('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormBannerError('');
    const validationErrors = validateAdmissionInquiry(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setFormBannerError('Please review the highlighted fields before continuing.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitAdmissionInquiry(form);
      setResult(response);
    } catch {
      setFormBannerError(
        `Could not process the form automatically. Please send via WhatsApp (${SCHOOL_INFO.whatsappDisplay}).`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDirectWhatsApp = () => {
    const validationErrors = validateAdmissionInquiry(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setFormBannerError('Please complete the required fields to send on WhatsApp.');
      return;
    }

    const tempPayload: AdmissionInquiryPayload = {
      ...form,
      studentName: form.studentName.trim(),
      parentName: form.parentName.trim(),
      contactNumber: form.contactNumber.trim(),
      whatsappNumber: form.whatsappNumber.trim(),
      email: form.email.trim(),
      previousSchool: form.previousSchool.trim(),
      message: form.message.trim(),
      createdAt: new Date().toISOString(),
    };
    const referenceCode = `WSS-${Date.now().toString().slice(-6)}`;
    window.open(
      buildWhatsAppUrl(formatInquirySummary(referenceCode, tempPayload)),
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleCopySummary = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(
        formatInquirySummary(result.referenceCode, result.payload)
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadSlip = () => {
    if (!result) return;
    const text = formatInquirySummary(result.referenceCode, result.payload);
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `Winfield-Inquiry-${result.referenceCode}.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(SCHOOL_INFO.address);
      setAddressCopied(true);
      setTimeout(() => setAddressCopied(false), 2200);
    } catch {
      setAddressCopied(false);
    }
  };

  const summaryText = result
    ? formatInquirySummary(result.referenceCode, result.payload)
    : '';

  return (
    <section
      id="admissions"
      className="py-16 lg:py-20 bg-[#F7FAFE] border-y border-[#0B254B]/8"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6">
        <div
          id="admissions-form"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch scroll-mt-24"
        >
          {/* Left: Clean Inquiry Form */}
          <Reveal className="lg:col-span-7 bg-white rounded-2xl border border-[#0B254B]/10 p-6 sm:p-8 shadow-[0_8px_28px_rgba(11,37,75,0.06)]">
            <div className="mb-6">
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8F6808] mb-1.5">
                Admission Inquiry
              </p>
              <h2 className="font-serif font-bold text-[clamp(1.7rem,2.6vw,2.15rem)] text-[#0B254B] leading-tight">
                Request Admission Details
              </h2>
              <p className="mt-1.5 text-[13.5px] text-[#52627A]">
                Email is optional. Leads are sent to{' '}
                <strong className="text-[#0B254B]">{SCHOOL_INFO.admissionsEmail}</strong>{' '}
                or straight to WhatsApp{' '}
                <strong className="text-[#0B254B] tabular-nums">
                  {SCHOOL_INFO.whatsappDisplay}
                </strong>
                .
              </p>
            </div>

            {result ? (
              <div className="bg-[#F7FAFE] rounded-xl border border-[#0B254B]/12 p-6">
                <div className="flex items-start gap-3">
                  {result.status === 'email-sent' ? (
                    <CheckCircle2
                      className="h-6 w-6 text-[#075E54] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertCircle
                      className="h-6 w-6 text-[#8F6808] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    <h3 className="font-serif font-bold text-[20px] text-[#0B254B]">
                      {result.status === 'email-sent'
                        ? `Inquiry Sent (${result.referenceCode})`
                        : `Inquiry Ready (${result.referenceCode})`}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#52627A]">
                      {result.statusMessage}
                    </p>
                  </div>
                </div>

                <dl className="mt-5 pt-4 border-t border-[#0B254B]/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13.5px]">
                  <div>
                    <dt className="text-[#52627A]">Student</dt>
                    <dd className="font-semibold text-[#0B254B]">
                      {result.payload.studentName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#52627A]">Class</dt>
                    <dd className="font-semibold text-[#0B254B]">
                      {result.payload.applyingClass}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#52627A]">Parent / Guardian</dt>
                    <dd className="font-semibold text-[#0B254B]">
                      {result.payload.parentName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#52627A]">Contact</dt>
                    <dd className="font-semibold text-[#0B254B] tabular-nums">
                      {result.payload.contactNumber}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <a
                    href={buildWhatsAppUrl(summaryText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-[#052B19] text-[13.5px] font-semibold hover:bg-[#1FB858] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send on WhatsApp</span>
                  </a>
                  <a
                    href={buildMailtoUrl(
                      `Admission Inquiry (${result.referenceCode}) - ${result.payload.studentName}`,
                      summaryText
                    )}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0B254B] text-white text-[13px] font-semibold hover:bg-[#123F85] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#0B254B]/18 bg-white text-[#0B254B] text-[13px] font-semibold"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-[#8F6808]" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadSlip}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#0B254B]/18 bg-white text-[#0B254B] text-[13px] font-semibold"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Slip</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setResult(null);
                      setForm(INITIAL_FORM);
                      setErrors({});
                    }}
                    className="px-3 py-2 text-[13px] font-medium text-[#52627A] hover:text-[#0B254B]"
                  >
                    New Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {formBannerError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3 rounded-lg bg-[#FEF2F2] border border-[#DC2626]/25 text-[#991B1B] text-[13px]"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{formBannerError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="studentName"
                      className="block text-[12.5px] font-semibold text-[#0B254B] mb-1.5"
                    >
                      Student Name <span className="text-[#991B1B]">*</span>
                    </label>
                    <input
                      id="studentName"
                      type="text"
                      value={form.studentName}
                      onChange={(e) => handleFieldChange('studentName', e.target.value)}
                      placeholder="Full name"
                      aria-invalid={Boolean(errors.studentName)}
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-[#F7F9FC] border text-[14px] text-[#17263D] focus:bg-white transition-colors ${
                        errors.studentName
                          ? 'border-[#DC2626]'
                          : 'border-[#0B254B]/15 focus:border-[#0B254B]'
                      }`}
                    />
                    {errors.studentName && (
                      <p className="mt-1 text-[12px] text-[#991B1B]">{errors.studentName}</p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="parentName"
                      className="block text-[12.5px] font-semibold text-[#0B254B] mb-1.5"
                    >
                      Parent / Guardian <span className="text-[#991B1B]">*</span>
                    </label>
                    <input
                      id="parentName"
                      type="text"
                      value={form.parentName}
                      onChange={(e) => handleFieldChange('parentName', e.target.value)}
                      placeholder="Full name"
                      aria-invalid={Boolean(errors.parentName)}
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-[#F7F9FC] border text-[14px] text-[#17263D] focus:bg-white transition-colors ${
                        errors.parentName
                          ? 'border-[#DC2626]'
                          : 'border-[#0B254B]/15 focus:border-[#0B254B]'
                      }`}
                    />
                    {errors.parentName && (
                      <p className="mt-1 text-[12px] text-[#991B1B]">{errors.parentName}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contactNumber"
                      className="block text-[12.5px] font-semibold text-[#0B254B] mb-1.5"
                    >
                      Contact Number <span className="text-[#991B1B]">*</span>
                    </label>
                    <input
                      id="contactNumber"
                      type="tel"
                      value={form.contactNumber}
                      onChange={(e) => handleFieldChange('contactNumber', e.target.value)}
                      placeholder="03XX-XXXXXXX"
                      aria-invalid={Boolean(errors.contactNumber)}
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-[#F7F9FC] border text-[14px] text-[#17263D] tabular-nums focus:bg-white transition-colors ${
                        errors.contactNumber
                          ? 'border-[#DC2626]'
                          : 'border-[#0B254B]/15 focus:border-[#0B254B]'
                      }`}
                    />
                    {errors.contactNumber && (
                      <p className="mt-1 text-[12px] text-[#991B1B]">{errors.contactNumber}</p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="applyingClass"
                      className="block text-[12.5px] font-semibold text-[#0B254B] mb-1.5"
                    >
                      Applying for Class <span className="text-[#991B1B]">*</span>
                    </label>
                    <select
                      id="applyingClass"
                      value={form.applyingClass}
                      onChange={(e) => handleFieldChange('applyingClass', e.target.value)}
                      aria-invalid={Boolean(errors.applyingClass)}
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-[#F7F9FC] border text-[14px] text-[#17263D] focus:bg-white transition-colors ${
                        errors.applyingClass
                          ? 'border-[#DC2626]'
                          : 'border-[#0B254B]/15 focus:border-[#0B254B]'
                      }`}
                    >
                      <option value="">Select class</option>
                      {AVAILABLE_CLASSES.map((cls) => (
                        <option key={cls} value={cls}>
                          {cls}
                        </option>
                      ))}
                    </select>
                    {errors.applyingClass && (
                      <p className="mt-1 text-[12px] text-[#991B1B]">{errors.applyingClass}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="whatsappNumber"
                      className="block text-[12.5px] font-semibold text-[#0B254B] mb-1.5"
                    >
                      WhatsApp <span className="font-normal text-[#52627A]">(optional)</span>
                    </label>
                    <input
                      id="whatsappNumber"
                      type="tel"
                      value={form.whatsappNumber}
                      onChange={(e) => handleFieldChange('whatsappNumber', e.target.value)}
                      placeholder="03XX-XXXXXXX"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F9FC] border border-[#0B254B]/15 focus:border-[#0B254B] focus:bg-white text-[14px] tabular-nums"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[12.5px] font-semibold text-[#0B254B] mb-1.5"
                    >
                      Email <span className="font-normal text-[#52627A]">(optional)</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="parent@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-[#F7F9FC] border text-[14px] focus:bg-white ${
                        errors.email
                          ? 'border-[#DC2626]'
                          : 'border-[#0B254B]/15 focus:border-[#0B254B]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-[12px] text-[#991B1B]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-[12.5px] font-semibold text-[#0B254B] mb-1.5"
                  >
                    Message <span className="font-normal text-[#52627A]">(optional)</span>
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder="Questions about fees, timings, or campus visit"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F9FC] border border-[#0B254B]/15 focus:border-[#0B254B] focus:bg-white text-[14px] resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F4C430] text-[#0B254B] text-[14px] font-semibold hover:bg-[#E0B222] hover:-translate-y-0.5 disabled:opacity-60 transition-all shadow-[0_4px_14px_rgba(244,196,48,0.35)]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{submitting ? 'Sending...' : 'Submit Inquiry'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDirectWhatsApp}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-[#052B19] text-[14px] font-semibold hover:bg-[#1FB858] hover:-translate-y-0.5 transition-all"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </button>
                </div>
              </form>
            )}
          </Reveal>

          {/* Right: Campus Contact, Documents & Official Flyer Card */}
          <Reveal delayMs={90} className="lg:col-span-5 flex flex-col gap-5">
            <div
              id="contact"
              className="bg-white rounded-2xl border border-[#0B254B]/10 p-6 sm:p-7 shadow-[0_8px_28px_rgba(11,37,75,0.06)] flex-1 flex flex-col justify-between gap-6 scroll-mt-24"
            >
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8F6808] mb-1.5">
                  Visit &amp; Contact
                </p>
                <h2 className="font-serif font-bold text-[24px] text-[#0B254B]">
                  Township, Lahore Campus
                </h2>

                <div className="mt-5 space-y-3.5 text-[14px]">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-[#D6960C] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="text-[#17263D] font-medium leading-snug">
                        {SCHOOL_INFO.address}
                      </p>
                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        className="mt-1 inline-flex items-center gap-1 text-[12px] font-semibold text-[#123F85] hover:underline"
                      >
                        {addressCopied ? <Check className="h-3 w-3 text-[#8F6808]" /> : <Copy className="h-3 w-3" />}
                        <span>{addressCopied ? 'Address copied' : 'Copy address'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 tabular-nums">
                    <Phone className="h-4 w-4 text-[#D6960C] shrink-0" aria-hidden="true" />
                    <a
                      href={`tel:${SCHOOL_INFO.primaryPhone}`}
                      className="text-[#0B254B] font-semibold hover:text-[#123F85]"
                    >
                      {SCHOOL_INFO.primaryPhone}
                    </a>
                    <span aria-hidden="true" className="text-[#0B254B]/25">
                      ·
                    </span>
                    <a
                      href={`https://wa.me/${SCHOOL_INFO.whatsappE164}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#075E54] font-semibold hover:underline"
                    >
                      {SCHOOL_INFO.whatsappDisplay}
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#D6960C] shrink-0" aria-hidden="true" />
                    <a
                      href={`mailto:${SCHOOL_INFO.admissionsEmail}`}
                      className="text-[#0B254B] font-medium hover:underline break-all"
                    >
                      {SCHOOL_INFO.admissionsEmail}
                    </a>
                  </div>
                </div>

                {/* Required documents compact list */}
                <div className="mt-6 pt-5 border-t border-[#0B254B]/10">
                  <h3 className="font-serif font-bold text-[17px] text-[#0B254B] mb-2.5">
                    Required Documents
                  </h3>
                  <ul className="space-y-1.5 text-[13px] text-[#52627A]">
                    {REQUIRED_DOCUMENTS.map((doc) => (
                      <li key={doc} className="flex items-start gap-2">
                        <Check
                          className="h-3.5 w-3.5 text-[#D6960C] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-[#0B254B]/10">
                <a
                  href={SCHOOL_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0B254B] text-white text-[13px] font-semibold hover:bg-[#123F85] transition-colors"
                >
                  <span>Directions</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={SCHOOL_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1877F2] text-white text-[13px] font-semibold hover:bg-[#1465CE] transition-colors"
                >
                  <FacebookIcon className="h-3.5 w-3.5" />
                  <span>Facebook</span>
                </a>
                <button
                  type="button"
                  onClick={() => setFlyerOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#0B254B]/18 text-[#0B254B] text-[13px] font-semibold hover:bg-[#F7F9FC] transition-colors"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View Flyer</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Flyer Modal */}
      {flyerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071A36]/85 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Official Admissions Flyer"
          onClick={() => setFlyerOpen(false)}
        >
          <div
            className="max-w-lg w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#0B254B]/10 flex items-center justify-between">
              <h3 className="font-serif font-bold text-[19px] text-[#0B254B]">
                Official Admissions Flyer
              </h3>
              <button
                type="button"
                onClick={() => setFlyerOpen(false)}
                aria-label="Close flyer"
                className="h-9 w-9 inline-flex items-center justify-center rounded-lg text-[#0B254B] hover:bg-[#F7F9FC]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="bg-[#F7F9FC] p-4 flex justify-center max-h-[76vh] overflow-y-auto">
              <SafeImage
                src={SCHOOL_IMAGES.officialFlyer}
                alt="Official Winfield School System admissions flyer"
                className="w-full h-auto max-h-[68vh] object-contain rounded-lg"
                fallbackTitle="Official Admissions Flyer"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
