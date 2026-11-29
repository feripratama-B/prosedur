import { ArrowRight, CheckCircle2, Circle, RotateCcw } from 'lucide-react';
import { ASSETS, MODULES, SectionId } from '../data/mpiData';
import { ResilientImage } from './ResilientImage';

interface BerandaProps {
  completed: Record<string, boolean>;
  quizScore: number | null;
  onNavigate: (section: SectionId) => void;
  onResetProgress: () => void;
}

const STEM_PILLARS = [
  {
    code: 'S · Sains',
    title: 'Biologi Fokus & Cahaya Biru',
    detail: 'Memahami dampak paparan layar berlebih terhadap hormon tidur (melatonin) dan kelelahan otot mata.',
  },
  {
    code: 'T · Teknologi',
    title: 'Kendali Fitur Digital',
    detail: 'Mengoperasikan Mode Fokus dan pembatasan aplikasi secara sistematis agar gawai menjadi alat bantu.',
  },
  {
    code: 'E · Rekayasa',
    title: 'Rancang Kotak Parkir Gawai',
    detail: 'Merakit wadah penyimpanan gawai dari kardus bekas untuk memutus kebiasaan refleks meraih layar.',
  },
  {
    code: 'M · Matematika',
    title: 'Target Durasi Terukur',
    detail: 'Menghitung rasio waktu layar harian, ukuran bahan sentimeter, dan target pengurangan menit.',
  },
];

export function Beranda({ completed, quizScore, onNavigate, onResetProgress }: BerandaProps) {
  const completedCount = MODULES.filter((m) => completed[m.id]).length;
  const nextModule = MODULES.find((m) => !completed[m.id]) ?? MODULES[0];

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Split Section */}
      <section className="pt-8 lg:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="text-xs font-medium text-slate-600 flex flex-wrap items-center gap-2">
              <span>MPI STEM Bahasa Indonesia</span>
              <span aria-hidden="true">·</span>
              <span>SMP Kelas VII</span>
              <span aria-hidden="true">·</span>
              <span>Materi Teks Prosedur</span>
            </div>

            <div className="space-y-4">
              <p className="text-sm font-semibold text-emerald-700 tracking-tight">
                Rumusan Masalah Misi Si Bolang
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-slate-900 leading-[1.15] text-balance">
                Siswa Kecanduan Gawai. Bisakah kita menyusun teks prosedur sesuai dengan judul?
              </h1>
              <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                Bersama Si Bolang, pecahkan persoalan kecanduan gawai di kalangan pelajar SMP melalui pendekatan Sains, Teknologi, Rekayasa, dan Matematika—lalu tuangkan solusinya ke dalam teks prosedur yang runtut, tepat struktur, dan akurat kebahasaannya.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate(nextModule.id)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>
                  {completedCount === 0
                    ? 'Mulai Bagian 01'
                    : completedCount === MODULES.length
                    ? 'Ulangi dari Bagian 01'
                    : `Lanjut Bagian ${nextModule.number}`}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="text-sm text-slate-600 flex items-center gap-3">
                <span className="font-mono-num font-semibold text-slate-900">
                  {completedCount}/4
                </span>
                <span>bagian selesai</span>
                {quizScore !== null && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>
                      Skor Kuis:{' '}
                      <strong className="font-mono-num text-slate-900">{quizScore}%</strong>
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] sm:min-h-[340px] rounded-xl overflow-hidden border border-slate-200 bg-white">
              <ResilientImage
                src={ASSETS.heroBolang}
                alt="Si Bolang meletakkan gawai ke dalam kotak fokus dan menulis teks prosedur di meja belajar"
                fallbackTitle="Ilustrasi Petualangan Si Bolang"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 4-Column STEM Context Strip */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEM_PILLARS.map((pillar) => (
            <div key={pillar.code} className="space-y-1.5">
              <p className="text-xs font-semibold text-sky-700">{pillar.code}</p>
              <h2 className="text-sm font-semibold text-slate-900">{pillar.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sequential 4-Part Learning Menu */}
      <section aria-labelledby="menu-beruntun-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="space-y-1">
            <h2 id="menu-beruntun-heading" className="text-2xl font-bold text-slate-900 tracking-tight">
              Alur Petualangan 4 Bagian Beruntun
            </h2>
            <p className="text-sm text-slate-600">
              Ikuti setiap bagian secara berurutan. Bagian yang tuntas akan otomatis ditandai centang hijau.
            </p>
          </div>

          {completedCount > 0 && (
            <button
              type="button"
              onClick={onResetProgress}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Atur Ulang Progres</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MODULES.map((mod, idx) => {
            const isDone = Boolean(completed[mod.id]);
            const prevDone = idx === 0 || Boolean(completed[MODULES[idx - 1].id]);

            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className={`group text-left p-6 rounded-xl border transition-all duration-150 flex flex-col justify-between gap-5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                  isDone
                    ? 'bg-white border-emerald-300 hover:border-emerald-400'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="space-y-3 w-full">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-medium text-slate-500 font-mono-num">
                      Bagian {mod.number} · {mod.estimatedMinutes} menit
                    </span>

                    {isDone ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                        <span>Selesai</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
                        <Circle className="w-4 h-4 text-slate-300" aria-hidden="true" />
                        <span>{prevDone ? 'Siap Dipelajari' : 'Belum Selesai'}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                    {mod.number}. {mod.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">{mod.subtitle}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4 w-full">
                  <span className="text-xs text-slate-500">{mod.stemFocus}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0">
                    <span>{isDone ? 'Tinjau Ulang' : 'Buka Bagian'}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
