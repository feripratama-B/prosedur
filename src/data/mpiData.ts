export type SectionId = 'beranda' | 'bagian-1' | 'bagian-2' | 'bagian-3' | 'bagian-4';

export interface ModuleMeta {
  id: Exclude<SectionId, 'beranda'>;
  number: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  stemFocus: string;
  estimatedMinutes: number;
}

export const MODULES: ModuleMeta[] = [
  {
    id: 'bagian-1',
    number: '01',
    shortTitle: 'Pengertian',
    title: 'Pengertian Teks Prosedur',
    subtitle: 'Pahami hakikat, tujuan, dan ciri teks prosedur melalui simulasi dampak gawai terhadap fokus belajar.',
    stemFocus: 'Sains & Matematika · Simulasi Beban Layar',
    estimatedMinutes: 6,
  },
  {
    id: 'bagian-2',
    number: '02',
    shortTitle: 'Struktur & Jenis',
    title: 'Kenali Struktur Teks Prosedur dan Jenis-jenisnya',
    subtitle: 'Bedah struktur (Tujuan, Alat & Bahan, Langkah, Penutup) serta tiga jenis prosedur dengan studi kasus nyata.',
    stemFocus: 'Teknologi & Rekayasa · Susun Blok Prosedur',
    estimatedMinutes: 8,
  },
  {
    id: 'bagian-3',
    number: '03',
    shortTitle: 'Kebahasaan',
    title: 'Kebahasaan Teks Prosedur',
    subtitle: 'Analisis dan sunting kalimat imperatif, kata kerja aktif, konjungsi temporal, keterangan, serta ukuran terukur.',
    stemFocus: 'Matematika & Bahasa · Bengkel Sunting Kalimat',
    estimatedMinutes: 7,
  },
  {
    id: 'bagian-4',
    number: '04',
    shortTitle: 'Kuis',
    title: 'Kuis Teks Prosedur',
    subtitle: 'Uji penguasaan konsep, pengurutan langkah, dan penyuntingan teks prosedur bertema detoks gawai.',
    stemFocus: 'Evaluasi Terpadu · 8 Tantangan Interaktif',
    estimatedMinutes: 8,
  },
];

export const ASSETS = {
  heroBolang: '/src/assets/images/hero_bolang_adventure_1795920025971.jpg',
  kotakParkir: '/src/assets/images/stem_kotak_parkir_1795920025847.jpg',
  aturanMata: '/src/assets/images/stem_aturan_mata_1795920027203.jpg',
};

export interface ProcedureTypeExample {
  id: 'menggunakan' | 'membuat' | 'melakukan';
  label: string;
  title: string;
  stemTag: string;
  description: string;
  keyFeature: string;
  image?: string;
  imageAlt?: string;
  structure: {
    tujuan: string;
    alatBahan?: string[];
    langkah: string[];
    penutup: string;
  };
}

