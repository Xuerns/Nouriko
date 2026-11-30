import type { Dictionary } from "@/lib/i18n/types";

export const idDictionary: Dictionary = {
  common: {
    brand: "Nouriko",
    loading: "Memuat...",
    save: "Simpan",
    saving: "Menyimpan...",
    cancel: "Batal",
    submit: "Kirim",
    submitting: "Memproses...",
    backHome: "Kembali ke Beranda",
    privacyPolicy: "Kebijakan Privasi",
    termsOfService: "Syarat & Ketentuan",
    languageLabel: "Bahasa",
    themeLabel: "Tema",
    themeLight: "Terang",
    themeDark: "Gelap",
    showPassword: "Tampilkan",
    hidePassword: "Sembunyikan",
    passwordStrengthLabel: "Kekuatan kata sandi",
    passwordWeak: "Lemah",
    passwordFair: "Cukup",
    passwordStrong: "Kuat",
    passwordMinHint: "Minimal 8 karakter, tidak boleh terlalu umum.",
    passwordMismatch: "Konfirmasi kata sandi tidak cocok.",
    emailRequired: "Masukkan alamat email kamu.",
    emailInvalid: "Masukkan email dengan format yang benar, misalnya nama@contoh.com.",
    passwordRequired: "Masukkan kata sandi kamu.",
    confirmPasswordRequired: "Masukkan konfirmasi kata sandi.",
    foodNameRequired: "Masukkan nama makanan atau bahan terlebih dahulu.",
    pickDateLabel: "Pilih tanggal",
    emailLabel: "Email",
    emailPlaceholder: "nama@contoh.com",
    passwordLabel: "Kata Sandi",
    confirmPasswordLabel: "Konfirmasi Kata Sandi",
    newPasswordLabel: "Kata Sandi Baru",
    currentPasswordLabel: "Kata Sandi Saat Ini",
  },
  nav: {
    chat: "Chat",
    summary: "Ringkasan",
    history: "Riwayat",
    profile: "Profil",
    logout: "Keluar",
    login: "Masuk",
    register: "Daftar",
    menuLabel: "Menu",
  },
  footer: {
    copyright: "© 2026 Nouriko. Menu Bergizi Anak Kos",
    description:
      "Chatbot AI untuk memilih makanan bergizi dari bahan yang ada, anggaran makan, atau foto makanan.",
    disclaimer: "Estimasi nutrisi bersifat informatif, bukan saran medis.",
    navAriaLabel: "Footer",
    exploreHeading: "Jelajahi",
    homeLink: "Beranda",
    capabilitiesLink: "Kemampuan Utama",
    howItWorksLink: "Cara Kerja",
    accountHeading: "Akun",
    infoHeading: "Informasi",
    privacyLink: "Kebijakan Privasi",
    termsLink: "Syarat & Ketentuan",
  },
  landing: {
    eyebrow: "MENU BERGIZI ANAK KOS",
    title: "Pilih makan bergizi dari bahan, budget, atau foto yang kamu punya.",
    tagline:
      "Tulis stok bahan di kamar, sebut nominal uang makan, atau kirim foto makanan lewat satu kolom chat. Nouriko menampilkan rekomendasi makanan beserta skor kesehatan, rincian makro, dan estimasi harganya.",
    ctaRegister: "Daftar",
    ctaLogin: "Masuk",
    ctaOpenChat: "Buka Chat",
    ctaContinueOnboarding: "Lengkapi Profil",
    overviewEyebrow: "CAKUPAN FITUR",
    overviewTitle: "Satu asisten chat untuk rencana makan harian",
    overviewItems: [
      {
        label: "Input fleksibel",
        value: "Bahan kos, nominal uang, atau foto makanan",
      },
      {
        label: "Lima rincian gizi",
        value: "Kalori, protein, karbohidrat, lemak, dan serat",
      },
      {
        label: "Target personal",
        value: "Dihitung dari tinggi, berat, usia, gender, dan aktivitas",
      },
    ],
    rubricHeading: "Skala Skor Kesehatan (0–100)",
    rubricBadges: {
      good: "70–100 · Baik",
      fair: "40–69 · Cukup",
      low: "0–39 · Rendah",
    },
    heroPhotoAlt:
      "Mangkuk keramik berisi nasi putih hangat, tempe kecap panggang, telur rebus setengah matang, tumis pakcoy wijen, dan tomat ceri di atas meja kayu",
    heroStats: [
      {
        value: "1 Chat",
        label: "Bahan kos, budget, atau foto",
      },
      {
        value: "5 Makro",
        label: "Kalori, protein, karbo, lemak, serat",
      },
      {
        value: "0–100",
        label: "Skor kesehatan yang mudah dibaca",
      },
    ],
    heroMealPreview: {
      name: "Nasi Tempe Kecap & Telur Rebus",
      estimate: "Rp14.000 · Estimasi",
      scoreBadge: "86 · Baik",
      macros: [
        { label: "Kkal", value: "485", tone: "calories" },
        { label: "Protein", value: "24g", tone: "protein" },
        { label: "Karbo", value: "56g", tone: "carbs" },
        { label: "Lemak", value: "16g", tone: "fat" },
        { label: "Serat", value: "7g", tone: "fiber" },
      ],
    },
    capabilitiesEyebrow: "TIGA KEMAMPUAN",
    capabilitiesHeading: "Dirancang untuk kondisi nyata anak kos",
    capabilities: [
      {
        number: "01",
        tag: "STOK KAMAR & RICE COOKER",
        title: "Rekomendasi dari Bahan",
        description:
          "Tulis bahan seadanya di kamar kos beserta alat masak yang tersedia, seperti rice cooker saja, untuk mendapat opsi masakan praktis dan langkah singkatnya.",
        imageAlt:
          "Rice cooker krem minimalis di atas meja kayu bersama telur, irisan tempe, sawi pakcoy, bawang merah, bawang putih, dan semangkuk beras",
        calloutLabel: "Contoh pesan",
        calloutText:
          "\"Cuma ada telur, tempe, pakcoy, sama rice cooker di kamar kos.\"",
        chips: ["3 opsi masakan praktis", "Langkah masak ringkas", "Rincian makro lengkap"],
      },
      {
        number: "02",
        tag: "ANGGARAN HARIAN & MINGGUAN",
        title: "Rekomendasi Sesuai Budget",
        description:
          "Sebutkan nominal uang untuk sekali makan atau belanja bahan beberapa hari agar rekomendasi makanan maupun daftar belanja tetap masuk anggaranmu.",
        imageAlt:
          "Sepiring makan bergizi terjangkau berisi nasi putih, tahu dan tempe panggang, telur balado, dan tumis bayam wortel di samping keranjang sayur segar",
        calloutLabel: "Simulasi anggaran",
        budgetRows: [
          { label: "Budget sekali makan", value: "Rp15.000 · 84 Baik" },
          { label: "Belanja bahan 5 hari", value: "Rp100.000 · Daftar belanja" },
        ],
      },
      {
        number: "03",
        tag: "ANALISIS KAMERA INSTAN",
        title: "Analisis Foto Makanan & Bahan",
        description:
          "Ambil atau unggah foto makanan jadi maupun bahan mentah untuk melihat perkiraan skor kesehatan, kandungan makro, serta ide pengolahannya.",
        imageAlt:
          "Tangan memegang ponsel memotret sepiring makan siang bergizi berisi ayam panggang, nasi putih, dan tumis sayur hijau di meja kayu",
        calloutLabel: "Skala Skor Kesehatan (0–100)",
      },
    ],
    stepsEyebrow: "CARA KERJA",
    stepsHeading: "Mulai dalam tiga langkah sederhana",
    stepsIntro:
      "Pilih salah satu langkah untuk melihat bagaimana Nouriko mengubah pesan singkat atau foto menjadi panduan makan harian.",
    workflowPhotoAlt:
      "Meja belajar kayu diterangi cahaya pagi dengan mangkuk nasi telur dadar dan tumis sayur di samping cangkir teh hangat dan buku catatan hijau sage",
    steps: [
      {
        step: "01",
        title: "Daftar dan Isi Profil Tubuh",
        description:
          "Buat akun dengan email, lalu lengkapi tinggi badan, berat badan, usia, gender, dan aktivitas untuk menghitung target kalori harianmu.",
        highlight: "Target kalori & 5 makro personal otomatis",
      },
      {
        step: "02",
        title: "Tulis Pesan atau Kirim Foto di Chat",
        description:
          "Ketik bahan yang ada, nominal uang makan, atau lampirkan foto lewat satu kolom chat tanpa perlu berpindah halaman atau memilih mode.",
        highlight: "Bahan, budget, dan kamera dalam satu kolom",
      },
      {
        step: "03",
        title: "Simpan Menu dan Pantau Harian",
        description:
          "Simpan makanan pilihanmu ke menu hari ini untuk memantau total kalori, rincian makro, pengeluaran makan, serta riwayat skor kesehatan.",
        highlight: "Ringkasan harian & riwayat skor mingguan",
      },
    ],
    stepPreviews: {
      profile: {
        label: "Langkah 01 · Target Profil",
        bodyMeta: "170 cm · 62 kg · Aktivitas sedang",
        targetLabel: "Target harian terhitung",
        targetValue: "2.050 kkal",
        macrosSummary: "112g Protein · 248g Karbo · 64g Lemak · 30g Serat",
      },
      chat: {
        label: "Langkah 02 · Satu Kolom Chat",
        userMessage: "\"Ada telur, tempe, dan budget Rp15.000 buat makan malam\"",
        attachmentNote: "Bisa langsung lampirkan foto di pesan yang sama",
        replyNote: "Menampilkan kartu menu berskor, makro, & estimasi biaya",
      },
      tracking: {
        label: "Langkah 03 · Ringkasan Hari Ini",
        caloriesLabel: "Asupan kalori harian",
        caloriesValue: "1.640 / 2.050 kkal",
        progressPercent: 80,
        spendLabel: "Estimasi pengeluaran makan",
        spendValue: "Rp34.000",
        scoreBadge: "84 · Baik",
      },
    },
    bottomCtaEyebrow: "MULAI HARI INI",
    bottomCtaHeading: "Siap mengatur menu harian yang lebih terarah?",
    bottomCtaDescription:
      "Buat akun untuk menghitung target kalori harianmu dan mulai berdiskusi langsung di halaman chat Nouriko.",
    bottomCtaAuthedDescription:
      "Akun kamu sudah aktif. Lanjutkan langsung ke halaman chat Nouriko atau lengkapi profil harianmu.",
    bottomCtaPhotoAlt:
      "Foto dari atas bahan segar sehari-hari berupa bayam, pakcoy, potongan tahu, irisan tempe, telur, tomat ceri, jeruk nipis, dan biji-bijian di atas taplak linen hangat",
  },
  register: {
    title: "Daftar Akun",
    subtitle: "Lengkapi data di bawah ini untuk mulai.",
    heroTitle: "Bergabung dengan",
    heroBrand: "Nouriko",
    heroAccent: "Sekarang!",
    heroSubtitle:
      "Mulai perjalanan menuju pola makan yang lebih sehat dan bergizi.",
    submitButton: "Daftar Akun",
    hasAccount: "Sudah punya akun?",
    loginLink: "Masuk di sini",
    privacyPrefix: "Dengan mendaftar, kamu menyetujui",
    legalConnector: "serta membaca",
    successTitle: "Periksa Email Kamu",
    successMessage:
      "Akun berhasil dibuat. Buka tautan verifikasi yang dikirim ke emailmu sebelum masuk.",
    devTokenLabel: "Tautan verifikasi lokal:",
    devVerifyLink: "Verifikasi Email Sekarang",
  },
  verifyEmail: {
    title: "Verifikasi Email",
    verifying: "Memverifikasi email...",
    missingTokenMessage:
      "Buka tautan verifikasi yang dikirim ke email kamu untuk mengaktifkan akun.",
    successTitle: "Email Terverifikasi",
    successMessage: "Email kamu berhasil diverifikasi. Sekarang kamu bisa masuk.",
    goToLogin: "Lanjut ke Halaman Masuk",
  },
  login: {
    title: "Masuk",
    subtitle: "Selamat datang kembali di Nouriko!",
    heroTitle: "Makan Sehat,",
    heroAccent: "Hidup Lebih Baik",
    heroSubtitle:
      "Temukan rekomendasi makanan bergizi yang sesuai dengan kebutuhanmu.",
    feature1: "Rekomendasi cerdas dengan AI",
    feature2: "Pantau nutrisi harian",
    feature3: "Kelola menu dengan mudah",
    rememberMe: "Ingat saya",
    orDivider: "atau",
    socialGoogle: "Google",
    googleLoading: "Memuat opsi Google...",
    googleSignInError:
      "Tombol masuk Google tidak dapat dimuat saat ini. Periksa koneksi atau nonaktifkan pemblokir skrip, lalu coba lagi.",
    submitButton: "Masuk",
    forgotPasswordLink: "Lupa kata sandi?",
    noAccount: "Belum punya akun?",
    registerLink: "Daftar sekarang",
    sessionExpired: "Sesi kamu sudah berakhir. Silakan masuk kembali.",
  },
  forgotPassword: {
    title: "Reset Kata Sandi",
    subtitle: "Kami akan mengirimkan link reset ke email kamu.",
    heroTitle: "Lupa Kata Sandi?",
    heroSubtitle:
      "Tenang! Masukkan email kamu, dan kami akan mengirimkan link untuk mereset kata sandi.",
    successTitle: "Link Reset Terkirim!",
    successSubtitle:
      "Kami telah mengirimkan link untuk mereset kata sandi ke email kamu.",
    backToLoginBtn: "Kembali ke Login",
    submitButton: "Kirim Link Reset",
    successMessage:
      "Jika email tersebut terdaftar, kami telah mengirimkan tautan untuk mengatur ulang kata sandi.",
    devResetLink: "Buka Halaman Reset Kata Sandi",
    backToLogin: "Kembali ke Login",
  },
  resetPassword: {
    title: "Atur Ulang Kata Sandi",
    missingTokenMessage:
      "Tautan atur ulang kata sandi tidak ditemukan atau sudah tidak berlaku. Silakan minta tautan baru.",
    requestNewLink: "Minta Tautan Reset Baru",
    submitButton: "Simpan Kata Sandi Baru",
    successMessage:
      "Kata sandi kamu berhasil diperbarui. Silakan masuk dengan kata sandi baru.",
    goToLogin: "Masuk Sekarang",
    backToLogin: "Kembali ke Login",
  },
  onboarding: {
    title: "Data Profil",
    displayNameLabel: "Nama Panggilan",
    displayNameOptional: "opsional",
    displayNamePlaceholder: "Contoh: Raka",
    heightLabel: "Tinggi Badan",
    weightLabel: "Berat Badan",
    ageLabel: "Usia",
    cmUnit: "cm",
    kgUnit: "kg",
    yearUnit: "thn",
    genderLabel: "Jenis Kelamin",
    genderMale: "Laki-laki",
    genderFemale: "Perempuan",
    activityLabel: "Tingkat Aktivitas",
    activityLight: "Ringan",
    activityLightDesc: "Jarang olahraga",
    activityModerate: "Sedang",
    activityModerateDesc: "Olahraga 3-5x/minggu",
    activityHeavy: "Berat",
    activityHeavyDesc: "Aktif fisik tiap hari",
    heightRangeError: "Masukkan tinggi antara 100 sampai 250 cm.",
    weightRangeError: "Masukkan berat antara 25 sampai 300 kg.",
    ageRangeError: "Masukkan usia antara 13 sampai 100 tahun.",
    previewHeading: "Estimasi Target Harian",
    previewEmptyHint:
      "Isi tinggi, berat, dan usia untuk melihat estimasi target kalori dan makro harianmu.",
    submitButton: "Simpan",
  },
  profile: {
    title: "Profil & Pengaturan Akun",
    subtitle: "Atur data tubuh, target nutrisi harian, kata sandi, dan pengelolaan data akun.",
    summaryHeading: "Ringkasan Target Harian",
    avatarAlt: "Avatar profil pengguna",
    tabBodyTargets: "Tubuh & Target",
    tabSecurity: "Keamanan",
    tabAccount: "Privasi & Akun",
    tabsAriaLabel: "Bagian profil",
    dailyCalories: "Target Kalori",
    protein: "Protein",
    carbs: "Karbohidrat",
    fat: "Lemak",
    fiber: "Serat",
    kcalUnit: "kkal",
    gramUnit: "g",
    cmUnit: "cm",
    kgUnit: "kg",
    ageUnit: "thn",
    heightShortLabel: "Tinggi",
    weightShortLabel: "Berat",
    ageShortLabel: "Usia",
    editProfileHeading: "Data Tubuh",
    editProfileDescription:
      "Tinggi badan, berat badan, usia, jenis kelamin, dan aktivitas digunakan untuk menghitung perkiraan kebutuhan kalori serta makro harianmu.",
    activityLightHint: "Banyak duduk",
    activityModerateHint: "Aktif berjalan / olahraga ringan",
    activityHeavyHint: "Aktivitas fisik tinggi",
    macroTargetsHeading: "Target Kalori & Makro Harian",
    recalcNote:
      "Mengubah data tubuh akan menghitung ulang target harian secara otomatis, kecuali kamu mengisi angka target khusus.",
    saveProfileHint:
      "Perubahan yang disimpan langsung diterapkan ke Chat Nutrisi dan Ringkasan Harian.",
    resetChangesButton: "Atur Ulang",
    saveProfileButton: "Simpan Perubahan",
    profileSaved: "Profil berhasil diperbarui.",
    changePasswordHeading: "Ganti Kata Sandi",
    changePasswordDescription:
      "Perbarui kata sandi akun kamu secara berkala untuk menjaga keamanan akses. Setelah berhasil diubah, gunakan kata sandi baru saat masuk kembali.",
    changePasswordButton: "Perbarui Kata Sandi",
    passwordChanged: "Kata sandi berhasil diperbarui.",
    googleManagedHeading: "Masuk dengan Google",
    googleManagedDescription:
      "Akun ini masuk menggunakan Google dan tidak menggunakan kata sandi lokal di Nouriko. Keamanan masuk dikelola langsung melalui akun Google kamu.",
    privacyHeading: "Privasi & Ketentuan",
    privacyDescription:
      "Pelajari data apa saja yang disimpan Nouriko, aturan penggunaan layanan, serta hak kontrol penuh atas datamu.",
    privacyLinkText: "Kebijakan Privasi",
    termsLinkText: "Syarat & Ketentuan",
    deleteAccountHeading: "Hapus Akun",
    deleteAccountDescription:
      "Menghapus akun akan menghapus permanen seluruh data profil, target nutrisi, dan riwayat menu tersimpan. Kamu akan diminta memasukkan kata sandi untuk konfirmasi sebelum tindakan ini dijalankan.",
    deleteAccountGoogleDescription:
      "Menghapus akun akan menghapus permanen seluruh data profil, target nutrisi, dan riwayat menu tersimpan. Kamu akan diminta melakukan verifikasi ulang melalui Google sebelum tindakan ini dijalankan.",
    deleteAccountButton: "Hapus Akun",
    deleteDialogTitle: "Hapus Akun",
    deleteDialogQuestion: "Apakah kamu yakin ingin menghapus akun ini?",
    deleteDialogWarning:
      "Tindakan ini tidak dapat dibatalkan. Seluruh data akun dan riwayat tersimpan akan dihapus permanen.",
    deleteDialogPasswordLabel: "Masukkan Kata Sandi",
    deleteDialogGoogleDescription:
      "Untuk mengonfirmasi penghapusan akun secara permanen, masuk ulang dengan akun Google yang sama di bawah ini.",
    deleteDialogGoogleUnavailable:
      "Verifikasi Google belum tersedia di lingkungan ini. Hubungi pengelola aplikasi untuk bantuan penghapusan akun.",
    deleteDialogConfirm: "Hapus",
    deleteDialogDeleting: "Menghapus...",
  },
  privacy: {
    title: "Kebijakan Privasi",
    updatedLabel: "Terakhir diperbarui: 19 November 2026",
    sections: [
      {
        heading: "1. Data yang Kami Kumpulkan",
        paragraphs: [
          "Nouriko hanya mengumpulkan data yang diperlukan agar aplikasi dapat berfungsi sesuai kebutuhan nutrisi harian kamu.",
        ],
        items: [
          "Data akun: alamat email dan kata sandi tersandi untuk autentikasi.",
          "Data masuk dengan Google (jika kamu memilih masuk menggunakan Google): informasi akun dasar berupa alamat email dan nama tampilan yang digunakan semata-mata untuk autentikasi.",
          "Data profil tubuh: tinggi badan, berat badan, usia, jenis kelamin, tingkat aktivitas, serta target kalori dan makro harian.",
          "Preferensi aplikasi: pilihan bahasa (Indonesia atau Inggris) dan tema tampilan (Terang atau Gelap).",
          "Data menu tersimpan yang kamu pilih untuk disimpan secara mandiri.",
        ],
      },
      {
        heading: "2. Tujuan Penggunaan Data",
        paragraphs: [
          "Data profil tubuh digunakan untuk menghitung kebutuhan kalori dan makronutrisi harian secara personal. Alamat email digunakan untuk verifikasi akun, masuk aplikasi, dan pemulihan kata sandi. Kami tidak menjual atau membagikan data pribadimu kepada pihak ketiga untuk keperluan iklan.",
        ],
      },
      {
        heading: "3. Penyimpanan dan Retensi Data",
        paragraphs: [
          "Data akun, profil, dan menu tersimpan disimpan pada basis data yang terisolasi per akun pengguna. Percakapan chat bersifat sementara selama sesi berlangsung, dan foto makanan yang kamu unggah hanya diproses untuk analisis nutrisi tanpa disimpan permanen di server kami.",
        ],
      },
      {
        heading: "4. Hak Pengguna dan Penghapusan Akun",
        paragraphs: [
          "Kamu berhak melihat, memperbarui, dan menghapus data pribadimu kapan saja melalui halaman Profil.",
        ],
        items: [
          "Memperbarui data tubuh, target nutrisi, bahasa, tema, serta kata sandi kapan saja.",
          "Menghapus akun secara permanen melalui menu Hapus Akun di halaman Profil dengan verifikasi kata sandi atau masuk ulang Google. Penghapusan akun akan menghapus seluruh data profil dan menu tersimpan secara permanen.",
        ],
      },
      {
        heading: "5. Bukan Alat Medis",
        paragraphs: [
          "Informasi nutrisi, estimasi kalori, dan rekomendasi menu dari Nouriko bersifat informatif untuk membantu perencanaan makan sehari-hari. Nouriko bukan alat medis dan tidak menggantikan saran dokter, ahli gizi klinis, atau tenaga kesehatan profesional.",
        ],
      },
      {
        heading: "6. Dasar Hukum",
        paragraphs: [
          "Pengelolaan data pribadi di Nouriko mengacu pada Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) di Indonesia, termasuk prinsip persetujuan pengguna, pembatasan tujuan, keamanan penyimpanan, dan hak penghapusan data.",
        ],
      },
    ],
  },
  terms: {
    title: "Syarat & Ketentuan",
    updatedLabel: "Terakhir diperbarui: 28 November 2026",
    sections: [
      {
        heading: "1. Penerimaan dan Ruang Lingkup Layanan",
        paragraphs: [
          "Dengan mengakses atau menggunakan Nouriko, kamu menyetujui Syarat & Ketentuan ini beserta Kebijakan Privasi kami. Nouriko adalah asisten perencanaan makan berbasis AI yang membantu menyusun rekomendasi menu dari bahan yang tersedia, anggaran makan, atau foto makanan, serta membantu mencatat ringkasan nutrisi harian.",
        ],
      },
      {
        heading: "2. Bukan Nasihat Medis dan Sifat Estimasi",
        paragraphs: [
          "Seluruh informasi yang dihasilkan Nouriko bersifat informatif dan edukatif semata, bukan pengganti diagnosis, terapi, atau nasihat medis dari dokter maupun ahli gizi klinis.",
        ],
        items: [
          "Estimasi nutrisi dan harga: angka kalori, makronutrisi, skor kesehatan, serta estimasi harga bahan atau menu merupakan perkiraan berbasis AI dan referensi umum sehingga dapat berbeda dari kondisi porsi atau harga pasar sebenarnya.",
          "Kondisi kesehatan dan alergi: kamu bertanggung jawab penuh memeriksa bahan makanan terhadap alergi, intoleransi, kehamilan, atau kondisi medis tertentu sebelum mengonsumsi rekomendasi menu apa pun.",
        ],
      },
      {
        heading: "3. Akun dan Keamanan Akses",
        paragraphs: [
          "Untuk menggunakan fitur utama Nouriko, kamu perlu membuat akun menggunakan alamat email atau masuk dengan Google.",
        ],
        items: [
          "Keakuratan informasi: berikan data profil tubuh yang wajar agar perhitungan target harian relevan.",
          "Kerahasiaan kredensial: kamu bertanggung jawab menjaga kerahasiaan kata sandi dan seluruh aktivitas yang terjadi melalui akunmu.",
          "Usia pengguna: layanan ini ditujukan untuk pengguna berusia minimal 13 tahun.",
        ],
      },
      {
        heading: "4. Penggunaan yang Diperbolehkan",
        paragraphs: [
          "Kamu setuju menggunakan Nouriko hanya untuk keperluan perencanaan makan dan pemantauan nutrisi yang wajar dan sah.",
        ],
        items: [
          "Dilarang menyalahgunakan layanan: tidak diperkenankan melakukan spam permintaan, scraping otomatis, percobaan injeksi prompt berbahaya, atau mengunggah konten melanggar hukum.",
          "Batas pemakaian wajar: Nouriko menerapkan pembatasan laju permintaan (rate limiting) pada fitur analisis AI untuk menjaga stabilitas dan keadilan akses bagi seluruh pengguna.",
        ],
      },
      {
        heading: "5. Konten dan Foto Makanan",
        paragraphs: [
          "Kamu tetap memegang kendali atas teks dan foto makanan yang kamu kirimkan ke Nouriko. Foto yang diunggah diproses sementara untuk menghasilkan analisis nutrisi dan tidak disimpan secara permanen di server kami, sedangkan riwayat percakapan chat bersifat sementara selama sesi berlangsung.",
        ],
      },
      {
        heading: "6. Ketersediaan Layanan dan Penghapusan Akun",
        paragraphs: [
          "Nouriko disediakan sebagaimana adanya (as is). Karena sebagian fitur bergantung pada layanan pihak ketiga seperti model AI dan penyedia autentikasi, gangguan sementara atau perubahan fitur dapat terjadi sewaktu-waktu. Kamu dapat berhenti menggunakan layanan dan menghapus akun beserta seluruh data tersimpan secara permanen kapan saja melalui halaman Profil.",
        ],
      },
      {
        heading: "7. Perubahan Ketentuan dan Hukum yang Berlaku",
        paragraphs: [
          "Kami dapat memperbarui Syarat & Ketentuan ini dari waktu ke waktu seiring perkembangan fitur Nouriko. Tanggal pembaruan terbaru akan ditampilkan di bagian atas halaman ini. Ketentuan ini diatur dan ditafsirkan berdasarkan hukum yang berlaku di Republik Indonesia.",
        ],
      },
    ],
  },
  chat: {
    title: "Chat Nutrisi",
    subtitle:
      "Tulis bahan yang ada, sebutkan anggaran makan atau belanja, atau unggah foto makanan.",
    targetSummary: "Target harian kamu",
    inputPlaceholder:
      "Tulis bahan yang tersedia, anggaran, atau kebutuhan makanmu...",
    sendButton: "Kirim",
    editProfileLink: "Ubah Profil",
    clearChatButton: "Mulai Baru",
    ephemeralNotice:
      "Riwayat chat bersifat sementara dan tidak disimpan saat halaman dimuat ulang.",
    emptyHeading: "Mau makan atau masak apa hari ini?",
    emptyHeadingNamed: "Halo {name}, mau makan atau masak apa hari ini?",
    emptyDescription:
      "Kamu bisa menanyakan menu dari bahan yang ada, rekomendasi sesuai budget, daftar belanja hemat, atau kirim foto makanan dan bahan.",
    examplesHeading: "Saran pertanyaan",
    examples: [
      {
        label: "Menu bergizi yang hemat hari ini",
        prompt:
          "Rekomendasikan menu makanan jadi yang bergizi tapi tetap hemat buat hari ini.",
      },
      {
        label: "Menu tinggi protein yang gampang dicari",
        prompt:
          "Rekomendasikan menu tinggi protein yang praktis dan gampang dicari.",
      },
      {
        label: "Ide masak sehat simpel alat seadanya",
        prompt:
          "Rekomendasikan ide masak sehat yang simpel dengan alat masak seadanya seperti rice cooker.",
      },
    ],
    timeAwareExamples: {
      breakfast: {
        label: "Sarapan bergizi sesuai targetku",
        prompt:
          "Rekomendasikan sarapan bergizi yang sesuai dengan target nutrisi harianku.",
      },
      lunch: {
        label: "Makan siang bergizi sesuai targetku",
        prompt:
          "Rekomendasikan makan siang bergizi yang sesuai dengan target nutrisi harianku.",
      },
      afternoon: {
        label: "Camilan sehat buat sore ini",
        prompt:
          "Rekomendasikan camilan sehat dan mengenyangkan yang sesuai target nutrisi harianku.",
      },
      dinner: {
        label: "Makan malam bergizi sesuai targetku",
        prompt:
          "Rekomendasikan makan malam bergizi yang sesuai dengan target nutrisi harianku.",
      },
      lateNight: {
        label: "Makan ringan sehat buat malam ini",
        prompt:
          "Rekomendasikan pilihan makan ringan yang sehat dan sesuai target nutrisi harianku.",
      },
    },
    photoMenuLabel: "Tambah foto",
    takePhotoLabel: "Ambil foto",
    takePhotoDescription: "Pakai kamera untuk makanan atau bahan",
    attachPhotoLabel: "Lampirkan foto",
    removePhotoLabel: "Hapus foto",
    photoHint: "JPG, PNG, atau WebP maksimal 5 MB",
    processingPhoto: "Menyiapkan foto...",
    stopButton: "Hentikan",
    promptTemplatesLabel: "Template",
    promptTemplatesAriaLabel: "Template pertanyaan cepat",
    promptNoMatches: 'Tidak ada hasil untuk "{query}"',
    promptCommands: [
      {
        key: "ingredients",
        name: "/bahan",
        description: "Ide masakan dari bahan yang ada",
        insertText: "Aku punya bahan: ",
      },
      {
        key: "budget",
        name: "/budget",
        description: "Menu sehat sesuai budget makan",
        insertText: "Budget makan aku Rp",
      },
      {
        key: "grocery",
        name: "/belanja",
        description: "Daftar belanja bahan beberapa hari",
        insertText: "Budget belanja bahan aku Rp",
      },
      {
        key: "cookware",
        name: "/ricecooker",
        description: "Menu praktis dengan alat masak terbatas",
        insertText: "Cuma punya rice cooker dan ",
      },
    ],
    cameraDialogTitle: "Ambil foto",
    cameraCaptureButton: "Ambil foto",
    cameraSwitchButton: "Ganti kamera",
    cameraCancelButton: "Batal",
    cameraStartingText: "Membuka kamera...",
    cameraPermissionError:
      "Kamera tidak dapat diakses. Pastikan izin kamera aktif atau lampirkan foto dari perangkat.",
    cameraUnavailableError: "Kamera tidak tersedia di perangkat ini.",
    youLabel: "Kamu",
    assistantLabel: "Nouriko",
    analyzingText: "Sedang menyusun rekomendasi nutrisi...",
    analyzingPhotoText: "Sedang menganalisis foto dan menghitung perkiraan nutrisi...",
    thinkingSteps: [
      "Memahami kebutuhan dan preferensimu...",
      "Menghitung perkiraan kalori dan makro...",
      "Menyesuaikan pilihan menu dengan target harianmu...",
      "Menyusun rekomendasi dan estimasi harga...",
    ],
    photoThinkingSteps: [
      "Mengenali makanan dan bahan dari fotomu...",
      "Memperkirakan porsi dan kandungan gizinya...",
      "Menghitung skor kesehatan dan rincian makro...",
      "Menyusun ringkasan analisis nutrisi...",
    ],
    retryButton: "Coba lagi",
    photoAttachedFallback: "Foto dilampirkan",
    estimatedTag: "Estimasi",
    healthScoreLabel: "Skor Kesehatan",
    healthLabels: {
      low: "Rendah",
      fair: "Cukup",
      good: "Baik",
    },
    priceLabel: "Estimasi Harga",
    caloriesLabel: "Kalori",
    proteinLabel: "Protein",
    carbsLabel: "Karbohidrat",
    fatLabel: "Lemak",
    fiberLabel: "Serat",
    missingIngredientsHeading: "Bahan tambahan yang perlu dibeli",
    cookingStepsHeading: "Langkah memasak ringkas",
    showDetailsButton: "Lihat bahan & cara masak",
    hideDetailsButton: "Sembunyikan detail",
    openMealDetailLabel: "Detail",
    closeMealDetailLabel: "Tutup",
    saveMealButton: "Simpan",
    savedMealButton: "Tersimpan",
    savingMealButton: "Menyimpan...",
    saveMealFeedback: "Menu berhasil disimpan ke jadwal makan.",
    viewSummaryLink: "Lihat Ringkasan",
    mealTimeSelectLabel: "Waktu makan",
    mealDateSelectLabel: "Tanggal",
    shoppingListHeading: "Daftar Belanja Bahan",
    shoppingItemCol: "Bahan",
    shoppingUnitCol: "Satuan",
    shoppingPriceCol: "Estimasi Harga",
    shoppingMacroCol: "Perkiraan Nutrisi",
    shoppingTotalLabel: "Total Estimasi",
    photoCorrectionHeading: "Koreksi hasil foto",
    photoCorrectionPrompt: "Hasil deteksi foto kurang sesuai?",
    photoCorrectionToggle: "Koreksi",
    photoTypeLabel: "Jenis foto",
    photoTypeFood: "Makanan jadi",
    photoTypeIngredients: "Bahan mentah",
    photoNameLabel: "Nama makanan atau bahan",
    photoNamePlaceholder: "Contoh: Nasi telor dadar dan sayur bayam",
    photoPortionLabel: "Porsi (opsional)",
    photoPortionPlaceholder: "Contoh: 1 porsi sedang",
    photoCorrectionSubmit: "Kirim koreksi",
    detectedItemsLabel: "Terdeteksi",
  },
  meals: {
    mealTimeAuto: "Otomatis",
    mealTimes: {
      breakfast: "Sarapan",
      lunch: "Makan Siang",
      dinner: "Makan Malam",
      snack: "Camilan",
    },
    inputSources: {
      ingredients: "Dari Bahan",
      budget: "Dari Budget",
      photo: "Dari Foto",
    },
    deleteButton: "Hapus",
    deletingButton: "Menghapus...",
    mealCountUnit: "menu",
  },
  summary: {
    title: "Ringkasan Harian",
    dateInputLabel: "Pilih tanggal ringkasan",
    prevDayLabel: "Hari sebelumnya",
    nextDayLabel: "Hari berikutnya",
    todayButton: "Hari ini",
    caloriesHeading: "Kalori Hari Ini",
    spendingHeading: "Pengeluaran Hari Ini",
    healthScoreHeading: "Skor Kesehatan Harian",
    macrosHeading: "Rincian Makro vs Target",
    savedMealsHeading: "Menu Tersimpan",
    ofTarget: "dari target",
    noMealsCount: "Belum ada menu tersimpan",
    emptyTitle: "Belum ada makanan tersimpan di tanggal ini",
    emptyDescription:
      "Minta rekomendasi menu atau analisis foto makanan di Chat, lalu tekan Simpan agar tercatat di ringkasan harian.",
    goToChatButton: "Buka Chat Nutrisi",
    retryButton: "Coba lagi",
    remainingLabel: "Sisa",
    overTargetLabel: "Melebihi target",
    targetMetLabel: "Target kalori hari ini sudah terpenuhi.",
    shortOnLabel: "Kurang",
    findMealsForRemainingButton: "Cari menu untuk sisa target",
    askLightMealButton: "Tanya ide menu ringan di Chat",
    allMealTimesFilter: "Semua",
    slotEmptyLabel: "Belum diisi",
    slotEmptyListMessage: "Belum ada menu tersimpan untuk {slot}.",
    slotFindMealButton: "Cari menu {slot}",
  },
  history: {
    title: "Riwayat Menu",
    subtitle:
      "Pantau skor kesehatan mingguan dan rincian makanan yang pernah kamu simpan.",
    rangeLabel: "Rentang riwayat",
    range7Days: "7 Hari",
    range14Days: "14 Hari",
    range30Days: "30 Hari",
    weeklyChartHeading: "Skor Kesehatan 7 Hari Terakhir",
    weeklyChartCaption:
      "Rata-rata skor kesehatan harian (skala 0-100) dalam 7 hari terakhir.",
    noDataLabel: "Belum ada data",
    dailyListHeading: "Catatan Harian",
    expandMealsButton: "Lihat daftar menu",
    collapseMealsButton: "Sembunyikan menu",
    viewSummaryLink: "Lihat ringkasan",
    totalCaloriesLabel: "Total Kalori",
    totalSpendingLabel: "Pengeluaran",
    averageScoreLabel: "Skor Harian",
    emptyTitle: "Belum ada riwayat menu tersimpan",
    emptyDescription:
      "Menu yang kamu simpan dari halaman Chat akan muncul di sini dan dikelompokkan berdasarkan tanggal.",
    goToChatButton: "Buka Chat Nutrisi",
    retryButton: "Coba lagi",
  },
  notFound: {
    title: "Halaman Tidak Ditemukan",
    description:
      "Halaman yang kamu tuju tidak tersedia atau tautannya sudah berubah.",
    goBack: "Kembali",
    backHome: "Kembali ke Beranda",
    backToChat: "Buka Chat",
  },
};
