import { useState } from 'react';
import { AnimatePresence, motion, type Variants } from 'motion/react';
import { Plus } from 'lucide-react';
import {
  ACADEMY_CONTACT,
  ADMISSIONS_FAQS,
  PROGRAMS,
  PageId,
  TESTIMONIALS,
} from '../data/academyData';
import { TestPaper } from '../components/TestPaper';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onInspectProgram: (programId: string) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const heroContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

const METHOD_POINTS = [
  {
    title: '25–30 students per batch',
    body: 'Small enough that the teacher knows which question each student missed.',
  },
  {
    title: 'Marked against the board key',
    body: 'Every paper is checked with the BISE Lahore marking scheme, not a quick tick.',
  },
  {
    title: 'Practical work every week',
    body: 'Physics and chemistry labs, plus a C-language lab for ICS students.',
  },
];

export function HomePage({ onNavigate, onInspectProgram }: HomePageProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(ADMISSIONS_FAQS[0].id);
  const hira = TESTIMONIALS[0];
  const hamza = TESTIMONIALS[1];

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-rule">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-14 lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-16">
          <motion.div
            className="lg:col-span-7"
            variants={heroContainer}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={heroItem}>
              <p className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                <span aria-hidden="true" className="h-2 w-2 bg-pen" />
                Admissions open for 2026–27
              </p>

              <h1 className="mt-5 font-poster text-[clamp(2.25rem,6.2vw,4.75rem)]">
                Board results
                <br className="hidden sm:block" /> are made in
                <br className="hidden sm:block" /> the weekly test.
              </h1>

              <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-ink-soft sm:text-lg">
                Matric and Inter coaching on Main Baghbanpura Bazaar. Six BISE
                Lahore programs, morning and evening batches, and a marked test
                every Saturday.
              </p>
            </motion.div>

            <motion.div
              variants={heroItem}
              className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              <button
                type="button"
                onClick={() => onNavigate('admissions')}
                className="cursor-pointer bg-pen px-6 py-3.5 text-sm font-semibold text-sheet transition-colors hover:bg-pen-deep"
              >
                Apply for 2026–27
              </button>
              <button
                type="button"
                onClick={() => onNavigate('fees')}
                className="cursor-pointer border-b-2 border-ink/25 pb-1 text-sm font-semibold text-ink transition-colors hover:border-pen hover:text-pen"
              >
                See the fee schedule
              </button>
            </motion.div>

            <motion.dl
              variants={heroItem}
              className="mt-9 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-ink/15 pt-5 sm:grid-cols-3"
            >
              <div>
                <dt className="text-xs text-muted">Morning batch</dt>
                <dd className="mt-1 font-mono text-sm text-ink">08:30–13:30</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Evening batch</dt>
                <dd className="mt-1 font-mono text-sm text-ink">15:30–19:30</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Days</dt>
                <dd className="mt-1 text-sm font-medium text-ink">
                  Monday to Saturday
                </dd>
              </div>
            </motion.dl>
          </motion.div>

          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: EASE }}
          >
            <TestPaper />
          </motion.div>
        </div>
      </section>

      {/* Programs register */}
      <section className="border-b border-rule py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h2 className="font-poster text-[clamp(2rem,4.2vw,3.4rem)]">
                Six programs, one register.
              </h2>
              <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-ink-soft">
                Two Matric and four Inter tracks. The same small batches,
                published fees, and Saturday testing routine.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <button
                type="button"
                onClick={() => onNavigate('programs')}
                className="cursor-pointer border-b-2 border-ink/25 pb-1 text-sm font-semibold text-ink transition-colors hover:border-pen hover:text-pen"
              >
                See all programs and subjects
              </button>
            </div>
          </div>

          <div className="mt-10">
            <div
              aria-hidden="true"
              className="hidden grid-cols-12 gap-4 border-b border-ink pb-3 text-[11px] font-medium text-muted sm:grid"
            >
              <span className="col-span-2">Code</span>
              <span className="col-span-5">Program</span>
              <span className="col-span-2">Level</span>
              <span className="col-span-2 text-right">Monthly fee</span>
              <span className="col-span-1" />
            </div>

            {PROGRAMS.map((program) => (
              <button
                key={program.id}
                type="button"
                onClick={() => onInspectProgram(program.id)}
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
        </div>
      </section>

      {/* Method */}
      <section className="bg-ink py-16 text-paper sm:py-20">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <h2 className="font-poster text-[clamp(2rem,4.2vw,3.4rem)] text-paper">
              The Saturday test.
            </h2>
            <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-paper/65">
              Every week, each batch sits a timed paper built from BISE Lahore
              past papers. It is marked against the board's key, returned on
              Monday, and the weak chapters are re-taught before the next test.
            </p>
          </div>

          <ul className="border-t border-paper/20 lg:col-span-6 lg:col-start-7">
            {METHOD_POINTS.map((point) => (
              <li
                key={point.title}
                className="flex gap-4 border-b border-paper/20 py-5"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center bg-pen"
                >
                  <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none">
                    <path
                      d="M2.5 8.5 6 12 13.5 3.5"
                      stroke="#FBFAF5"
                      strokeWidth="2.2"
                      strokeLinecap="square"
                    />
                  </svg>
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-paper">
                    {point.title}
                  </h3>
                  <p className="mt-1.5 max-w-[48ch] text-sm leading-relaxed text-paper/60">
                    {point.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Results */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <h2 className="font-poster text-[clamp(2rem,4.2vw,3.4rem)]">
            Recent results.
          </h2>
          <p className="mt-4 max-w-[55ch] text-base leading-relaxed text-ink-soft">
            Two students on what the weekly routine changed.
          </p>

          <div className="mt-10 grid gap-8 border-t-2 border-ink pt-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="font-poster text-[clamp(3.25rem,6vw,4.75rem)] leading-none">
                1042
                <span className="text-2xl text-muted">/1100</span>
              </p>
              <p className="mt-3 text-sm font-semibold text-ink">Hira Fatima</p>
              <p className="text-sm text-muted">
                Matric Science Group, BISE Lahore
              </p>
            </div>
            <figure className="lg:col-span-8">
              <blockquote className="max-w-[54ch] text-xl leading-relaxed text-ink sm:text-2xl">
                &ldquo;{hira.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm text-muted">
                Hira Fatima, now in FSc Pre-Medical
              </figcaption>
            </figure>
          </div>

          <div className="mt-10 grid gap-6 border-t border-rule pt-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="font-poster text-2xl text-ink">ICS to BSCS</p>
              <p className="mt-2 text-sm font-semibold text-ink">Hamza Raza</p>
              <p className="text-sm text-muted">Inter ICS, now at UET Lahore</p>
            </div>
            <figure className="lg:col-span-8">
              <blockquote className="max-w-[62ch] text-base leading-relaxed text-ink-soft sm:text-lg">
                &ldquo;{hamza.quote}&rdquo;
              </blockquote>
            </figure>
          </div>
        </div>
      </section>

      {/* Fees teaser */}
      <section className="border-y-2 border-ink bg-sheet py-14 sm:py-16">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <h2 className="font-poster text-[clamp(2rem,4.2vw,3.25rem)]">
              Fees, printed in plain rupees.
            </h2>
            <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-ink-soft">
              No &ldquo;call for fees.&rdquo; Monthly tuition, admission, and the
              annual total are published for every program.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('fees')}
              className="mt-6 cursor-pointer border-b-2 border-ink/25 pb-1 text-sm font-semibold text-ink transition-colors hover:border-pen hover:text-pen"
            >
              See the fee schedule
            </button>
          </div>

          <dl className="border-t-2 border-ink lg:col-span-6">
            {[
              { label: 'Matric, monthly from', value: 'Rs. 3,000' },
              { label: 'Inter, monthly from', value: 'Rs. 3,600' },
              {
                label: 'Weekly tests and printed notes',
                value: 'Rs. 400 / month',
              },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-4 border-b border-rule py-3.5"
              >
                <dt className="text-sm text-ink-soft">{row.label}</dt>
                <dd className="shrink-0 font-mono text-sm font-medium text-ink">
                  {row.value}
                </dd>
              </div>
            ))}
            <p className="pt-3 text-xs text-muted">
              One-time admission: Rs. 2,000–2,500.
            </p>
          </dl>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h2 className="font-poster text-[clamp(2rem,4.2vw,3.4rem)]">
              Questions parents ask.
            </h2>
            <p className="mt-4 max-w-[40ch] text-sm leading-relaxed text-muted">
              If your question is not here, call the desk on{' '}
              <a
                href={`tel:${ACADEMY_CONTACT.phone.replace(/[^\d+]/g, '')}`}
                className="font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:text-pen hover:decoration-pen"
              >
                {ACADEMY_CONTACT.phone}
              </a>
              .
            </p>
          </div>

          <div className="border-t-2 border-ink lg:col-span-8">
            {ADMISSIONS_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="border-b border-rule">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-6 py-4 text-left"
                  >
                    <span className="text-[15px] font-semibold text-ink">
                      {faq.question}
                    </span>
                    <Plus
                      className={`h-4 w-4 shrink-0 text-pen transition-transform duration-200 ${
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
                        <p className="max-w-[62ch] pb-5 text-sm leading-relaxed text-muted">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