export const PROCEDURE_TYPES: ProcedureTypeExample[] = [
  {
    id: 'menggunakan',
    label: 'Cara Menggunakan Sesuatu',
    title: 'Cara Mengaktifkan Mode Fokus pada Gawai Belajar',
    stemTag: 'Teknologi · Pengaturan Digital',
    description:
      'Memandu pengguna mengoperasikan perangkat keras atau fitur perangkat lunak secara berurutan agar terhindar dari gangguan notifikasi.',
    keyFeature: 'Umumnya memuat langkah operasional tombol/menu tanpa daftar bahan habis pakai.',
    structure: {
      tujuan:
        'Mengurangi gangguan notifikasi media sosial saat belajar sore hari sehingga konsentrasi meningkat hingga 60 menit penuh.',
      alatBahan: ['1 unit gawai pintar', 'Aplikasi bawaan Kesejahteraan Digital / Focus Mode'],
      langkah: [
        'Buka menu Pengaturan pada layar utama gawai Anda.',
        'Pilih submenu Kesejahteraan Digital dan Kontrol Orang Tua.',
        'Ketuk opsi Mode Fokus lalu centang aplikasi gim dan media sosial yang perlu dibatasi.',
        'Atur jadwal aktif otomatis mulai pukul 18.30 hingga 20.00 WIB.',
        'Tekan tombol Aktifkan Sekarang sebelum mulai membuka buku pelajaran.',
      ],
      penutup:
        'Dengan Mode Fokus aktif, gawai tetap aman digunakan untuk mencari materi tanpa godaan pesan masuk.',
    },
  },
  {
    id: 'membuat',
    label: 'Cara Membuat Sesuatu',
    title: 'Cara Membuat Kotak Parkir Gawai dari Kardus Bekas',
    stemTag: 'Rekayasa & Matematika · Rancang Bangun',
    description:
      'Memandu pembaca merakit suatu karya atau alat nyata dengan menyertakan ukuran alat dan bahan secara presisi.',
    keyFeature: 'Wajib mencantumkan bagian Alat dan Bahan lengkap dengan satuan ukuran (cm, buah, ml).',
    image: ASSETS.kotakParkir,
    imageAlt: 'Diagram teknis Kotak Parkir Gawai dari kardus bekas dengan ukuran sentimeter',
    structure: {
      tujuan:
        'Menghasilkan wadah penyimpanan gawai berukuran presisi agar siswa tidak tergoda menyentuh layar selama jam belajar.',
      alatBahan: [
        '1 lembar kardus tebal ukuran 40 cm × 30 cm',
        '1 buah penggaris besi 30 cm dan pensil',
        '1 buah gunting atau cutter (gunakan hati-hati)',
        '50 ml lem kayu atau selotip kertas secukupnya',
      ],
      langkah: [
        'Ukur alas kardus sepanjang 20 cm dan lebar 12 cm menggunakan penggaris, lalu beri tanda.',
        'Gambar empat sisi dinding dengan tinggi masing-masing 10 cm, lalu potong sesuai garis.',
        'Rakit keempat dinding di atas alas kardus dan rekatkan setiap sudut menggunakan lem.',
        'Buat dua sekat pemisah di bagian tengah berukuran 12 cm × 8 cm agar muat dua gawai.',
        'Pasang pengait penutup sederhana di bagian depan dan diamkan selama 15 menit hingga lem kering.',
      ],
      penutup:
        'Kotak Parkir Gawai siap diletakkan di sudut meja belajar sebagai penanda dimulainya waktu bebas layar.',
    },
  },
  {
    id: 'melakukan',
    label: 'Cara Melakukan Sesuatu',
    title: 'Cara Melakukan Aturan Kesehatan Mata 20-20-20',
    stemTag: 'Sains Kesehatan · Biologi Penglihatan',
    description:
      'Memandu pembaca menjalankan suatu aktivitas atau kebiasaan teratur untuk menjaga keselamatan, kesehatan, maupun keteraturan kerja.',
    keyFeature: 'Menekankan urutan aktivitas tubuh/kebiasaan dan sering kali tidak memerlukan bahan fisik.',
    image: ASSETS.aturanMata,
    imageAlt: 'Ilustrasi siswa mengistirahatkan mata dengan melihat pepohonan hijau di luar jendela sejauh 6 meter',
    structure: {
      tujuan:
        'Mencegah kelelahan otot siliaris mata dan paparan cahaya biru berlebih saat terpaksa mengerjakan tugas daring.',
      langkah: [
        'Setel pengatur waktu mekanis atau jam meja tepat pada angka 20 menit sebelum menatap layar.',
        'Berhentilah menatap layar segera setelah penanda waktu berbunyi.',
        'Arahkan pandangan mata ke luar jendela menuju objek alami berjarak minimal 6 meter (20 kaki).',
        'Pertahankan pandangan jauh tersebut selama 20 detik sambil berkedip secara perlahan.',
        'Lakukan peregangan leher ringan sebelum kembali melanjutkan tugas.',
      ],
      penutup:
        'Kebiasaan sederhana ini menjaga kelembapan kornea mata dan membantu otak tetap segar saat belajar.',
    },
  },
];

export interface StructureSlotItem {
  id: string;
  correctSlot: 'tujuan' | 'alat' | 'langkah' | 'penutup';
  label: string;
  text: string;
  hint: string;
}

