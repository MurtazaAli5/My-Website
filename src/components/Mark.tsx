interface RedCheckProps {
  className?: string;
}

export function RedCheck({ className = 'h-7 w-7' }: RedCheckProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-[2px] bg-pen ${className}`}
    >
      <svg viewBox="0 0 20 20" className="h-[62%] w-[62%]" fill="none">
        <path
          d="M3.5 10.5 8 15 16.5 5"
          stroke="#FBFAF5"
          strokeWidth="2.6"
          strokeLinecap="square"
        />
      </svg>
    </span>
  );
}

interface WordmarkProps {
  className?: string;
}

export function Wordmark({ className = '' }: WordmarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <RedCheck className="h-7 w-7 sm:h-8 sm:w-8" />
      <span className="font-poster text-[17px] leading-none sm:text-[19px]">
        Northbridge{' '}
        <span className="font-semibold tracking-[-0.02em] [font-stretch:100%]">
          Academy
        </span>
      </span>
    </span>
  );
}
