import { type FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Download,
  Send,
} from 'lucide-react';
import {
  ADMISSION_FAQS,
  ADMISSION_STEPS,
  AVAILABLE_CLASSES,
  REQUIRED_DOCUMENTS,
  SCHOOL_INFO,
} from '../data/schoolData';
import {
  formatInquirySummary,
  submitAdmissionInquiry,
  validateAdmissionInquiry,
  type AdmissionInquiryPayload,
  type ValidationErrors,
} from '../services/admissionsService';
import { Reveal } from './Reveal';

interface AdmissionsSectionProps {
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

export function AdmissionsSection({ preselectedClass }: AdmissionsSectionProps) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [draftResult, setDraftResult] = useState<{
    referenceCode: string;
    payload: AdmissionInquiryPayload;
  } | null>(null);
  const [copied, setCopied] = useState(false);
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
    if (formBannerError) {
      setFormBannerError('');
    }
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
      setDraftResult({
        referenceCode: response.referenceCode,
        payload: response.payload,
      });
    } catch {
      setFormBannerError(
        'Could not prepare the inquiry draft in this browser. Please call the admissions desk directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!draftResult) return;
    const text = formatInquirySummary(draftResult.referenceCode, draftResult.payload);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadSlip = () => {
    if (!draftResult) return;
    const text = formatInquirySummary(draftResult.referenceCode, draftResult.payload);
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `Winfield-Inquiry-${draftResult.referenceCode}.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const handleStartNew = () => {
    setDraftResult(null);
    setCopied(false);
    setForm(INITIAL_FORM);
    setErrors({});
    setFormBannerError('');
  };

  return (
    <section
      id="admissions"
      className="py-18 lg:py-22 bg-[#F5F8FC] border-y border-[#082B63]/8"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[13px] font-semibold text-[#8F6B0E] tracking-[0.06em] uppercase mb-2.5">
            Admissions Open
          </p>
          <h2 className="font-serif font-bold text-[#082B63] text-[clamp(2rem,3.2vw,2.85rem)] leading-[1.12] tracking-tight">
            Start Your Educational Journey With Winfield
          </h2>
          <p className="mt-3.5 text-[15.5px] leading-[1.7] text-[#4A5B75]">
            Prepare your inquiry online or visit our Township, Lahore campus for
            admissions from Playgroup through 10th Class.
          </p>
        </Reveal>

        {/* Symmetrical 4-step strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {ADMISSION_STEPS.map((item, idx) => (
            <Reveal
              key={item.step}
              delayMs={idx * 50}
              className="bg-white rounded-xl p-5 border border-[#082B63]/8 border-t-2 border-t-[#D8AD38]"
            >
              <span className="text-[12px] font-bold text-[#8F6B0E] tabular-nums">
                Step {item.step}
              </span>
              <h3 className="mt-1.5 font-serif font-bold text-[20px] text-[#082B63]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#4A5B75]">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Balanced 2-column split: Inquiry Form + Documents & FAQs */}
        <div
          id="admissions-form"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch scroll-mt-24"
        >
          {/* Left: Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#082B63]/10 p-6 sm:p-8 shadow-[0_8px_28px_rgba(8,43,99,0.06)]">
            <div className="mb-6">
              <h3 className="font-serif font-bold text-[26px] text-[#082B63]">
                Online Admission Inquiry
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#4A5B75]">
                Validated and saved locally in your browser until a live backend endpoint
                is connected.
              </p>
            </div>

            {draftResult ? (
              <div className="bg-[#F5F8FC] rounded-xl border border-[#082B63]/12 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="h-6 w-6 text-[#082B63] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-serif font-bold text-[21px] text-[#082B63]">
                      Inquiry Draft Ready ({draftResult.referenceCode})
                    </h4>
                    <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[#4A5B75]">
                      Saved locally in this browser. It has <strong>not</strong> been
                      sent to a server automatically — please copy or download the slip
                      and share it with our admissions office at{' '}
                      <span className="tabular-nums font-semibold text-[#082B63]">
                        {SCHOOL_INFO.primaryPhone}
                      </span>
                      .
                    </p>
                  </div>
                </div>

                <dl className="mt-5 pt-4 border-t border-[#082B63]/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13.5px]">
                  <div>
                    <dt className="text-[#4A5B75]">Student</dt>
                    <dd className="font-semibold text-[#082B63]">
                      {draftResult.payload.studentName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#4A5B75]">Class</dt>
                    <dd className="font-semibold text-[#082B63]">
                      {draftResult.payload.applyingClass}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#4A5B75]">Parent / Guardian</dt>
                    <dd className="font-semibold text-[#082B63]">
                      {draftResult.payload.parentName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#4A5B75]">Contact</dt>
                    <dd className="font-semibold text-[#082B63] tabular-nums">
                      {draftResult.payload.contactNumber}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#082B63] text-white text-[13.5px] font-semibold hover:bg-[#123F85] transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#D8AD38]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadSlip}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#082B63]/20 bg-white text-[#082B63] text-[13.5px] font-semibold hover:bg-[#F5F8FC] transition-colors"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Slip</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleStartNew}
                    className="px-3 py-2.5 text-[13.5px] font-medium text-[#4A5B75] hover:text-[#082B63]"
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
                      className="block text-[13px] font-semibold text-[#082B63] mb-1.5"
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
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-[#F5F8FC]/60 border text-[14px] text-[#17263D] focus:bg-white transition-colors ${
                        errors.studentName
                          ? 'border-[#DC2626]'
                          : 'border-[#082B63]/16 focus:border-[#082B63]'
                      }`}
                    />
                    {errors.studentName && (
                      <p className="mt-1 text-[12px] text-[#991B1B]">
                        {errors.studentName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="parentName"
                      className="block text-[13px] font-semibold text-[#082B63] mb-1.5"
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
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-[#F5F8FC]/60 border text-[14px] text-[#17263D] focus:bg-white transition-colors ${
                        errors.parentName
                          ? 'border-[#DC2626]'
                          : 'border-[#082B63]/16 focus:border-[#082B63]'
                      }`}
                    />
                    {errors.parentName && (
                      <p className="mt-1 text-[12px] text-[#991B1B]">
                        {errors.parentName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contactNumber"
                      className="block text-[13px] font-semibold text-[#082B63] mb-1.5"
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
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-[#F5F8FC]/60 border text-[14px] text-[#17263D] tabular-nums focus:bg-white transition-colors ${
                        errors.contactNumber
                          ? 'border-[#DC2626]'
                          : 'border-[#082B63]/16 focus:border-[#082B63]'
                      }`}
                    />
                    {errors.contactNumber && (
                      <p className="mt-1 text-[12px] text-[#991B1B]">
                        {errors.contactNumber}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="whatsappNumber"
                      className="block text-[13px] font-semibold text-[#082B63] mb-1.5"
                    >
                      WhatsApp Number
                    </label>
                    <input
                      id="whatsappNumber"
                      type="tel"
                      value={form.whatsappNumber}
                      onChange={(e) => handleFieldChange('whatsappNumber', e.target.value)}
                      placeholder="Optional"
                      aria-invalid={Boolean(errors.whatsappNumber)}
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-[#F5F8FC]/60 border text-[14px] text-[#17263D] tabular-nums focus:bg-white transition-colors ${
                        errors.whatsappNumber
                          ? 'border-[#DC2626]'
                          : 'border-[#082B63]/16 focus:border-[#082B63]'
                      }`}
                    />
                    {errors.whatsappNumber && (
                      <p className="mt-1 text-[12px] text-[#991B1B]">
                        {errors.whatsappNumber}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[13px] font-semibold text-[#082B63] mb-1.5"
                    >
                      Email Address <span className="text-[#991B1B]">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="parent@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-[#F5F8FC]/60 border text-[14px] text-[#17263D] focus:bg-white transition-colors ${
                        errors.email
                          ? 'border-[#DC2626]'
                          : 'border-[#082B63]/16 focus:border-[#082B63]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-[12px] text-[#991B1B]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="applyingClass"
                      className="block text-[13px] font-semibold text-[#082B63] mb-1.5"
                    >
                      Applying for Class <span className="text-[#991B1B]">*</span>
                    </label>
                    <select
                      id="applyingClass"
                      value={form.applyingClass}
                      onChange={(e) => handleFieldChange('applyingClass', e.target.value)}
                      aria-invalid={Boolean(errors.applyingClass)}
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-[#F5F8FC]/60 border text-[14px] text-[#17263D] focus:bg-white transition-colors ${
                        errors.applyingClass
                          ? 'border-[#DC2626]'
                          : 'border-[#082B63]/16 focus:border-[#082B63]'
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
                      <p className="mt-1 text-[12px] text-[#991B1B]">
                        {errors.applyingClass}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="previousSchool"
                    className="block text-[13px] font-semibold text-[#082B63] mb-1.5"
                  >
                    Previous School
                  </label>
                  <input
                    id="previousSchool"
                    type="text"
                    value={form.previousSchool}
                    onChange={(e) => handleFieldChange('previousSchool', e.target.value)}
                    placeholder="Optional"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F5F8FC]/60 border border-[#082B63]/16 focus:border-[#082B63] focus:bg-white text-[14px] text-[#17263D] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-[13px] font-semibold text-[#082B63] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder="Questions about class timings, fees, or campus visits"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F5F8FC]/60 border border-[#082B63]/16 focus:border-[#082B63] focus:bg-white text-[14px] text-[#17263D] transition-colors resize-y"
                  />
                </div>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-[#D8AD38] text-[#082B63] text-[14px] font-semibold hover:bg-[#C49827] hover:-translate-y-0.5 disabled:opacity-60 transition-all duration-150 shadow-[0_4px_14px_rgba(216,173,56,0.28)]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{submitting ? 'Preparing...' : 'Submit Inquiry'}</span>
                  </button>
                  <p className="text-[12px] text-[#4A5B75]">
                    <span className="text-[#991B1B]">*</span> Required fields
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Right: Equal-height Documents + FAQs card */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#082B63]/10 p-6 sm:p-8 shadow-[0_8px_28px_rgba(8,43,99,0.06)] flex flex-col justify-between gap-8">
            <div>
              <h3 className="font-serif font-bold text-[24px] text-[#082B63] mb-4">
                Required Documents
              </h3>
              <ul className="space-y-3 border-t border-[#082B63]/10 pt-4">
                {REQUIRED_DOCUMENTS.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-start gap-2.5 text-[14px] leading-[1.58] text-[#33445E]"
                  >
                    <Check
                      className="h-4 w-4 text-[#8F6B0E] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-serif font-bold text-[24px] text-[#082B63] mb-3">
                Frequently Asked Questions
              </h3>
              <div className="divide-y divide-[#082B63]/10 border-y border-[#082B63]/10">
                {ADMISSION_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={faq.question}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full py-3.5 flex items-center justify-between gap-4 text-left text-[14px] font-semibold text-[#082B63] hover:text-[#123F85] transition-colors"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#8F6B0E] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-3.5 text-[13.5px] leading-[1.65] text-[#4A5B75]">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