export const STRUCTURE_CHALLENGE_ITEMS: StructureSlotItem[] = [
  {
    id: 'blk-penutup',
    correctSlot: 'penutup',
    label: 'Kartu A',
    text: 'Selamat mencoba jadwal bebas gawai ini! Apabila dijalankan secara konsisten selama 7 hari, kualitas tidur dan fokus belajarmu akan membaik.',
    hint: 'Berisi ucapan penyemangat dan simpulan manfaat apabila prosedur berhasil dilakukan.',
  },
  {
    id: 'blk-alat',
    correctSlot: 'alat',
    label: 'Kartu B',
    text: 'Siapkan: 1 buah jam weker analog, 1 lembar kertas jadwal ukuran A4, 1 buah spidol warna, dan 1 Kotak Parkir Gawai.',
    hint: 'Memuat daftar benda serta ukuran/jumlah pasti yang dibutuhkan sebelum bekerja.',
  },
  {
    id: 'blk-tujuan',
    correctSlot: 'tujuan',
    label: 'Kartu C',
    text: 'Kecanduan gawai dapat menurunkan daya ingat dan waktu tidur pelajar. Panduan ini disusun untuk membantu siswa memangkas waktu layar hingga 50% setiap malam.',
    hint: 'Menjelaskan latar belakang masalah dan hasil akhir yang ingin dicapai.',
  },
  {
    id: 'blk-langkah',
    correctSlot: 'langkah',
    label: 'Kartu D',
    text: '1) Matikan data seluler pukul 19.00 WIB. 2) Simpan gawai ke dalam Kotak Parkir. 3) Putar jam weker ke 45 menit. 4) Mulailah membaca buku tanpa gangguan layar.',
    hint: 'Memuat urutan tindakan sistematis dari awal hingga selesai.',
  },
];

export interface LinguisticToken {
  text: string;
  category?: 'imperatif' | 'aktif' | 'temporal' | 'keterangan' | 'numerik';
  note?: string;
}

export const LINGUISTIC_CATEGORIES = [
  {
    id: 'imperatif' as const,
    name: 'Kalimat / Kata Imperatif',
    shortDesc: 'Kata perintah atau larangan yang meminta pembaca melakukan tindakan langsung.',
    examples: 'Letakkan, Aktifkan, Putar, Jangan buka',
    colorClass: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    dotLabel: 'Imperatif',
  },
  {
    id: 'aktif' as const,
    name: 'Kata Kerja Aktif',
    shortDesc: 'Verba berimbuhan me- yang menunjukkan tindakan nyata subjek.',
    examples: 'mengukur, mencatat, mengatur, memotong',
    colorClass: 'bg-sky-100 text-sky-900 border-sky-300',
    dotLabel: 'Kerja Aktif',
  },
  {
    id: 'temporal' as const,
    name: 'Konjungsi Urutan (Temporal)',
    shortDesc: 'Kata hubung penanda urutan waktu atau tahap kegiatan.',
    examples: 'Pertama, Setelah itu, Kemudian, Terakhir',
    colorClass: 'bg-amber-100 text-amber-900 border-amber-300',
    dotLabel: 'Konjungsi',
  },
  {
    id: 'keterangan' as const,
    name: 'Kata Keterangan',
    shortDesc: 'Menjelaskan cara, alat, maupun tujuan pelaksanaan langkah.',
    examples: 'dengan tertib, menggunakan penggaris, agar fokus',
    colorClass: 'bg-violet-100 text-violet-900 border-violet-300',
    dotLabel: 'Keterangan',
  },
  {
    id: 'numerik' as const,
    name: 'Kata Bilangan & Ukuran',
    shortDesc: 'Penanda jumlah atau satuan ukur pasti (aspek Matematika dalam STEM).',
    examples: '45 menit, 20 cm, 2 kali, 6 meter',
    colorClass: 'bg-rose-100 text-rose-900 border-rose-300',
    dotLabel: 'Ukuran STEM',
  },
];

