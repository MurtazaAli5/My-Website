const CHECKED_ROWS = [
  { label: 'Q1  Definitions', marks: '5/5' },
  { label: 'Q2  Numericals', marks: '4/5' },
  { label: 'Q3  Short answers', marks: '9/10' },
];

function SmallCheck() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="h-3.5 w-3.5 shrink-0 text-pen"
      fill="none"
    >
      <path
        d="M2.5 8.5 6 12 13.5 3.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function TestPaper() {
  return (
    <div className="relative mx-auto w-full max-w-[430px]">
      <div className="relative rotate-[0.8deg] border border-ink bg-sheet shadow-[9px_9px_0_0_#152238]">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-10 w-px bg-pen/50"
        />

        <div className="py-6 pl-14 pr-6">
          <div className="flex items-start justify-between gap-4 border-b-2 border-ink pb-3">
            <div>
              <p className="font-poster text-[15px] leading-none">
                Northbridge Academy
              </p>
              <p className="mt-2 text-[11px] text-muted">
                Weekly test 07 / Physics, Chapter 4
              </p>
            </div>
            <p className="shrink-0 text-right font-mono text-[10px] leading-relaxed text-muted">
              Saturday
              <br />
              40 minutes
            </p>
          </div>

          <div className="mt-4 flex items-end justify-between gap-3">
            <div>
              <p className="text-[13px] font-semibold text-ink">Hira Fatima</p>
              <p className="mt-0.5 text-[11px] text-muted">
                Matric Science / Roll 24-017
              </p>
            </div>
            <p className="font-mono text-[10px] text-muted">Paper A</p>
          </div>

          <ul className="mt-4 border-y border-rule">
            {CHECKED_ROWS.map((row) => (
              <li
                key={row.label}
                className="flex items-center justify-between gap-4 border-b border-rule-soft py-2.5 last:border-b-0"
              >
                <span className="flex items-center gap-2.5 text-[12px] text-ink">
                  <SmallCheck />
                  {row.label}
                </span>
                <span className="font-mono text-[11px] font-medium text-ink">
                  {row.marks}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] text-muted">Total</p>
              <p className="mt-0.5 font-mono text-[10px] text-muted">20 marks</p>
            </div>
            <p className="font-poster text-[2rem] leading-none text-pen">
              18<span className="text-base text-ink/40">/20</span>
            </p>
          </div>

          <div className="mt-5 flex items-end justify-between gap-4 border-t border-rule pt-3">
            <p className="max-w-[190px] -rotate-1 text-[11px] italic leading-snug text-pen">
              Q2(b): write the unit next time. M. Tariq
            </p>
            <span className="stamp inline-block -rotate-6 px-2.5 py-1.5 text-[9px]">
              Checked
              <br />
              Sat
            </span>
          </div>
        </div>
      </div>

      <p className="mt-5 text-center text-xs text-muted sm:text-right">
        A returned weekly test. Every batch, every Saturday.
      </p>
    </div>
  );
}
