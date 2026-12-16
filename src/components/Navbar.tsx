import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { ACADEMY_CONTACT, PageId } from '../data/academyData';
import { Wordmark } from './Mark';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'programs', label: 'Programs' },
  { id: 'fees', label: 'Fees' },
  { id: 'about', label: 'About' },
  { id: 'admissions', label: 'Admissions' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
        <button
          type="button"
          onClick={() => handleNav('home')}
          aria-label="Northbridge Academy home"
          className="shrink-0 cursor-pointer text-ink"
        >
          <Wordmark />
        </button>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
                  isActive ? 'text-pen' : 'text-ink-soft hover:text-ink'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    aria-hidden="true"
                    layoutId="nav-active-rule"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-0 -bottom-1 h-[2px] bg-pen"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href={`tel:${ACADEMY_CONTACT.phone.replace(/[^\d+]/g, '')}`}
            className="hidden font-mono text-xs text-muted transition-colors hover:text-ink xl:block"
          >
            {ACADEMY_CONTACT.phone}
          </a>

          <button
            type="button"
            onClick={() => handleNav('admissions')}
            className="hidden cursor-pointer items-center justify-center bg-pen px-4 py-2.5 text-[13px] font-semibold text-sheet transition-colors hover:bg-pen-deep sm:inline-flex"
          >
            Apply
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            className="inline-flex h-10 w-10 items-center justify-center text-ink transition-colors hover:bg-ink/5 lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-ink/15 bg-paper lg:hidden"
          >
            <nav aria-label="Mobile" className="mx-auto max-w-[1200px] px-5 py-4 sm:px-8">
              {NAV_ITEMS.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex w-full items-center justify-between border-b border-rule py-4 text-left font-poster text-[1.65rem] transition-colors cursor-pointer ${
                      isActive ? 'text-pen' : 'text-ink hover:text-pen'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 ${isActive ? 'bg-pen' : 'bg-transparent'}`}
                    />
                  </button>
                );
              })}

              <div className="mt-5 flex flex-col gap-3 pb-4">
                <button
                  type="button"
                  onClick={() => handleNav('admissions')}
                  className="w-full cursor-pointer bg-pen px-4 py-3.5 text-sm font-semibold text-sheet transition-colors hover:bg-pen-deep"
                >
                  Apply for 2026–27
                </button>
                <p className="text-sm leading-relaxed text-muted">
                  {ACADEMY_CONTACT.address}
                  <br />
                  {ACADEMY_CONTACT.hours}
                </p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
