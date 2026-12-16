import { FormEvent, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Loader2, Mail, MapPin, Phone, Plus } from 'lucide-react';
import {
  ACADEMY_CONTACT,
  ADMISSIONS_FAQS,
  PROGRAMS,
} from '../data/academyData';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';

const EASE = [0.22, 1, 0.36, 1] as const;

interface AdmissionsPageProps {
  initialProgramId: string;
}

type InquiryMode = 'apply' | 'tour' | 'prospectus';

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  statement?: string;
  tourDate?: string;
}

interface SubmittedReceipt {
  referenceId: string;
  mode: InquiryMode;
  fullName: string;
  email: string;
  programTitle: string;
  intakeTerm: string;
  submittedAt: string;
}

const REQUEST_LABELS: Record<InquiryMode, string> = {
  apply: 'admission application',
  tour: 'campus visit booking',
  prospectus: 'fee details request',
};

const MODES: { id: InquiryMode; label: string }[] = [
  { id: 'apply', label: 'Apply for admission' },
  { id: 'tour', label: 'Book a campus visit' },
  { id: 'prospectus', label: 'Request fee details' },
];

function toDateInputValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);
const MIN_TOUR_DATE = toDateInputValue(today);
const DEFAULT_TOUR_DATE = toDateInputValue(tomorrow);

