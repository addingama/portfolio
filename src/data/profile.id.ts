import type { ProfileContent } from "@/types/profile";

export const profileId: ProfileContent = {
  locale: "id",
  meta: {
    title:
      "Addin Gama Bertaqwa — Senior React Native Developer & Mobile Tech Lead",
    description:
      "Software engineer dengan pengalaman 13+ tahun dan ~7 tahun fokus pada React Native. Studi kasus mendalam di e-commerce internasional, produk riset, GovTech, dan IoT.",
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
        "Empat keterlibatan mendalam yang menunjukkan bagaimana keputusan engineering, arsitektur, dan delivery membentuk sistem mobile serta platform produksi.",
      timeline: "Linimasa Karier",
      timelineIntro:
        "Tampilan peran yang dapat difilter dari 2012 hingga sekarang — kartu yang dapat diperluas dengan detail pekerjaan di balik setiap jabatan.",
      capabilities: "Kapabilitas Teknis",
      capabilitiesIntro:
        "Matriks praktis tools dan praktik yang digunakan di mobile, release engineering, web/backend, dan kepemimpinan.",
      education: "Pendidikan",
      languages: "Bahasa",
      contact: "Kontak",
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
    location: "Mataram, Indonesia",
    locationNote:
      "Siap remote, dengan pengalaman internasional di AS, Meksiko, Australia & Indonesia",
    summary:
      "Software engineer dengan pengalaman profesional 13+ tahun sejak 2013 dan sekitar 7 tahun fokus pada pengembangan React Native. Mobile engineer yang hands-on sekaligus technical lead yang mengantarkan aplikasi iOS dan Android produksi, termasuk e-commerce internasional dan produk riset, serta sistem web dan backend dengan Next.js dan Laravel.",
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
    },
  },
  caseStudies: [
    {
      slug: "el-palacio-de-hierro",
      title: "Aplikasi Mobile El Palacio de Hierro",
      company: "BILDIT, LLC",
      period: "Sep 2021 – Okt 2026",
      summary:
        "Membangun dan menyesuaikan pengalaman belanja mobile untuk department store mewah Meksiko selama ~2,5 tahun di atas fondasi sample app BILDIT sambil memimpin tim berisi 4 developer.",
      overview:
        "El Palacio de Hierro adalah department store mewah di Meksiko. Di BILDIT, LLC, saya mengerjakan pengalaman belanja React Native yang dibangun di atas fondasi sample app BILDIT, menyesuaikan alur merchandising, browsing, dan operasi rilis selama keterlibatan multi-tahun.",
      role: "Mobile engineer yang hands-on sekaligus technical lead untuk tim berisi 4 developer, bertanggung jawab atas pekerjaan navigasi yang kritis terhadap performa, modernisasi OTA, dan integrasi merchandising berbasis CMS, serta pengantaran rilis produksi iOS dan Android.",
      challenges: [
        {
          title: "Perbaikan Performa Navigation Stack",
          description:
            "Menyelesaikan perlambatan browsing yang semakin parah dengan merestrukturisasi navigasi agar layar product listing (PLP), product detail (PDP), dan search tidak menumpuk instance berat gambar yang duplikat di navigation stack.",
        },
        {
          title: "Modernisasi OTA",
          description:
            "Memigrasikan over-the-air updates dari CodePush ke Expo Updates pada aplikasi Expo bare workflow, memodernisasi jalur rilis tanpa meninggalkan struktur proyek native yang ada.",
        },
        {
          title: "Merchandising Remote Berbasis CMS",
          description:
            "Mengintegrasikan banner dan konten homepage berbasis BILDIT CMS agar merchandising dapat diperbarui dari jarak jauh tanpa native build baru.",
        },
      ],
      architecture: [
        "Mengembangkan fondasi sample app BILDIT menjadi pengalaman belanja ritel mewah produksi untuk iOS dan Android.",
        "Merestrukturisasi React Navigation agar route PLP, PDP, dan search menghindari penumpukan layar berat gambar yang duplikat selama sesi browsing yang panjang.",
        "Memindahkan delivery OTA dari CodePush ke Expo Updates sambil tetap pada Expo bare workflow.",
        "Menghubungkan permukaan merchandising homepage ke BILDIT CMS agar banner dan konten dapat dirilis independen dari binary store.",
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
        "Mengantarkan dan mengiterasi pengalaman belanja mobile produksi untuk peritel mewah internasional selama sekitar 2,5 tahun.",
        "Meningkatkan responsivitas browsing dengan mencegah perlambatan navigation stack yang progresif pada alur produk berat gambar.",
        "Memungkinkan pembaruan merchandising remote tanpa native build baru.",
        "Memimpin tim berisi 4 developer sambil tetap hands-on di arsitektur dan implementasi.",
      ],
    },
    {
      slug: "ontracka",
      title: "Aplikasi Mobile OnTracka",
      company: "OnTracka Australia Pty Ltd",
      period: "Des 2019 – Sekarang (maintenance)",
      summary:
        "Mengembangkan sendiri aplikasi mobile React Native dari nol untuk iOS dan Android, berkolaborasi dengan developer backend dan web terpisah, termasuk CI/CD dan rilis store.",
      overview:
        "OnTracka adalah produk berorientasi riset dari Australia. Saya mengembangkan sendiri aplikasi mobile React Native untuk iOS dan Android dari nol, berkolaborasi dengan developer backend dan web terpisah selama delivery dan maintenance berkelanjutan.",
      role: "Satu-satunya React Native mobile engineer yang bertanggung jawab atas arsitektur aplikasi, delivery fitur, setup CI/CD, serta proses rilis App Store / Google Play, dengan maintenance dan dukungan yang berlanjut.",
      challenges: [
        {
          title: "Survey Renderer Berbasis Konfigurasi",
          description:
            "Membangun pengalaman survei mobile yang menampilkan form secara dinamis berdasarkan definisi yang dikelola melalui sistem administrasi web, menjaga fleksibilitas alur riset lapangan tanpa hard-code setiap varian form di aplikasi.",
        },
        {
          title: "CI/CD Mobile & Rilis Internasional",
          description:
            "Menyiapkan alur CI/CD serta menangani build, testing, deployment, dan proses rilis App Store / Google Play untuk distribusi internasional.",
        },
      ],
      architecture: [
        "Merancang dan mengimplementasikan aplikasi React Native sebagai codebase greenfield untuk iOS dan Android.",
        "Merender survei secara dinamis dari definisi konfigurasi yang dikelola di sistem administrasi web.",
        "Berkolaborasi lintas codebase backend dan web terpisah sambil memiliki end-to-end permukaan delivery mobile.",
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
        "Memungkinkan pengalaman survei lapangan yang fleksibel melalui rendering form berbasis konfigurasi.",
        "Mengoperasionalkan pipeline rilis mobile untuk distribusi App Store dan Google Play.",
        "Terus menyediakan maintenance dan dukungan.",
      ],
    },
    {
      slug: "smash-id",
      title: "Ekosistem Environmental & GovTech Smash.id",
      company: "PT Solusi Hijau Indonesia",
      period: "Nov 2014 – Sekarang",
      summary:
        "CTO / engineer hands-on yang memimpin delivery di Adipura, SIPSD, banksampah.id, dan mySmash — mencakup platform pemerintah, sistem kota, dan produk SaaS.",
      overview:
        "Smash.id adalah ekosistem environmental dan GovTech di bawah PT Solusi Hijau Indonesia. Portofolionya mencakup platform informasi pemerintah, sistem pengelolaan sampah regional, serta produk SaaS yang dikembangkan secara independen di web, backend, dan mobile.",
      role: "CTO dan engineer hands-on yang memimpin delivery engineering, arsitektur, keputusan teknis, serta mentoring developer lintas beberapa produk dan deployment kota.",
      challenges: [
        {
          title: "Platform Pemerintah Adipura",
          description:
            "Membangun Adipura (https://adipura.kemenlh.go.id), platform informasi lingkungan pemerintah, dengan Next.js dan Laravel.",
        },
        {
          title: "Rollout SIPSD ke Pemerintah Daerah",
          description:
            "Mengantarkan SIPSD, sistem informasi pengelolaan sampah regional yang diadopsi oleh 5 kota/kabupaten di Indonesia, dengan mengoordinasikan pengembangan lintas deployment kota.",
        },
        {
          title: "SaaS Full-Stack banksampah.id",
          description:
            "Mengembangkan sendiri banksampah.id sebagai produk SaaS full-stack yang mencakup mobile, web, dan backend.",
        },
        {
          title: "Migrasi Mobile ke React Native",
          description:
            "banksampah.id Mobile dan mySmash dimulai sebagai versi native Android yang dibangun bersama satu developer lain, lalu kemudian dimigrasikan ke React Native.",
        },
      ],
      architecture: [
        "Menetapkan arah teknis sebagai CTO sambil tetap hands-on di arsitektur dan implementasi.",
        "Mengantarkan Adipura dengan Next.js dan Laravel untuk beban kerja informasi lingkungan pemerintah.",
        "Mengoordinasikan pengembangan SIPSD lintas beberapa deployment kota.",
        "Membangun banksampah.id sebagai produk SaaS full-stack yang dikembangkan secara independen.",
        "Memigrasikan banksampah.id Mobile dan mySmash dari implementasi native Android awal ke React Native.",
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
        "Memimpin delivery engineering jangka panjang lintas produk pemerintah, kota, dan SaaS.",
        "Merilis Adipura sebagai platform informasi lingkungan pemerintah yang aktif.",
        "Memperluas adopsi SIPSD ke 5 kota/kabupaten di Indonesia.",
        "Membangun dan mengembangkan banksampah.id serta mySmash lintas generasi native Android dan React Native.",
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
        "Lead Developer yang membangun platform eksperimen IoT dengan komunikasi perangkat MQTT untuk use case perangkat terhubung dan manufaktur.",
      overview:
        "Geeknesia adalah platform eksperimen IoT yang dikembangkan di PT Lattice Technology untuk skenario perangkat terhubung dan manufaktur, dengan MQTT digunakan untuk komunikasi perangkat.",
      role: "Lead Developer yang bertanggung jawab membangun platform, memandu implementasi teknis, dan memungkinkan eksperimen seputar perangkat terhubung.",
      challenges: [
        {
          title: "Komunikasi Perangkat MQTT",
          description:
            "Mengimplementasikan komunikasi berbasis MQTT agar perangkat terhubung dapat berpartisipasi dalam eksperimen dan alur kerja berorientasi manufaktur.",
        },
        {
          title: "Memimpin Delivery Platform IoT",
          description:
            "Memimpin pengembangan platform eksperimen yang perlu mendukung use case perangkat terhubung yang terus berkembang, bukan satu alur produk yang tetap.",
        },
      ],
      architecture: [
        "Membangun platform eksperimen IoT Geeknesia sebagai Lead Developer.",
        "Menggunakan MQTT untuk komunikasi perangkat lintas use case perangkat terhubung dan manufaktur.",
        "Memfokuskan platform pada alur eksperimen yang dapat mendukung integrasi hardware yang berkembang.",
      ],
      techStack: ["MQTT", "IoT", "JavaScript", "Web", "Backend"],
      outcomes: [
        "Mengantarkan platform eksperimen IoT untuk skenario perangkat terhubung dan manufaktur.",
        "Menetapkan komunikasi perangkat berbasis MQTT sebagai kapabilitas inti platform.",
        "Memimpin delivery teknis sepanjang siklus pengembangan platform dari 2014 hingga 2016.",
      ],
    },
  ],
  timeline: [
    {
      id: "bildit",
      company: "BILDIT, LLC",
      title: "Senior React Native Developer · Mobile Tech Lead",
      period: "Sep 2021 – Okt 2026",
      location: "Remote · AS / Meksiko",
      focus: ["mobile", "leadership"],
      summary:
        "Memimpin dan mengantarkan pekerjaan React Native produksi untuk pengalaman belanja mobile El Palacio de Hierro, termasuk performa navigasi, modernisasi OTA, dan merchandising berbasis CMS.",
      highlights: [
        "Memimpin tim berisi 4 developer sambil tetap hands-on.",
        "Memperbaiki perlambatan browsing progresif akibat entri navigation stack berat gambar yang duplikat.",
        "Memigrasikan OTA updates dari CodePush ke Expo Updates pada Expo bare workflow.",
        "Mengintegrasikan banner dan konten homepage berbasis BILDIT CMS untuk pembaruan remote.",
      ],
      relatedProjectSlug: "el-palacio-de-hierro",
    },
    {
      id: "ontracka",
      company: "OnTracka Australia Pty Ltd",
      title: "React Native Developer",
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
        "Mengoordinasikan SIPSD lintas 5 kota/kabupaten di Indonesia.",
        "Mengembangkan sendiri banksampah.id sebagai produk SaaS full-stack.",
        "Memigrasikan banksampah.id Mobile dan mySmash dari native Android ke React Native.",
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
        "Modernisasi dan maintenance perangkat lunak, termasuk proyek native Android dan iOS Swift yang lebih kecil dengan kolaborasi erat antara development dan QA.",
      highlights: [
        "Berkontribusi pada inisiatif modernisasi dan maintenance perangkat lunak.",
        "Mengantarkan proyek native Android dan iOS Swift yang lebih kecil.",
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
      title: "Software Engineer",
      period: "Okt 2012 – Des 2014",
      location: "Indonesia",
      focus: ["webBackendIot"],
      summary:
        "Membangun aplikasi web klien dengan PHP, CodeIgniter, dan WordPress.",
      highlights: [
        "Mengantarkan aplikasi web klien menggunakan PHP dan CodeIgniter.",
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
    copyEmail: "Salin email",
    copiedEmail: "Tersalin",
    resumeCta: "Buka resume ramah cetak",
    note: "Terbuka untuk kolaborasi remote dan diskusi teknis mendalam tentang React Native, arsitektur mobile, dan product delivery.",
  },
};
