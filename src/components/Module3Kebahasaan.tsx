import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Search } from 'lucide-react';
import {
  ANALYZER_LINES,
  LINGUISTIC_CATEGORIES,
  LinguisticToken,
  REPAIR_CHALLENGES,
  SectionId,
} from '../data/mpiData';

interface Module3Props {
  isCompleted: boolean;
  onComplete: () => void;
  onNavigate: (section: SectionId) => void;
}

type CategoryKey = (typeof LINGUISTIC_CATEGORIES)[number]['id'];

export function Module3Kebahasaan({ isCompleted, onComplete, onNavigate }: Module3Props) {
  const [activeLens, setActiveLens] = useState<CategoryKey | 'semua'>('semua');
  const [selectedToken, setSelectedToken] = useState<LinguisticToken | null>(null);
  const [repairAnswers, setRepairAnswers] = useState<Record<string, number>>({});

  const solvedRepairsCount = REPAIR_CHALLENGES.filter((ch) => {
    const chosenIdx = repairAnswers[ch.id];
    return chosenIdx !== undefined && ch.options[chosenIdx]?.isCorrect;
  }).length;

  const allRepairsSolved = solvedRepairsCount === REPAIR_CHALLENGES.length;

  const handleSelectOption = (challengeId: string, optionIdx: number) => {
    const next = { ...repairAnswers, [challengeId]: optionIdx };
    setRepairAnswers(next);

    const nextSolved = REPAIR_CHALLENGES.filter((ch) => {
      const idx = next[ch.id];
      return idx !== undefined && ch.options[idx]?.isCorrect;
    }).length;

    if (nextSolved === REPAIR_CHALLENGES.length) {
      onComplete();
    }
  };

  const getCategoryMeta = (cat?: CategoryKey) =>
    LINGUISTIC_CATEGORIES.find((c) => c.id === cat);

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
          <span className="font-mono-num">Bagian 03 dari 04</span>
          <span aria-hidden="true">·</span>
          <span>Matematika & Bahasa</span>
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
          03. Kebahasaan Teks Prosedur
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Gunakan Lensa Kebahasaan untuk menyorot 5 ciri bahasa teks prosedur, lalu perbaiki kalimat-kalimat bermasalah di Bengkel Sunting.
        </p>
      </header>

      {/* Interactive Linguistic Analyzer */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Annotated Procedure Text (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900">
              Laboratorium Lensa Kebahasaan
            </h2>
            <p className="text-xs text-slate-500">
              Pilih filter kaidah di bawah dan klik kata yang tersorot untuk melihat fungsinya.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-1.5 p-1.5 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setActiveLens('semua')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeLens === 'semua'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Semua Kaidah
            </button>
            {LINGUISTIC_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveLens(cat.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeLens === cat.id
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat.dotLabel}
              </button>
            ))}
          </div>

          {/* Highlighted Text Area */}
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
            <p className="text-xs font-semibold text-slate-500">
              Teks Model: Cara Mengendalikan Waktu Layar Harian Secara Terukur
            </p>
            <ol className="space-y-3 list-decimal list-inside text-[15px] leading-relaxed text-slate-800">
              {ANALYZER_LINES.map((tokens, lineIdx) => (
                <li key={lineIdx}>
                  {tokens.map((tok, tokIdx) => {
                    if (!tok.category) {
                      return <span key={tokIdx}>{tok.text}</span>;
                    }
                    const isHighlighted = activeLens === 'semua' || activeLens === tok.category;
                    const meta = getCategoryMeta(tok.category);
                    if (!isHighlighted || !meta) {
                      return <span key={tokIdx}>{tok.text}</span>;
                    }
                    return (
                      <button
                        key={tokIdx}
                        type="button"
                        onClick={() => setSelectedToken(tok)}
                        className={`inline px-1.5 py-0.5 rounded border text-[14px] font-medium transition-transform hover:scale-[1.02] cursor-pointer ${meta.colorClass}`}
                      >
                        {tok.text}
                      </button>
                    );
                  })}
                </li>
              ))}
            </ol>
          </div>

          {/* Token Inspector Box */}
          <div className="p-4 rounded-lg border border-slate-200 bg-white flex items-start gap-3">
            <Search className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" aria-hidden="true" />
            {selectedToken ? (
              <div className="space-y-1">
                <p className="text-xs font-semibold text-sky-700">
                  {getCategoryMeta(selectedToken.category)?.name} · "{selectedToken.text}"
                </p>
                <p className="text-sm text-slate-700">{selectedToken.note}</p>
              </div>
            ) : (
              <p className="text-sm text-slate-500">
                Klik kata yang disorot warna pada teks di atas untuk memeriksa analisis kebahasaannya.
              </p>
            )}
          </div>
        </div>

        {/* Right: 5 Linguistic Rules Summary (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          {LINGUISTIC_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveLens(cat.id)}
              className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                activeLens === cat.id
                  ? 'bg-white border-slate-900'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900">{cat.name}</h3>
                <span className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${cat.colorClass}`}>
                  {cat.dotLabel}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{cat.shortDesc}</p>
              <p className="text-xs text-slate-500 mt-1.5">
                <strong className="text-slate-700">Contoh:</strong> {cat.examples}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Bengkel Sunting Kalimat (Sentence Repair Lab) */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900">
              Bengkel Sunting Kalimat Prosedur
            </h2>
            <p className="text-sm text-slate-600">
              Perbaiki 4 kalimat draf di bawah ini agar memenuhi kaidah kebahasaan teks prosedur yang baku dan terukur.
            </p>
          </div>
          <div className="text-sm font-mono-num font-semibold text-slate-900 whitespace-nowrap shrink-0">
            Tersunting: {solvedRepairsCount}/{REPAIR_CHALLENGES.length}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REPAIR_CHALLENGES.map((ch, idx) => {
            const chosenIdx = repairAnswers[ch.id];
            const chosenOpt = chosenIdx !== undefined ? ch.options[chosenIdx] : null;

            return (
              <div
                key={ch.id}
                className="p-5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono-num font-semibold text-sky-700">
                      Latihan 0{idx + 1} · {ch.targetAspect}
                    </span>
                    {chosenOpt?.isCorrect && (
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                        <span>Tepat</span>
                      </span>
                    )}
                  </div>

                  <div className="p-3 rounded-lg bg-white border border-slate-200 space-y-1">
                    <p className="text-xs text-slate-500">Draf Awal (Perlu Disunting):</p>
                    <p className="text-sm font-medium text-slate-900">"{ch.flawedSentence}"</p>
                    <p className="text-xs text-amber-700">{ch.problemNote}</p>
                  </div>

                  <div className="space-y-2 pt-1">
                    {ch.options.map((opt, optIdx) => {
                      const isChosen = chosenIdx === optIdx;
                      return (
                        <button
                          key={opt.text}
                          type="button"
                          onClick={() => handleSelectOption(ch.id, optIdx)}
                          className={`w-full text-left p-3 rounded-lg border text-sm transition-colors cursor-pointer ${
                            isChosen
                              ? opt.isCorrect
                                ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-medium'
                                : 'bg-rose-50 border-rose-300 text-rose-900'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          {opt.text}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {chosenOpt && (
                  <p
                    className={`text-xs font-medium pt-2 border-t border-slate-200 ${
                      chosenOpt.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {chosenOpt.feedback}
                  </p>
                )}
              </div>
            );
          })}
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

          {allRepairsSolved || isCompleted ? (
            <button
              type="button"
              onClick={() => {
                onComplete();
                onNavigate('bagian-4');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Lanjut ke Bagian 04 (Kuis)</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : (
            <p className="text-xs text-slate-500">
              Selesaikan seluruh 4 suntingan kalimat untuk menuntaskan Bagian 03.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
