import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Layers, Wrench } from 'lucide-react';
import {
  PROCEDURE_TYPES,
  STRUCTURE_CHALLENGE_ITEMS,
  SectionId,
  StructureSlotItem,
} from '../data/mpiData';
import { ResilientImage } from './ResilientImage';

interface Module2Props {
  isCompleted: boolean;
  onComplete: () => void;
  onNavigate: (section: SectionId) => void;
}

type SlotKey = 'tujuan' | 'alat' | 'langkah' | 'penutup';

const SLOTS: { key: SlotKey; title: string; roleDesc: string }[] = [
  {
    key: 'tujuan',
    title: '1. Tujuan',
    roleDesc: 'Pengantar yang menjelaskan maksud atau hasil akhir yang ingin dicapai.',
  },
  {
    key: 'alat',
    title: '2. Alat dan Bahan',
    roleDesc: 'Daftar benda, perlengkapan, dan ukuran bahan yang diperlukan (opsional pada beberapa jenis).',
  },
  {
    key: 'langkah',
    title: '3. Langkah-langkah',
    roleDesc: 'Urutan tindakan sistematis dan kronologis dari awal hingga selesai.',
  },
  {
    key: 'penutup',
    title: '4. Penutup / Simpulan',
    roleDesc: 'Ucapan penyemangat, penekanan manfaat, atau saran akhir untuk pembaca.',
  },
];

