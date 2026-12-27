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

  if (!values.email.trim()) {
    errors.email = 'Please enter an email address.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.applyingClass.trim()) {
    errors.applyingClass = 'Please select the class you are applying for.';
  }

  return errors;
}

/**
 * Backend-ready submission adapter.
 * No remote backend is connected by default, so this saves a local browser draft
 * and returns `mode: 'local-draft'` so the UI communicates honestly without
 * claiming that an application was delivered to a server.
 *
 * To integrate a real endpoint later (REST API, Google Sheets webhook, Formspree,
 * or email service), replace the localStorage logic below with a fetch() call.
 */
export async function submitAdmissionInquiry(
  values: Omit<AdmissionInquiryPayload, 'createdAt'>
): Promise<{
  mode: 'local-draft' | 'remote';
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

  // Persist locally so the parent can revisit or copy their prepared inquiry
  try {
    const existingRaw = window.localStorage.getItem(STORAGE_KEY);
    const existing = existingRaw ? (JSON.parse(existingRaw) as Array<Record<string, unknown>>) : [];
    const updated = [{ referenceCode, ...payload }, ...existing].slice(0, 10);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // localStorage may be unavailable in restricted contexts; proceed cleanly
  }

  return {
    mode: 'local-draft',
    referenceCode,
    payload,
  };
}

export function formatInquirySummary(
  referenceCode: string,
  payload: AdmissionInquiryPayload
): string {
  return [
    `Winfield School System — Admission Inquiry (${referenceCode})`,
    `Student Name: ${payload.studentName}`,
    `Parent/Guardian: ${payload.parentName}`,
    `Applying for Class: ${payload.applyingClass}`,
    `Contact Number: ${payload.contactNumber}`,
    `WhatsApp Number: ${payload.whatsappNumber || 'Not provided'}`,
    `Email Address: ${payload.email}`,
    `Previous School: ${payload.previousSchool || 'Not specified'}`,
    `Message: ${payload.message || 'None'}`,
  ].join('\n');
}
