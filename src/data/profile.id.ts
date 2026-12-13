import type { ProfileContent } from "@/types/profile";

export const profileId: ProfileContent = {
  locale: "id",
  meta: {
    title:
      "Addin Gama Bertaqwa — Senior React Native Developer & Mobile Tech Lead",
    description:
      "Software engineer dengan pengalaman 13+ tahun dan ~7 tahun fokus React Native. Studi kasus di e-commerce internasional, produk riset, GovTech, dan IoT.",
    siteName: "Addin Gama Bertaqwa",
  },
  ui: {
    nav: {
      caseStudies: "Studi Kasus",
      experience: "Pengalaman",
      capabilities: "Kapabilitas",
      education: "Pendidikan",
      contact: "Kontak",
      resume: "Resume",
      home: "Beranda",
    },
    theme: {
      light: "Terang",
      dark: "Gelap",
      toggle: "Ganti tema warna",
    },
    language: {
      en: "EN",
      id: "ID",
      switchTo: "Ganti bahasa",
    },
    sections: {
      caseStudies: "Studi Kasus Unggulan",
      caseStudiesIntro:
        "Beberapa proyek pilihan yang memperlihatkan bagaimana arsitektur, keputusan engineering, dan delivery membentuk sistem mobile serta platform produksi.",
      timeline: "Linimasa Karier",
      timelineIntro:
        "Daftar peran dari 2012 hingga sekarang yang bisa difilter — buka tiap entri untuk melihat detail pekerjaannya.",
      capabilities: "Kapabilitas Teknis",
      capabilitiesIntro:
        "Alat dan praktik yang dipakai di mobile, release engineering, web/backend, serta kepemimpinan teknis.",
      education: "Pendidikan",
      languages: "Bahasa",
      contact: "Kontak & Kolaborasi",
    },
    timeline: {
      filters: {
        all: "Semua",
        mobile: "Mobile & React Native",
        leadership: "Kepemimpinan & Arsitektur",
        webBackendIot: "Web, Backend & IoT",
      },
      expand: "Perluas",
      collapse: "Ciutkan",
      viewCaseStudy: "Lihat studi kasus",
    },
    caseStudy: {
      back: "Kembali ke portofolio",
      overviewRole: "Ringkasan & Peran",
      challenges: "Tantangan Teknis",
      architecture: "Arsitektur & Keputusan Engineering",
      techStack: "Tech Stack",
      outcomes: "Hasil",
      relatedLinks: "Tautan Terkait",
      readMore: "Baca studi kasus",
      liveApps: "Tersedia di",
    },
    resume: {
      title: "Resume",
      print: "Cetak / Simpan PDF",
      back: "Kembali ke portofolio",
    },
    footer: {
      rights: "Hak cipta dilindungi.",
      builtWith: "Dibangun dengan Next.js, TypeScript, dan Tailwind CSS.",
    },
  },
  hero: {
    name: "Addin Gama Bertaqwa",
    role: "Senior React Native Developer · Mobile Tech Lead",
    location: "Mataram, Indonesia (WITA / UTC+8)",
    locationNote:
      "Kolaborasi remote · Tersedia 06.00–22.00 WITA dengan overlap nyaman untuk Australia serta cakupan async yang solid untuk tim US / EU",
    summary:
      "Software engineer dengan pengalaman profesional 13+ tahun sejak 2013, termasuk sekitar 7 tahun fokus pada React Native. Saya memimpin dan merilis aplikasi iOS serta Android untuk produk internasional, dan tetap hands-on di web maupun backend dengan Next.js dan Laravel bila dibutuhkan.",
    photoAlt: "Potret Addin Gama Bertaqwa",
    highlights: [
      { label: "Engineering", value: "13+ Tahun" },
      { label: "React Native", value: "~7 Tahun" },
      { label: "Perusahaan", value: "6" },
      { label: "Platform", value: "iOS / Android / Full-Stack" },
    ],
    ctas: {
      caseStudies: "Jelajahi Studi Kasus",
      timeline: "Linimasa Pengalaman",
      email: "Email",
      linkedIn: "LinkedIn",
      github: "GitHub",
    },
  },
  caseStudies: [
    {
      slug: "el-palacio-de-hierro",
      title: "Aplikasi Mobile El Palacio de Hierro",
      company: "BILDIT, LLC",
      period: "Sep 2021 – Okt 2026",
      summary:
        "Lead Engineer untuk aplikasi department store mewah unggulan di Meksiko — menyesuaikan fondasi React Native BILDIT menjadi pengalaman belanja produksi sambil membimbing tim empat orang.",
      overview:
        "El Palacio de Hierro adalah department store mewah paling dikenal di Meksiko. Melalui BILDIT, LLC, saya membantu mengubah fondasi sample app perusahaan menjadi pengalaman belanja bermerek untuk iOS dan Android — mencakup browsing, konten merchandising, dan operasi rilis selama keterlibatan multi-tahun.",
      role: "Lead Engineer / React Native Developer yang hands-on untuk tim empat orang, bertanggung jawab atas pekerjaan navigasi yang kritis terhadap performa, modernisasi OTA, dan konten homepage berbasis CMS, sekaligus merilis versi produksi ke store.",
      challenges: [
        {
          title: "Performa Navigation Stack",
          description:
            "Sesi browsing yang panjang makin lambat karena layar product listing (PLP), product detail (PDP), dan search terus menumpuk instance berat gambar yang duplikat. Model navigasi butuh perbaikan struktural, bukan sekadar tuning kosmetik.",
        },
        {
          title: "Modernisasi OTA di Bare Workflow",
          description:
            "Pembaruan over-the-air masih berjalan di CodePush. Tim membutuhkan Expo Updates tanpa meninggalkan struktur proyek native Expo bare workflow yang sudah ada.",
        },
        {
          title: "Merchandising Remote Tanpa Rebuild",
          description:
            "Banner dan konten homepage harus bisa berubah mengikuti ritme kampanye. Tim merchandising perlu kontrol CMS tanpa menunggu binary baru di App Store atau Google Play.",
        },
      ],
      architecture: [
        "Mengembangkan fondasi sample app BILDIT menjadi pengalaman belanja retail mewah yang bermerek untuk iOS dan Android.",
        "Merestrukturisasi React Navigation agar route PLP, PDP, dan search tidak lagi menumpuk layar berat gambar yang duplikat selama sesi panjang.",
        "Memindahkan delivery OTA dari CodePush ke Expo Updates sambil tetap di Expo bare workflow.",
        "Menghubungkan banner dan konten homepage ke BILDIT CMS agar merchandising bisa dirilis terpisah dari binary store.",
      ],
      techStack: [
        "React Native",
        "Expo (bare workflow)",
        "Expo Updates",
        "React Navigation",
        "TypeScript",
        "JavaScript",
        "iOS",
        "Android",
      ],
      outcomes: [
        "Merilis dan mengiterasi pengalaman belanja produksi untuk retailer mewah internasional selama kurang lebih 2,5 tahun.",
        "Mengembalikan responsivitas browsing pada alur produk berat gambar dengan menghilangkan perlambatan navigation stack yang progresif.",
        "Memungkinkan pembaruan merchandising jarak jauh tanpa native build baru.",
        "Memimpin empat developer sambil tetap hands-on di arsitektur dan implementasi.",
      ],
      links: [
        {
          label: "App Store",
          href: "https://apps.apple.com/us/app/el-palacio-de-hierro/id6449685817",
        },
        {
          label: "Google Play",
          href: "https://play.google.com/store/apps/details?id=com.eph.superapp",
        },
      ],
    },
    {
      slug: "ontracka",
      title: "Aplikasi Mobile OnTracka",
      company: "OnTracka Australia Pty Ltd",
      period: "Des 2019 – Sekarang (maintenance)",
      summary:
        "Satu-satunya React Native engineer untuk produk riset Australia — delivery greenfield iOS dan Android, rilis store, serta maintenance berkelanjutan bersama tim backend dan web yang terpisah.",
      overview:
        "OnTracka adalah produk berorientasi riset dari Australia. Saya memegang seluruh permukaan mobile dari ujung ke ujung: arsitektur, delivery fitur, CI/CD, dan rilis App Store / Google Play, sambil berkolaborasi dengan developer backend dan web terpisah sejak peluncuran hingga maintenance.",
      role: "Senior Mobile Engineer / React Native Developer dan pemilik tunggal sisi mobile — bertanggung jawab atas arsitektur aplikasi, delivery fitur, CI/CD, publikasi store, serta dukungan berkelanjutan.",
      challenges: [
        {
          title: "Form Survei Berbasis Konfigurasi",
          description:
            "Riset lapangan membutuhkan banyak varian form. Hard-code setiap survei di aplikasi tidak akan skalabel, jadi klien mobile harus merender form dari definisi yang dikelola di sistem administrasi web.",
        },
        {
          title: "Pipeline Rilis Mobile Internasional",
          description:
            "Sebagai satu-satunya mobile engineer, saya juga harus menyiapkan alur build, test, deploy, dan rilis store yang andal untuk distribusi App Store dan Google Play.",
        },
      ],
      architecture: [
        "Merancang codebase React Native greenfield yang dipakai bersama untuk iOS dan Android.",
        "Merender survei secara dinamis dari definisi konfigurasi yang dikelola di sistem administrasi web.",
        "Menjaga delivery mobile tetap mandiri sambil terintegrasi rapi dengan codebase backend dan web yang terpisah.",
        "Membangun alur CI/CD dan rilis store yang mencakup build, testing, deployment, dan publikasi.",
      ],
      techStack: [
        "React Native",
        "JavaScript",
        "TypeScript",
        "iOS",
        "Android",
        "CI/CD",
        "App Store Connect",
        "Google Play Console",
      ],
      outcomes: [
        "Merilis aplikasi React Native produksi untuk iOS dan Android sebagai satu-satunya mobile developer.",
        "Mendukung alur survei lapangan yang fleksibel melalui rendering form berbasis konfigurasi.",
        "Mengoperasikan pipeline rilis App Store dan Google Play.",
        "Terus menyediakan maintenance dan dukungan.",
      ],
      links: [
        {
          label: "App Store",
          href: "https://apps.apple.com/us/app/ontracka-health-research-app/id1488251756",
        },
        {
          label: "Google Play",
          href: "https://play.google.com/store/apps/details?id=com.ontracka",
        },
      ],
    },
    {
      slug: "smash-id",
      title: "Ekosistem Lingkungan & GovTech Smash.id",
      company: "PT Solusi Hijau Indonesia",
      period: "Nov 2014 – Sekarang",
      summary:
        "CTO sekaligus engineer hands-on untuk portofolio lingkungan / GovTech Indonesia yang mencakup Adipura, SIPSD, banksampah.id, dan mySmash di web, backend, serta mobile.",
      overview:
        "Smash.id berada di bawah PT Solusi Hijau Indonesia dan mencakup platform informasi pemerintah nasional, sistem pengelolaan sampah daerah, serta produk SaaS yang dibangun secara mandiri. Pekerjaannya memotong web, backend, dan mobile untuk kebutuhan sektor publik serta lingkungan.",
      role: "CTO / Hands-on Engineer yang menetapkan arah teknis sambil tetap dekat dengan arsitektur, implementasi, mentoring, dan koordinasi rollout ke pemerintah daerah.",
      challenges: [
        {
          title: "Platform Informasi Pemerintah Nasional",
          description:
            "Adipura membutuhkan stack sektor publik yang andal untuk informasi lingkungan berskala nasional, dibangun dengan Next.js dan Laravel di https://adipura.kemenlh.go.id.",
        },
        {
          title: "Rollout Multi-Kota di Pemerintah Daerah",
          description:
            "SIPSD, sistem informasi pengelolaan sampah regional, harus dikoordinasikan di lima kota/kabupaten Indonesia dengan realitas deployment lokal yang berbeda-beda.",
        },
        {
          title: "Delivery SaaS Full-Stack Mandiri",
          description:
            "banksampah.id membutuhkan produk mobile, web, dan backend yang lengkap dengan kepemilikan yang lean, bukan tim produk besar yang khusus.",
        },
        {
          title: "Migrasi dari Native ke React Native",
          description:
            "banksampah.id Mobile dan mySmash dimulai sebagai aplikasi Android native yang dibangun bersama satu developer lain, lalu membutuhkan jalur migrasi ke React Native.",
        },
      ],
      architecture: [
        "Menetapkan arah teknis sebagai CTO sambil tetap hands-on di arsitektur dan implementasi.",
        "Membangun Adipura dengan Next.js dan Laravel sebagai platform informasi lingkungan pemerintah.",
        "Mengoordinasikan pengembangan SIPSD lintas beberapa deployment pemerintah daerah.",
        "Membangun banksampah.id sebagai produk SaaS full-stack mandiri yang mencakup mobile, web, dan backend.",
        "Memigrasikan banksampah.id Mobile dan mySmash dari implementasi Android native awal ke React Native.",
      ],
      techStack: [
        "Next.js",
        "Laravel",
        "PHP",
        "React Native",
        "Android",
        "MySQL",
        "Docker",
        "Nginx",
      ],
      outcomes: [
        "Memimpin delivery engineering jangka panjang lintas produk pemerintah, daerah, dan SaaS.",
        "Merilis Adipura sebagai platform informasi lingkungan pemerintah yang aktif.",
        "Memperluas adopsi SIPSD ke lima kota/kabupaten di Indonesia.",
        "Membangun dan mengembangkan banksampah.id serta mySmash lintas generasi Android native dan React Native.",
      ],
      links: [
        {
          label: "Adipura",
          href: "https://adipura.kemenlh.go.id",
        },
      ],
    },
    {
      slug: "geeknesia",
      title: "Platform IoT Geeknesia",
      company: "PT Lattice Technology",
      period: "Jan 2014 – Des 2016",
      summary:
        "Lead Developer untuk platform eksperimen IoT yang memakai komunikasi perangkat MQTT untuk skenario perangkat terhubung dan manufaktur.",
      overview:
        "Geeknesia adalah platform eksperimen IoT di PT Lattice Technology. Tujuannya mendukung eksperimen perangkat terhubung dan manufaktur dengan lapisan platform yang fleksibel, bukan satu alur produk yang kaku.",
      role: "Lead Developer yang bertanggung jawab atas delivery platform, panduan teknis, dan ruang eksperimen untuk perangkat terhubung.",
      challenges: [
        {
          title: "Komunikasi Perangkat yang Andal",
          description:
            "Perangkat terhubung membutuhkan lapisan messaging yang praktis untuk eksperimen dan alur berorientasi manufaktur — MQTT menjadi tulang punggung komunikasinya.",
        },
        {
          title: "Platform, Bukan Satu Alur Tetap",
          description:
            "Produk harus mampu menyerap integrasi hardware dan bentuk eksperimen yang terus berkembang, bukan terkunci pada satu perjalanan yang sudah ditentukan.",
        },
      ],
      architecture: [
        "Membangun Geeknesia sebagai platform eksperimen IoT di bawah kepemilikan Lead Developer.",
        "Menggunakan MQTT untuk komunikasi perangkat pada use case perangkat terhubung dan manufaktur.",
        "Merancang platform di sekitar alur eksperimen yang bisa menyerap integrasi hardware yang terus berkembang.",
      ],
      techStack: ["MQTT", "IoT", "JavaScript", "Web", "Backend"],
      outcomes: [
        "Menyelesaikan platform eksperimen IoT untuk skenario perangkat terhubung dan manufaktur.",
        "Menetapkan komunikasi perangkat berbasis MQTT sebagai kapabilitas inti platform.",
        "Memimpin delivery teknis sepanjang siklus hidup platform dari 2014 hingga 2016.",
      ],
    },
  ],
  timeline: [
    {
      id: "bildit",
      company: "BILDIT, LLC",
      title: "Lead Engineer / React Native Developer",
      period: "Sep 2021 – Okt 2026",
      location: "Remote · AS / Meksiko",
      focus: ["mobile", "leadership"],
      summary:
        "Memimpin delivery React Native untuk pengalaman belanja mobile El Palacio de Hierro, mencakup performa navigasi, modernisasi OTA, dan merchandising berbasis CMS.",
      highlights: [
        "Memimpin tim empat developer sambil tetap hands-on.",
        "Memperbaiki perlambatan browsing progresif akibat entri navigation stack berat gambar yang duplikat.",
        "Memigrasikan OTA updates dari CodePush ke Expo Updates pada Expo bare workflow.",
        "Mengintegrasikan banner dan konten homepage berbasis BILDIT CMS untuk pembaruan remote.",
      ],
      relatedProjectSlug: "el-palacio-de-hierro",
    },
    {
      id: "ontracka",
      company: "OnTracka Australia Pty Ltd",
      title: "Senior Mobile Engineer / React Native Developer",
      period: "Des 2019 – Sekarang (maintenance)",
      location: "Remote · Australia",
      focus: ["mobile"],
      summary:
        "Mengembangkan sendiri aplikasi mobile React Native OnTracka untuk iOS dan Android, termasuk survei berbasis konfigurasi, CI/CD, dan rilis store.",
      highlights: [
        "Membangun aplikasi mobile dari nol sebagai satu-satunya mobile developer.",
        "Mengimplementasikan rendering survei berbasis konfigurasi dari definisi administrasi web.",
        "Menyiapkan CI/CD dan menangani proses rilis App Store / Google Play.",
        "Saat ini menyediakan maintenance dan dukungan.",
      ],
      relatedProjectSlug: "ontracka",
    },
    {
      id: "smash",
      company: "PT Solusi Hijau Indonesia / Smash.id",
      title: "CTO / Hands-on Engineer",
      period: "Nov 2014 – Sekarang",
      location: "Indonesia",
      focus: ["leadership", "webBackendIot", "mobile"],
      summary:
        "Memimpin delivery engineering, arsitektur, keputusan teknis, dan mentoring lintas Adipura, SIPSD, banksampah.id, dan mySmash.",
      highlights: [
        "Membangun Adipura dengan Next.js dan Laravel.",
        "Mengoordinasikan SIPSD lintas lima kota/kabupaten di Indonesia.",
        "Mengembangkan sendiri banksampah.id sebagai produk SaaS full-stack.",
        "Memigrasikan banksampah.id Mobile dan mySmash dari Android native ke React Native.",
      ],
      relatedProjectSlug: "smash-id",
    },
    {
      id: "mitrais",
      company: "Mitrais",
      title: "Software Engineer",
      period: "Jan 2017 – Des 2017",
      location: "Indonesia",
      focus: ["mobile", "webBackendIot"],
      summary:
        "Modernisasi dan maintenance perangkat lunak, termasuk proyek Android native dan iOS Swift yang lebih kecil dengan kolaborasi erat antara development dan QA.",
      highlights: [
        "Berkontribusi pada inisiatif modernisasi dan maintenance perangkat lunak.",
        "Menyelesaikan proyek Android native dan iOS Swift yang lebih kecil.",
        "Berkolaborasi erat dengan tim development dan QA.",
      ],
    },
    {
      id: "lattice",
      company: "PT Lattice Technology",
      title: "Lead Developer",
      period: "Jan 2014 – Des 2016",
      location: "Indonesia",
      focus: ["webBackendIot", "leadership"],
      summary:
        "Membangun platform eksperimen IoT Geeknesia dengan komunikasi perangkat MQTT untuk use case perangkat terhubung dan manufaktur.",
      highlights: [
        "Memimpin pengembangan platform IoT Geeknesia.",
        "Mengimplementasikan komunikasi perangkat berbasis MQTT.",
        "Mendukung alur eksperimen perangkat terhubung dan manufaktur.",
      ],
      relatedProjectSlug: "geeknesia",
    },
    {
      id: "walden",
      company: "PT Walden Global Services",
      title: "Programmer",
      period: "Okt 2012 – Des 2014",
      location: "Indonesia",
      focus: ["webBackendIot"],
      summary:
        "Membangun aplikasi web klien dengan PHP, CodeIgniter, dan WordPress.",
      highlights: [
        "Menyelesaikan aplikasi web klien menggunakan PHP dan CodeIgniter.",
        "Mengerjakan kebutuhan proyek berbasis WordPress.",
        "Memulai pekerjaan engineering profesional yang berlanjut sejak 2013.",
      ],
    },
  ],
  skills: [
    {
      category: "Mobile",
      items: [
        "React Native",
        "Expo (bare workflow)",
        "Expo Updates",
        "JavaScript",
        "TypeScript",
        "Hermes",
        "React Navigation",
        "Responsive Design",
        "iOS SDK",
        "Android SDK",
        "Xcode",
        "Android Studio",
      ],
    },
    {
      category: "Release & Engineering",
      items: [
        "iOS/Android App Releases",
        "App Store Connect",
        "Google Play Console",
        "TestFlight",
        "CI/CD",
        "Bitrise",
        "GitHub Actions",
        "REST API Integration",
        "Performance Optimization",
        "Native Android/iOS Development",
      ],
    },
    {
      category: "Web & Backend",
      items: [
        "React",
        "Next.js",
        "Laravel",
        "PHP",
        "MySQL",
        "Docker",
        "Nginx",
        "MQTT",
      ],
    },
    {
      category: "Kepemimpinan",
      items: [
        "Technical Leadership",
        "Code Reviews",
        "Mentoring",
        "Cross-Functional Collaboration",
        "Distributed Teams",
      ],
    },
  ],
  education: [
    {
      degree: "M.Eng, Sistem Informasi",
      institution: "Institut Teknologi Bandung (ITB)",
      period: "2013–2016",
    },
    {
      degree: "B.Eng, Teknik Elektro",
      institution: "Universitas Mataram",
      period: "2008–2012",
    },
  ],
  languages: [
    { name: "Bahasa Indonesia", level: "Native" },
    { name: "English", level: "Professional working proficiency" },
  ],
  contact: {
    email: "addingama@gmail.com",
    linkedIn: "https://linkedin.com/in/addingama",
    linkedInLabel: "linkedin.com/in/addingama",
    github: "https://github.com/addingama",
    githubLabel: "github.com/addingama",
    copyEmail: "Salin email",
    copiedEmail: "Tersalin",
    resumeCta: "Buka resume ramah cetak",
    note: "Terbuka untuk kolaborasi remote pada produk React Native, arsitektur mobile, dan delivery engineering lintas zona waktu.",
    availability: {
      title: "Cara Saya Bekerja Remote",
      labels: {
        location: "Lokasi",
        hours: "Jam kerja",
        overlap: "Overlap zona waktu",
        style: "Gaya kerja",
      },
      location: "Berbasis di Mataram, Indonesia (WITA / UTC+8)",
      hours: "Tersedia 06.00–22.00 WITA (UTC+8)",
      overlap:
        "Overlap real-time yang nyaman dengan Australia (AEST/AEDT) serta jendela cakupan yang workable untuk tim terdistribusi US / EU.",
      asyncNote:
        "Komunikasi engineering async yang kuat — update tertulis yang jelas, review yang teliti, dan follow-through yang andal lintas zona waktu.",
    },
  },
};
