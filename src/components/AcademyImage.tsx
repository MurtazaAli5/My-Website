import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface AcademyImageProps {
  src: string;
  alt: string;
  className?: string;
  caption?: string;
}

export function AcademyImage({
  src,
  alt,
  className = '',
  caption,
}: AcademyImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`w-full ${className}`}>
      <div className="relative w-full overflow-hidden border border-ink bg-sheet p-2 sm:p-3">
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-auto w-full object-cover"
          />
        ) : (
          <div className="flex min-h-[220px] w-full flex-col items-center justify-center bg-paper p-6 text-center">
            <BookOpen className="mb-3 h-7 w-7 text-pen" strokeWidth={1.5} />
            <span className="max-w-xs text-xs leading-relaxed text-muted">
              {alt}
            </span>
          </div>
        )}
      </div>

      {caption && (
        <figcaption className="mt-3 flex items-start gap-2.5 text-[11px] leading-relaxed text-muted">
          <span
            aria-hidden="true"
            className="mt-[6px] h-1.5 w-1.5 shrink-0 bg-pen"
          />
          <span className="font-mono uppercase tracking-[0.08em]">
            {caption}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
