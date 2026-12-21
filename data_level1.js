// ============================================================
// ALIFIA v2 - DATA LEVEL 1 (data_level1.js)
// Berisi urutan langkah & seluruh huruf hijaiyah per makhraj
// ============================================================

const STEP_NAMES = [
    '1/8 • Kenalan & Makhraj',
    '2/8 • Imlak Menulis',
    '3/8 • Harakat Lengkap',
    '4/8 • Latihan Baca Acak',
    '5/8 • Kedudukan Sambung',
    '6/8 • Contoh Kata',
    '7/8 • Cari di Ayat Al-Qur\'an',
    '8/8 • Uji Mendengarkan (Imlak)'
];

const UNITS = [
    // ===== KELOMPOK 1: AL-HALQ (TENGGOROKAN) =====
    {
        id: 'alif',
        group: 'Al-Halq (Tenggorokan)',
        makhrajLevel: 'bottom',
        char: 'ا',
        name: 'Alif / Hamzah',
        latin: 'A',
        makhraj: 'Pangkal Tenggorokan (Aqshal Halq)',
        makhrajDesc: 'Dikeluarkan dari tenggorokan paling bawah. Saat berharakat dibaca jelas seperti "A, I, U" tanpa sengau.',
        tip: 'Tarik garis lurus tegak dari atas ke bawah',
        canConnectLeft: false,
        forms: { tunggal: 'ا', awal: 'ا', tengah: 'ـا', akhir: 'ـا' },
        harakat: { a: 'اَ', i: 'اِ', u: 'اُ', an: 'اً', in: 'اٍ', un: 'اٌ', sukun: 'اْ', tasydid: 'بَأَّ' },
        harakatPool: ['اَ', 'اِ', 'اُ', 'أَ', 'إِ', 'أُ'],
        examples: [
            { word: 'اَمَرَ', pos: 'Di Awal', latin: 'A-ma-ra' },
            { word: 'سَاَلَ', pos: 'Di Tengah', latin: 'Sa-a-la' },
            { word: 'قَرَاَ', pos: 'Di Akhir', latin: 'Qa-ra-a' }
        ],
        matchChars: ['ا', 'أ', 'إ', 'آ', 'ٱ'],
        ayah: {
            surah: 'QS. Al-Ikhlas: 1',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/112001.mp3',
            instruction: 'Sentuh semua kata yang mengandung huruf Alif / Hamzah (ا / أ):',
            tokens: ['قُلْ', 'هُوَ', 'اللَّهُ', 'أَحَدٌ']
        }
    },
    {
        id: 'haa',
        group: 'Al-Halq (Tenggorokan)',
        makhrajLevel: 'bottom',
        char: 'هـ',
        name: 'Ha Besar',
        latin: 'Ha',
        makhraj: 'Pangkal Tenggorokan (Aqshal Halq)',
        makhrajDesc: 'Keluar dari tenggorokan paling bawah dengan hembusan nafas halus dan ringan (seperti "Ha" pada kata "Hati").',
        tip: 'Buat lengkungan membulat dari kanan ke kiri',
        canConnectLeft: true,
        forms: { tunggal: 'ه', awal: 'هـ', tengah: 'ـهـ', akhir: 'ـه' },
        harakat: { a: 'هَ', i: 'هِ', u: 'هُ', an: 'هًا', in: 'هٍ', un: 'هٌ', sukun: 'اَهْ', tasydid: 'اَهَّ' },
        harakatPool: ['هَ', 'هِ', 'هُ', 'هًا', 'هٍ', 'هٌ', 'اَهْ'],
        examples: [
            { word: 'هَدَى', pos: 'Di Awal', latin: 'Ha-daa' },
            { word: 'لَهَبٍ', pos: 'Di Tengah', latin: 'La-ha-bin' },
            { word: 'اللَّهُ', pos: 'Di Akhir', latin: 'Allaa-hu' }
        ],
        matchChars: ['ه', 'ـه'],
        ayah: {
            surah: 'QS. Al-Fatihah: 2',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/001002.mp3',
            instruction: 'Sentuh semua kata yang mengandung huruf Ha Besar (هـ / ـه):',
            tokens: ['الْحَمْدُ', 'لِلَّهِ', 'رَبِّ', 'الْعَالَمِينَ']
        }
    },
    {
        id: 'ain',
        group: 'Al-Halq (Tenggorokan)',
        makhrajLevel: 'middle',
        char: 'ع',
        name: '\'Ain',
        latin: '\'A',
        makhraj: 'Tengah Tenggorokan (Wasathul Halq)',
        makhrajDesc: 'Dikeluarkan dari tengah tenggorokan dengan sedikit menekan agar bunyi terdengar bulat dan khas.',
        tip: 'Buat lengkungan kecil di atas lalu perut besar di bawah',
        canConnectLeft: true,
        forms: { tunggal: 'ع', awal: 'عـ', tengah: 'ـعـ', akhir: 'ـع' },
        harakat: { a: 'عَ', i: 'عِ', u: 'عُ', an: 'عًا', in: 'عٍ', un: 'عٌ', sukun: 'اَعْ', tasydid: 'اَعَّ' },
        harakatPool: ['عَ', 'عِ', 'عُ', 'عًا', 'عٍ', 'عٌ', 'اَعْ'],
        examples: [
            { word: 'عَبَدَ', pos: 'Di Awal', latin: '\'A-ba-da' },
            { word: 'جَعَلَ', pos: 'Di Tengah', latin: 'Ja-\'a-la' },
            { word: 'سَمِعَ', pos: 'Di Akhir', latin: 'Sa-mi-\'a' }
        ],
        matchChars: ['ع', 'ـع'],
        ayah: {
            surah: 'QS. Al-Fatihah: 5',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/001005.mp3',
            instruction: 'Sentuh semua kata yang mengandung huruf \'Ain (ع):',
            tokens: ['إِيَّاكَ', 'نَعْبُدُ', 'وَإِيَّاكَ', 'نَسْتَعِينُ']
        }
    },
    {
        id: 'ha',
        group: 'Al-Halq (Tenggorokan)',
        makhrajLevel: 'middle',
        char: 'ح',
        name: 'Ha Bersih',
        latin: 'Ha',
        makhraj: 'Tengah Tenggorokan (Wasathul Halq)',
        makhrajDesc: 'Keluar dari tengah tenggorokan dengan suara nafas bersih dan agak kering (pedas), tanpa titik.',
        tip: 'Tarik garis lengkung di atas lalu turun membulat ke bawah',
        canConnectLeft: true,
        forms: { tunggal: 'ح', awal: 'حـ', tengah: 'ـحـ', akhir: 'ـح' },
        harakat: { a: 'حَ', i: 'حِ', u: 'حُ', an: 'حًا', in: 'حٍ', un: 'حٌ', sukun: 'اَحْ', tasydid: 'اَحَّ' },
        harakatPool: ['حَ', 'حِ', 'حُ', 'حًا', 'حٍ', 'حٌ', 'اَحْ'],
        examples: [
            { word: 'حَمِدَ', pos: 'Di Awal', latin: 'Ha-mi-da' },
            { word: 'رَحِمَ', pos: 'Di Tengah', latin: 'Ra-hi-ma' },
            { word: 'فَتَحَ', pos: 'Di Akhir', latin: 'Fa-ta-ha' }
        ],
        matchChars: ['ح', 'ـح'],
        ayah: {
            surah: 'QS. Al-Fatihah: 1',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/001001.mp3',
            instruction: 'Sentuh semua kata yang mengandung huruf Ha Bersih (ح):',
            tokens: ['بِسْمِ', 'اللَّهِ', 'الرَّحْمَٰنِ', 'الرَّحِيمِ']
        }
    },
    {
        id: 'ghain',
        group: 'Al-Halq (Tenggorokan)',
        makhrajLevel: 'top',
        char: 'غ',
        name: 'Ghain',
        latin: 'Gha',
        makhraj: 'Ujung Tenggorokan (Adnal Halq)',
        makhrajDesc: 'Keluar dari tenggorokan paling atas mendekati pangkal lidah, dengan suara lembut agak bergetar seperti berkumur ringan.',
        tip: 'Seperti huruf Ain, tambahkan satu titik di atasnya',
        canConnectLeft: true,
        forms: { tunggal: 'غ', awal: 'غـ', tengah: 'ـغـ', akhir: 'ـغ' },
        harakat: { a: 'غَ', i: 'غِ', u: 'غُ', an: 'غًا', in: 'غٍ', un: 'غٌ', sukun: 'اَغْ', tasydid: 'اَغَّ' },
        harakatPool: ['غَ', 'غِ', 'غُ', 'غًا', 'غٍ', 'غٌ', 'اَغْ'],
        examples: [
            { word: 'غَفَرَ', pos: 'Di Awal', latin: 'Gha-fa-ra' },
            { word: 'يَغْفِرُ', pos: 'Di Tengah', latin: 'Yagh-fi-ru' },
            { word: 'بَلَغَ', pos: 'Di Akhir', latin: 'Ba-la-gha' }
        ],
        matchChars: ['غ', 'ـغ'],
        ayah: {
            surah: 'QS. Al-Fatihah: 7',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/001007.mp3',
            instruction: 'Sentuh semua kata yang mengandung huruf Ghain (غ):',
            tokens: ['غَيْرِ', 'الْمَغْضُوبِ', 'عَلَيْهِمْ', 'وَلَا', 'الضَّالِّينَ']
        }
    },
    {
        id: 'kha',
        group: 'Al-Halq (Tenggorokan)',
        makhrajLevel: 'top',
        char: 'خ',
        name: 'Kho',
        latin: 'Kha',
        makhraj: 'Ujung Tenggorokan (Adnal Halq)',
        makhrajDesc: 'Keluar dari tenggorokan paling atas dengan suara agak tebal/serak seperti orang mendengkur halus.',
        tip: 'Seperti huruf Ha bersih, tambahkan satu titik di atasnya',
        canConnectLeft: true,
        forms: { tunggal: 'خ', awal: 'خـ', tengah: 'ـخـ', akhir: 'ـخ' },
        harakat: { a: 'خَ', i: 'خِ', u: 'خُ', an: 'خًا', in: 'خٍ', un: 'خٌ', sukun: 'اَخْ', tasydid: 'اَخَّ' },
        harakatPool: ['خَ', 'خِ', 'خُ', 'خًا', 'خٍ', 'خٌ', 'اَخْ'],
        examples: [
            { word: 'خَلَقَ', pos: 'Di Awal', latin: 'Kha-la-qa' },
            { word: 'دَخَلَ', pos: 'Di Tengah', latin: 'Da-kha-la' },
            { word: 'نَسَخَ', pos: 'Di Akhir', latin: 'Na-sa-kha' }
        ],
        matchChars: ['خ', 'ـخ'],
        ayah: {
            surah: 'QS. Al-Falaq: 1',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/113001.mp3',
            instruction: 'Sentuh kata yang mengandung huruf Kho (خ) pada ayat ini:',
            tokens: ['قُلْ', 'أَعُوذُ', 'بِرَبِّ', 'الْفَلَقِ']
        }
    },

    // ===== KELOMPOK 2: ASY-SYAFATAN (BIBIR) =====
    {
        id: 'ba',
        group: 'Asy-Syafatan (Bibir)',
        makhrajLevel: 'lips',
        char: 'ب',
        name: 'Ba',
        latin: 'Ba',
        makhraj: 'Kedua Bibir (Asy-Syafatan)',
        makhrajDesc: 'Dikeluarkan dengan merapatkan kedua bibir bagian dalam lalu dilepas dengan jelas.',
        tip: 'Buat mangkuk datar dari kanan ke kiri, satu titik di bawah',
        canConnectLeft: true,
        forms: { tunggal: 'ب', awal: 'بـ', tengah: 'ـبـ', akhir: 'ـب' },
        harakat: { a: 'بَ', i: 'بِ', u: 'بُ', an: 'بًا', in: 'بٍ', un: 'بٌ', sukun: 'اَبْ', tasydid: 'اَبَّ' },
        harakatPool: ['بَ', 'بِ', 'بُ', 'بًا', 'بٍ', 'بٌ', 'اَبْ'],
        examples: [
            { word: 'بَلَغَ', pos: 'Di Awal', latin: 'Ba-la-gha' },
            { word: 'عَبَدَ', pos: 'Di Tengah', latin: '\'A-ba-da' },
            { word: 'كَتَبَ', pos: 'Di Akhir', latin: 'Ka-ta-ba' }
        ],
        matchChars: ['ب', 'ـب'],
        ayah: {
            surah: 'QS. Al-Fatihah: 2',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/001002.mp3',
            instruction: 'Sentuh kata yang mengandung huruf Ba (ب):',
            tokens: ['الْحَمْدُ', 'لِلَّهِ', 'رَبِّ', 'الْعَالَمِينَ']
        }
    },
    {
        id: 'mim',
        group: 'Asy-Syafatan (Bibir)',
        makhrajLevel: 'lips',
        char: 'م',
        name: 'Mim',
        latin: 'Ma',
        makhraj: 'Kedua Bibir (Asy-Syafatan)',
        makhrajDesc: 'Dikeluarkan dengan merapatkan kedua bibir dengan lembut disertai sedikit dengung ke hidung.',
        tip: 'Buat bulatan kecil lalu tarik garis turun ke bawah',
        canConnectLeft: true,
        forms: { tunggal: 'م', awal: 'مـ', tengah: 'ـمـ', akhir: 'ـم' },
        harakat: { a: 'مَ', i: 'مِ', u: 'مُ', an: 'مًا', in: 'مٍ', un: 'مٌ', sukun: 'اَمْ', tasydid: 'اَمَّ' },
        harakatPool: ['مَ', 'مِ', 'مُ', 'مًا', 'مٍ', 'مٌ', 'اَمْ'],
        examples: [
            { word: 'مَلَكَ', pos: 'Di Awal', latin: 'Ma-la-ka' },
            { word: 'حَمِدَ', pos: 'Di Tengah', latin: 'Ha-mi-da' },
            { word: 'سَلِمَ', pos: 'Di Akhir', latin: 'Sa-li-ma' }
        ],
        matchChars: ['م', 'ـم'],
        ayah: {
            surah: 'QS. Al-Fatihah: 1',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/001001.mp3',
            instruction: 'Sentuh semua kata yang mengandung huruf Mim (م):',
            tokens: ['بِسْمِ', 'اللَّهِ', 'الرَّحْمَٰنِ', 'الرَّحِيمِ']
        }
    },
    {
        id: 'waw',
        group: 'Asy-Syafatan (Bibir)',
        makhrajLevel: 'lips',
        char: 'و',
        name: 'Wawu',
        latin: 'Wa',
        makhraj: 'Kedua Bibir (Asy-Syafatan)',
        makhrajDesc: 'Dikeluarkan dengan memonyongkan kedua bibir membentuk lingkaran kecil tanpa menempel rapat.',
        tip: 'Buat bulatan kecil lalu tarik ekor melengkung ke bawah kiri',
        canConnectLeft: false,
        forms: { tunggal: 'و', awal: 'و', tengah: 'ـو', akhir: 'ـو' },
        harakat: { a: 'وَ', i: 'وِ', u: 'وُ', an: 'وًا', in: 'وٍ', un: 'وٌ', sukun: 'اَوْ', tasydid: 'اَوَّ' },
        harakatPool: ['وَ', 'وِ', 'وُ', 'وًا', 'وٍ', 'وٌ', 'اَوْ'],
        examples: [
            { word: 'وَجَدَ', pos: 'Di Awal', latin: 'Wa-ja-da' },
            { word: 'قَوْلُ', pos: 'Di Tengah', latin: 'Qaw-lu' },
            { word: 'هُوَ', pos: 'Di Akhir', latin: 'Hu-wa' }
        ],
        matchChars: ['و', 'ـو'],
        ayah: {
            surah: 'QS. Al-Ikhlas: 1',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/112001.mp3',
            instruction: 'Sentuh kata yang mengandung huruf Wawu (و):',
            tokens: ['قُلْ', 'هُوَ', 'اللَّهُ', 'أَحَدٌ']
        }
    },
    {
        id: 'fa',
        group: 'Asy-Syafatan (Bibir)',
        makhrajLevel: 'lips',
        char: 'ف',
        name: 'Fa',
        latin: 'Fa',
        makhraj: 'Perut Bibir Bawah & Gigi Seri Atas',
        makhrajDesc: 'Tempelkan ujung gigi seri atas ke bagian dalam bibir bawah sambil menghembuskan nafas ringan.',
        tip: 'Buat kepala bundar dengan satu titik di atas, lalu badan mendatar',
        canConnectLeft: true,
        forms: { tunggal: 'ف', awal: 'فـ', tengah: 'ـفـ', akhir: 'ـف' },
        harakat: { a: 'فَ', i: 'فِ', u: 'فُ', an: 'فًا', in: 'فٍ', un: 'فٌ', sukun: 'اَفْ', tasydid: 'اَفَّ' },
        harakatPool: ['فَ', 'فِ', 'فُ', 'فًا', 'فٍ', 'فٌ', 'اَفْ'],
        examples: [
            { word: 'فَتَحَ', pos: 'Di Awal', latin: 'Fa-ta-ha' },
            { word: 'غَفَرَ', pos: 'Di Tengah', latin: 'Gha-fa-ra' },
            { word: 'عَرَفَ', pos: 'Di Akhir', latin: '\'A-ra-fa' }
        ],
        matchChars: ['ف', 'ـف'],
        ayah: {
            surah: 'QS. Al-Falaq: 1',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/113001.mp3',
            instruction: 'Sentuh kata yang mengandung huruf Fa (ف):',
            tokens: ['قُلْ', 'أَعُوذُ', 'بِرَبِّ', 'الْفَلَقِ']
        }
    },

    // ===== KELOMPOK 3: AL-LISAN (LIDAH - LENGKAP 18 HURUF) =====
    {
        id: 'qaf',
        group: 'Al-Lisan (Lidah)',
        makhrajLevel: 'tongue',
        char: 'ق',
        name: 'Qaf',
        latin: 'Qa',
        makhraj: 'Pangkal Lidah & Langit-Langit Belakang',
        makhrajDesc: 'Pangkal lidah dinaikkan menyentuh langit-langit lunak di belakang. Bunyinya tebal dan memantul jika sukun.',
        tip: 'Buat kepala bulat dengan dua titik di atas, lalu mangkuk ke bawah',
        canConnectLeft: true,
        forms: { tunggal: 'ق', awal: 'قـ', tengah: 'ـقـ', akhir: 'ـق' },
        harakat: { a: 'قَ', i: 'قِ', u: 'قُ', an: 'قًا', in: 'قٍ', un: 'قٌ', sukun: 'اَقْ', tasydid: 'اَقَّ' },
        harakatPool: ['قَ', 'قِ', 'قُ', 'قًا', 'قٍ', 'قٌ', 'اَقْ'],
        examples: [
            { word: 'قَالَ', pos: 'Di Awal', latin: 'Qaa-la' },
            { word: 'خَلَقَ', pos: 'Di Tengah', latin: 'Kha-la-qa' },
            { word: 'الْفَلَقِ', pos: 'Di Akhir', latin: 'Al-fa-la-qi' }
        ],
        matchChars: ['ق', 'ـق'],
        ayah: {
            surah: 'QS. Al-Falaq: 1',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/113001.mp3',
            instruction: 'Sentuh semua kata yang mengandung huruf Qaf (ق):',
            tokens: ['قُلْ', 'أَعُوذُ', 'بِرَبِّ', 'الْفَلَقِ']
        }
    },
    {
        id: 'kaf',
        group: 'Al-Lisan (Lidah)',
        makhrajLevel: 'tongue',
        char: 'ك',
        name: 'Kaf',
        latin: 'Ka',
        makhraj: 'Pangkal Lidah & Langit-Langit Atas',
        makhrajDesc: 'Sedikit di depan makhraj Qaf. Bunyinya tipis dan disertai sedikit hembusan nafas halus.',
        tip: 'Tarik garis tegak turun lalu mendatar ke kiri, beri tanda hamzah kecil di dalam',
        canConnectLeft: true,
        forms: { tunggal: 'ك', awal: 'كـ', tengah: 'ـكـ', akhir: 'ـك' },
        harakat: { a: 'كَ', i: 'كِ', u: 'كُ', an: 'كًا', in: 'كٍ', un: 'كٌ', sukun: 'اَكْ', tasydid: 'اَكَّ' },
        harakatPool: ['كَ', 'كِ', 'كُ', 'كًا', 'كٍ', 'كٌ', 'اَكْ'],
        examples: [
            { word: 'كَتَبَ', pos: 'Di Awal', latin: 'Ka-ta-ba' },
            { word: 'شَكَرَ', pos: 'Di Tengah', latin: 'Sya-ka-ra' },
            { word: 'مَلِكِ', pos: 'Di Akhir', latin: 'Ma-li-ki' }
        ],
        matchChars: ['ك', 'ـك'],
        ayah: {
            surah: 'QS. Al-Fatihah: 4',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/001004.mp3',
            instruction: 'Sentuh kata yang mengandung huruf Kaf (ك):',
            tokens: ['مَالِكِ', 'يَوْمِ', 'الدِّينِ']
        }
    },
    {
        id: 'jim',
        group: 'Al-Lisan (Lidah)',
        makhrajLevel: 'tongue',
        char: 'ج',
        name: 'Jim',
        latin: 'Ja',
        makhraj: 'Tengah Lidah & Langit-Langit Atas',
        makhrajDesc: 'Tempelkan tengah lidah ke langit-langit atas. Bunyinya tegas seperti "J" dan memantul jika sukun.',
        tip: 'Seperti huruf Ha bersih, tambahkan satu titik di tengah perutnya',
        canConnectLeft: true,
        forms: { tunggal: 'ج', awal: 'جـ', tengah: 'ـجـ', akhir: 'ـج' },
        harakat: { a: 'جَ', i: 'جِ', u: 'جُ', an: 'جًا', in: 'جٍ', un: 'جٌ', sukun: 'اَجْ', tasydid: 'اَجَّ' },
        harakatPool: ['جَ', 'جِ', 'جُ', 'جًا', 'جٍ', 'جٌ', 'اَجْ'],
        examples: [
            { word: 'جَعَلَ', pos: 'Di Awal', latin: 'Ja-\'a-la' },
            { word: 'سَجَدَ', pos: 'Di Tengah', latin: 'Sa-ja-da' },
            { word: 'خَرَجَ', pos: 'Di Akhir', latin: 'Kha-ra-ja' }
        ],
        matchChars: ['ج', 'ـج'],
        ayah: {
            surah: 'QS. Al-Lahab: 5',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/111005.mp3',
            instruction: 'Sentuh kata yang mengandung huruf Jim (ج):',
            tokens: ['فِي', 'جِيدِهَا', 'حَبْلٌ', 'مِنْ', 'مَسَدٍ']
        }
    },
    {
        id: 'syin',
        group: 'Al-Lisan (Lidah)',
        makhrajLevel: 'tongue',
        char: 'ش',
        name: 'Syin',
        latin: 'Sya',
        makhraj: 'Tengah Lidah & Langit-Langit Atas',
        makhrajDesc: 'Hembuskan nafas menyebar di seluruh rongga mulut (tafasysyi) seperti bunyi "Sy" pada kata "Syukur".',
        tip: 'Buat tiga gigi kecil lalu mangkuk, tambahkan tiga titik di atas',
        canConnectLeft: true,
        forms: { tunggal: 'ش', awal: 'شـ', tengah: 'ـشـ', akhir: 'ـش' },
        harakat: { a: 'شَ', i: 'شِ', u: 'شُ', an: 'شًا', in: 'شٍ', un: 'شٌ', sukun: 'اَشْ', tasydid: 'اَشَّ' },
        harakatPool: ['شَ', 'شِ', 'شُ', 'شًا', 'شٍ', 'شٌ', 'اَشْ'],
        examples: [
            { word: 'شَكَرَ', pos: 'Di Awal', latin: 'Sya-ka-ra' },
            { word: 'خَشَعَ', pos: 'Di Tengah', latin: 'Kha-sya-\'a' },
            { word: 'عَرْشُ', pos: 'Di Akhir', latin: '\'Ar-syu' }
        ],
        matchChars: ['ش', 'ـش'],
        ayah: {
            surah: 'QS. Al-Falaq: 2',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/113002.mp3',
            instruction: 'Sentuh kata yang mengandung huruf Syin (ش):',
            tokens: ['مِنْ', 'شَرِّ', 'مَا', 'خَلَقَ']
        }
    },
    {
        id: 'ya',
        group: 'Al-Lisan (Lidah)',
        makhrajLevel: 'tongue',
        char: 'ي',
        name: 'Ya',
        latin: 'Ya',
        makhraj: 'Tengah Lidah & Langit-Langit Atas',
        makhrajDesc: 'Dikeluarkan dari tengah lidah yang sedikit naik ke arah langit-langit atas, bunyinya ringan seperti "Y".',
        tip: 'Buat lengkungan seperti huruf S terbalik dengan dua titik di bawah',
        canConnectLeft: true,
        forms: { tunggal: 'ي', awal: 'يـ', tengah: 'ـيـ', akhir: 'ـي' },
        harakat: { a: 'يَ', i: 'يِ', u: 'يُ', an: 'يًا', in: 'يٍ', un: 'يٌ', sukun: 'اَيْ', tasydid: 'اَيَّ' },
        harakatPool: ['يَ', 'يِ', 'يُ', 'يًا', 'يٍ', 'يٌ', 'اَيْ'],
        examples: [
            { word: 'يَدَا', pos: 'Di Awal', latin: 'Ya-daa' },
            { word: 'يَوْمِ', pos: 'Di Tengah', latin: 'Yaw-mi' },
            { word: 'فِي', pos: 'Di Akhir', latin: 'Fii' }
        ],
        matchChars: ['ي', 'ـي'],
        ayah: {
            surah: 'QS. Al-Fatihah: 5',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/001005.mp3',
            instruction: 'Sentuh semua kata yang mengandung huruf Ya (ي):',
            tokens: ['إِيَّاكَ', 'نَعْبُدُ', 'وَإِيَّاكَ', 'نَسْتَعِينُ']
        }
    },
    {
        id: 'dhad',
        group: 'Al-Lisan (Lidah)',
        makhrajLevel: 'tongue',
        char: 'ض',
        name: 'Dhad',
        latin: 'Dha',
        makhraj: 'Sisi Lidah & Gigi Geraham Atas',
        makhrajDesc: 'Tempelkan tepi/sisi lidah (kiri atau kanan) ke gigi geraham atas dengan suara tebal dan sedikit memanjang.',
        tip: 'Buat kepala lonjong mendatar, satu titik di atas, lalu mangkuk di kiri',
        canConnectLeft: true,
        forms: { tunggal: 'ض', awal: 'ضـ', tengah: 'ـضـ', akhir: 'ـض' },
        harakat: { a: 'ضَ', i: 'ضِ', u: 'ضُ', an: 'ضًا', in: 'ضٍ', un: 'ضٌ', sukun: 'اَضْ', tasydid: 'اَضَّ' },
        harakatPool: ['ضَ', 'ضِ', 'ضُ', 'ضًا', 'ضٍ', 'ضٌ', 'اَضْ'],
        examples: [
            { word: 'ضَرَبَ', pos: 'Di Awal', latin: 'Dha-ra-ba' },
            { word: 'حَضَرَ', pos: 'Di Tengah', latin: 'Ha-dha-ra' },
            { word: 'فَرَضَ', pos: 'Di Akhir', latin: 'Fa-ra-dha' }
        ],
        matchChars: ['ض', 'ـض'],
        ayah: {
            surah: 'QS. Al-Fatihah: 7',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/001007.mp3',
            instruction: 'Sentuh semua kata yang mengandung huruf Dhad (ض):',
            tokens: ['غَيْرِ', 'الْمَغْضُوبِ', 'عَلَيْهِمْ', 'وَلَا', 'الضَّالِّينَ']
        }
    },
    {
        id: 'lam',
        group: 'Al-Lisan (Lidah)',
        makhrajLevel: 'tongue',
        char: 'ل',
        name: 'Lam',
        latin: 'La',
        makhraj: 'Tepi Ujung Lidah & Gusi Atas',
        makhrajDesc: 'Tempelkan sisi depan hingga ujung lidah ke langit-langit gusi gigi atas.',
        tip: 'Tarik garis lurus ke bawah lalu lengkungkan ke kiri seperti kail',
        canConnectLeft: true,
        forms: { tunggal: 'ل', awal: 'لـ', tengah: 'ـلـ', akhir: 'ـل' },
        harakat: { a: 'لَ', i: 'لِ', u: 'لُ', an: 'لاً', in: 'لٍ', un: 'لٌ', sukun: 'اَلْ', tasydid: 'اَلَّ' },
        harakatPool: ['لَ', 'لِ', 'لُ', 'لاً', 'لٍ', 'لٌ', 'اَلْ'],
        examples: [
            { word: 'لَمْ', pos: 'Di Awal', latin: 'Lam' },
            { word: 'خَلَقَ', pos: 'Di Tengah', latin: 'Kha-la-qa' },
            { word: 'قُلْ', pos: 'Di Akhir', latin: 'Qul' }
        ],
        matchChars: ['ل', 'ـل'],
        ayah: {
            surah: 'QS. Al-Ikhlas: 1',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/112001.mp3',
            instruction: 'Sentuh semua kata yang mengandung huruf Lam (ل):',
            tokens: ['قُلْ', 'هُوَ', 'اللَّهُ', 'أَحَدٌ']
        }
    },
    {
        id: 'nun',
        group: 'Al-Lisan (Lidah)',
        makhrajLevel: 'tongue',
        char: 'ن',
        name: 'Nun',
        latin: 'Na',
        makhraj: 'Ujung Lidah & Gusi Atas',
        makhrajDesc: 'Dikeluarkan dari ujung lidah yang menempel ke gusi atas, disertai bunyi sengau ringan dari rongga hidung.',
        tip: 'Buat mangkuk agak dalam dengan satu titik di atas tengahnya',
        canConnectLeft: true,
        forms: { tunggal: 'ن', awal: 'نـ', tengah: 'ـنـ', akhir: 'ـن' },
        harakat: { a: 'نَ', i: 'نِ', u: 'نُ', an: 'نًا', in: 'نٍ', un: 'نٌ', sukun: 'اَنْ', tasydid: 'اَنَّ' },
        harakatPool: ['نَ', 'نِ', 'نُ', 'نًا', 'نٍ', 'نٌ', 'اَنْ'],
        examples: [
            { word: 'نَصَرَ', pos: 'Di Awal', latin: 'Na-sa-ra' },
            { word: 'مِنْهُ', pos: 'Di Tengah', latin: 'Min-hu' },
            { word: 'مِنَ', pos: 'Di Akhir', latin: 'Mi-na' }
        ],
        matchChars: ['ن', 'ـن'],
        ayah: {
            surah: 'QS. An-Nas: 1',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/114001.mp3',
            instruction: 'Sentuh kata yang mengandung huruf Nun (ن):',
            tokens: ['قُلْ', 'أَعُوذُ', 'بِرَبِّ', 'النَّاسِ']
        }
    },
    {
        id: 'ra',
        group: 'Al-Lisan (Lidah)',
        makhrajLevel: 'tongue',
        char: 'ر',
        name: 'Ra',
        latin: 'Ra',
        makhraj: 'Ujung Lidah Agak ke Punggung',
        makhrajDesc: 'Ujung lidah menyentuh gusi atas dengan sedikit getaran halus (tidak bergetar berlebihan).',
        tip: 'Tarik garis melengkung halus ke bawah kiri',
        canConnectLeft: false,
        forms: { tunggal: 'ر', awal: 'ر', tengah: 'ـر', akhir: 'ـر' },
        harakat: { a: 'رَ', i: 'رِ', u: 'رُ', an: 'رًا', in: 'رٍ', un: 'رٌ', sukun: 'اَرْ', tasydid: 'اَرَّ' },
        harakatPool: ['رَ', 'رِ', 'رُ', 'رًا', 'رٍ', 'رٌ', 'اَرْ'],
        examples: [
            { word: 'رَبِّ', pos: 'Di Awal', latin: 'Rab-bi' },
            { word: 'قَرَأَ', pos: 'Di Tengah', latin: 'Qa-ra-a' },
            { word: 'غَفَرَ', pos: 'Di Akhir', latin: 'Gha-fa-ra' }
        ],
        matchChars: ['ر', 'ـر'],
        ayah: {
            surah: 'QS. Al-Fatihah: 1',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/001001.mp3',
            instruction: 'Sentuh semua kata yang mengandung huruf Ra (ر):',
            tokens: ['بِسْمِ', 'اللَّهِ', 'الرَّحْمَٰنِ', 'الرَّحِيمِ']
        }
    },
    {
        id: 'tha',
        group: 'Al-Lisan (Lidah)',
        makhrajLevel: 'tongue',
        char: 'ط',
        name: 'Tha',
        latin: 'Tha',
        makhraj: 'Ujung Lidah & Pangkal Gigi Seri Atas',
        makhrajDesc: 'Sama tempat dengan Ta, tetapi pangkal lidah diangkat sehingga bunyi terdengar tebal dan mantap.',
        tip: 'Buat kepala lonjong mendatar lalu tarik garis tegak ke bawah',
        canConnectLeft: true,
        forms: { tunggal: 'ط', awal: 'طـ', tengah: 'ـطـ', akhir: 'ـط' },
        harakat: { a: 'طَ', i: 'طِ', u: 'طُ', an: 'طًا', in: 'طٍ', un: 'طٌ', sukun: 'اَطْ', tasydid: 'اَطَّ' },
        harakatPool: ['طَ', 'طِ', 'طُ', 'طًا', 'طٍ', 'طٌ', 'اَطْ'],
        examples: [
            { word: 'طَبَعَ', pos: 'Di Awal', latin: 'Tha-ba-\'a' },
            { word: 'فَطَرَ', pos: 'Di Tengah', latin: 'Fa-tha-ra' },
            { word: 'بَسَطَ', pos: 'Di Akhir', latin: 'Ba-sa-tha' }
        ],
        matchChars: ['ط', 'ـط'],
        ayah: {
            surah: 'QS. Al-Fatihah: 6',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/001006.mp3',
            instruction: 'Sentuh kata yang mengandung huruf Tha (ط):',
            tokens: ['اهْدِنَا', 'الصِّرَاطَ', 'الْمُسْتَقِيمَ']
        }
    },
    {
        id: 'dal',
        group: 'Al-Lisan (Lidah)',
        makhrajLevel: 'tongue',
        char: 'د',
        name: 'Dal',
        latin: 'Da',
        makhraj: 'Ujung Lidah & Pangkal Gigi Seri Atas',
        makhrajDesc: 'Tempelkan ujung lidah ke gusi pangkal gigi seri atas lalu lepaskan jelas (memantul jika sukun).',
        tip: 'Tarik garis lengkung kecil dari atas ke bawah lalu ke kiri',
        canConnectLeft: false,
        forms: { tunggal: 'د', awal: 'د', tengah: 'ـد', akhir: 'ـد' },
        harakat: { a: 'دَ', i: 'دِ', u: 'دُ', an: 'دًا', in: 'دٍ', un: 'دٌ', sukun: 'اَدْ', tasydid: 'اَدَّ' },
        harakatPool: ['دَ', 'دِ', 'دُ', 'دًا', 'دٍ', 'دٌ', 'اَدْ'],
        examples: [
            { word: 'دَخَلَ', pos: 'Di Awal', latin: 'Da-kha-la' },
            { word: 'عَبَدَ', pos: 'Di Tengah', latin: '\'A-ba-da' },
            { word: 'أَحَدٌ', pos: 'Di Akhir', latin: 'A-ha-dun' }
        ],
        matchChars: ['د', 'ـد'],
        ayah: {
            surah: 'QS. Al-Ikhlas: 1',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/112001.mp3',
            instruction: 'Sentuh kata yang mengandung huruf Dal (د):',
            tokens: ['قُلْ', 'هُوَ', 'اللَّهُ', 'أَحَدٌ']
        }
    },
    {
        id: 'ta',
        group: 'Al-Lisan (Lidah)',
        makhrajLevel: 'tongue',
        char: 'ت',
        name: 'Ta',
        latin: 'Ta',
        makhraj: 'Ujung Lidah & Pangkal Gigi Seri Atas',
        makhrajDesc: 'Tempelkan ujung lidah ke gusi pangkal gigi seri atas lalu lepaskan dengan sedikit hembusan nafas halus (hams).',
        tip: 'Bentuk mangkuk datar dengan dua titik di atas',
        canConnectLeft: true,
        forms: { tunggal: 'ت', awal: 'تـ', tengah: 'ـتـ', akhir: 'ـت' },
        harakat: { a: 'تَ', i: 'تِ', u: 'تُ', an: 'تًا', in: 'تٍ', un: 'تٌ', sukun: 'اَتْ', tasydid: 'اَتَّ' },
        harakatPool: ['تَ', 'تِ', 'تُ', 'تًا', 'تٍ', 'تٌ', 'اَتْ'],
        examples: [
            { word: 'تَرَكَ', pos: 'Di Awal', latin: 'Ta-ra-ka' },
            { word: 'كَتَبَ', pos: 'Di Tengah', latin: 'Ka-ta-ba' },
            { word: 'بَيْتُ', pos: 'Di Akhir', latin: 'Bay-tu' }
        ],
        matchChars: ['ت', 'ـت'],
        ayah: {
            surah: 'QS. Al-Fatihah: 5',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/001005.mp3',
            instruction: 'Sentuh kata yang mengandung huruf Ta (ت):',
            tokens: ['إِيَّاكَ', 'نَعْبُدُ', 'وَإِيَّاكَ', 'نَسْتَعِينُ']
        }
    },
    {
        id: 'shad',
        group: 'Al-Lisan (Lidah)',
        makhrajLevel: 'tongue',
        char: 'ص',
        name: 'Shad',
        latin: 'Sha',
        makhraj: 'Ujung Lidah & Gigi Seri Bawah',
        makhrajDesc: 'Keluar suara desis (shafir) yang tebal karena pangkal lidah diangkat ke atas.',
        tip: 'Seperti huruf Dhad, tetapi tanpa titik di atasnya',
        canConnectLeft: true,
        forms: { tunggal: 'ص', awal: 'صـ', tengah: 'ـصـ', akhir: 'ـص' },
        harakat: { a: 'صَ', i: 'صِ', u: 'صُ', an: 'صًا', in: 'صٍ', un: 'صٌ', sukun: 'اَصْ', tasydid: 'اَصَّ' },
        harakatPool: ['صَ', 'صِ', 'صُ', 'صًا', 'صٍ', 'صٌ', 'اَصْ'],
        examples: [
            { word: 'صَبَرَ', pos: 'Di Awal', latin: 'Sha-ba-ra' },
            { word: 'نَصَرَ', pos: 'Di Tengah', latin: 'Na-sha-ra' },
            { word: 'خَلَصَ', pos: 'Di Akhir', latin: 'Kha-la-sha' }
        ],
        matchChars: ['ص', 'ـص'],
        ayah: {
            surah: 'QS. Al-Ikhlas: 2',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/112002.mp3',
            instruction: 'Sentuh kata yang mengandung huruf Shad (ص):',
            tokens: ['اللَّهُ', 'الصَّمَدُ']
        }
    },
    {
        id: 'zai',
        group: 'Al-Lisan (Lidah)',
        makhrajLevel: 'tongue',
        char: 'ز',
        name: 'Zai',
        latin: 'Za',
        makhraj: 'Ujung Lidah & Gigi Seri Bawah',
        makhrajDesc: 'Keluar bunyi desis halus seperti suara lebah atau "Z" dalam kata "Zaman".',
        tip: 'Seperti huruf Ra, tambahkan satu titik di atasnya',
        canConnectLeft: false,
        forms: { tunggal: 'ز', awal: 'ز', tengah: 'ـز', akhir: 'ـز' },
        harakat: { a: 'زَ', i: 'زِ', u: 'زُ', an: 'زًا', in: 'زٍ', un: 'زٌ', sukun: 'اَزْ', tasydid: 'اَزَّ' },
        harakatPool: ['زَ', 'زِ', 'زُ', 'زًا', 'زٍ', 'زٌ', 'اَزْ'],
        examples: [
            { word: 'زَرَعَ', pos: 'Di Awal', latin: 'Za-ra-\'a' },
            { word: 'نَزَلَ', pos: 'Di Tengah', latin: 'Na-za-la' },
            { word: 'بَرَزَ', pos: 'Di Akhir', latin: 'Ba-ra-za' }
        ],
        matchChars: ['ز', 'ـز'],
        ayah: {
            surah: 'QS. Al-Zalzalah: 1',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/099001.mp3',
            instruction: 'Sentuh kata yang mengandung huruf Zai (ز):',
            tokens: ['إِذَا', 'زُلْزِلَتِ', 'الْأَرْضُ', 'زِلْزَالَهَا']
        }
    },
    {
        id: 'sin',
        group: 'Al-Lisan (Lidah)',
        makhrajLevel: 'tongue',
        char: 'س',
        name: 'Sin',
        latin: 'Sa',
        makhraj: 'Ujung Lidah & Gigi Seri Bawah',
        makhrajDesc: 'Keluar suara desis tipis dan jelas seperti huruf "S" biasa.',
        tip: 'Buat tiga gigi kecil tanpa titik lalu tarik mangkuk ke bawah',
        canConnectLeft: true,
        forms: { tunggal: 'س', awal: 'سـ', tengah: 'ـسـ', akhir: 'ـس' },
        harakat: { a: 'سَ', i: 'سِ', u: 'سُ', an: 'سًا', in: 'سٍ', un: 'سٌ', sukun: 'اَسْ', tasydid: 'اَسَّ' },
        harakatPool: ['سَ', 'سِ', 'سُ', 'سًا', 'سٍ', 'سٌ', 'اَسْ'],
        examples: [
            { word: 'سَأَلَ', pos: 'Di Awal', latin: 'Sa-a-la' },
            { word: 'كَسَبَ', pos: 'Di Tengah', latin: 'Ka-sa-ba' },
            { word: 'جَلَسَ', pos: 'Di Akhir', latin: 'Ja-la-sa' }
        ],
        matchChars: ['س', 'ـس'],
        ayah: {
            surah: 'QS. An-Nas: 1',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/114001.mp3',
            instruction: 'Sentuh kata yang mengandung huruf Sin (س):',
            tokens: ['قُلْ', 'أَعُوذُ', 'بِرَبِّ', 'النَّاسِ']
        }
    },
    {
        id: 'zha',
        group: 'Al-Lisan (Lidah)',
        makhrajLevel: 'tongue',
        char: 'ظ',
        name: 'Zha',
        latin: 'Zha',
        makhraj: 'Ujung Lidah & Ujung Gigi Seri Atas',
        makhrajDesc: 'Tempelkan ujung lidah sedikit keluar di ujung gigi seri atas, bunyinya tebal dan berat.',
        tip: 'Seperti huruf Tha, tambahkan satu titik di atasnya',
        canConnectLeft: true,
        forms: { tunggal: 'ظ', awal: 'ظـ', tengah: 'ـظـ', akhir: 'ـظ' },
        harakat: { a: 'ظَ', i: 'ظِ', u: 'ظُ', an: 'ظًا', in: 'ظٍ', un: 'ظٌ', sukun: 'اَظْ', tasydid: 'اَظَّ' },
        harakatPool: ['ظَ', 'ظِ', 'ظُ', 'ظًا', 'ظٍ', 'ظٌ', 'اَظْ'],
        examples: [
            { word: 'ظَلَمَ', pos: 'Di Awal', latin: 'Zha-la-ma' },
            { word: 'نَظَرَ', pos: 'Di Tengah', latin: 'Na-zha-ra' },
            { word: 'حَفِظَ', pos: 'Di Akhir', latin: 'Ha-fi-zha' }
        ],
        matchChars: ['ظ', 'ـظ'],
        ayah: {
            surah: 'QS. Al-Ikhlas: 1',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/112001.mp3',
            instruction: 'Latihan pengenalan huruf Zha (ظ) - lanjutkan setelah membaca contoh di atas:',
            tokens: ['قُلْ', 'هُوَ', 'اللَّهُ', 'أَحَدٌ']
        }
    },
    {
        id: 'dzal',
        group: 'Al-Lisan (Lidah)',
        makhrajLevel: 'tongue',
        char: 'ذ',
        name: 'Dzal',
        latin: 'Dza',
        makhraj: 'Ujung Lidah & Ujung Gigi Seri Atas',
        makhrajDesc: 'Tempelkan ujung lidah dengan lembut pada ujung gigi seri atas. Bunyinya tipis seperti "Dh/Dz".',
        tip: 'Seperti huruf Dal, tambahkan satu titik di atasnya',
        canConnectLeft: false,
        forms: { tunggal: 'ذ', awal: 'ذ', tengah: 'ـذ', akhir: 'ـذ' },
        harakat: { a: 'ذَ', i: 'ذِ', u: 'ذُ', an: 'ذًا', in: 'ذٍ', un: 'ذٌ', sukun: 'اَذْ', tasydid: 'اَذَّ' },
        harakatPool: ['ذَ', 'ذِ', 'ذُ', 'ذًا', 'ذٍ', 'ذٌ', 'اَذْ'],
        examples: [
            { word: 'ذَكَرَ', pos: 'Di Awal', latin: 'Dza-ka-ra' },
            { word: 'كِذَبَ', pos: 'Di Tengah', latin: 'Ki-dza-ba' },
            { word: 'أَخَذَ', pos: 'Di Akhir', latin: 'A-kha-dza' }
        ],
        matchChars: ['ذ', 'ـذ'],
        ayah: {
            surah: 'QS. Al-Falaq: 1',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/113001.mp3',
            instruction: 'Sentuh kata yang mengandung huruf Dzal (ذ):',
            tokens: ['قُلْ', 'أَعُوذُ', 'بِرَبِّ', 'الْفَلَقِ']
        }
    },
    {
        id: 'tsa',
        group: 'Al-Lisan (Lidah)',
        makhrajLevel: 'tongue',
        char: 'ث',
        name: 'Tsa',
        latin: 'Tsa',
        makhraj: 'Ujung Lidah & Ujung Gigi Seri Atas',
        makhrajDesc: 'Tempelkan ujung lidah pada ujung gigi seri atas sambil menghembuskan nafas lembut seperti "Th" dalam bahasa Inggris "Think".',
        tip: 'Seperti huruf Ba/Ta, tambahkan tiga titik di atas membentuk segitiga',
        canConnectLeft: true,
        forms: { tunggal: 'ث', awal: 'ثـ', tengah: 'ـثـ', akhir: 'ـث' },
        harakat: { a: 'ثَ', i: 'ثِ', u: 'ثُ', an: 'ثًا', in: 'ثٍ', un: 'ثٌ', sukun: 'اَثْ', tasydid: 'اَثَّ' },
        harakatPool: ['ثَ', 'ثِ', 'ثُ', 'ثًا', 'ثٍ', 'ثٌ', 'اَثْ'],
        examples: [
            { word: 'ثَبَتَ', pos: 'Di Awal', latin: 'Tsa-ba-ta' },
            { word: 'كَثُرَ', pos: 'Di Tengah', latin: 'Ka-tsu-ra' },
            { word: 'بَعَثَ', pos: 'Di Akhir', latin: 'Ba-\'a-tsa' }
        ],
        matchChars: ['ث', 'ـث'],
        ayah: {
            surah: 'QS. Al-Kautsar: 1',
            audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/108001.mp3',
            instruction: 'Sentuh kata yang mengandung huruf Tsa (ث):',
            tokens: ['إِنَّا', 'أَعْطَيْنَاكَ', 'الْكَوْثَرَ']
        }
    }
];