export const ANALYZER_LINES: LinguisticToken[][] = [
  [
    { text: 'Pertama', category: 'temporal', note: 'Konjungsi urutan awal tahap.' },
    { text: ', ' },
    { text: 'hitung', category: 'imperatif', note: 'Kata kerja perintah tanpa imbuhan me-.' },
    { text: ' rata-rata waktu layar harianmu ' },
    { text: 'selama 3 hari', category: 'numerik', note: 'Ukuran durasi pengamatan terukur.' },
    { text: ' ' },
    { text: 'dengan cermat', category: 'keterangan', note: 'Kata keterangan cara.' },
    { text: '.' },
  ],
  [
    { text: 'Setelah itu', category: 'temporal', note: 'Konjungsi temporal penanda langkah lanjutan.' },
    { text: ', siswa ' },
    { text: 'mengatur', category: 'aktif', note: 'Kata kerja aktif berimbuhan me-.' },
    { text: ' batas pemakaian gawai maksimal ' },
    { text: '90 menit', category: 'numerik', note: 'Satuan ukuran waktu (Matematika STEM).' },
    { text: ' per hari ' },
    { text: 'menggunakan fitur Screen Time', category: 'keterangan', note: 'Kata keterangan alat.' },
    { text: '.' },
  ],
  [
    { text: 'Kemudian', category: 'temporal', note: 'Konjungsi urutan antarlangkah.' },
    { text: ', ' },
    { text: 'letakkan', category: 'imperatif', note: 'Kata imperatif berakhiran -kan.' },
    { text: ' gawai ke dalam kotak parkir ' },
    { text: 'berjarak 2 meter', category: 'numerik', note: 'Ukuran jarak fisik agar tidak mudah diraih.' },
    { text: ' dari meja belajar ' },
    { text: 'agar konsentrasi tetap terjaga', category: 'keterangan', note: 'Kata keterangan tujuan.' },
    { text: '.' },
  ],
  [
    { text: 'Terakhir', category: 'temporal', note: 'Konjungsi urutan penutup langkah.' },
    { text: ', ' },
    { text: 'mencatat', category: 'aktif', note: 'Kata kerja aktif mengamati perubahan.' },
    { text: ' hasil pengurangan waktu layar ' },
    { text: 'setiap malam pukul 20.30', category: 'numerik', note: 'Penanda waktu spesifik.' },
    { text: ' dan ' },
    { text: 'evaluasi', category: 'imperatif', note: 'Kata kerja perintah untuk meninjau hasil.' },
    { text: ' progresmu ' },
    { text: 'secara jujur', category: 'keterangan', note: 'Kata keterangan cara.' },
    { text: '.' },
  ],
];

export interface RepairChallenge {
  id: string;
  targetAspect: string;
  flawedSentence: string;
  problemNote: string;
  options: {
    text: string;
    isCorrect: boolean;
    feedback: string;
  }[];
}

export const REPAIR_CHALLENGES: RepairChallenge[] = [
  {
    id: 'rep-1',
    targetAspect: 'Kalimat Imperatif',
    flawedSentence: 'Sebaliknya nanti gawainya ditaruh saja di dalam kotak.',
    problemNote: 'Kalimat masih berbentuk pasif dan kurang tegas sebagai perintah.',
    options: [
      {
        text: 'Letakkan gawai ke dalam kotak parkir sebelum jam belajar dimulai!',
        isCorrect: true,
        feedback: 'Tepat! Kata "Letakkan" merupakan kata kerja imperatif yang tegas dan jelas.',
      },
      {
        text: 'Gawai akan diletakkan oleh siswa saat akan belajar.',
        isCorrect: false,
        feedback: 'Belum tepat. Ini masih kalimat pasif berita, bukan kalimat perintah.',
      },
      {
        text: 'Mungkin gawai bisa disimpan kalau kamu merasa terganggu.',
        isCorrect: false,
        feedback: 'Belum tepat. Kalimat masih berupa saran ragu-ragu, bukan instruksi prosedur.',
      },
    ],
  },
  {
    id: 'rep-2',
    targetAspect: 'Kata Bilangan & Ukuran STEM',
    flawedSentence: 'Gunakan kardus secukupnya dan istirahatkan mata agak lama.',
    problemNote: 'Ukuran bahan dan durasi waktu masih kabur ("secukupnya", "agak lama").',
    options: [
      {
        text: 'Potong kardus ukuran 20 cm × 12 cm dan istirahatkan mata selama 20 detik.',
        isCorrect: true,
        feedback: 'Benar! Satuan sentimeter dan detik membuat prosedur akurat dan dapat diuji ulang.',
      },
      {
        text: 'Ambil kardus yang cukup besar lalu lihat ke luar sebentar saja.',
        isCorrect: false,
        feedback: 'Belum tepat. "Cukup besar" dan "sebentar" masih belum terukur secara matematis.',
      },
      {
        text: 'Siapkan kardus apa saja dan pejamkan mata sampai mengantuk.',
        isCorrect: false,
        feedback: 'Belum tepat. Instruksi tersebut tidak memiliki batas ukur yang jelas.',
      },
    ],
  },
  {
    id: 'rep-3',
    targetAspect: 'Konjungsi Urutan (Temporal)',
    flawedSentence: 'Matikan notifikasi gawai. Kamu mulai membaca buku paket IPA.',
    problemNote: 'Antarkalimat terputus tanpa kata hubung urutan waktu.',
    options: [
      {
        text: 'Matikan notifikasi gawai, kemudian mulailah membaca buku paket IPA.',
        isCorrect: true,
        feedback: 'Tepat! Konjungsi "kemudian" merangkai dua langkah secara kronologis.',
      },
      {
        text: 'Matikan notifikasi gawai karena kamu mulai membaca buku paket IPA.',
        isCorrect: false,
        feedback: 'Belum tepat. Kata "karena" menyatakan sebab-akibat, bukan urutan waktu.',
      },
      {
        text: 'Matikan notifikasi gawai walaupun kamu membaca buku paket IPA.',
        isCorrect: false,
        feedback: 'Belum tepat. Kata "walaupun" menyatakan pertentangan, bukan urutan.',
      },
    ],
  },
  {
    id: 'rep-4',
    targetAspect: 'Kata Keterangan Alat & Tujuan',
    flawedSentence: 'Ukur waktu bermain gim supaya selesai.',
    problemNote: 'Tidak jelas alat ukurnya dan tujuan prosedurnya masih kurang bermakna.',
    options: [
      {
        text: 'Ukur waktu bermain gim menggunakan pengatur waktu agar durasi layar tetap terkendali.',
        isCorrect: true,
        feedback: 'Sempurna! Terdapat keterangan alat ("menggunakan pengatur waktu") dan tujuan ("agar durasi layar tetap terkendali").',
      },
      {
        text: 'Ukur waktu bermain gim di ruang tamu rumah.',
        isCorrect: false,
        feedback: 'Belum tepat. "Di ruang tamu" hanya keterangan tempat, belum memuat alat dan tujuan.',
      },
      {
        text: 'Mainkan gim dengan teman-teman di waktu sore.',
        isCorrect: false,
        feedback: 'Belum tepat. Kalimat justru menyimpang dari tujuan mengurangi kecanduan gawai.',
      },
    ],
  },
];

