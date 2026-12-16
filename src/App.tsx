/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { HomePage } from './pages/HomePage';
import { ProgramsPage } from './pages/ProgramsPage';
import { FeesPage } from './pages/FeesPage';
import { AboutPage } from './pages/AboutPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { PROGRAMS, PageId } from './data/academyData';

const VALID_PAGES: PageId[] = ['home', 'programs', 'fees', 'about', 'admissions'];

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '').toLowerCase() as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => getPageFromHash());
  const [modalProgramId, setModalProgramId] = useState<string | null>(null);
  const [activeProgramId, setActiveProgramId] = useState<string>(PROGRAMS[0].id);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && modalProgramId) {
        setModalProgramId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalProgramId]);

  const navigate = useCallback((page: PageId) => {
    setCurrentPage(page);
    setModalProgramId(null);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo(0, 0);
  }, []);

  const handleInspectProgram = useCallback(
    (programId: string) => {
      setActiveProgramId(programId);
      setModalProgramId(programId);
      navigate('programs');
      // Restore modal after navigate clears it
      setModalProgramId(programId);
    },
    [navigate]
  );

  const handleEstimateFeeForProgram = useCallback(
    (programId: string) => {
      setActiveProgramId(programId);
      navigate('fees');
    },
    [navigate]
  );

  const handleApplyForProgram = useCallback(
    (programId: string) => {
      setActiveProgramId(programId);
      navigate('admissions');
    },
    [navigate]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-paper text-ink-soft">
        <Navbar currentPage={currentPage} onNavigate={navigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentPage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              {currentPage === 'home' && (
                <HomePage
                  onNavigate={navigate}
                  onInspectProgram={handleInspectProgram}
                />
              )}

              {currentPage === 'programs' && (
                <ProgramsPage
                  selectedProgramId={modalProgramId}
                  onOpenProgramModal={(id) => setModalProgramId(id)}
                  onCloseProgramModal={() => setModalProgramId(null)}
                  onApplyForProgram={handleApplyForProgram}
                  onEstimateFeeForProgram={handleEstimateFeeForProgram}
                />
              )}

              {currentPage === 'fees' && (
                <FeesPage
                  key={activeProgramId}
                  initialProgramId={activeProgramId}
                  onApplyWithProgram={handleApplyForProgram}
                />
              )}

              {currentPage === 'about' && <AboutPage />}

              {currentPage === 'admissions' && (
                <AdmissionsPage
                  key={activeProgramId}
                  initialProgramId={activeProgramId}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigate} />
        <BackToTop />
      </div>
    </MotionConfig>
  );
}
