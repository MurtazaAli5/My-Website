import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ANCILLARY_FEES,
  PROGRAMS,
  SCHOLARSHIP_TIERS,
} from '../data/academyData';
import { PageHeader } from '../components/PageHeader';

const EASE = [0.22, 1, 0.36, 1] as const;

interface FeesPageProps {
  initialProgramId: string;
  onApplyWithProgram: (programId: string) => void;
}

type PaymentPlan = 'monthly' | 'quarterly' | 'annual';

export function FeesPage({ initialProgramId, onApplyWithProgram }: FeesPageProps) {
  const [selectedProgramId, setSelectedProgramId] = useState<string>(
    initialProgramId || PROGRAMS[0].id
  );
  const [scholarshipId, setScholarshipId] = useState<string>('standard');
  const [paymentPlan, setPaymentPlan] = useState<PaymentPlan>('monthly');
  const [includeTestNotes, setIncludeTestNotes] = useState<boolean>(true);

  const selectedProgram = useMemo(
    () => PROGRAMS.find((p) => p.id === selectedProgramId) ?? PROGRAMS[0],
    [selectedProgramId]
  );

  const selectedScholarship = useMemo(
    () =>
      SCHOLARSHIP_TIERS.find((s) => s.id === scholarshipId) ??
      SCHOLARSHIP_TIERS[0],
    [scholarshipId]
  );

  const calculation = useMemo(() => {
    const monthlyBase = selectedProgram.monthlyFee;
    const concessionSavings = Math.round(
      monthlyBase * selectedScholarship.discountRate
    );
    const discountedMonthly = monthlyBase - concessionSavings;
    const annualAdvanceDiscount =
      paymentPlan === 'annual' ? Math.round(discountedMonthly * 12 * 0.05) : 0;
    const testNotesMonthly = includeTestNotes ? 400 : 0;

    const netMonthly = discountedMonthly + testNotesMonthly;
    const netAnnual =
      discountedMonthly * 12 - annualAdvanceDiscount + testNotesMonthly * 12;

    let dueLabel = 'Monthly tuition payable';
    let dueAmount = netMonthly;
    if (paymentPlan === 'quarterly') {
      dueLabel = 'Quarterly installment, three months';
      dueAmount = netMonthly * 3;
    } else if (paymentPlan === 'annual') {
      dueLabel = 'Annual payment, 5% advance discount';
      dueAmount = netAnnual;
    }

    return {
      monthlyBase,
      concessionSavings,
      testNotesMonthly,
      netMonthly,
      admissionFee: selectedProgram.admissionFee,
      dueLabel,
      dueAmount,
    };
  }, [selectedProgram, selectedScholarship, paymentPlan, includeTestNotes]);

  return (
    <div className="mx-auto max-w-[1200px] px-5 pb-16 sm:px-8">
      <PageHeader
        title="Fees"
        deck="Monthly tuition, admission, and annual totals for every program. Select a row to carry it into the estimator."
        meta={[
          { label: 'Session', value: '2026–27' },
          { label: 'Currency', value: 'Pakistani rupees' },
          { label: 'Billing', value: 'Monthly' },
        ]}
      />

      <section className="mt-10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-poster text-[clamp(1.75rem,3.5vw,2.5rem)]">
            The fee schedule.
          </h2>
          <p className="text-xs text-muted">
            Select a row to estimate concessions.
          </p>
        </div>

        <div className="mt-5 overflow-x-auto border-t-2 border-ink">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-ink">
                <th
                  scope="col"
                  className="px-4 py-3 text-[11px] font-medium text-muted"
                >
                  Code
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 text-[11px] font-medium text-muted"
                >
                  Program
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 text-[11px] font-medium text-muted"
                >
                  Level
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 text-right text-[11px] font-medium text-muted"
                >
                  Monthly
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 text-right text-[11px] font-medium text-muted"
                >
                  Admission
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 text-right text-[11px] font-medium text-muted"
                >
                  Annual
                </th>
              </tr>
            </thead>
            <tbody>
              {PROGRAMS.map((program) => {
                const isSelected = program.id === selectedProgramId;
                return (
                  <tr
                    key={program.id}
                    onClick={() => setSelectedProgramId(program.id)}
                    className={`cursor-pointer border-b border-rule transition-colors ${
                      isSelected ? 'bg-highlight/25' : 'hover:bg-sheet'
                    }`}
                  >
                    <td className="whitespace-nowrap px-4 py-4 font-mono text-[11px] font-medium text-pen">
                      <span className="inline-flex items-center gap-2">
                        {isSelected && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 bg-pen"
                          />
                        )}
                        {program.code}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <button
                        type="button"
                        onClick={() => setSelectedProgramId(program.id)}
                        className={`cursor-pointer text-left text-sm font-semibold transition-colors ${
                          isSelected
                            ? 'text-ink'
                            : 'text-ink hover:text-pen'
                        }`}
                      >
                        {program.title}
                      </button>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-xs text-muted">
                      {program.level}
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-right font-mono text-sm font-medium text-ink">
                      Rs. {program.monthlyFee.toLocaleString()}
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-right font-mono text-sm text-muted">
                      Rs. {program.admissionFee.toLocaleString()}
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-right font-mono text-sm text-ink-soft">
                      Rs. {program.annualFee.toLocaleString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted">
          All amounts are in Pakistani rupees. Annual totals are twelve monthly
          payments at the published rate.
        </p>
      </section>

      <section className="mt-14 grid items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="font-poster text-[clamp(1.75rem,3.5vw,2.5rem)]">
            Estimate the monthly fee.
          </h2>
          <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-ink-soft">
            Choose a program, a concession, and a payment cycle. The estimate
            appears on the slip.
          </p>

          <div className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="calc-program"
                className="mb-2 block text-xs font-semibold text-ink"
              >
                Program
              </label>
              <select
                id="calc-program"
                value={selectedProgramId}
                onChange={(e) => setSelectedProgramId(e.target.value)}
                className="w-full cursor-pointer border border-ink/25 bg-sheet px-3.5 py-3 text-sm text-ink focus:border-pen"
              >
                {PROGRAMS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.code} / {p.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="calc-aid"
                className="mb-2 block text-xs font-semibold text-ink"
              >
                Merit or sibling concession
              </label>
              <select
                id="calc-aid"
                value={scholarshipId}
                onChange={(e) => setScholarshipId(e.target.value)}
                className="w-full cursor-pointer border border-ink/25 bg-sheet px-3.5 py-3 text-sm text-ink focus:border-pen"
              >
                {SCHOLARSHIP_TIERS.map((tier) => (
                  <option key={tier.id} value={tier.id}>
                    {tier.label}
                  </option>
                ))}
              </select>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {selectedScholarship.criteria}
              </p>
            </div>

            <fieldset>
              <legend className="mb-2 block text-xs font-semibold text-ink">
                Payment cycle
              </legend>
              <div className="grid grid-cols-1 gap-1 border border-ink/25 bg-sheet p-1 sm:grid-cols-3">
                {[
                  { id: 'monthly' as PaymentPlan, label: 'Monthly' },
                  { id: 'quarterly' as PaymentPlan, label: 'Quarterly' },
                  {
                    id: 'annual' as PaymentPlan,
                    label: 'Annual, 5% off',
                  },
                ].map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setPaymentPlan(plan.id)}
                    aria-pressed={paymentPlan === plan.id}
                    className={`cursor-pointer px-3 py-2.5 text-xs font-semibold transition-colors ${
                      paymentPlan === plan.id
                        ? 'bg-ink text-sheet'
                        : 'text-muted hover:bg-ink/5 hover:text-ink'
                    }`}
                  >
                    {plan.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="border-t border-rule pt-4">
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={includeTestNotes}
                  onChange={(e) => setIncludeTestNotes(e.target.checked)}
                  className="mt-0.5 h-4 w-4 cursor-pointer accent-pen"
                />
                <span className="text-sm leading-relaxed text-ink-soft">
                  Include the weekly test and printed notes series{' '}
                  <span className="font-mono text-xs text-muted">
                    +Rs. 400 per month
                  </span>
                </span>
              </label>
            </div>
          </div>
        </div>

        <aside className="relative lg:col-span-5 lg:sticky lg:top-24">
          <div className="relative border-2 border-ink bg-sheet shadow-[7px_7px_0_0_#152238]">
            <div className="absolute -top-3 right-5 rotate-3 bg-sheet px-2 py-1">
              <span className="stamp inline-block px-2 py-1 text-[9px]">
                Estimate
              </span>
            </div>

            <div className="border-b border-dashed border-ink/30 px-5 py-5 sm:px-6">
              <p className="text-[11px] text-muted">
                Fee estimate / Session 2026–27
              </p>
              <h3 className="mt-2 font-poster text-2xl">
                {selectedProgram.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {selectedScholarship.label}
              </p>
            </div>

            <dl className="space-y-2 border-b border-dashed border-ink/30 px-5 py-4 text-sm sm:px-6">
              <div className="flex justify-between gap-4">
                <dt className="text-ink-soft">Standard monthly tuition</dt>
                <dd className="font-mono text-ink">
                  Rs. {calculation.monthlyBase.toLocaleString()}
                </dd>
              </div>
              {calculation.concessionSavings > 0 && (
                <div className="flex justify-between gap-4 text-pen">
                  <dt>Concession</dt>
                  <dd className="font-mono font-semibold">
                    −Rs. {calculation.concessionSavings.toLocaleString()}
                  </dd>
                </div>
              )}
              {calculation.testNotesMonthly > 0 && (
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-soft">Test and notes series</dt>
                  <dd className="font-mono text-ink">
                    Rs. {calculation.testNotesMonthly.toLocaleString()}
                  </dd>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <dt className="text-ink-soft">One-time admission</dt>
                <dd className="font-mono text-ink">
                  Rs. {calculation.admissionFee.toLocaleString()}
                </dd>
              </div>
            </dl>

            <div className="px-5 py-5 sm:px-6">
              <p className="text-xs text-muted">{calculation.dueLabel}</p>
              <div className="relative mt-1 h-11 overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.p
                    key={calculation.dueAmount}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.22, ease: EASE }}
                    className="font-mono text-[2rem] font-semibold tracking-tight text-ink"
                  >
                    Rs. {calculation.dueAmount.toLocaleString()}
                  </motion.p>
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={() => onApplyWithProgram(selectedProgram.id)}
                className="mt-4 w-full cursor-pointer bg-pen px-5 py-3.5 text-sm font-semibold text-sheet transition-colors hover:bg-pen-deep"
              >
                Apply with this program
              </button>
              <p className="mt-3 text-[11px] leading-relaxed text-muted">
                This is an estimate. The admissions desk confirms the final fee
                after the mark sheet is checked.
              </p>
            </div>
          </div>
        </aside>
      </section>

      <section className="mt-14">
        <h2 className="font-poster text-[clamp(1.75rem,3.5vw,2.5rem)]">
          Other charges.
        </h2>
        <div className="mt-5 border-t-2 border-ink">
          {ANCILLARY_FEES.map((fee) => (
            <div
              key={fee.item}
              className="flex flex-col gap-3 border-b border-rule py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-8"
            >
              <div>
                <p className="text-sm font-semibold text-ink">{fee.item}</p>
                <p className="mt-1 max-w-[60ch] text-xs leading-relaxed text-muted">
                  {fee.notes}
                </p>
              </div>
              <div className="shrink-0 sm:text-right">
                <p className="font-mono text-sm font-medium text-ink">
                  {fee.amount}
                </p>
                <p className="mt-0.5 text-xs text-muted">{fee.frequency}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted">
          All amounts are in Pakistani rupees. The weekly test and notes series
          is optional.
        </p>
      </section>
    </div>
  );
}
