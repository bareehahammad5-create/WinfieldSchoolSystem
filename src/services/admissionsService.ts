import { SCHOOL_INFO } from '../data/schoolData';

export interface AdmissionInquiryPayload {
  studentName: string;
  parentName: string;
  contactNumber: string;
  whatsappNumber: string;
  email: string;
  applyingClass: string;
  previousSchool: string;
  message: string;
  createdAt: string;
}

export interface ValidationErrors {
  studentName?: string;
  parentName?: string;
  contactNumber?: string;
  whatsappNumber?: string;
  email?: string;
  applyingClass?: string;
}

export type InquiryDeliveryStatus = 'email-sent' | 'needs-activation' | 'local-fallback';

const STORAGE_KEY = 'winfield_admission_inquiry_drafts_v1';

const PHONE_REGEX = /^[+\d][\d\s\-()]{7,18}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateAdmissionInquiry(
  values: Omit<AdmissionInquiryPayload, 'createdAt'>
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!values.studentName.trim() || values.studentName.trim().length < 2) {
    errors.studentName = 'Please enter the student’s full name.';
  }

  if (!values.parentName.trim() || values.parentName.trim().length < 2) {
    errors.parentName = 'Please enter the parent or guardian’s name.';
  }

  if (!values.contactNumber.trim()) {
    errors.contactNumber = 'Please provide a contact phone number.';
  } else if (!PHONE_REGEX.test(values.contactNumber.trim())) {
    errors.contactNumber = 'Please enter a valid phone number.';
  }

  if (values.whatsappNumber.trim() && !PHONE_REGEX.test(values.whatsappNumber.trim())) {
    errors.whatsappNumber = 'Please enter a valid WhatsApp number or leave it blank.';
  }

  // Email is optional — validate format only if the user provides one
  if (values.email.trim() && !EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address or leave it blank.';
  }

  if (!values.applyingClass.trim()) {
    errors.applyingClass = 'Please select the class you are applying for.';
  }

  return errors;
}

function saveLocalDraft(referenceCode: string, payload: AdmissionInquiryPayload): void {
  try {
    const existingRaw = window.localStorage.getItem(STORAGE_KEY);
    const existing = existingRaw ? (JSON.parse(existingRaw) as Array<Record<string, unknown>>) : [];
    const updated = [{ referenceCode, ...payload }, ...existing].slice(0, 10);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // localStorage may be unavailable in restricted contexts
  }
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SCHOOL_INFO.whatsappE164}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${SCHOOL_INFO.admissionsEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function formatInquirySummary(
  referenceCode: string,
  payload: AdmissionInquiryPayload
): string {
  return [
    `Assalam-o-Alaikum,`,
    `New Admission Inquiry — Winfield School System (${referenceCode})`,
    ``,
    `Student Name: ${payload.studentName}`,
    `Parent/Guardian: ${payload.parentName}`,
    `Applying for Class: ${payload.applyingClass}`,
    `Contact Number: ${payload.contactNumber}`,
    `WhatsApp Number: ${payload.whatsappNumber || 'Not provided'}`,
    `Email Address: ${payload.email || 'Not provided'}`,
    `Previous School: ${payload.previousSchool || 'Not specified'}`,
    `Message: ${payload.message || 'None'}`,
  ].join('\n');
}

/**
 * Sends admission inquiry leads directly to farzoq02@gmail.com using FormSubmit
 * (free, zero-backend email relay compatible with GitHub Pages static hosting).
 * Always saves a local backup draft and returns an honest delivery status so the
 * UI can offer instant WhatsApp (0300 4600509) delivery as well.
 */
export async function submitAdmissionInquiry(
  values: Omit<AdmissionInquiryPayload, 'createdAt'>
): Promise<{
  status: InquiryDeliveryStatus;
  statusMessage: string;
  referenceCode: string;
  payload: AdmissionInquiryPayload;
}> {
  const payload: AdmissionInquiryPayload = {
    ...values,
    studentName: values.studentName.trim(),
    parentName: values.parentName.trim(),
    contactNumber: values.contactNumber.trim(),
    whatsappNumber: values.whatsappNumber.trim(),
    email: values.email.trim(),
    previousSchool: values.previousSchool.trim(),
    message: values.message.trim(),
    createdAt: new Date().toISOString(),
  };

  const referenceCode = `WSS-${Date.now().toString().slice(-6)}`;
  saveLocalDraft(referenceCode, payload);

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${SCHOOL_INFO.admissionsEmail}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `New Admission Inquiry (${referenceCode}) – ${payload.studentName} (${payload.applyingClass})`,
        _template: 'table',
        _captcha: 'false',
        Reference: referenceCode,
        'Student Name': payload.studentName,
        'Parent / Guardian': payload.parentName,
        'Applying for Class': payload.applyingClass,
        'Contact Number': payload.contactNumber,
        'WhatsApp Number': payload.whatsappNumber || 'Not provided',
        'Email Address': payload.email || 'Not provided',
        'Previous School': payload.previousSchool || 'Not specified',
        Message: payload.message || 'None',
        ...(payload.email ? { _replyto: payload.email } : {}),
      }),
    });

    const data = (await response.json().catch(() => null)) as {
      success?: boolean | string;
      message?: string;
    } | null;

    const ok =
      response.ok &&
      (data?.success === true || String(data?.success).toLowerCase() === 'true');

    if (ok) {
      return {
        status: 'email-sent',
        statusMessage: `Your inquiry has been emailed to ${SCHOOL_INFO.admissionsEmail}. For the fastest response, you can also send it directly on WhatsApp (${SCHOOL_INFO.whatsappDisplay}).`,
        referenceCode,
        payload,
      };
    }

    const msg = data?.message ?? '';
    if (msg.toLowerCase().includes('activat')) {
      return {
        status: 'needs-activation',
        statusMessage: `Email delivery to ${SCHOOL_INFO.admissionsEmail} is awaiting one-time inbox activation. Please click Send on WhatsApp below so our office receives your inquiry right away.`,
        referenceCode,
        payload,
      };
    }

    return {
      status: 'local-fallback',
      statusMessage: `We could not confirm email delivery right now. Please click Send on WhatsApp (${SCHOOL_INFO.whatsappDisplay}) below so our admissions team receives your details immediately.`,
      referenceCode,
      payload,
    };
  } catch {
    return {
      status: 'local-fallback',
      statusMessage: `We could not reach the email service from this browser. Please click Send on WhatsApp (${SCHOOL_INFO.whatsappDisplay}) below or use your email app to send this inquiry directly.`,
      referenceCode,
      payload,
    };
  }
}
