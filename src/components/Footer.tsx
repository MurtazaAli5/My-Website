import { ACADEMY_CONTACT, PageId } from '../data/academyData';
import { Wordmark } from './Mark';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

const PROGRAM_LINKS: { id: PageId; label: string }[] = [
  { id: 'programs', label: 'Matric Science Group' },
  { id: 'programs', label: 'Matric Arts Group' },
  { id: 'programs', label: 'Inter FSc Pre-Medical' },
  { id: 'programs', label: 'Inter FSc Pre-Engineering' },
  { id: 'programs', label: 'Inter ICS' },
  { id: 'programs', label: 'Inter FA' },
];

const ACADEMY_LINKS: { id: PageId; label: string }[] = [
  { id: 'about', label: 'About the academy' },
  { id: 'about', label: 'Faculty' },
  { id: 'fees', label: 'Fee schedule' },
  { id: 'admissions', label: 'Admissions' },
  { id: 'admissions', label: 'Campus visits' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer>
      <div className="mx-auto max-w-[1200px] px-5 pt-14 sm:px-8">
        <div className="relative border-y-2 border-ink py-8 sm:py-10">
          <span className="stamp absolute -top-3 right-5 bg-paper px-2 py-1 text-[9px]">
            Open
          </span>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-7">
              <p className="file-line text-pen">
                Admissions slip / Session 2026–27
              </p>
              <h2 className="mt-3 font-poster text-[clamp(1.9rem,4vw,3.25rem)]">
                Admissions are open.
              </h2>
              <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-ink-soft">
                Six BISE Lahore programs, two shifts, and a marked test every
                Saturday. Apply online or call the desk to arrange a visit.
              </p>
              <p className="mt-4 max-w-[54ch] font-mono text-[11px] leading-relaxed text-muted">
                {ACADEMY_CONTACT.address}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('admissions')}
                className="cursor-pointer bg-pen px-5 py-3 text-sm font-semibold text-sheet transition-colors hover:bg-pen-deep"
              >
                Start an application
              </button>
              <a
                href={`tel:${ACADEMY_CONTACT.mobile.replace(/[^\d+]/g, '')}`}
                className="border border-ink px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                Call the desk
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-14 bg-ink text-paper">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Wordmark className="text-paper" />
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/60">
                BISE Lahore coaching for Matric and Inter students on Main
                Baghbanpura Bazaar. Six programs, morning and evening batches,
                and a marked test every Saturday.
              </p>
              <p
                lang="ur"
                dir="rtl"
                className="mt-6 max-w-max font-urdu text-lg leading-[2.4] text-paper/55"
              >
                نارتھ برج اکیڈمی
              </p>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold text-paper/45">Programs</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {PROGRAM_LINKS.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      className="cursor-pointer text-left text-paper/70 transition-colors hover:text-paper"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold text-paper/45">
                The academy
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {ACADEMY_LINKS.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      className="cursor-pointer text-left text-paper/70 transition-colors hover:text-paper"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold text-paper/45">Visit</h3>
              <address className="mt-4 space-y-3 text-sm not-italic leading-relaxed text-paper/70">
                <p>{ACADEMY_CONTACT.address}</p>
                <p className="font-mono text-[13px] text-paper/80">
                  {ACADEMY_CONTACT.phone}
                </p>
                <p className="break-all text-[13px] text-paper/70">
                  {ACADEMY_CONTACT.email}
                </p>
              </address>
            </div>
          </div>

          <div className="flex flex-col gap-2 border-t border-paper/15 py-5 text-xs text-paper/45 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {ACADEMY_CONTACT.name}, Baghbanpura
              Bazaar, Lahore.
            </p>
            <p>BISE Lahore · Session 2026–27</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