export function AdmissionsPage({ initialProgramId }: AdmissionsPageProps) {
  const [mode, setMode] = useState<InquiryMode>('apply');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [programId, setProgramId] = useState(initialProgramId || PROGRAMS[0].id);
  const [intakeTerm, setIntakeTerm] = useState('Morning Batch (2026–2027)');
  const [aidRequested, setAidRequested] = useState(false);
  const [tourDate, setTourDate] = useState(DEFAULT_TOUR_DATE);
  const [statement, setStatement] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    ADMISSIONS_FAQS[0].id
  );

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      next.fullName = 'Please enter the student full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7) {
      next.phone =
        'Please enter a valid mobile or phone number (at least 7 digits).';
    }
    if (mode === 'apply' && statement.trim().length < 20) {
      next.statement =
        'Please mention the previous class, school, or board marks (at least 20 characters).';
    }
    if (mode === 'tour') {
      if (!tourDate) {
        next.tourDate = 'Please select a preferred campus visit date.';
      } else if (tourDate < MIN_TOUR_DATE) {
        next.tourDate = 'Please choose today or a later date.';
      }
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitError(null);
      return;
    }

    const chosenProgram =
      PROGRAMS.find((p) => p.id === programId) ?? PROGRAMS[0];
    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/admissions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          mode,
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          programId: chosenProgram.id,
          programCode: chosenProgram.code,
          programTitle: chosenProgram.title,
          intakeTerm,
          aidRequested: mode === 'apply' ? aidRequested : false,
          tourDate: mode === 'tour' ? tourDate : '',
          statement: statement.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        setSubmitError(
          typeof data.error === 'string'
            ? data.error
            : 'Unable to submit your request right now. Please try again.'
        );
        return;
      }

      setReceipt({
        referenceId: data.referenceId,
        mode,
        fullName: fullName.trim(),
        email: email.trim(),
        programTitle: chosenProgram.title,
        intakeTerm,
        submittedAt:
          data.submittedAt ||
          new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          }),
      });
    } catch {
      setSubmitError(
        'Connection error while submitting your request. Please check your network and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setReceipt(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setStatement('');
    setErrors({});
    setSubmitError(null);
  };

  const inputClass = (hasError?: boolean) =>
    `mt-1 w-full border-0 border-b bg-transparent px-0 py-2.5 text-sm text-ink transition-colors placeholder:text-muted/60 focus:border-pen ${
      hasError ? 'border-[#b3261e]' : 'border-ink/30'
    }`;

  const submitLabel =
    mode === 'apply'
      ? 'Submit admission application'
      : mode === 'tour'
        ? 'Confirm campus visit'
        : 'Request fee details';

  return (
    <div className="mx-auto max-w-[1200px] px-5 pb-16 sm:px-8">
      <PageHeader
        title="Admissions"
        deck="Apply for Matric or Intermediate, book a visit to the Baghbanpura campus, or ask the desk for the fee sheet."
        meta={[
          { label: 'Session', value: '2026–27' },
          { label: 'Intakes', value: 'April and August' },
          { label: 'Reply time', value: 'One working day' },
        ]}
      />

      <section className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <Reveal>
            <div className="relative border-2 border-ink bg-sheet shadow-[8px_8px_0_0_#152238]">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-6 hidden w-px bg-pen/40 sm:block"
              />

              <div className="px-5 py-6 sm:px-8 sm:py-8 sm:pl-12">
                <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-ink pb-4">
                  <div>
                    <p className="file-line text-pen">Form A-1 / Admissions</p>
                    <h2 className="mt-2 font-poster text-[clamp(1.6rem,3vw,2.35rem)]">
                      Application for admission
                    </h2>
                  </div>
                  <p className="font-mono text-[10px] leading-relaxed text-muted">
                    Session 2026–27
                    <br />
                    BISE Lahore
                  </p>
                </div>

                <p className="mt-4 max-w-[56ch] text-xs leading-relaxed text-muted">
                  One form for all three requests. Choose an option below and
                  the desk will reply within one working day. Fields marked{' '}
                  <span className="font-semibold text-pen">*</span> are needed
                  to place a student.
                </p>

                <div
                  role="tablist"
                  aria-label="Admissions request type"
                  className="mt-6 grid grid-cols-1 border-y border-ink/20 sm:grid-cols-3"
                >
                  {MODES.map((item) => {
                    const active = mode === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          setMode(item.id);
                          setErrors({});
                          setSubmitError(null);
                        }}
                        className={`cursor-pointer border-b-2 px-1 py-3 text-left text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors sm:px-3 sm:text-center ${
                          active
                            ? 'border-pen text-pen'
                            : 'border-transparent text-muted hover:text-ink'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                {receipt ? (
                  <motion.div
                    role="status"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="mt-6"
                  >
                    <div className="flex flex-col gap-5 border-b-2 border-ink pb-5 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="file-line text-pen">
                          Received / {receipt.referenceId}
                        </p>
                        <h3 className="mt-2 font-poster text-[clamp(1.7rem,3vw,2.4rem)]">
                          Thank you, {receipt.fullName}.
                        </h3>
                        <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-ink-soft">
                          Your {REQUEST_LABELS[receipt.mode]} has been received.
                          The admissions coordinator will check the details and
                          contact you at{' '}
                          <span className="font-mono text-[13px] text-ink">
                            {receipt.email}
                          </span>{' '}
                          within one working day.
                        </p>
                      </div>

                      <motion.span
                        initial={{ scale: 0.7, opacity: 0, rotate: -12 }}
                        animate={{ scale: 1, opacity: 1, rotate: -6 }}
                        transition={{
                          type: 'spring',
                          stiffness: 300,
                          damping: 18,
                          delay: 0.12,
                        }}
                        className="stamp inline-block shrink-0 self-start px-3 py-2 text-[10px] leading-relaxed sm:self-auto"
                      >
                        Received
                        <br />
                        {receipt.submittedAt}
                      </motion.span>
                    </div>

                    <dl className="mt-5 grid gap-x-6 gap-y-4 border-b border-rule pb-5 sm:grid-cols-2">
                      {[
                        { label: 'Reference', value: receipt.referenceId },
                        { label: 'Submitted', value: receipt.submittedAt },
                        { label: 'Program', value: receipt.programTitle },
                        { label: 'Shift / session', value: receipt.intakeTerm },
                      ].map((row) => (
                        <div key={row.label}>
                          <dt className="file-line text-muted">{row.label}</dt>
                          <dd className="mt-1 font-mono text-[13px] font-medium text-ink">
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <p className="max-w-[38ch] text-[11px] leading-relaxed text-muted">
                        Keep the reference number. Quote it when you call the
                        desk or visit the campus.
                      </p>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="cursor-pointer border border-ink px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-ink hover:text-sheet"
                      >
                        Submit another request
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6">
                    <fieldset>
                      <legend className="flex w-full items-baseline gap-3 border-b border-rule pb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
                        <span className="font-mono text-pen">01</span>
                        Student
                      </legend>

                      <div className="mt-4 grid gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="adm-name"
                            className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-muted"
                          >
                            Student full name{' '}
                            <span className="text-pen">*</span>
                          </label>
                          <input
                            id="adm-name"
                            type="text"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="e.g. Zainab Ali"
                            aria-invalid={Boolean(errors.fullName)}
                            aria-describedby={
                              errors.fullName ? 'adm-name-error' : undefined
                            }
                            className={inputClass(Boolean(errors.fullName))}
                          />
                          {errors.fullName && (
                            <p
                              id="adm-name-error"
                              className="mt-1.5 text-xs leading-relaxed text-[#b3261e]"
                            >
                              {errors.fullName}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="adm-email"
                            className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-muted"
                          >
                            Email address <span className="text-pen">*</span>
                          </label>
                          <input
                            id="adm-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="student@example.com"
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={
                              errors.email ? 'adm-email-error' : undefined
                            }
                            className={inputClass(Boolean(errors.email))}
                          />
                          {errors.email && (
                            <p
                              id="adm-email-error"
                              className="mt-1.5 text-xs leading-relaxed text-[#b3261e]"
                            >
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="adm-phone"
                            className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-muted"
                          >
                            Mobile / WhatsApp <span className="text-pen">*</span>
                          </label>
                          <input
                            id="adm-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="0300-4128950"
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={
                              errors.phone ? 'adm-phone-error' : undefined
                            }
                            className={inputClass(Boolean(errors.phone))}
                          />
                          {errors.phone && (
                            <p
                              id="adm-phone-error"
                              className="mt-1.5 text-xs leading-relaxed text-[#b3261e]"
                            >
                              {errors.phone}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="adm-intake"
                            className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-muted"
                          >
                            Preferred shift
                          </label>
                          <select
                            id="adm-intake"
                            value={intakeTerm}
                            onChange={(e) => setIntakeTerm(e.target.value)}
                            className={`${inputClass()} cursor-pointer`}
                          >
                            <option value="Morning Batch (2026–2027)">
                              Morning, 08:30–13:30
                            </option>
                            <option value="Evening Coaching (2026–2027)">
                              Evening, 15:30–19:30
                            </option>
                          </select>
                        </div>
                      </div>
                    </fieldset>

                    <fieldset className="mt-7">
                      <legend className="flex w-full items-baseline gap-3 border-b border-rule pb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
                        <span className="font-mono text-pen">02</span>
                        Program
                      </legend>

                      <div className="mt-4 grid gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="adm-program"
                            className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-muted"
                          >
                            Matric or Inter program{' '}
                            <span className="text-pen">*</span>
                          </label>
                          <select
                            id="adm-program"
                            value={programId}
                            onChange={(e) => setProgramId(e.target.value)}
                            className={`${inputClass()} cursor-pointer`}
                          >
                            {PROGRAMS.map((program) => (
                              <option key={program.id} value={program.id}>
                                {program.code} / {program.title}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="flex items-end">
                          <p className="pb-2.5 text-[11px] leading-relaxed text-muted">
                            The selected program follows the BISE Lahore
                            syllabus and the Saturday test routine.
                          </p>
                        </div>
                      </div>

                      <AnimatePresence initial={false}>
                        {mode === 'tour' && (
                          <motion.div
                            key="tour-date"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <div className="mt-5 max-w-xs">
                              <label
                                htmlFor="adm-tour-date"
                                className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-muted"
                              >
                                Preferred visit date{' '}
                                <span className="text-pen">*</span>
                              </label>
                              <input
                                id="adm-tour-date"
                                type="date"
                                value={tourDate}
                                min={MIN_TOUR_DATE}
                                onChange={(e) => setTourDate(e.target.value)}
                                aria-invalid={Boolean(errors.tourDate)}
                                aria-describedby={
                                  errors.tourDate
                                    ? 'adm-tour-date-error'
                                    : undefined
                                }
                                className={inputClass(Boolean(errors.tourDate))}
                              />
                              {errors.tourDate && (
                                <p
                                  id="adm-tour-date-error"
                                  className="mt-1.5 text-xs leading-relaxed text-[#b3261e]"
                                >
                                  {errors.tourDate}
                                </p>
                              )}
                              <p className="mt-2 text-[11px] leading-relaxed text-muted">
                                Visits run Monday to Saturday, 10:00–17:00.
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </fieldset>

                    <fieldset className="mt-7">
                      <legend className="flex w-full items-baseline gap-3 border-b border-rule pb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
                        <span className="font-mono text-pen">03</span>
                        Record and notes
                      </legend>

                      <div className="mt-4">
                        <label
                          htmlFor="adm-statement"
                          className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-muted"
                        >
                          {mode === 'apply'
                            ? 'Previous school, class and obtained marks'
                            : 'Subjects or batch questions (optional)'}
                          {mode === 'apply' && (
                            <span className="text-pen"> *</span>
                          )}
                        </label>
                        <textarea
                          id="adm-statement"
                          rows={4}
                          value={statement}
                          onChange={(e) => setStatement(e.target.value)}
                          placeholder={
                            mode === 'apply'
                              ? 'Mention the previous school or college, Class 8 or Matric marks, and whether the student is joining Part I or Part II.'
                              : 'Let us know the preferred timing or any subject question.'
                          }
                          aria-invalid={Boolean(errors.statement)}
                          aria-describedby={
                            errors.statement ? 'adm-statement-error' : undefined
                          }
                          className={`${inputClass(Boolean(errors.statement))} resize-y leading-relaxed`}
                        />
                        {errors.statement && (
                          <p
                            id="adm-statement-error"
                            className="mt-1.5 text-xs leading-relaxed text-[#b3261e]"
                          >
                            {errors.statement}
                          </p>
                        )}
                      </div>

                      <AnimatePresence initial={false}>
                        {mode === 'apply' && (
                          <motion.div
                            key="aid-request"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <label className="mt-4 flex cursor-pointer items-start gap-3 border-t border-rule pt-4">
                              <input
                                type="checkbox"
                                checked={aidRequested}
                                onChange={(e) =>
                                  setAidRequested(e.target.checked)
                                }
                                className="mt-0.5 h-4 w-4 cursor-pointer accent-pen"
                              />
                              <span className="text-xs leading-relaxed text-muted">
                                Consider a merit scholarship or sibling fee
                                concession. Discounts of 25%–75% are confirmed
                                after the mark sheet is checked.
                              </span>
                            </label>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </fieldset>

                    {submitError && (
                      <div
                        role="alert"
                        className="mt-6 border-l-2 border-[#b3261e] bg-[#fdf1f0] px-4 py-3 text-xs leading-relaxed text-[#b3261e]"
                      >
                        {submitError}
                      </div>
                    )}

                    <div className="mt-7 flex flex-col gap-4 border-t-2 border-ink pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <p className="max-w-[34ch] text-[11px] leading-relaxed text-muted">
                        The desk replies within one working day. No fee is
                        collected through this form.
                      </p>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex cursor-pointer items-center justify-center gap-2 bg-pen px-5 py-3.5 text-sm font-semibold text-sheet transition-colors hover:bg-pen-deep disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {isSubmitting && (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        )}
                        {isSubmitting ? 'Submitting…' : submitLabel}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>

        <aside className="space-y-9 lg:col-span-5">
          <Reveal delay={0.05}>
            <section className="border-2 border-ink bg-sheet p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4 border-b border-ink pb-3">
                <h2 className="font-poster text-xl">Batch dates</h2>
                <span className="file-line shrink-0 text-pen">2026–27</span>
              </div>
              <dl className="mt-1">
                {[
                  { label: 'Matric 9th and 10th', value: 'April & August' },
                  { label: 'Inter 1st Year', value: 'August 2026' },
                  { label: 'Inter 2nd Year', value: 'May & August' },
                  { label: 'Marked test', value: 'Every Saturday' },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-4 border-b border-rule py-3 last:border-b-0"
                  >
                    <dt className="text-sm text-ink-soft">{row.label}</dt>
                    <dd className="shrink-0 font-mono text-xs font-medium text-ink">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </Reveal>

          <Reveal delay={0.1}>
            <section className="border-t-2 border-ink pt-4">
              <p className="file-line text-muted">The desk</p>
              <h2 className="mt-2 font-poster text-2xl">
                Baghbanpura campus.
              </h2>
              <address className="mt-4 space-y-3 text-sm not-italic leading-relaxed text-ink-soft">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-pen" />
                  <span>{ACADEMY_CONTACT.address}</span>
                </p>
                <p className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-pen" />
                  <span className="font-mono text-[13px] text-ink">
                    {ACADEMY_CONTACT.phone}
                    <br />
                    {ACADEMY_CONTACT.mobile}
                  </span>
                </p>
                <p className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-pen" />
                  <span className="break-all font-mono text-[13px] text-ink">
                    {ACADEMY_CONTACT.email}
                  </span>
                </p>
              </address>
              <p className="mt-4 text-xs leading-relaxed text-muted">
                {ACADEMY_CONTACT.hours}
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.15}>
            <section className="border-t-2 border-ink pt-4">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-poster text-2xl">Questions, answered.</h2>
                <span className="file-line shrink-0 text-muted">Q1–Q4</span>
              </div>

              <div className="mt-4 border-t border-rule">
                {ADMISSIONS_FAQS.map((faq, index) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id} className="border-b border-rule">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenFaqId(isOpen ? null : faq.id)
                        }
                        className="flex w-full cursor-pointer items-start justify-between gap-4 py-4 text-left"
                      >
                        <span className="flex gap-3">
                          <span className="mt-0.5 font-mono text-[11px] font-medium text-pen">
                            Q{index + 1}
                          </span>
                          <span className="text-sm font-semibold leading-snug text-ink">
                            {faq.question}
                          </span>
                        </span>
                        <Plus
                          className={`mt-0.5 h-4 w-4 shrink-0 text-pen transition-transform duration-200 ${
                            isOpen ? 'rotate-45' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key="answer"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <p className="pb-4 pl-8 text-sm leading-relaxed text-muted">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </section>
          </Reveal>
        </aside>
      </section>
    </div>
  );
}
