import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Play, RotateCcw, AlertTriangle } from 'lucide-react';
import { SectionId } from '../data/mpiData';

interface Module1Props {
  isCompleted: boolean;
  onComplete: () => void;
  onNavigate: (section: SectionId) => void;
}

const CONCEPTS = [
  {
    title: 'Hakikat Teks Prosedur',
    body: 'Teks prosedur adalah teks yang menyajikan langkah-langkah atau tahapan secara berurutan dan sistematis untuk melakukan, membuat, atau menggunakan sesuatu.',
  },
  {
    title: 'Tujuan Penulisan',
    body: 'Membantu pembaca mengerjakan suatu aktivitas secara tepat, aman, hemat waktu, serta meminimalkan kesalahan—termasuk saat mengatur kebiasaan memakai gawai.',
  },
  {
    title: 'Ciri Utama yang Membedakan',
    body: 'Menggunakan kalimat perintah yang jelas, urutan langkah logis dari awal sampai akhir, kata kerja aktif, dan batasan waktu/ukuran yang terukur.',
  },
];

export function Module1Pengertian({ isCompleted, onComplete, onNavigate }: Module1Props) {
  const [mode, setMode] = useState<'acak' | 'prosedur'>('acak');
  const [screenHours, setScreenHours] = useState<number>(6);
  const [clarity, setClarity] = useState<number>(30);

  const [q1Answer, setQ1Answer] = useState<number | null>(null);
  const [q2Answer, setQ2Answer] = useState<number | null>(null);

  const effectiveClarity = mode === 'prosedur' ? Math.max(clarity, 85) : Math.min(clarity, 40);
  const projectedReduction =
    mode === 'prosedur'
      ? Math.round((effectiveClarity / 100) * 55)
      : Math.round((effectiveClarity / 100) * 15);
  const finalHours = Math.max(1, Number((screenHours * (1 - projectedReduction / 100)).toFixed(1)));
  const focusGain = Math.min(98, Math.round(35 + effectiveClarity * 0.62 - (screenHours - 1) * 4));
  const sleepQuality = mode === 'prosedur' && finalHours <= 2.5 ? 'Optimal' : finalHours <= 4 ? 'Cukup' : 'Terganggu Cahaya Biru';

  const handleModeSwitch = (nextMode: 'acak' | 'prosedur') => {
    setMode(nextMode);
    if (nextMode === 'prosedur' && clarity < 85) {
      setClarity(90);
    } else if (nextMode === 'acak' && clarity > 40) {
      setClarity(30);
    }
  };

  const q1Correct = q1Answer === 1;
  const q2Correct = q2Answer === 2;
  const bothAnsweredCorrectly = q1Correct && q2Correct;

  const handleCheckAndComplete = () => {
    if (bothAnsweredCorrectly) {
      onComplete();
    }
  };

  return (
    <div className="space-y-10 pb-20">
      {/* Top Bar Back & Context */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <button
          type="button"
          onClick={() => onNavigate('beranda')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Kembali ke Beranda</span>
        </button>

        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="font-mono-num">Bagian 01 dari 04</span>
          <span aria-hidden="true">·</span>
          <span>Sains & Matematika</span>
          {isCompleted && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                <span>Selesai</span>
              </span>
            </>
          )}
        </div>
      </div>

      {/* Header */}
      <header className="space-y-2 max-w-3xl">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
          01. Pengertian Teks Prosedur
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Mengapa nasihat umum sering gagal menghentikan kecanduan gawai? Uji perbedaannya pada simulator di bawah ini untuk menemukan hakikat teks prosedur.
        </p>
      </header>

      {/* Two-Zone Interactive Sandbox */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left/Top Stage (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Simulasi Eksperimen: Nasihat Acak vs Teks Prosedur
              </h2>
              <p className="text-xs text-slate-500">
                Pilih jenis teks dan atur variabel STEM untuk melihat dampaknya pada fokus belajar.
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
              <button
                type="button"
                onClick={() => handleModeSwitch('acak')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === 'acak'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Teks Acak
              </button>
              <button
                type="button"
                onClick={() => handleModeSwitch('prosedur')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === 'prosedur'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Teks Prosedur
              </button>
            </div>
          </div>

          {/* Sample Text Display */}
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className={mode === 'prosedur' ? 'text-emerald-700' : 'text-amber-700'}>
                {mode === 'prosedur'
                  ? 'Contoh Teks Prosedur Terstruktur'
                  : 'Contoh Instruksi Acak (Bukan Prosedur)'}
              </span>
              <span className="font-mono-num text-slate-500">
                Kejelasan: {effectiveClarity}%
              </span>
            </div>

            {mode === 'acak' ? (
              <p className="text-sm text-slate-700 leading-relaxed">
                "Kamu terlalu sering main gawai! Jangan main gim terus, nanti matamu rusak dan nilai turun. Kurangi layar sekarang juga kalau ingin pintar."
              </p>
            ) : (
              <ol className="text-sm text-slate-700 space-y-1.5 list-decimal list-inside">
                <li>Aktifkan Mode Fokus pada gawai pukul 18.30 WIB sebelum belajar.</li>
                <li>Letakkan gawai ke dalam Kotak Parkir berjarak 2 meter dari meja.</li>
                <li>Atur pengatur waktu mekanis selama 45 menit untuk sesi membaca.</li>
                <li>Catat sisa durasi layar harian di tabel kendali sebelum tidur.</li>
              </ol>
            )}
          </div>

          {/* Interactive STEM Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <label htmlFor="slider-hours">Durasi Layar Awal</label>
                <span className="font-mono-num font-semibold text-slate-900">
                  {screenHours} jam/hari
                </span>
              </div>
              <input
                id="slider-hours"
                type="range"
                min={2}
                max={8}
                step={0.5}
                value={screenHours}
                onChange={(e) => setScreenHours(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-mono-num">
                <span>2 jam</span>
                <span>5 jam</span>
                <span>8 jam</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <label htmlFor="slider-clarity">Kejelasan Langkah Teks</label>
                <span className="font-mono-num font-semibold text-slate-900">
                  {effectiveClarity}%
                </span>
              </div>
              <input
                id="slider-clarity"
                type="range"
                min={10}
                max={100}
                step={5}
                value={effectiveClarity}
                onChange={(e) => setClarity(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-mono-num">
                <span>10% (Kabur)</span>
                <span>50%</span>
                <span>100% (Terukur)</span>
              </div>
            </div>
          </div>

          {/* Live STEM Outcome Visualization */}
          <div className="pt-4 border-t border-slate-100 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                <p className="text-xs text-slate-500">Proyeksi Layar Akhir</p>
                <p className="text-xl font-bold text-slate-900 font-mono-num mt-0.5">
                  {finalHours} jam/hari
                </p>
                <p className="text-xs text-emerald-700 font-mono-num mt-1">
                  Turun {projectedReduction}%
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                <p className="text-xs text-slate-500">Indeks Fokus Belajar</p>
                <p className="text-xl font-bold text-slate-900 font-mono-num mt-0.5">
                  {focusGain}/100
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  {focusGain >= 70 ? 'Terkendali' : 'Mudah Terdistraksi'}
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                <p className="text-xs text-slate-500">Kualitas Tidur (Sains)</p>
                <p className="text-sm font-bold text-slate-900 mt-1.5 flex items-center gap-1.5">
                  {sleepQuality === 'Optimal' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
                  )}
                  <span>{sleepQuality}</span>
                </p>
                <p className="text-xs text-slate-500 mt-1">Paparan cahaya biru</p>
              </div>
            </div>

            {/* Progress Bar Graphic */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-600">
                <span>Efektivitas Perubahan Kebiasaan</span>
                <span className="font-mono-num font-semibold">{focusGain}%</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                <div
                  className={`h-full transition-all duration-300 ${
                    mode === 'prosedur' ? 'bg-emerald-600' : 'bg-amber-500'
                  }`}
                  style={{ width: `${focusGain}%` }}
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setMode('prosedur');
                  setScreenHours(6);
                  setClarity(90);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Simulasi</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right/Bottom Concept Deck (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {CONCEPTS.map((item, idx) => (
            <div key={item.title} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
              <div className="text-xs font-mono-num font-semibold text-sky-700">
                Konsep 0{idx + 1}
              </div>
              <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Checkpoint Section to Complete Module 1 */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-slate-900">
            Uji Pemahaman Bagian 01
          </h2>
          <p className="text-sm text-slate-600">
            Jawab dua pertanyaan singkat berikut dengan benar untuk menandai Bagian 01 selesai.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Question 1 */}
          <div className="space-y-3">
            <p className="text-sm font-semibold text-slate-900">
              1. Berdasarkan simulasi di atas, mengapa teks prosedur lebih efektif mengurangi waktu layar daripada sekadar nasihat?
            </p>
            <div className="space-y-2">
              {[
                'Karena teks prosedur lebih panjang dan menakut-nakuti siswa.',
                'Karena teks prosedur memberi langkah kerja yang urut, jelas, dan terukur.',
                'Karena teks prosedur melarang siswa memakai gawai selamanya.',
              ].map((opt, i) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setQ1Answer(i)}
                  className={`w-full text-left p-3 rounded-lg border text-sm transition-colors cursor-pointer ${
                    q1Answer === i
                      ? i === 1
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-900 font-medium'
                        : 'bg-rose-50 border-rose-300 text-rose-900'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            {q1Answer !== null && (
              <p className={`text-xs font-medium ${q1Correct ? 'text-emerald-700' : 'text-rose-700'}`}>
                {q1Correct
                  ? 'Benar! Langkah yang jelas dan terukur membuat tindakan mudah dipraktikkan.'
                  : 'Kurang tepat. Coba perhatikan perbedaan antara nasihat umum dan langkah berurutan.'}
              </p>
            )}
          </div>

          {/* Question 2 */}
          <div className="space-y-3">
            <p className="text-sm font-semibold text-slate-900">
              2. Manakah yang merupakan tujuan utama penyusunan teks prosedur?
            </p>
            <div className="space-y-2">
              {[
                'Menghibur pembaca lewat cerita tokoh fiksi.',
                'Menjelaskan asal-usul ditemukannya telepon genggam.',
                'Memandu pembaca melakukan atau membuat sesuatu secara tepat dan aman.',
              ].map((opt, i) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setQ2Answer(i)}
                  className={`w-full text-left p-3 rounded-lg border text-sm transition-colors cursor-pointer ${
                    q2Answer === i
                      ? i === 2
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-900 font-medium'
                        : 'bg-rose-50 border-rose-300 text-rose-900'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            {q2Answer !== null && (
              <p className={`text-xs font-medium ${q2Correct ? 'text-emerald-700' : 'text-rose-700'}`}>
                {q2Correct
                  ? 'Tepat! Teks prosedur berfungsi memandu kegiatan secara runtut dan aman.'
                  : 'Belum tepat. Ingat kembali konsep tujuan teks prosedur.'}
              </p>
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('beranda')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </button>

          <div className="flex flex-wrap items-center gap-3">
            {!isCompleted ? (
              <button
                type="button"
                disabled={!bothAnsweredCorrectly}
                onClick={handleCheckAndComplete}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  bothAnsweredCorrectly
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>Selesaikan Bagian 01</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('bagian-2')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Lanjut ke Bagian 02</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
