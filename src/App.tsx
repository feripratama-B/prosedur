import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { MODULES, SectionId } from './data/mpiData';
import { Beranda } from './components/Beranda';
import { Module1Pengertian } from './components/Module1Pengertian';
import { Module2Struktur } from './components/Module2Struktur';
import { Module3Kebahasaan } from './components/Module3Kebahasaan';
import { Module4Kuis } from './components/Module4Kuis';

const STORAGE_KEY = 'mpi_bolang_progress_v1';

interface StoredProgress {
  completed: Record<string, boolean>;
  quizScore: number | null;
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('beranda');
  const [progress, setProgress] = useState<StoredProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw) as StoredProgress;
      }
    } catch {
      // Ignore storage errors
    }
    return { completed: {}, quizScore: null };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage errors
    }
  }, [progress]);

  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const markCompleted = (id: Exclude<SectionId, 'beranda'>, score?: number) => {
    setProgress((prev) => ({
      completed: { ...prev.completed, [id]: true },
      quizScore: score !== undefined ? score : prev.quizScore,
    }));
  };

  const handleResetProgress = () => {
    setProgress({ completed: {}, quizScore: null });
  };

  const nextIncomplete = MODULES.find((m) => !progress.completed[m.id]) ?? MODULES[0];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate('beranda')}
            className="text-lg font-bold tracking-tight text-slate-900 hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer font-display"
          >
            Petualangan Si Bolang
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Navigasi Bagian Pembelajaran"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => handleNavigate('beranda')}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer pb-0.5 border-b-2 ${
                activeSection === 'beranda'
                  ? 'text-slate-900 border-emerald-600 font-semibold'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              Beranda
            </button>
            {MODULES.map((mod) => {
              const isDone = Boolean(progress.completed[mod.id]);
              const isActive = activeSection === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => handleNavigate(mod.id)}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer pb-0.5 border-b-2 ${
                    isActive
                      ? 'text-slate-900 border-emerald-600 font-semibold'
                      : 'border-transparent hover:text-slate-900'
                  }`}
                >
                  <span>
                    {mod.number}. {mod.shortTitle}
                  </span>
                  {isDone && (
                    <CheckCircle2
                      className="w-3.5 h-3.5 text-emerald-600 shrink-0"
                      aria-label="Selesai"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            {activeSection === 'beranda' ? (
              <button
                type="button"
                onClick={() => handleNavigate(nextIncomplete.id)}
                className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Mulai Belajar
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleNavigate('beranda')}
                className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Kembali ke Beranda
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-4">
        {activeSection === 'beranda' && (
          <Beranda
            completed={progress.completed}
            quizScore={progress.quizScore}
            onNavigate={handleNavigate}
            onResetProgress={handleResetProgress}
          />
        )}

        {activeSection === 'bagian-1' && (
          <Module1Pengertian
            isCompleted={Boolean(progress.completed['bagian-1'])}
            onComplete={() => markCompleted('bagian-1')}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'bagian-2' && (
          <Module2Struktur
            isCompleted={Boolean(progress.completed['bagian-2'])}
            onComplete={() => markCompleted('bagian-2')}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'bagian-3' && (
          <Module3Kebahasaan
            isCompleted={Boolean(progress.completed['bagian-3'])}
            onComplete={() => markCompleted('bagian-3')}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'bagian-4' && (
          <Module4Kuis
            isCompleted={Boolean(progress.completed['bagian-4'])}
            onComplete={(score) => markCompleted('bagian-4', score)}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>Petualangan Si Bolang · MPI STEM Bahasa Indonesia SMP Kelas VII</span>
          <span>Materi Teks Prosedur · Solusi Kecanduan Gawai</span>
        </div>
      </footer>
    </div>
  );
}
