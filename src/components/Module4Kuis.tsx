import { useState } from 'react';
import {
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Copy,
  Check,
} from 'lucide-react';
import { QUIZ_QUESTIONS, SectionId } from '../data/mpiData';

interface Module4Props {
  isCompleted: boolean;
  onComplete: (scorePercent: number) => void;
  onNavigate: (section: SectionId) => void;
}

const TITLE_PRESETS = [
  'Cara Mengatasi Kecanduan Gawai dengan Metode Kotak Parkir',
  'Cara Mengatur Mode Fokus Belajar Bebas Notifikasi Selama 45 Menit',
  'Cara Menerapkan Aturan Kesehatan Mata 20-20-20 Saat Tugas Daring',
];

export function Module4Kuis({ isCompleted, onComplete, onNavigate }: Module4Props) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [orderList, setOrderList] = useState<string[]>(
    () => QUIZ_QUESTIONS.find((q) => q.type === 'order')?.orderItems ?? []
  );
  const [submittedCurrent, setSubmittedCurrent] = useState(false);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [quizFinished, setQuizFinished] = useState(false);

  const [selectedTitle, setSelectedTitle] = useState(TITLE_PRESETS[0]);
  const [copiedOutline, setCopiedOutline] = useState(false);

  const question = QUIZ_QUESTIONS[currentIdx];

  const moveOrderItem = (idx: number, direction: -1 | 1) => {
    if (submittedCurrent) return;
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= orderList.length) return;
    const next = [...orderList];
    const temp = next[idx];
    next[idx] = next[targetIdx];
    next[targetIdx] = temp;
    setOrderList(next);
  };

  const handleSubmitAnswer = () => {
    let isRight = false;
    if (question.type === 'choice') {
      if (selectedChoice === null) return;
      isRight = selectedChoice === question.correctIndex;
    } else if (question.type === 'order' && question.correctOrder) {
      isRight = orderList.every((item, idx) => item === question.correctOrder![idx]);
    }
    setResults((prev) => ({ ...prev, [question.id]: isRight }));
    setSubmittedCurrent(true);
  };

  const handleNextQuestion = () => {
    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      const nextIdx = currentIdx + 1;
      setCurrentIdx(nextIdx);
      setSelectedChoice(null);
      setSubmittedCurrent(false);
      if (QUIZ_QUESTIONS[nextIdx].type === 'order') {
        setOrderList(QUIZ_QUESTIONS[nextIdx].orderItems ?? []);
      }
    } else {
      const totalCorrect = QUIZ_QUESTIONS.filter((q) => results[q.id]).length;
      const scorePercent = Math.round((totalCorrect / QUIZ_QUESTIONS.length) * 100);
      setQuizFinished(true);
      onComplete(scorePercent);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentIdx(0);
    setSelectedChoice(null);
    setOrderList(QUIZ_QUESTIONS.find((q) => q.type === 'order')?.orderItems ?? []);
    setSubmittedCurrent(false);
    setResults({});
    setQuizFinished(false);
  };

  const totalCorrect = QUIZ_QUESTIONS.filter((q) => results[q.id]).length;
  const finalScore = Math.round((totalCorrect / QUIZ_QUESTIONS.length) * 100);

  const canSubmit =
    question.type === 'order' || (question.type === 'choice' && selectedChoice !== null);

  const generatedOutlineText = `Judul: ${selectedTitle}\n1. Tujuan: Membantu siswa mengurangi kecanduan gawai secara terukur agar konsentrasi belajar dan kesehatan mata tetap terjaga.\n2. Alat & Bahan: 1 unit pengatur waktu (45 menit), Kotak Parkir Gawai (20 cm × 12 cm), serta buku catatan progres harian.\n3. Langkah-langkah:\n   - Pertama, aktifkan Mode Fokus pada gawai sebelum jam belajar dimulai.\n   - Kedua, letakkan gawai ke dalam Kotak Parkir berjarak 2 meter dari meja.\n   - Ketiga, jalankan timer selama 45 menit sambil mengerjakan tugas dengan tertib.\n   - Terakhir, catat pengurangan durasi layar di buku progres setiap malam.\n4. Penutup: Lakukan prosedur ini secara konsisten selama 7 hari agar kebiasaan belajar bebas gangguan terbentuk.`;

  const handleCopyOutline = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(generatedOutlineText).then(() => {
        setCopiedOutline(true);
        setTimeout(() => setCopiedOutline(false), 2000);
      });
    }
  };

  return (
    <div className="space-y-10 pb-20">
      {/* Top Bar */}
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
          <span className="font-mono-num">Bagian 04 dari 04</span>
          <span aria-hidden="true">·</span>
          <span>Evaluasi Terpadu</span>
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
          04. Kuis Teks Prosedur
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Uji pemahamanmu tentang pengertian, struktur, jenis, serta kebahasaan teks prosedur untuk memecahkan masalah kecanduan gawai.
        </p>
      </header>

      {!quizFinished ? (
        <section className="bg-white border border-slate-200 rounded-xl p-6 lg:p-8 space-y-6 max-w-4xl">
          {/* Progress Header */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span className="font-semibold text-sky-700">
                Topik: {question.topic}
              </span>
              <span className="font-mono-num font-semibold text-slate-900">
                Soal {currentIdx + 1} dari {QUIZ_QUESTIONS.length}
              </span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Stem */}
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
            {question.question}
          </h2>

          {/* Question Body */}
          {question.type === 'choice' && question.options && (
            <div className="space-y-3">
              {question.options.map((opt, idx) => {
                const isSelected = selectedChoice === idx;
                const isRightOption = idx === question.correctIndex;

                let btnStyle =
                  'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100 hover:border-slate-300';
                if (submittedCurrent) {
                  if (isRightOption) {
                    btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-medium';
                  } else if (isSelected && !isRightOption) {
                    btnStyle = 'bg-rose-50 border-rose-400 text-rose-900';
                  } else {
                    btnStyle = 'bg-slate-50 border-slate-200 text-slate-400';
                  }
                } else if (isSelected) {
                  btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-medium';
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={submittedCurrent}
                    onClick={() => setSelectedChoice(idx)}
                    className={`w-full text-left p-4 rounded-xl border text-sm transition-colors flex items-start gap-3 ${
                      submittedCurrent ? 'cursor-default' : 'cursor-pointer'
                    } ${btnStyle}`}
                  >
                    <span className="font-mono-num font-semibold text-xs mt-0.5 shrink-0">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span className="flex-1">{opt}</span>
                  </button>
                );
              })}
            </div>
          )}

          {question.type === 'order' && (
            <div className="space-y-3">
              <p className="text-xs text-slate-500">
                Gunakan tombol panah naik/turun untuk mengurutkan langkah dari nomor 1 sampai 4.
              </p>
              {orderList.map((item, idx) => {
                const isRightSlot =
                  submittedCurrent && question.correctOrder?.[idx] === item;
                return (
                  <div
                    key={item}
                    className={`p-4 rounded-xl border flex items-center justify-between gap-4 ${
                      submittedCurrent
                        ? isRightSlot
                          ? 'bg-emerald-50 border-emerald-400'
                          : 'bg-rose-50 border-rose-300'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-mono-num font-bold text-sm text-slate-900 mt-0.5">
                        {idx + 1}.
                      </span>
                      <span className="text-sm text-slate-800">{item}</span>
                    </div>

                    {!submittedCurrent && (
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveOrderItem(idx, -1)}
                          aria-label="Naikkan urutan"
                          className="p-2 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <ArrowUp className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === orderList.length - 1}
                          onClick={() => moveOrderItem(idx, 1)}
                          aria-label="Turunkan urutan"
                          className="p-2 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <ArrowDown className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Feedback Box */}
          {submittedCurrent && (
            <div
              className={`p-4 rounded-xl border space-y-1.5 ${
                results[question.id]
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-rose-50 border-rose-300 text-rose-950'
              }`}
            >
              <div className="flex items-center gap-2 text-sm font-bold">
                {results[question.id] ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                    <span>Jawaban Benar</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-rose-600" aria-hidden="true" />
                    <span>Belum Tepat</span>
                  </>
                )}
              </div>
              <p className="text-sm leading-relaxed">{question.explanation}</p>
            </div>
          )}

          {/* Action Footer */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onNavigate('beranda')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Kembali ke Beranda</span>
            </button>

            {!submittedCurrent ? (
              <button
                type="button"
                disabled={!canSubmit}
                onClick={handleSubmitAnswer}
                className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  canSubmit
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                Periksa Jawaban
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNextQuestion}
                className="px-6 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {currentIdx < QUIZ_QUESTIONS.length - 1 ? 'Soal Berikutnya' : 'Lihat Hasil Kuis'}
              </button>
            )}
          </div>
        </section>
      ) : (
        /* Final Score & Procedure Synthesis Card */
        <div className="space-y-8 max-w-4xl">
          <section className="bg-white border border-emerald-300 rounded-xl p-6 lg:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-emerald-700">
                  Evaluasi Bagian 04 Selesai
                </p>
                <h2 className="text-2xl font-bold text-slate-900">
                  Hasil Kuis Petualangan Si Bolang
                </h2>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs text-slate-500">Skor Akhir</p>
                <p className="text-3xl font-bold text-emerald-700 font-mono-num">
                  {finalScore}%
                </p>
                <p className="text-xs text-slate-600 font-mono-num">
                  {totalCorrect} dari {QUIZ_QUESTIONS.length} soal benar
                </p>
              </div>
            </div>

            {/* Topic Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {(['Pengertian', 'Struktur & Jenis', 'Kebahasaan'] as const).map((topic) => {
                const topicQs = QUIZ_QUESTIONS.filter((q) => q.topic === topic);
                const topicRight = topicQs.filter((q) => results[q.id]).length;
                return (
                  <div key={topic} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-xs text-slate-500">{topic}</p>
                    <p className="text-lg font-bold text-slate-900 font-mono-num mt-1">
                      {topicRight}/{topicQs.length} Benar
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={handleRestartQuiz}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Ulangi Kuis</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('beranda')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Kembali ke Beranda</span>
              </button>
            </div>
          </section>

          {/* Answer to Beranda Problem Statement */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 lg:p-8 space-y-5">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900">
                Jawaban Misi Utama: Susun Kerangka Teks Prosedurmu
              </h3>
              <p className="text-sm text-slate-600">
                Pilih salah satu judul di bawah untuk menyusun kerangka teks prosedur solusi kecanduan gawai secara lengkap.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {TITLE_PRESETS.map((title) => (
                <button
                  key={title}
                  type="button"
                  onClick={() => setSelectedTitle(title)}
                  className={`px-3.5 py-2 rounded-lg border text-xs font-medium text-left transition-colors cursor-pointer ${
                    selectedTitle === title
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {title}
                </button>
              ))}
            </div>

            <pre className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
              {generatedOutlineText}
            </pre>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={handleCopyOutline}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                {copiedOutline ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                    <span>Kerangka Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Salin Kerangka Prosedur</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onNavigate('beranda')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Kembali ke Beranda</span>
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
