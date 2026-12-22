import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Send } from 'lucide-react';

interface AdmissionsSectionProps {
  onToast: (msg: string) => void;
}

interface FormValues {
  studentName: string;
  parentName: string;
  parentPhone: string;
  gradeSelect: string;
  enquiryNotes: string;
}

interface FormErrors {
  studentName?: string;
  parentName?: string;
  parentPhone?: string;
  gradeSelect?: string;
}

const INITIAL_VALUES: FormValues = {
  studentName: '',
  parentName: '',
  parentPhone: '',
  gradeSelect: '',
  enquiryNotes: '',
};

const GRADE_OPTIONS = [
  'Kindergarten (LKG–UKG)',
  'Primary (Classes I–V)',
  'Middle School (Classes VI–VIII)',
  'Secondary (Classes IX–X)',
  'Higher Secondary (Classes XI–XII)',
];

const ADMISSION_STEPS = [
  {
    num: '1',
    title: '01 · Enquiry & Registration',
    desc: 'Submit an online enquiry or visit the school office for the admissions schedule and enrolment form [Office Timing Pending Confirmation].',
  },
  {
    num: '2',
    title: '02 · Campus Visit & Interaction',
    desc: 'Tour our classrooms, science laboratories, and campus grounds accompanied by school faculty.',
  },
  {
    num: '3',
    title: '03 · Document Verification',
    desc: 'Submit required student identity and prior academic transfer records [Document Checklist Pending School Confirmation].',
  },
];

