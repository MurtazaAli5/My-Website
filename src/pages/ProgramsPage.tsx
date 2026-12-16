import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { PROGRAMS, ProgramLevel } from '../data/academyData';
import { PageHeader } from '../components/PageHeader';

const EASE = [0.22, 1, 0.36, 1] as const;

interface ProgramsPageProps {
  selectedProgramId: string | null;
  onCloseProgramModal: () => void;
  onOpenProgramModal: (programId: string) => void;
  onApplyForProgram: (programId: string) => void;
  onEstimateFeeForProgram: (programId: string) => void;
}

const LEVELS: { id: 'All' | ProgramLevel; label: string; count: number }[] = [
  { id: 'All', label: 'All programs', count: PROGRAMS.length },
  {
    id: 'Matric',
    label: 'Matric',
    count: PROGRAMS.filter((p) => p.level === 'Matric').length,
  },
  {
    id: 'Inter',
    label: 'Inter',
    count: PROGRAMS.filter((p) => p.level === 'Inter').length,
  },
];

export function ProgramsPage({
  selectedProgramId,
  onCloseProgramModal,
  onOpenProgramModal,
  onApplyForProgram,
  onEstimateFeeForProgram,
}: ProgramsPageProps) {
  const [levelFilter, setLevelFilter] = useState<'All' | ProgramLevel>('All');

  const filteredPrograms = useMemo(
    () =>
      levelFilter === 'All'
        ? PROGRAMS
        : PROGRAMS.filter((p) => p.level === levelFilter),
    [levelFilter]
  );

  const activeModalProgram = useMemo(
    () => PROGRAMS.find((p) => p.id === selectedProgramId) ?? null,
    [selectedProgramId]
  );

  useEffect(() => {
    if (!activeModalProgram) {
      return;
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [activeModalProgram]);

  return (
    <div className="mx-auto max-w-[1200px] px-5 pb-16 sm:px-8">
      <PageHeader
        title="Programs"
        deck="Six BISE Lahore programs for Matric and Inter. Open any row for the subject list, shift, batch size, and fee."
        meta={[
          { label: 'Session', value: '2026–27' },
          { label: 'Board', value: 'BISE Lahore' },
          { label: 'Shifts', value: 'Morning and evening' },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule py-4">
        <div className="flex flex-wrap gap-6">
          {LEVELS.map((level) => {
            const active = levelFilter === level.id;
            return (
              <button
                key={level.id}
                type="button"
                onClick={() => setLevelFilter(level.id)}
                className={`cursor-pointer border-b-2 pb-1 text-sm font-semibold transition-colors ${
                  active
                    ? 'border-pen text-pen'
                    : 'border-transparent text-muted hover:text-ink'
                }`}
              >
                {level.label}
                <span className="ml-1.5 font-mono text-[11px] font-normal">
                  {level.count}
                </span>
              </button>
            );
          })}
        </div>
        <p className="text-xs text-muted">
          Select a row for subjects and fees.
        </p>
      </div>

      <div className="mt-2">
        <div
          aria-hidden="true"
          className="hidden grid-cols-12 gap-4 border-b border-ink py-3 text-[11px] font-medium text-muted sm:grid"
        >
          <span className="col-span-2">Code</span>
          <span className="col-span-5">Program</span>
          <span className="col-span-2">Level</span>
          <span className="col-span-2 text-right">Monthly fee</span>
          <span className="col-span-1" />
        </div>

        {filteredPrograms.map((program) => (
          <button
            key={program.id}
            type="button"
            onClick={() => onOpenProgramModal(program.id)}
            aria-haspopup="dialog"
            className="group grid w-full grid-cols-1 gap-2 border-b border-rule py-5 text-left transition-colors hover:bg-sheet/70 sm:grid-cols-12 sm:items-center sm:gap-4"
          >
            <span className="font-mono text-[11px] font-medium text-pen sm:col-span-2">
              {program.code}
            </span>
            <span className="sm:col-span-5">
              <span className="block text-lg font-semibold text-ink transition-colors group-hover:text-pen sm:text-xl">
                {program.title}
              </span>
              <span className="mt-1 line-clamp-2 block max-w-[52ch] text-sm leading-relaxed text-muted">
                {program.summary}
              </span>
            </span>
            <span className="text-xs leading-relaxed text-muted sm:col-span-2">
              {program.level}
              <br />
              {program.format}
            </span>
            <span className="font-mono text-sm text-ink sm:col-span-2 sm:text-right">
              Rs. {program.monthlyFee.toLocaleString()}
              <span className="block font-sans text-[11px] text-muted">
                per month
              </span>
            </span>
            <span className="text-xs font-semibold text-pen sm:col-span-1 sm:text-right">
              Open
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {activeModalProgram && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="program-dialog-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-3 sm:p-6"
            onClick={onCloseProgramModal}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <motion.div
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border-2 border-ink bg-sheet shadow-[8px_8px_0_0_#152238]"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.28, ease: EASE }}
            >
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-6 hidden w-px bg-pen/40 sm:block"
              />

              <div className="px-5 py-6 sm:py-8 sm:pl-12 sm:pr-8">
                <div className="flex items-start justify-between gap-4 border-b-2 border-ink pb-5">
                  <div>
                    <p className="font-mono text-[11px] font-medium text-pen">
                      {activeModalProgram.code}
                    </p>
                    <h2
                      id="program-dialog-title"
                      className="mt-2 font-poster text-[clamp(1.75rem,4vw,2.75rem)]"
                    >
                      {activeModalProgram.title}
                    </h2>
                    <p className="mt-3 text-[13px] leading-relaxed text-muted">
                      {activeModalProgram.credential}
                      <br />
                      {activeModalProgram.duration} / {activeModalProgram.format}{' '}
                      / Batch cap: {activeModalProgram.cohortSize} students
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onCloseProgramModal}
                    aria-label="Close program details"
                    autoFocus
                    className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-ink/25 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-sheet"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-semibold text-ink">
                      Admission requirement
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {activeModalProgram.prerequisites}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-ink">
                      Academic pathway
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {activeModalProgram.outcomes}
                    </p>
                  </div>
                </div>

                <div className="mt-7">
                  <h3 className="text-xs font-semibold text-ink">
                    BISE Lahore subject breakdown
                  </h3>
                  <div className="mt-3 grid gap-6 sm:grid-cols-2">
                    {activeModalProgram.syllabus.map((block) => (
                      <div
                        key={block.term}
                        className="border-t-2 border-ink pt-3"
                      >
                        <p className="text-sm font-semibold text-pen">
                          {block.term}
                        </p>
                        <ul className="mt-2">
                          {block.courses.map((course) => (
                            <li
                              key={course}
                              className="flex gap-2.5 border-b border-rule-soft py-2 text-[13px] leading-snug text-ink-soft last:border-b-0"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-pen"
                              />
                              {course}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-4 border-t-2 border-ink pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-relaxed text-muted">
                    Monthly tuition{' '}
                    <span className="font-mono text-sm font-semibold text-ink">
                      Rs. {activeModalProgram.monthlyFee.toLocaleString()}
                    </span>
                    <br />
                    One-time admission{' '}
                    <span className="font-mono text-sm font-semibold text-ink">
                      Rs. {activeModalProgram.admissionFee.toLocaleString()}
                    </span>
                  </p>
                  <div className="flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() =>
                        onEstimateFeeForProgram(activeModalProgram.id)
                      }
                      className="cursor-pointer border-b-2 border-ink/25 pb-1 text-sm font-semibold text-ink transition-colors hover:border-pen hover:text-pen"
                    >
                      Estimate this fee
                    </button>
                    <button
                      type="button"
                      onClick={() => onApplyForProgram(activeModalProgram.id)}
                      className="cursor-pointer bg-pen px-5 py-3 text-sm font-semibold text-sheet transition-colors hover:bg-pen-deep"
                    >
                      Apply for this program
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