export function Module2Struktur({ isCompleted, onComplete, onNavigate }: Module2Props) {
  const [activeTab, setActiveTab] = useState<'jenis' | 'susun'>('jenis');
  const [selectedTypeId, setSelectedTypeId] = useState<'menggunakan' | 'membuat' | 'melakukan'>('membuat');

  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [assignments, setAssignments] = useState<Partial<Record<SlotKey, string>>>({});
  const [checkedResult, setCheckedResult] = useState<boolean>(false);

  const selectedType = PROCEDURE_TYPES.find((t) => t.id === selectedTypeId) ?? PROCEDURE_TYPES[0];

  const assignedCardIds = Object.values(assignments).filter(Boolean) as string[];
  const availableCards = STRUCTURE_CHALLENGE_ITEMS.filter((c) => !assignedCardIds.includes(c.id));

  const handleAssignToSlot = (slotKey: SlotKey) => {
    setCheckedResult(false);
    if (selectedCardId) {
      setAssignments((prev) => {
        const next = { ...prev };
        // Remove selectedCardId if it was already in another slot
        (Object.keys(next) as SlotKey[]).forEach((k) => {
          if (next[k] === selectedCardId) {
            delete next[k];
          }
        });
        next[slotKey] = selectedCardId;
        return next;
      });
      setSelectedCardId(null);
    } else if (assignments[slotKey]) {
      // Clicking an occupied slot without a card selected returns card to pool
      setAssignments((prev) => {
        const next = { ...prev };
        delete next[slotKey];
        return next;
      });
    }
  };

  const allSlotsFilled = SLOTS.every((s) => Boolean(assignments[s.key]));
  const correctCount = SLOTS.filter((s) => {
    const cardId = assignments[s.key];
    const item = STRUCTURE_CHALLENGE_ITEMS.find((c) => c.id === cardId);
    return item?.correctSlot === s.key;
  }).length;
  const allCorrect = allSlotsFilled && correctCount === SLOTS.length;

  const handleVerifyAssembly = () => {
    setCheckedResult(true);
    if (allCorrect) {
      onComplete();
    }
  };

  const handleResetAssembly = () => {
    setAssignments({});
    setSelectedCardId(null);
    setCheckedResult(false);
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
          <span className="font-mono-num">Bagian 02 dari 04</span>
          <span aria-hidden="true">·</span>
          <span>Teknologi & Rekayasa</span>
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

      {/* Header + Segmented Mode Switch */}
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
            02. Kenali Struktur Teks Prosedur dan Jenis-jenisnya
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Pelajari tiga jenis teks prosedur dalam konteks mengatasi kecanduan gawai, lalu rakit struktur teksnya pada laboratorium susun blok.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
          <button
            type="button"
            onClick={() => setActiveTab('jenis')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'jenis'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            <span>1. Eksplorasi Jenis & Struktur</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('susun')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'susun'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
            <span>2. Praktik Susun Struktur</span>
          </button>
        </div>
      </header>

      {/* TAB 1: Exploration of 3 Types & Structures */}
      {activeTab === 'jenis' && (
        <section className="space-y-8">
          {/* Type Selector Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PROCEDURE_TYPES.map((typeItem, idx) => {
              const active = typeItem.id === selectedTypeId;
              return (
                <button
                  key={typeItem.id}
                  type="button"
                  onClick={() => setSelectedTypeId(typeItem.id)}
                  className={`text-left p-5 rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? 'bg-white border-emerald-500 ring-1 ring-emerald-500'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="text-xs font-mono-num font-semibold text-sky-700">
                    Jenis 0{idx + 1} · {typeItem.stemTag}
                  </div>
                  <h2 className="text-base font-bold text-slate-900 mt-1">{typeItem.label}</h2>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">{typeItem.description}</p>
                </button>
              );
            })}
          </div>

          {/* Selected Type Anatomy View */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 lg:p-8 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className={selectedType.image ? 'lg:col-span-7 space-y-6' : 'lg:col-span-12 space-y-6'}>
                <div className="space-y-2 border-b border-slate-100 pb-4">
                  <p className="text-xs font-semibold text-emerald-700">{selectedType.label}</p>
                  <h3 className="text-xl font-bold text-slate-900">{selectedType.title}</h3>
                  <p className="text-sm text-slate-600">
                    <strong className="text-slate-800">Ciri Khas Struktur:</strong> {selectedType.keyFeature}
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-sky-700 font-mono-num">Struktur 1 · Tujuan</p>
                    <p className="text-sm text-slate-700 leading-relaxed">{selectedType.structure.tujuan}</p>
                  </div>

                  {selectedType.structure.alatBahan && (
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-sky-700 font-mono-num">
                        Struktur 2 · Alat dan Bahan
                      </p>
                      <ul className="text-sm text-slate-700 space-y-1 list-disc list-inside">
                        {selectedType.structure.alatBahan.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-sky-700 font-mono-num">
                      Struktur {selectedType.structure.alatBahan ? '3' : '2'} · Langkah-langkah
                    </p>
                    <ol className="text-sm text-slate-700 space-y-1.5 list-decimal list-inside">
                      {selectedType.structure.langkah.map((step) => (
                        <li key={step} className="leading-relaxed">
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="space-y-1 pt-2 border-t border-slate-100">
                    <p className="text-xs font-semibold text-sky-700 font-mono-num">
                      Struktur {selectedType.structure.alatBahan ? '4' : '3'} · Penutup / Simpulan
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed">{selectedType.structure.penutup}</p>
                  </div>
                </div>
              </div>

              {selectedType.image && (
                <div className="lg:col-span-5">
                  <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                    <ResilientImage
                      src={selectedType.image}
                      alt={selectedType.imageAlt || selectedType.title}
                      fallbackTitle={selectedType.title}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  <p className="text-xs text-slate-500 mt-2">{selectedType.imageAlt}</p>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveTab('susun')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Lanjut ke Praktik Susun Struktur</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* TAB 2: Interactive Structure Assembly Lab */}
      {activeTab === 'susun' && (
        <section className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Misi Merakit: "Cara Menerapkan Jadwal Belajar Bebas Gawai"
                </h2>
                <p className="text-sm text-slate-600">
                  Klik salah satu kartu paragraf acak di sebelah kiri, lalu klik kotak struktur yang tepat di sebelah kanan untuk menaruhnya.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetAssembly}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer self-start"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Acak Ulang</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left: Pool of shuffled blocks */}
              <div className="lg:col-span-5 space-y-3">
                <h3 className="text-xs font-semibold text-slate-500">
                  Kartu Paragraf Tersedia ({availableCards.length})
                </h3>
                {availableCards.length === 0 ? (
                  <div className="p-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 text-center text-sm text-slate-500">
                    Semua kartu sudah dipasang ke kerangka struktur. Tekan "Periksa Susunan" di bawah.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {availableCards.map((card: StructureSlotItem) => {
                      const isSelected = selectedCardId === card.id;
                      return (
                        <button
                          key={card.id}
                          type="button"
                          onClick={() => setSelectedCardId(isSelected ? null : card.id)}
                          className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200'
                              : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                            <span className="text-sky-700 font-mono-num">{card.label}</span>
                            <span className="text-slate-500">
                              {isSelected ? 'Terpilih — Klik slot tujuan' : 'Klik untuk memilih'}
                            </span>
                          </div>
                          <p className="text-sm text-slate-800 leading-relaxed">{card.text}</p>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Right: 4 Target Structure Slots */}
              <div className="lg:col-span-7 space-y-3">
                <h3 className="text-xs font-semibold text-slate-500">
                  Kerangka Struktur Teks Prosedur
                </h3>
                <div className="space-y-3">
                  {SLOTS.map((slot) => {
                    const cardId = assignments[slot.key];
                    const card = STRUCTURE_CHALLENGE_ITEMS.find((c) => c.id === cardId);
                    const isCorrectSlot = card ? card.correctSlot === slot.key : false;

                    return (
                      <button
                        key={slot.key}
                        type="button"
                        onClick={() => handleAssignToSlot(slot.key)}
                        className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                          selectedCardId
                            ? 'border-emerald-400 bg-emerald-50/40 hover:bg-emerald-50'
                            : checkedResult && card
                            ? isCorrectSlot
                              ? 'border-emerald-400 bg-emerald-50'
                              : 'border-rose-300 bg-rose-50'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-slate-900">{slot.title}</span>
                          {checkedResult && card && (
                            <span
                              className={`text-xs font-semibold ${
                                isCorrectSlot ? 'text-emerald-700' : 'text-rose-700'
                              }`}
                            >
                              {isCorrectSlot ? 'Posisi Tepat' : 'Posisi Keliru'}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">{slot.roleDesc}</p>

                        {card ? (
                          <div className="mt-3 p-3 rounded-lg bg-white border border-slate-200 text-sm text-slate-800 leading-relaxed">
                            <span className="text-xs font-mono-num font-semibold text-sky-700 mr-2">
                              [{card.label}]
                            </span>
                            {card.text}
                            {checkedResult && !isCorrectSlot && (
                              <p className="text-xs text-rose-700 mt-2 font-medium">
                                Petunjuk: {card.hint}
                              </p>
                            )}
                          </div>
                        ) : (
                          <div className="mt-3 p-3 rounded-lg border border-dashed border-slate-300 text-xs text-slate-400">
                            {selectedCardId
                              ? 'Klik kotak ini untuk menempatkan kartu terpilih'
                              : 'Belum ada kartu yang dipasang'}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {checkedResult && (
              <div
                className={`p-4 rounded-lg border text-sm font-medium ${
                  allCorrect
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                    : 'bg-amber-50 border-amber-300 text-amber-900'
                }`}
              >
                {allCorrect
                  ? 'Hebat! Keempat bagian struktur berhasil dirakit secara tepat. Bagian 02 telah ditandai selesai.'
                  : `Masih ada ${SLOTS.length - correctCount} bagian yang belum tepat. Klik kartu yang keliru untuk melepasnya dan susun ulang!`}
              </div>
            )}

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
                <button
                  type="button"
                  disabled={!allSlotsFilled}
                  onClick={handleVerifyAssembly}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    allSlotsFilled
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer'
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Periksa Susunan</span>
                </button>

                {isCompleted && (
                  <button
                    type="button"
                    onClick={() => onNavigate('bagian-3')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Lanjut ke Bagian 03</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
