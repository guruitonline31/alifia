// ============================================================
// ALIFIA v2 - DATA LEVEL 3 (data_level3.js)
// Berisi hukum Tajwid berwarna + contoh potongan ayat + murottal Qari
// ============================================================

const LEVEL3_TAJWID = [
    {
        category: 'Mad (Panjang)',
        title: 'Mad Thabi\'i (2 Harakat)',
        surah: 'QS. Al-Fatihah: 1',
        color: 'text-blue-700 bg-blue-50 border-blue-200',
        desc: 'Fathah bertemu alif (ا), kasrah bertemu ya sukun (يْ), atau dhammah bertemu wawu sukun (وْ). Dibaca panjang 2 ketukan.',
        html: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِ<span class="text-blue-600 underline decoration-2">ي</span>مِ',
        speak: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
        audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/001001.mp3'
    },
    {
        category: 'Dengung',
        title: 'Ghunnah (Nun/Mim Tasydid)',
        surah: 'QS. An-Nas: 2',
        color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
        desc: 'Setiap huruf Nun bertasydid (نّ) atau Mim bertasydid (مّ) wajib dibaca mendengung 2–3 harakat.',
        html: 'مَلِكِ ال<span class="text-emerald-600 underline decoration-2">نَّ</span>اسِ',
        speak: 'مَلِكِ النَّاسِ',
        audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/114002.mp3'
    },
    {
        category: 'Mantul',
        title: 'Qalqalah Kubra (Memantul di Akhir)',
        surah: 'QS. Al-Ikhlas: 1',
        color: 'text-rose-700 bg-rose-50 border-rose-200',
        desc: 'Huruf ب ج د ط ق yang mati karena waqaf (berhenti) di akhir ayat dibaca memantul jelas.',
        html: 'قُلْ هُوَ اللَّهُ أَحَ<span class="text-rose-600 underline decoration-2">دٌ</span>',
        speak: 'قُلْ هُوَ اللَّهُ أَحَدْ',
        audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/112001.mp3'
    },
    {
        category: 'Nun Sukun & Tanwin',
        title: 'Idzhar Halqi (Jelas Tanpa Dengung)',
        surah: 'QS. Al-Fatihah: 7',
        color: 'text-amber-800 bg-amber-50 border-amber-200',
        desc: 'Nun sukun/tanwin bertemu huruf tenggorokan (ء هـ ع ح غ خ) dibaca jelas tanpa dengung.',
        html: 'صِرَاطَ الَّذِينَ أَ<span class="text-amber-600 underline decoration-2">نْ</span>عَمْتَ عَلَيْهِمْ',
        speak: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ',
        audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/001007.mp3'
    },
    {
        category: 'Nun Sukun & Tanwin',
        title: 'Idgham Bighunnah (Melebur Dengung)',
        surah: 'QS. Al-Lahab: 1',
        color: 'text-purple-800 bg-purple-50 border-purple-200',
        desc: 'Nun sukun/tanwin bertemu ي ن م و dibaca masuk/melebur dengan dengung 2 harakat.',
        html: 'تَبَّتْ يَدَا أَبِي لَهَ<span class="text-purple-600 underline decoration-2">بٍ وَ</span>تَبَّ',
        speak: 'تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ',
        audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/111001.mp3'
    },
    {
        category: 'Nun Sukun & Tanwin',
        title: 'Ikhfa\' Haqiqi (Samar Dengung)',
        surah: 'QS. Al-Falaq: 2',
        color: 'text-teal-800 bg-teal-50 border-teal-200',
        desc: 'Nun sukun/tanwin bertemu 15 huruf ikhfa\' dibaca samar disertai dengung 2 harakat.',
        html: 'مِ<span class="text-teal-600 underline decoration-2">ن شَ</span>رِّ مَا خَلَقَ',
        speak: 'مِن شَرِّ مَا خَلَقَ',
        audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/113002.mp3'
    },
    {
        category: 'Mim Sukun',
        title: 'Idzhar Syafawi (Mim Mati Jelas)',
        surah: 'QS. Al-Fatihah: 7',
        color: 'text-sky-800 bg-sky-50 border-sky-200',
        desc: 'Mim sukun (مْ) bertemu huruf selain Mim dan Ba dibaca jelas dengan bibir rapat singkat.',
        html: 'عَلَيْهِ<span class="text-sky-600 underline decoration-2">مْ وَ</span>لَا الضَّالِّينَ',
        speak: 'عَلَيْهِمْ وَلَا الضَّالِّينَ',
        audioUrl: 'https://everyayah.com/data/Alafasy_64kbps/001007.mp3'
    }
];