export function AdmissionsSection({ onToast }: AdmissionsSectionProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormValues | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (values.studentName.trim().length < 2) {
      next.studentName = !values.studentName.trim()
        ? 'Student full name is required.'
        : 'Please enter at least 2 characters.';
    }
    if (values.parentName.trim().length < 2) {
      next.parentName = !values.parentName.trim()
        ? 'Parent or guardian name is required.'
        : 'Please enter at least 2 characters.';
    }
    const rawPhone = values.parentPhone.trim();
    const cleanPhone = rawPhone.replace(/[\s\-()]/g, '').replace(/^(\+91|0)/, '');
    if (!rawPhone) {
      next.parentPhone = 'Contact phone number is required.';
    } else if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      next.parentPhone = 'Please enter a valid 10-digit mobile number (e.g. 98400 12345).';
    }
    if (!values.gradeSelect) {
      next.gradeSelect = 'Please select the academic stage / grade.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstKey = Object.keys(validationErrors)[0];
      document.getElementById(firstKey)?.focus();
      return;
    }
    const cleaned = {
      ...values,
      studentName: values.studentName.trim(),
      parentName: values.parentName.trim(),
      parentPhone: values.parentPhone.replace(/\D/g, ''),
      enquiryNotes: values.enquiryNotes.trim(),
    };
    setSubmitted(cleaned);
    onToast('Enquiry Recorded (Prototype Demo Mode): Submission preview logged locally.');
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitted(null);
  };

  return (
    <section id="admissions" className="section-anchor">
      <div className="container">
        <span
          className="section-eyebrow glass-clear"
          style={{ color: '#0284C7' }}
          data-reveal="fade-in"
        >
          07 · Admissions [Intake Dates Pending Confirmation]
        </span>
        <h2 className="section-heading kinetic-heading" data-kinetic-reveal>
          Join the Victory School Family
        </h2>
        <p className="section-lead" data-reveal="fade-up">
          Admissions information covers Kindergarten (LKG &amp; UKG) through Higher Secondary (Class XII). Follow the overview steps below or submit a demonstration enquiry.
        </p>

        <div className="admissions-split">
          {/* Left: 3-Step Roadmap */}
          <div className="admissions-roadmap-card surface-crisp" data-reveal="fade-up">
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--primary)', marginBottom: 12 }}>
              Admission Process Overview
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--secondary)', lineHeight: 1.5 }}>
              Transparent, supportive admissions guidance for prospective students in Chinnalapatti, Dindigul District.
            </p>

            <div className="admission-steps-list">
              <svg className="admissions-connector-svg" viewBox="0 0 4 240" preserveAspectRatio="none" aria-hidden="true">
                <line x1="2" y1="0" x2="2" y2="240" className="admissions-connector-path" id="admissionsConnectorPath" />
              </svg>

              {ADMISSION_STEPS.map((step) => (
                <div key={step.num} className="admission-step-item">
                  <div className="step-badge" aria-hidden="true">{step.num}</div>
                  <div className="step-content">
                    <h4 className="step-title">{step.title}</h4>
                    <p className="step-desc">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Validated Online Admission Enquiry Form */}
          <div className="admissions-form-card glass-frosted" data-reveal="fade-up">
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--primary)', marginBottom: 6 }}>
              Online Admission Enquiry
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--secondary)', marginBottom: 20 }}>
              Complete the form below to test an enquiry submission. [Demo Mode · Office Response Time Pending Confirmation]
            </p>

            {submitted ? (
              <div className="form-status-box" role="status" aria-live="polite">
                <div className="status-badge">
                  <CheckCircle2 size={14} strokeWidth={2.5} aria-hidden="true" />
                  ✓ Preview Mode · Demonstration Only
                </div>
                <h4 className="status-title">Admission Enquiry Received</h4>
                <p className="status-desc">
                  Thank you, <strong>{submitted.parentName}</strong>! We have received your admission enquiry for <strong>{submitted.studentName}</strong> applying for <strong>{submitted.gradeSelect}</strong> (Phone: {submitted.parentPhone}).
                  <br />
                  In a production deployment, this enquiry will be routed directly to the Victory School Admissions Office.
                </p>
                <button type="button" className="btn-reset-form" onClick={handleReset}>
                  <RotateCcw size={14} strokeWidth={2.4} aria-hidden="true" />
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-group-row">
                  <div className="form-field-wrapper">
                    <label htmlFor="studentName" className="form-label">
                      Student Full Name <span className="required-mark" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="studentName"
                      name="studentName"
                      type="text"
                      className="form-input"
                      placeholder="e.g. R. Ananya"
                      value={values.studentName}
                      onChange={handleChange}
                      aria-invalid={errors.studentName ? 'true' : 'false'}
                      aria-describedby={errors.studentName ? 'studentNameError' : undefined}
                      autoComplete="name"
                    />
                    <span
                      id="studentNameError"
                      role="alert"
                      className={`form-error-msg${errors.studentName ? ' visible' : ''}`}
                    >
                      {errors.studentName}
                    </span>
                  </div>

                  <div className="form-field-wrapper">
                    <label htmlFor="parentName" className="form-label">
                      Parent / Guardian Name <span className="required-mark" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="parentName"
                      name="parentName"
                      type="text"
                      className="form-input"
                      placeholder="e.g. S. Ramesh"
                      value={values.parentName}
                      onChange={handleChange}
                      aria-invalid={errors.parentName ? 'true' : 'false'}
                      aria-describedby={errors.parentName ? 'parentNameError' : undefined}
                      autoComplete="name"
                    />
                    <span
                      id="parentNameError"
                      role="alert"
                      className={`form-error-msg${errors.parentName ? ' visible' : ''}`}
                    >
                      {errors.parentName}
                    </span>
                  </div>
                </div>

                <div className="form-group-row">
                  <div className="form-field-wrapper">
                    <label htmlFor="parentPhone" className="form-label">
                      Contact Phone Number <span className="required-mark" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="parentPhone"
                      name="parentPhone"
                      type="tel"
                      inputMode="tel"
                      className="form-input"
                      placeholder="e.g. 98400 12345"
                      value={values.parentPhone}
                      onChange={handleChange}
                      aria-invalid={errors.parentPhone ? 'true' : 'false'}
                      aria-describedby={errors.parentPhone ? 'parentPhoneError' : undefined}
                      autoComplete="tel"
                    />
                    <span
                      id="parentPhoneError"
                      role="alert"
                      className={`form-error-msg${errors.parentPhone ? ' visible' : ''}`}
                    >
                      {errors.parentPhone}
                    </span>
                  </div>

                  <div className="form-field-wrapper">
                    <label htmlFor="gradeSelect" className="form-label">
                      Grade Applying For <span className="required-mark" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="gradeSelect"
                      name="gradeSelect"
                      className="form-select"
                      value={values.gradeSelect}
                      onChange={handleChange}
                      aria-invalid={errors.gradeSelect ? 'true' : 'false'}
                      aria-describedby={errors.gradeSelect ? 'gradeSelectError' : undefined}
                    >
                      <option value="">Select Grade</option>
                      {GRADE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <span
                      id="gradeSelectError"
                      role="alert"
                      className={`form-error-msg${errors.gradeSelect ? ' visible' : ''}`}
                    >
                      {errors.gradeSelect}
                    </span>
                  </div>
                </div>

                <div className="form-group-single">
                  <div className="form-field-wrapper">
                    <label htmlFor="enquiryNotes" className="form-label">
                      Enquiry Notes / Queries <span className="optional-mark">(Optional)</span>
                    </label>
                    <textarea
                      id="enquiryNotes"
                      name="enquiryNotes"
                      rows={3}
                      className="form-textarea"
                      placeholder="Tell us about previous school details, bus transport interest, or general questions..."
                      value={values.enquiryNotes}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  id="admissionsSubmitBtn"
                  className="btn-hero-primary"
                  style={{ width: '100%', minHeight: 48, justifyContent: 'center', marginTop: 6 }}
                >
                  <Send size={15} strokeWidth={2.3} aria-hidden="true" />
                  <span>Submit Admission Enquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