export interface QuizQuestion {
  id: string;
  topic: 'Pengertian' | 'Struktur & Jenis' | 'Kebahasaan';
  type: 'choice' | 'order';
  question: string;
  options?: string[];
  correctIndex?: number;
  orderItems?: string[];
  correctOrder?: string[];
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'Pengertian',
    type: 'choice',
    question:
      'Mengapa teks prosedur efektif digunakan untuk menyelesaikan masalah siswa yang kecanduan gawai?',
    options: [
      'Karena berisi cerita pengalaman sedih siswa saat dimarahi guru',
      'Karena menyajikan langkah sistematis dan terukur yang mudah dipraktikkan langsung',
      'Karena hanya memuat daftar larangan tanpa solusi pengganti',
      'Karena menggunakan bahasa kiasan agar pembaca menebak maksudnya',
    ],
    correctIndex: 1,
    explanation:
      'Teks prosedur bertujuan memandu pembaca melakukan tindakan secara sistematis, urut, dan terukur sehingga masalah nyata seperti kecanduan gawai bisa diatasi tahap demi tahap.',
  },
  {
    id: 'q2',
    topic: 'Pengertian',
    type: 'choice',
    question:
      'Manakah pernyataan yang paling tepat mengenai fungsi utama teks prosedur?',
    options: [
      'Menggambarkan keindahan fisik sebuah perangkat elektronik',
      'Meyakinkan pembaca agar membeli gawai keluaran terbaru',
      'Memberikan panduan langkah agar kegiatan terlaksana tepat, aman, dan berhasil',
      'Menceritakan kronologi sejarah penemuan telepon genggam',
    ],
    correctIndex: 2,
    explanation:
      'Fungsi teks prosedur adalah memberikan petunjuk berurutan sehingga pembaca dapat melakukan, membuat, atau menggunakan sesuatu secara tepat dan aman.',
  },
  {
    id: 'q3',
    topic: 'Struktur & Jenis',
    type: 'choice',
    question:
      'Teks prosedur berjudul "Cara Membuat Kotak Parkir Gawai dari Kardus Bekas" termasuk jenis teks prosedur...',
    options: [
      'Cara menggunakan sesuatu',
      'Cara membuat sesuatu',
      'Cara melakukan kebiasaan',
      'Teks laporan hasil observasi',
    ],
    correctIndex: 1,
    explanation:
      'Judul tersebut memandu pembuatan produk fisik (Kotak Parkir Gawai) lengkap dengan alat, bahan, dan ukurannya, sehingga termasuk prosedur cara membuat sesuatu.',
  },
  {
    id: 'q4',
    topic: 'Struktur & Jenis',
    type: 'choice',
    question:
      'Bagian teks prosedur yang memuat informasi "1 lembar kardus 40 × 30 cm, 1 gunting, dan 50 ml lem kayu" disebut bagian...',
    options: ['Tujuan', 'Alat dan Bahan', 'Langkah-langkah', 'Penutup'],
    correctIndex: 1,
    explanation:
      'Alat dan Bahan mencantumkan benda, perkakas, serta material lengkap dengan jumlah atau ukurannya sebelum proses pembuatan dimulai.',
  },
  {
    id: 'q5',
    topic: 'Struktur & Jenis',
    type: 'order',
    question:
      'Urutkan 4 langkah berikut agar menjadi prosedur "Cara Memulai Sesi Belajar Bebas Gawai" yang logis!',
    orderItems: [
      'Putar pengatur waktu belajar selama 45 menit dan mulai membuka buku.',
      'Simpan gawai ke dalam Kotak Parkir di luar jangkauan tangan.',
      'Tentukan target materi yang akan dipelajari sore ini.',
      'Aktifkan mode senyap atau Mode Fokus pada gawai.',
    ],
    correctOrder: [
      'Tentukan target materi yang akan dipelajari sore ini.',
      'Aktifkan mode senyap atau Mode Fokus pada gawai.',
      'Simpan gawai ke dalam Kotak Parkir di luar jangkauan tangan.',
      'Putar pengatur waktu belajar selama 45 menit dan mulai membuka buku.',
    ],
    explanation:
      'Urutan logis dimulai dari menetapkan tujuan/target belajar, mengamankan pengaturan gawai, menyimpan gawai ke kotak parkir, lalu menjalankan timer belajar.',
  },
  {
    id: 'q6',
    topic: 'Kebahasaan',
    type: 'choice',
    question:
      'Manakah kalimat berikut yang menggunakan kata kerja imperatif (perintah) secara tepat?',
    options: [
      'Siswa sedang mematikan layar gawai sebelum tidur.',
      'Matikan layar gawai 60 menit sebelum waktu tidur malam!',
      'Layar gawai dimatikan oleh Bolang pada pukul sembilan.',
      'Sebaiknya layar gawai tidak usah dilihat terus-menerus.',
    ],
    correctIndex: 1,
    explanation:
      'Kata "Matikan" merupakan kata kerja perintah tegas yang langsung mengarahkan pembaca melakukan tindakan pada langkah prosedur.',
  },
  {
    id: 'q7',
    topic: 'Kebahasaan',
    type: 'choice',
    question:
      'Perhatikan kalimat: "Setelah itu, arahkan pandangan ke luar jendela sejauh 6 meter selama 20 detik agar otot mata rileks." Kata yang berfungsi sebagai konjungsi temporal adalah...',
    options: ['Arahkan', 'Sejauh 6 meter', 'Setelah itu', 'Agar otot mata rileks'],
    correctIndex: 2,
    explanation:
      '"Setelah itu" adalah konjungsi temporal (urutan waktu). "Arahkan" adalah kata imperatif, "6 meter" adalah ukuran, dan "agar..." adalah keterangan tujuan.',
  },
  {
    id: 'q8',
    topic: 'Kebahasaan',
    type: 'choice',
    question:
      'Unsur STEM Matematika pada kalimat "Kurangi durasi bermain gim dari 180 menit menjadi 60 menit per hari" ditunjukkan oleh kaidah kebahasaan...',
    options: [
      'Kata keterangan tempat',
      'Kata bilangan dan satuan ukuran',
      'Konjungsi pertentangan',
      'Kalimat tanya retoris',
    ],
    correctIndex: 1,
    explanation:
      'Penyebutan angka pasti beserta satuannya ("180 menit", "60 menit") merupakan kaidah kata bilangan/ukuran yang mencerminkan ketepatan matematis dalam prosedur.',
  },
];
